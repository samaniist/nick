// Run after next build, or pass https://www.nexlytic.de to verify the deployment.
// Read public pages and their share images only. Never visit Stripe or submit a form.
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import parser from "next/dist/compiled/node-html-parser/index.js";
import { copy, slugs } from "../app/(en)/services/amazon/content.ts";

const origin = "https://www.nexlytic.de";
const base = process.argv[2] || process.env.BASE_URL;
const kinds = ["agency", ...slugs];
assert.equal(new Set(kinds).size, 8);
const relative = (kind, lang) => (lang === "de" ? "/de" : "") + "/services/amazon" + (kind === "agency" ? "" : "/" + kind);
const offers = [
  ["listing-optimization", 149, 17731, "https://buy.stripe.com/4gM7sO1rA8p391B6Ep1B603"],
  ["listing-optimization", 349, 41531, "https://buy.stripe.com/5kQdRcfiq9t7cdNe6R1B604"],
  ["ppc", 390, 46410, "https://buy.stripe.com/9B69AW9Y69t7a5Fe6R1B605"],
];

async function load(path, binary = false) {
  assert.ok(path.startsWith("/") && !path.startsWith("//"), path);
  if (!base) {
    const file = (path.slice(1) || "index") + (binary || path === "/sitemap.xml" ? ".body" : ".html");
    return readFile(new URL("../.next/server/app/" + file, import.meta.url), binary ? undefined : "utf8");
  }
  const url = new URL(path, base);
  assert.equal(url.origin, new URL(base).origin);
  const response = await fetch(url, { redirect: "error", signal: AbortSignal.timeout(25000) });
  assert.equal(response.status, 200, path);
  return binary ? Buffer.from(await response.arrayBuffer()) : response.text();
}

const hreflangs = node => Object.fromEntries(node.querySelectorAll("[hreflang]")
  .map(link => [link.getAttribute("hreflang"), link.getAttribute("href")]));
const sitemap = new Map(parser.parse(await load("/sitemap.xml")).querySelectorAll("url")
  .map(entry => [entry.querySelector("loc").text, hreflangs(entry)]));
const titles = new Set(), descriptions = new Set();
const fragments = new Map(), ids = new Map();
const links = node => node.querySelectorAll("a[href]").map(a => a.getAttribute("href"));
const compact = s => s.replace(/\s+/gu, "");
const pageIds = doc => doc.querySelectorAll("[id]").map(element => element.id);

function checkMetadata(doc, kind, lang, path) {
  const page = copy[kind][lang];
  const url = origin + path;
  const en = origin + relative(kind, "en");
  const alternate = { en, de: origin + relative(kind, "de"), "x-default": en };
  const meta = name => doc.querySelector(name.startsWith("og:") ? 'meta[property="' + name + '"]' : 'meta[name="' + name + '"]')?.getAttribute("content");
  assert.equal(doc.querySelector("html")?.getAttribute("lang"), lang, path);
  assert.deepEqual(doc.querySelectorAll('link[rel="canonical"]').map(node => node.getAttribute("href")), [url], path);
  assert.deepEqual(hreflangs(doc.querySelector("head")), alternate, path + " hreflang");
  assert.deepEqual(sitemap.get(url), alternate, path + " sitemap");
  assert.doesNotMatch(meta("robots") || "", /noindex/i, path);
  const title = page.title + " | Nexlytic";
  assert.deepEqual(doc.querySelectorAll("head title").map(el => el.text), [title], path + " title");
  assert.equal(meta("description"), page.description, path + " description");
  assert.deepEqual(doc.querySelectorAll("h1").map(el => compact(el.text)), [compact(page.headline.join(" "))], path + " heading");
  assert.ok(!titles.has(title) && !descriptions.has(page.description), path + " duplicate metadata");
  titles.add(title);
  descriptions.add(page.description);
  assert.equal(meta("og:url"), url, path);
  assert.equal(meta("og:locale"), lang === "en" ? "en_GB" : "de_DE", path);
  assert.equal(meta("twitter:card"), "summary_large_image", path);
  const image = "/amazon-social/" + lang + "/" + kind;
  for (const tag of ["og:", "twitter:"]) {
    assert.equal(meta(tag + "title"), title, path + " " + tag + "title");
    assert.equal(meta(tag + "description"), page.description, path + " " + tag + "description");
    assert.equal(meta(tag + "image"), origin + image, path + " " + tag + "image");
  }
  return image;
}

function checkSchema(doc, kind, lang, path) {
  const graph = doc.querySelectorAll('script[type="application/ld+json"]').flatMap(script => {
    const data = JSON.parse(script.rawText);
    return data["@graph"] || data;
  });
  const type = key => graph.find(node => node["@type"] === key);
  const page = type("WebPage"), service = type("Service"), trail = type("BreadcrumbList");
  assert.ok(type("Organization") && type("WebSite") && page && service && trail, path + " JSON-LD");
  assert.equal(page.url, origin + path, path);
  assert.equal(page.inLanguage, lang, path);
  assert.equal(service.url, origin + path, path);
  assert.equal(service.provider["@id"], type("Organization")["@id"], path);
  assert.equal(page.mainEntity["@id"], service["@id"], path);
  assert.equal(page.breadcrumb["@id"], trail["@id"], path);
  assert.equal(trail.itemListElement.at(-1).item, page.url, path);
  if (kind !== "agency") assert.equal(trail.itemListElement.at(-2).item, origin + relative("agency", lang), path + " parent");
}

function checkOffers(doc, kind, lang, path) {
  const expected = offers.filter(([slug]) => kind === "agency" || slug === kind);
  const checkout = links(doc).filter(href => /(?:buy|checkout)\.stripe\.com/i.test(href));
  assert.deepEqual(checkout.sort(), expected.map(o => o[3]).sort(), path + " checkout destinations");
  const cards = doc.querySelectorAll("#audits article");
  assert.equal(cards.length, expected.length, path + " checkout cards");
  const euro = (value, digits) => compact(new Intl.NumberFormat(lang === "de" ? "de-DE" : "en-GB", {
    style: "currency", currency: "EUR", minimumFractionDigits: digits, maximumFractionDigits: digits,
  }).format(value));
  for (const [, net, cents, url] of expected) {
    const card = cards.find(node => links(node).includes(url));
    assert.ok(card, path + " missing purchase card for " + net);
    const amounts = card.structuredText.match(lang === "de" ? /[0-9][0-9.,]*\s*€/gu : /€\s*[0-9][0-9.,]*/gu) || [];
    assert.deepEqual(amounts.map(compact), [euro(net, 0), euro(cents / 100, 2)], path + " net and gross for " + url);
    assert.ok(links(card).some(href => href.startsWith("#contact")), path + " missing invoice enquiry for " + net);
  }
}

async function check(kind, lang) {
  const path = relative(kind, lang);
  const html = await load(path);
  assert.doesNotMatch(html, /buy\.stripe\.com\/test_|(?:pk|sk)_test_/i, path + " test checkout");
  const doc = parser.parse(html);
  const image = checkMetadata(doc, kind, lang, path);
  checkSchema(doc, kind, lang, path);
  checkOffers(doc, kind, lang, path);
  const page = pageIds(doc);
  ids.set(path, new Set(page));
  assert.equal(ids.get(path).size, page.length, path + " duplicate IDs");
  for (const id of ["pricing", "contact"]) assert.ok(ids.get(path).has(id), path + " #" + id);
  const menu = doc.querySelector("header[data-nx-menu] #nx-panel-amazon");
  assert.ok(menu, path + " Amazon menu");
  const hub = relative("agency", lang);
  const targets = [...kinds.map(k => relative(k, lang)), hub + "#pricing", hub + "#audits"];
  assert.deepEqual(links(menu).sort(), targets.sort(), path + " menu routes");
  const body = links(doc.querySelector("main")).map(href => new URL(href, origin + path).pathname);
  for (const target of kind === "agency" ? slugs : ["agency", ...copy[kind][lang].related]) {
    assert.ok(body.includes(relative(target, lang)), path + " missing in-content link to " + target);
  }
  for (const href of links(doc)) {
    const url = new URL(href, origin + path);
    if (url.origin !== origin) continue;
    assert.ok(sitemap.has(origin + url.pathname), path + " invalid internal link " + href);
    if (url.hash) fragments.set(url.pathname + url.hash, url);
  }
  const png = await load(image, true);
  assert.equal(png.toString("hex", 0, 8), "89504e470d0a1a0a", image + " PNG");
  assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [1200, 630], image + " size");
}

const queue = kinds.flatMap(kind => ["en", "de"].map(lang => [kind, lang])).values();
await Promise.all(Array.from({ length: 4 }, async () => {
  for (const [kind, lang] of queue) await check(kind, lang);
}));
for (const [target, { pathname, hash }] of fragments) {
  if (!ids.has(pathname)) ids.set(pathname, new Set(pageIds(parser.parse(await load(pathname)))));
  assert.ok(ids.get(pathname).has(decodeURIComponent(hash.slice(1))), "Missing section " + target);
}
console.log("Amazon EN/DE checks passed for " + titles.size + " pages and social images, " + fragments.size +
  " section targets and all three checkout mappings at " + (base || ".next"));
