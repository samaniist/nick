// Run with node scripts/check-seo.mjs after next build. No live requests.
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";

const root = new URL("../.next/server/app/", import.meta.url);
const read = file => readFileSync(new URL(file, root), "utf8");
const origin = "https://www.nexlytic.de";
const urls = [...read("sitemap.xml.body").matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]);
assert.equal(urls.length, new Set(urls).size, "Duplicate sitemap URL");
assert.ok(read("robots.txt.body").includes("Sitemap: " + origin + "/sitemap.xml"));

const titles = new Set();
const descriptions = new Set();
const pages = new Map();
const canonical = html => [...html.matchAll(/<link rel="canonical" href="([^"]+)"/g)]
  .map(m => new URL(m[1]).href);
for (const url of urls) {
  const { pathname } = new URL(url);
  assert.equal(url, origin + pathname);
  const html = read((pathname === "/" ? "index" : pathname.slice(1)) + ".html");
  assert.deepEqual(canonical(html), [url], pathname);
  assert.doesNotMatch(html, /<meta name="(?:robots|googlebot)"[^>]*noindex/);
  const lang = ["/impressum", "/datenschutz"].includes(pathname) || pathname.startsWith("/tools/") ? "de" : "en";
  assert.ok(html.includes('<html lang="' + lang + '"'), pathname);
  const title = html.match(/<title>(.+?)<\/title>/)?.[1];
  assert.ok(title && !titles.has(title), pathname);
  titles.add(title);
  const description = html.match(/<meta name="description" content="([^"]+)"/)?.[1];
  assert.ok(description && !descriptions.has(description), "Missing or duplicate description: " + pathname);
  descriptions.add(description);
  assert.equal(html.match(/<h1(?:\s|>)/g)?.length, 1, pathname);
  pages.set(pathname, html);
  assert.equal(new URL(html.match(/property="og:url" content="([^"]+)"/)[1]).href, url);
  for (const key of ["og:image", "twitter:image"]) {
    assert.ok(html.includes(key + '" content="' + origin + '/'), pathname + " " + key);
  }
  const graph = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]+?)<\/script>/g)]
    .flatMap(m => { const data = JSON.parse(m[1]); return data["@graph"] ?? [data]; });
  const has = type => graph.some(node => node["@type"] === type);
  assert.ok(has("Organization") && has("WebSite"), pathname);
  if (pathname.startsWith("/services/")) assert.ok(has("Service") && has("BreadcrumbList"), pathname);
  if (pathname.startsWith("/tools/") && !pathname.includes("/ratgeber/")) {
    assert.ok(has("WebApplication") && has("BreadcrumbList"), pathname);
    assert.ok(html.includes('property="og:locale" content="de_DE"'));
    assert.equal(graph.find(node => node["@type"] === "WebApplication").offers.price, 0);
  }
  if (pathname.startsWith("/tools/preisvergleich/ratgeber/")) {
    assert.ok(has("Article") && has("BreadcrumbList"), pathname);
    assert.ok(html.includes('property="og:locale" content="de_DE"'));
    assert.ok(html.includes('href="/tools/preisvergleich#preischeck"'));
    assert.ok(html.includes('href="/tools/preisvergleich#kontakt"'));
    assert.ok(html.includes("<table") && html.includes("<article"));
  }
  if (pathname === "/case-studies") assert.ok(has("CollectionPage"));
}
const tool = "/tools/preisvergleich";
const guides = [...pages.keys()].filter(p => p.startsWith(tool+"/ratgeber/"));
assert.equal(guides.length,10);
const toolkit = [tool, "/tools/margenrechner", "/tools/verkaufspreisrechner", "/tools/csv-duplikate-finden"];
const previews = new Set();
for (const path of toolkit) {
  const page = pages.get(path);
  assert.ok(page && page.includes('id="tools"'), path);
  assert.ok(page.includes('20 Zeilen kostenlos prüfen lassen') && page.includes('Kostenlosen Check anfragen'), path);
  assert.ok(page.includes('id="kontakt"') && page.includes('href="#kontakt"'),path);
  for (const other of toolkit.filter(h => h !== path)) {
    assert.ok(page.includes('href="'+other+'"'),path+" missing "+other);
  }
  const image = page.match(/property="og:image" content="([^"]+)"/)[1];
  assert.ok(!previews.has(image), "Duplicate preview "+image);
  previews.add(image);
  assert.ok(readFileSync(new URL("../public"+new URL(image).pathname,import.meta.url)).length > 10000);
  assert.ok(guides.some(g => pages.get(g).includes('href="'+path+(path===tool ? '#preischeck':'')+'"')), path);
}
for (const guide of guides) {
  assert.ok(toolkit.slice(1).some(p => pages.get(guide).includes('href="'+p+'"')),guide);
}
for (const p of guides) assert.ok(pages.get(tool).includes('href="'+p+'"'),p);
for (const p of ["/", "/services", "/services/e-commerce"]) {
  assert.ok(pages.get(p).includes('href="'+tool+'"'),p);
}
for (const file of readdirSync(root, { recursive: true })) {
  if (!file.endsWith(".html") || file.startsWith("_")) continue;
  const html = read(file);
  const url = origin + "/" + (file === "index.html" ? "" : file.slice(0, -5));
  if (file === "mag.html" || file.startsWith("proposals/")) {
    assert.ok(!urls.includes(url));
    assert.match(html, /<meta name="robots" content="noindex/);
    if (file === "mag.html") assert.match(html, /<html lang="fr"/);
  } else assert.ok(urls.includes(url), "Missing sitemap entry: " + file);
}
console.log("SEO checks passed for " + urls.length + " public URLs and excluded pages.");

// Check the HTML that a crawler receives, including fragment destinations.
for (const [path, html] of pages) {
  for (const [, href] of html.matchAll(/<a\b[^>]*?\shref="([^"]+)"/g)) {
    const target = new URL(href, origin + path);
    if (target.origin !== origin || target.pathname === "/mag" || target.pathname.includes(".")) continue;
    const destination = pages.get(target.pathname);
    assert.ok(destination, path + " links to missing page " + href);
    if (target.hash) {
      const id = decodeURIComponent(target.hash.slice(1));
      assert.ok(destination.includes(' id="' + id + '"'), path + " links to missing anchor " + href);
    }
  }
}
console.log("On-page checks passed for headings, descriptions and internal page links.");
