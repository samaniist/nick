import { test } from "node:test";
import assert from "node:assert/strict";
import { createHmac, randomBytes } from "node:crypto";
import nodemailer from "nodemailer";
import { POST } from "../app/api/paid-order/route.ts";

const key = randomBytes(32).toString("base64url");
const order = {
  reference: "a".repeat(32), service: "Shopify Speed Audit",
  grossCents: 34510, currency: "eur", paidAt: "2026-12-31T12:00:00.000Z",
  company: "Händler GmbH", email: "customer@example.com", storeUrl: "https://shop.example.com",
  location: "DE · Sole trader", review: "Check shop",
};

function request(changes = {}, offset = 0, modify = "") {
  const raw = JSON.stringify({ ...order, ...changes });
  const timestamp = String(Math.floor(Date.now() / 1000) + offset);
  const mac = createHmac("sha256", key).update(timestamp + "." + raw).digest("hex");
  return new Request("https://example.com/api/paid-order", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-nexlytic-timestamp": timestamp,
      "x-nexlytic-signature": mac,
    },
    body: raw + modify,
  });
}

test("only signed, fixed-price order notices reach the fixed merchant address", async t => {
  const original = process.env;
  t.after(() => { process.env = original; });
  process.env = {
    NEXLYTIC_ORDER_RELAY_KEY: key, SMTP_HOST: "smtp.invalid", SMTP_PORT: "587",
    SMTP_USER: "sender@example.com", SMTP_PASS: "fake", SMTP_TO: "ignore@example.com",
  };
  const sent = [];
  let accepted = ["hello@nexlytic.de"];
  const transport = t.mock.method(nodemailer, "createTransport", config => ({
    async sendMail(mail) {
      sent.push({ mail, config });
      if (!accepted) throw Error("simulated failure");
      return { accepted };
    },
  }));
  for (const [req, status] of [
    [request({}, -121), 401], [request({}, 150), 401], [request({}, 0, " "), 401],
    [request({ company: "A".repeat(8300) }), 413],
    [request({ company: "Unsafe\r\nCC: other@example.com" }), 400],
    [request({ reference: "other" }), 400], [request({ currency: "usd" }), 400],
    [request({ service: "Other" }), 400], [request({ grossCents: 82110 }), 400],
    [request({ asin: "B123456789" }), 400],
    [request({ service: "Amazon Listing Audit", grossCents: 34510, asin: "B123456789" }), 400],
    [request({ service: "Amazon Listing Audit", grossCents: 17731, asin: "unsafe\nvalue" }), 400],
  ]) assert.equal((await POST(req)).status, status);
  assert.equal(transport.mock.callCount(), 0);

  for (const [service, grossCents] of [
    ["Shopify Speed Audit", 34510], ["Shopify Conversion Audit", 58310], ["Shopify SEO Audit", 82110],
  ]) {
    const response = await POST(request({ service, grossCents }));
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), { ok: true, reference: order.reference });
    const { mail, config } = sent.at(-1);
    assert.equal(config.requireTLS, true);
    assert.equal(mail.messageId, "<shopify-audit-" + order.reference + "@nexlytic.de>");
    assert.equal(mail.to, "hello@nexlytic.de");
    assert.equal(mail.replyTo, undefined);
    assert.equal(mail.html, undefined);
    assert.ok(mail.subject.includes(service));
    for (const text of [order.company, order.email, order.storeUrl, order.review, "#Transactions/Stripe"])
      assert.ok(mail.text.includes(text));
  }
  for (const [service, grossCents, asin, storeUrl] of [
    ["Amazon Listing Audit", 17731, "B123456789", ""],
    ["Amazon Listing Optimization", 41531, "B123456789", "https://www.amazon.de/dp/B123456789"],
    ["Amazon PPC Audit", 46410, "", "https://www.amazon.de/stores/Example"],
  ]) {
    const response = await POST(request({ service, grossCents, asin, storeUrl }));
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), { ok: true, reference: order.reference });
    const { mail } = sent.at(-1);
    assert.equal(mail.messageId, "<amazon-order-" + order.reference + "@nexlytic.de>");
    assert.equal(mail.to, "hello@nexlytic.de");
    assert.equal(mail.subject, `Paid · ${service} · €${(grossCents / 100).toFixed(2)}`);
    assert.equal(mail.html, undefined);
    assert.match(mail.text, /Amazon reference/);
    assert.doesNotMatch(mail.text, /Shopify|shop URL/);
    for (const text of [asin, storeUrl, order.company, order.email, "#Transactions/Stripe"])
      assert.ok(mail.text.includes(text));
  }
  accepted = [];
  assert.equal((await POST(request())).status, 502);
  accepted = null;
  assert.equal((await POST(request())).status, 502);
  delete process.env.SMTP_PASS;
  assert.equal((await POST(request())).status, 503);
  delete process.env.NEXLYTIC_ORDER_RELAY_KEY;
  assert.equal((await POST(request())).status, 503);
});
