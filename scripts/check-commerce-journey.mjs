// node scripts/check-commerce-journey.mjs [https://www.nexlytic.de]
// Check the initial HTML only. No checkout, project links or forms are followed.
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import parser from "next/dist/compiled/node-html-parser/index.js";

const endpoint = process.argv[2] || process.env.BASE_URL;
const base = endpoint ? new URL(endpoint) : null;
if (base) {
  const local = ["localhost", "127.0.0.1", "[::1]"].includes(base.hostname);
  assert.ok(base.href === base.origin + "/" && (base.protocol === "https:" || (local && base.protocol === "http:")),
    "Pass an HTTPS origin or a local test server");
}

// Deliberately independent of the page data so changes in a route, turnaround
// or live payment link cannot silently change the expected result as well.
const slugs = {
  shopify: ["", "development", "seo", "speed-optimization", "conversion-optimization",
    "theme-customization", "product-import", "maintenance"],
  amazon: ["", "listing-optimization", "ppc", "product-images", "aplus-content",
    "brand-store", "catalog-management", "account-management"],
};
const purchases = {
  shopify: [
    ["speed-optimization", 3, "https://buy.stripe.com/00w4gCb2adJn3Hh6Ep1B601"],
    ["conversion-optimization", 5, "https://buy.stripe.com/00w7sO3zIdJn3HhbYJ1B600"],
    ["seo", 7, "https://buy.stripe.com/7sY00m8U2fRv2DdfaV1B602"],
  ],
  amazon: [
    ["listing-optimization", 2, "https://buy.stripe.com/4gM7sO1rA8p391B6Ep1B603"],
    ["listing-optimization", 5, "https://buy.stripe.com/5kQdRcfiq9t7cdNe6R1B604"],
    ["ppc", 5, "https://buy.stripe.com/9B69AW9Y69t7a5Fe6R1B605"],
  ],
};
const portfolio = [
  "https://onelogy.com/pages/alpha-arbutin-2-serum",
  "https://onelogy.com/pages/hpr-retinoid-0-3-serum",
];
const links = node => node.querySelectorAll("a[href]").map(a => a.getAttribute("href"));

async function load(path) {
  if (!base) return readFile(new URL("../.next/server/app" + path + ".html", import.meta.url), "utf8");
  const response = await fetch(new URL(path, base), { redirect: "error", signal: AbortSignal.timeout(25000) });
  assert.equal(response.status, 200, path + " HTTP response");
  return response.text();
}

async function check({ path, lang, brand, slug }) {
  const page = parser.parse(await load(path));
  assert.equal(page.querySelector("html")?.getAttribute("lang"), lang, path + " language");
  const main = page.querySelector("main");
  assert.ok(main, path + " main");
  for (const selector of ["[data-commerce-intro]", "#work", "#pricing", "#contact"])
    assert.equal(main.querySelectorAll(selector).length, 1, path + " expected one " + selector);
  assert.ok(links(main.querySelector("[data-commerce-intro]")).includes("#work"), path + " intro links to work");
  for (const target of new Set(links(main).filter(href => href.startsWith("#") && href.length>1))) {
    assert.equal(page.querySelectorAll(target).length, 1, path + " internal anchor " + target);
  }
  assert.ok(links(main.querySelector("#work")).some(h => h === "#pricing" || h === "#contact"), path + " portfolio CTA");
  const text = main.structuredText.replace(/\s+/gu, " ");
  assert.match(text, /Saman Pouryaghma/u, path + " founder attribution");
  if (brand === "shopify") {
    const work = links(main.querySelector("#work"));
    for (const href of portfolio) assert.ok(work.includes(href), path + " portfolio link " + href);
  } else {
    assert.match(text, /Onélogy A\+/u, path + " Onélogy A+ work");
    assert.match(text, /Coco\s*Palm/iu, path + " Coco Palm work");
    assert.match(text, /John[’'ʼ]s/iu, path + " John’s work");
    assert.match(text, /Fiberglas Discount/iu, path + " Fiberglas Discount work");
  }

  const expected = purchases[brand].filter(([service]) => !slug || service === slug);
  const checkout = links(page).filter(href => /(?:buy|checkout)\.stripe\.com/i.test(href));
  assert.deepEqual(checkout.sort(), expected.map(([, , url]) => url).sort(), path + " checkout destinations");
  const cards = main.querySelectorAll("#audits article");
  assert.equal(cards.length, expected.length, path + " checkout count");
  for (const [, days, url] of expected) {
    const card = cards.find(node => links(node).includes(url));
    assert.ok(card, path + " missing purchase card " + url);
    assert.equal(card.getAttribute("data-days"), String(days), path + " delivery days for " + url);
  }
  return cards.length;
}

const routes = Object.entries(slugs).flatMap(([brand, pages]) => pages.flatMap(slug =>
  ["en", "de"].map(lang => ({ brand, slug, lang,
    path: (lang === "de" ? "/de" : "") + "/services/" + brand + (slug ? "/" + slug : "") }))));
assert.equal(new Set(routes.map(route => route.path)).size, 32);
const queue = routes.values();
const counts = await Promise.all(Array.from({ length: 4 }, async () => {
  let total = 0;
  for (const route of queue) total += await check(route);
  return total;
}));
const cards = counts.reduce((total, count) => total + count, 0);
assert.equal(cards, 24);
console.log("Shopify and Amazon EN/DE passed on " + routes.length + " pages. Verified portfolio links, founder, pricing, contact, and " +
  cards + " checkout cards with delivery times at " + (base?.origin || ".next") + ".");
