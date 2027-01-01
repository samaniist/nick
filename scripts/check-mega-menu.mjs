// After next build: node scripts/check-mega-menu.mjs
// Server HTML: node scripts/check-mega-menu.mjs https://www.nexlytic.de
// Only fetch the sitemap and its public pages. Never follow links or submit forms.
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import parser from "next/dist/compiled/node-html-parser/index.js";

const origin = "https://www.nexlytic.de";
const base = process.argv[2] && new URL(process.argv[2]);
if (base) {
  const local = ["localhost", "127.0.0.1", "[::1]"].includes(base.hostname);
  assert.ok(base.href === base.origin + "/" && (base.protocol === "https:" || (local && base.protocol === "http:")),
    "Expected an HTTPS or localhost origin");
}

async function load(path) {
  if (!base) {
    const file = path === "/sitemap.xml" ? "sitemap.xml.body" : (path.slice(1) || "index") + ".html";
    return readFile(new URL("../.next/server/app/" + file, import.meta.url), "utf8");
  }
  const res = await fetch(base.origin + path, { redirect: "error", signal: AbortSignal.timeout(20000) });
  assert.equal(res.status, 200, path);
  return res.text();
}

// Use the alternates because original German tool URLs have no /de prefix.
const pages = new Map();
for (const item of parser.parse(await load("/sitemap.xml")).querySelectorAll("url")) {
  const url = new URL(item.querySelector("loc").text.trim());
  const alternate = lang => new URL(item.querySelector(`[hreflang="${lang}"]`).getAttribute("href")).pathname;
  const en = alternate("en"), de = alternate("de");
  const path = url.pathname;
  assert.ok(url.href === origin + path && !pages.has(path) && en !== de && [en, de].includes(path), path);
  pages.set(path, { lang: path === en ? "en" : "de", other: path === en ? de : en });
}

const required = {};
const amazonTargets = {};
for (const lang of ["en", "de"]) {
  const paths = [...pages.keys()].filter(path => pages.get(path).lang === lang);
  const prefix = lang === "en" ? "" : "/de";
  const shop = prefix + "/services/shopify";
  const amazon = prefix + "/services/amazon";
  const children = ["listing-optimization", "product-images", "aplus-content", "brand-store", "catalog-management", "ppc", "account-management"];
  amazonTargets[lang] = [amazon, ...children.map(slug => amazon + "/" + slug), amazon + "#pricing", amazon + "#audits"];
  const services = paths.filter(path => path.startsWith(prefix + "/services/"));
  const tools = paths.filter(path => /^\/(en\/)?tools\/[^/]+$/.test(path));
  const guides = paths.filter(path => path.includes("/guides/") || path.includes("/ratgeber/"));
  assert.ok(guides.length >= 10, lang + " guides");
  assert.ok(services.filter(path => path.startsWith(shop + "/")).length >= 7 && tools.length >= 4, lang + " sitemap");
  required[lang] = [prefix || "/", (prefix || "/") + "#about-saman", prefix + "/contact", prefix + "/case-studies",
    prefix + "/services", ...services, shop + "#build-pricing", shop + "#audits", ...tools, ...guides];
}

const fragments = new Map();
let links = 0;
async function check(path, page) {
  const doc = parser.parse(await load(path));
  const { lang, other } = page;
  assert.equal(doc.querySelector("html")?.getAttribute("lang"), lang, path);
  page.ids = new Set(doc.querySelectorAll("[id]").map(node => node.id));
  const headers = doc.querySelectorAll("header[data-nx-menu]");
  assert.equal(headers.length, 1, path + " shared header");
  const menu = headers[0];
  assert.ok(menu.querySelector("nav"), path + " navigation landmark");
  assert.equal(doc.querySelectorAll("[data-nx-spacer]").length, 1, path + " header spacing");
  assert.ok(menu.querySelector('button[aria-controls="nx-navigation"][aria-expanded="false"]'), path + " mobile toggle");
  assert.ok(menu.querySelector("#nx-navigation"), path + " mobile menu");
  assert.ok(menu.querySelector(`[lang="${lang}"][aria-current="true"]`), path + " active language");
  for (const section of ["services", "shopify", "amazon", "tools"]) {
    const id = "nx-panel-" + section;
    assert.equal(doc.querySelectorAll("#" + id).length, 1, path + " #" + id);
    assert.ok(menu.querySelector("#" + id + " a[href]"), path + " empty " + id);
    assert.ok(menu.querySelector(`button[aria-controls="${id}"][aria-expanded="false"]`), path + " disclosure " + id);
  }
  const panelLinks = menu.querySelectorAll("#nx-panel-amazon a[href]").map(a => a.getAttribute("href"));
  assert.deepEqual(panelLinks.sort(), [...amazonTargets[lang]].sort(), path + " Amazon panel destinations");
  const inAmazon = amazonTargets[lang].includes(path);
  const amazonButton = menu.querySelector('button[aria-controls="nx-panel-amazon"]');
  assert.equal(amazonButton.getAttribute("data-current"), String(inAmazon), path + " active Amazon menu");
  if (inAmazon) {
    const current = menu.querySelectorAll('#nx-panel-amazon a[aria-current="page"]');
    assert.deepEqual(current.map(a => a.getAttribute("href")), [path], path + " active Amazon link");
  }
  const targets = new Set();
  for (const a of menu.querySelectorAll("a")) {
    const href = a.getAttribute("href")?.trim();
    assert.ok(href && href !== "#", path + " empty link");
    const url = new URL(href, origin + path);
    const target = url.pathname + url.hash;
    assert.ok(url.origin === origin && !url.search && pages.has(url.pathname), path + " unexpected menu destination");
    if (a.hasAttribute("hreflang")) {
      assert.equal(a.getAttribute("hreflang"), lang === "en" ? "de" : "en", path);
      assert.equal(target, other, path + " language switch");
    } else {
      assert.equal(pages.get(url.pathname).lang, lang, path + " links to " + target);
    }
    if (url.hash) fragments.set(target, url);
    targets.add(target);
    links++;
  }
  for (const target of [...required[lang], other]) assert.ok(targets.has(target), path + " missing " + target);
  const price = lang === "en" ? "/en/tools/price-comparison" : "/tools/preisvergleich";
  const hub = price + (lang === "en" ? "/guides" : "/ratgeber");
  assert.ok(targets.has(price + "#ratgeber") || targets.has(hub), path + " missing guide directory");
}

const queue = pages.entries();
await Promise.all(Array.from({ length: 4 }, async () => {
  for (const [path, page] of queue) await check(path, page);
}));
for (const [target, url] of fragments) {
  assert.ok(pages.get(url.pathname).ids.has(decodeURIComponent(url.hash.slice(1))), "Missing anchor " + target);
}
console.log(`EN/DE menu OK · ${pages.size} pages · ${links} links · ${fragments.size} section targets · ${base?.origin || ".next"}`);
