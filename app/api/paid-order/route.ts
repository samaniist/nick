import { createHmac, timingSafeEqual } from "node:crypto";
import nodemailer from "nodemailer";

export const runtime = "nodejs";

const recipient = "hello@nexlytic.de";
const maxBytes = 8192;
const headers = { "Cache-Control": "no-store" };
const fail = (status: number) => new Response(null, { status, headers });

const amounts = new Map([
  ["Shopify Speed Audit", 34510],
  ["Shopify Conversion Audit", 58310],
  ["Shopify SEO Audit", 82110],
  ["Amazon Listing Audit", 17731],
  ["Amazon Listing Optimization", 41531],
  ["Amazon PPC Audit", 46410],
]);

type Notice = {
  reference: string;
  service: string;
  grossCents: number;
  currency: "eur";
  paidAt: string;
  company: string;
  email: string;
  storeUrl: string;
  asin?: string;
  location: string;
  review?: string;
};

function valid(value: unknown): value is Notice {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const o = value as Record<string, unknown>;
  return typeof o.reference === "string" && /^[a-f0-9]{32}$/.test(o.reference)
    && typeof o.service === "string" && typeof o.grossCents === "number"
    && amounts.get(o.service) === o.grossCents && o.currency === "eur"
    && (o.service.startsWith("Amazon ")
      ? typeof o.asin === "string" && (o.asin === "" || /^[A-Z0-9]{10}$/.test(o.asin))
      : o.asin === undefined)
    && typeof o.paidAt === "string" && Number.isFinite(Date.parse(o.paidAt))
    && ["company", "email", "storeUrl", "location", ...(o.review === undefined ? [] : ["review"])]
      .every(key => typeof o[key] === "string" && !/[\p{Cc}\p{Cf}\p{Zl}\p{Zp}]/u.test(o[key]));
}

// The CRM holds the durable per-order notification lease. Verify the exact
// bytes before decoding and keep the same Message-ID for all retries.
export async function POST(req: Request) {
  const key = process.env.NEXLYTIC_ORDER_RELAY_KEY;
  if (!key || !/^[a-zA-Z0-9_-]{43}$/.test(key)) return fail(503);
  const timestamp = req.headers.get("x-nexlytic-timestamp") || "";
  const signature = req.headers.get("x-nexlytic-signature") || "";
  if (!/^\d{10}$/.test(timestamp) || !/^[a-f0-9]{64}$/.test(signature) ||
      Math.abs(Math.floor(Date.now() / 1000) - Number(timestamp)) > 120) return fail(401);
  if (!req.body || Number(req.headers.get("content-length")) > maxBytes) return fail(413);

  let notice: unknown;
  try {
    const reader = req.body.getReader();
    const chunks: Uint8Array[] = [];
    let size = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > maxBytes) {
        void reader.cancel().catch(() => {});
        return fail(413);
      }
      chunks.push(value);
    }
    const raw = Buffer.concat(chunks);
    const expected = createHmac("sha256", key).update(timestamp + ".").update(raw).digest();
    if (!timingSafeEqual(expected, Buffer.from(signature, "hex"))) return fail(401);
    notice = JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(raw));
  } catch {
    return fail(400);
  }
  if (!valid(notice)) return fail(400);

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_FROM } = process.env;
  const port = Number(SMTP_PORT);
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || ![465, 587].includes(port)) return fail(503);
  try {
    const mail = nodemailer.createTransport({
      host: SMTP_HOST, port, secure: port === 465, requireTLS: true,
      auth: { user: SMTP_USER, pass: SMTP_PASS },
      connectionTimeout: 5000, greetingTimeout: 5000, socketTimeout: 10000,
      disableFileAccess: true, disableUrlAccess: true,
    });
    const paid = new Date(notice.paidAt).toLocaleString("en-GB", {
      timeZone: "Europe/Berlin", dateStyle: "medium", timeStyle: "short",
    });
    const amount = "€" + (notice.grossCents / 100).toFixed(2);
    const amazon = notice.service.startsWith("Amazon ");
    const result = await mail.sendMail({
      from: SMTP_FROM || `Nexlytic Website <${SMTP_USER}>`,
      to: recipient,
      messageId: `<${amazon ? "amazon-order" : "shopify-audit"}-${notice.reference}@nexlytic.de>`,
      subject: `Paid · ${notice.service} · ${amount}`,
      text: [
        `${notice.service} · Paid ${amount} gross`,
        `${paid} Berlin`,
        "",
        `Company · ${notice.company || "Missing"}`,
        `Customer email · ${notice.email || "Missing"}`,
        ...(amazon ? [
          `Amazon reference · ${notice.asin || notice.storeUrl || "Missing"}`,
          ...(notice.asin && notice.storeUrl ? [`Product · ${notice.storeUrl}`] : []),
        ] : [`Store · ${notice.storeUrl || "Missing"}`]),
        `Location · ${notice.location || "Missing"}`,
        ...(notice.review ? [`Review · ${notice.review}`] : []),
        "",
        amazon
          ? "Verify the marketplace, product and billing details. Confirm delivery by email."
          : "Verify the shop URL and billing details, then confirm delivery by email.",
        ...(notice.service === "Amazon PPC Audit"
          ? ["Request the agreed campaign reports through a secure channel."] : []),
        "https://crm.nexlytic.de/dashboard#Transactions/Stripe",
        `Reference · ${notice.reference}`,
      ].join("\n"),
    });
    if (!result.accepted.includes(recipient)) return fail(502);
    return Response.json({ ok: true, reference: notice.reference }, { headers });
  } catch {
    return fail(502);
  }
}
