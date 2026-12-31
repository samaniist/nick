// After next build: node scripts/check-shopify-pricing.mjs [https://www.nexlytic.de]
// Reads only the 16 store pages. Never follows a payment link or submits a form.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import parser from "next/dist/compiled/node-html-parser/index.js";

const base = process.argv[2] || process.env.BASE_URL;
const projects = {
  "": ["fix", "liquid", "tracking", "seo", "speed", "growth", "data"],
  development: [],
  seo: ["seo"],
  "speed-optimization": ["speed"],
  "conversion-optimization": ["tracking", "growth"],
  "theme-customization": ["liquid", "fix"],
  "product-import": ["data", "data-quote"],
  maintenance: ["fix"],
};
const fees = { fix: 190, liquid: 590, tracking: 590, seo: 1290, speed: 890, growth: 1490, data: 350 };
const builds = [["launch", "Launch", 1290], ["signature", "Signature", 3490], ["custom", "Custom", 6490]];
const support = [["care", "Care", 390], ["monthly-growth", "Growth", 1190], ["partnership", "Partnership", 2490]];
const audits = [
  ["speed-optimization", "speed-audit", 290, 345.10, "https://buy.stripe.com/00w4gCb2adJn3Hh6Ep1B601"],
  ["conversion-optimization", "cro-audit", 490, 583.10, "https://buy.stripe.com/00w7sO3zIdJn3HhbYJ1B600"],
  ["seo", "audit", 690, 821.10, "https://buy.stripe.com/7sY00m8U2fRv2DdfaV1B602"],
];
const href = a => a.getAttribute("href");
const links = node => node.querySelectorAll("a[href]").map(href);

async function load(path) {
  if (!base) return readFileSync(new URL("../.next/server/app" + path + ".html", import.meta.url), "utf8");
  const res = await fetch(new URL(path, base), { redirect: "error", signal: AbortSignal.timeout(20000) });
  assert.equal(res.status, 200, path);
  return res.text();
}

for (const de of [false, true]) {
  const euro = (value, digits = 0) => new Intl.NumberFormat(de ? "de-DE" : "en-GB", {
    style: "currency", currency: "EUR", minimumFractionDigits: digits, maximumFractionDigits: digits,
  }).format(value);
  for (const [slug, services] of Object.entries(projects)) {
    const path = (de ? "/de" : "") + "/services/shopify" + (slug && "/" + slug);
    const html = await load(path);
    assert.doesNotMatch(html, /buy\.stripe\.com\/test_|(?:pk|sk)_test_/i, path + " test checkout");
    const page = parser.parse(html);
    const pricing = page.querySelector("#pricing");
    const anchors = links(page);
    assert.ok(pricing && anchors.includes("#pricing"), path + " pricing navigation");
    const ids = page.querySelectorAll("[id]").map(el => el.id);
    assert.equal(new Set(ids).size, ids.length, path + " duplicate IDs");
    const options = page.querySelectorAll("#shop-service option").map(el => el.getAttribute("value"));
    for (const hash of anchors.filter(a => a.startsWith("#"))) {
      assert.ok(ids.includes(hash.slice(1)), path + " missing target " + hash);
      if (hash.startsWith("#contact-")) assert.ok(options.includes(hash.slice(9)), path + " missing option " + hash);
    }

    const rows = pricing.querySelectorAll("#projects a");
    assert.deepEqual(rows.map(row => row.querySelector("h3")?.id), services.map(key => "rate-" + key), path);
    rows.forEach((row, i) => {
      const key = services[i];
      assert.equal(href(row), "#contact-" + key.replace(/-quote$/, ""), path + " " + key);
      const price = key === "data-quote" ? (de ? "Auf Anfrage" : "On request") : euro(fees[key]);
      assert.equal(row.querySelector("strong")?.text, price, path + " " + key);
    });

    function checkPlans(section, plans) {
      const cards = pricing.querySelectorAll(section + " article");
      assert.equal(cards.length, plans.length, path + " " + section);
      plans.forEach(([key, name, amount], i) => {
        assert.equal(cards[i].querySelector("h3")?.text, name, path + " " + key);
        assert.equal(cards[i].querySelector("strong")?.text, euro(amount), path + " " + name);
        assert.deepEqual(links(cards[i]), ["#contact-" + key], path + " " + name);
      });
    }
    checkPlans("#build-pricing", !slug || slug === "development" ? builds : []);
    checkPlans("#support", !slug || slug === "maintenance" ? support : []);

    const expected = audits.filter(([service]) => !slug || slug === service);
    const checkout = anchors.filter(url => url.includes("buy.stripe.com") || url.includes("checkout.stripe.com"));
    assert.deepEqual(checkout.sort(), expected.map(a => a[4]).sort(), path + " checkout URLs");
    const cards = pricing.querySelectorAll("#audits article");
    assert.equal(cards.length, expected.length, path + " audit count");
    for (const [, topic, net, gross, url] of expected) {
      const card = cards.find(el => links(el).includes(url));
      assert.equal(card?.id, topic + "-offer", path + " " + topic + " checkout");
      assert.ok(links(card).includes("#contact-" + topic), path + " " + topic + " invoice");
      assert.equal(card.querySelector("strong")?.text, euro(net), path + " " + topic + " net price");
      assert.ok(card.text.includes(euro(gross, 2)), path + " " + topic + " gross price");
    }
  }
}
console.log("Shopify pricing, enquiry targets and checkout URLs passed on 16 pages at " + (base || ".next"));
