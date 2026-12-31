// Run with node scripts/check-seo.mjs after next build. No live requests.
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";

const root = new URL("../.next/server/app/", import.meta.url);
const read = file => readFileSync(new URL(file, root), "utf8");
const origin = "https://www.nexlytic.de";
const urls = [...read("sitemap.xml.body").matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]);
assert.equal(urls.length, new Set(urls).size, "Duplicate sitemap URL");
assert.ok(read("robots.txt.body").includes("Sitemap: " + origin + "/sitemap.xml"));

const alternatives = new Map();
const sitemap = read("sitemap.xml.body").split("<url>").slice(1);
const language = path => /^\/(?:de(?:\/|$)|tools\/|impressum$|datenschutz$)/.test(path) ? "de" : "en";
const localized = text => Object.fromEntries([...text.matchAll(/<(?:xhtml:)?link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/gi)]
  .map(([, lang, url]) => [lang, new URL(url).href]));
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
  const lang = language(pathname);
  const links = localized(html);
  assert.deepEqual(Object.keys(links).sort(), ["de", "en", "x-default"], pathname);
  assert.equal(links[lang], url);
  assert.equal(links["x-default"], links.en);
  assert.notEqual(links.en, links.de);
  assert.deepEqual(links, localized(sitemap[urls.indexOf(url)]), pathname);
  alternatives.set(url, links);
  const other = lang === "en" ? "de" : "en";
  const switchHref = new URL(links[other]).pathname;
  assert.ok(html.includes('href="' + switchHref + '" hrefLang="' + other + '"'), "Missing switch on " + pathname);
  assert.ok(html.includes('lang="' + lang + '" aria-current="true"'), "Missing active language on " + pathname);
  assert.ok(html.includes('property="og:locale" content="' + (lang === "en" ? "en_GB" : "de_DE") + '"'), pathname);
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
  if (/^\/(?:de\/)?services\//.test(pathname)) {
    const page = graph.find(node => node["@type"] === "WebPage");
    const service = graph.find(node => node["@type"] === "Service");
    const trail = graph.find(node => node["@type"] === "BreadcrumbList");
    assert.ok(page && service && trail, pathname);
    assert.equal(page.url, url);
    assert.equal(page.inLanguage, lang);
    assert.equal(page.mainEntity["@id"], service["@id"]);
    assert.equal(page.breadcrumb["@id"], trail["@id"]);
    assert.equal(trail.itemListElement.at(-1).item, url);
    if (/^\/(?:de\/)?services\/shopify\//.test(pathname)) {
      assert.equal(service.url, url, pathname + " service URL");
      assert.equal(trail.itemListElement.at(-2)?.item, new URL(".", url).href.slice(0, -1),
        pathname + " breadcrumb must include the localized Shopify hub");
    }
  }
  if (/^\/(?:en\/)?tools\/[^/]+$/.test(pathname)) {
    assert.ok(has("WebApplication") && has("BreadcrumbList"), pathname);
    assert.equal(graph.find(node => node["@type"] === "WebApplication").inLanguage?.slice(0,2), lang, pathname);
    assert.equal(graph.find(node => node["@type"] === "WebApplication").offers.price, 0);
  }
  if (pathname.startsWith("/tools/preisvergleich/ratgeber/") || pathname.startsWith("/en/tools/price-comparison/guides/")) {
    assert.ok(has("Article") && has("BreadcrumbList"), pathname);
    assert.equal(graph.find(node => node["@type"] === "Article").inLanguage?.slice(0,2), lang, pathname);
    const price = lang === "en" ? "/en/tools/price-comparison" : "/tools/preisvergleich";
    assert.ok(html.includes('href="'+price+'#preischeck"'));
    assert.ok(html.includes('href="'+price+'#kontakt"'));
    assert.ok(html.includes("<table") && html.includes("<article"));
  }
  if (pathname.endsWith("/case-studies")) assert.ok(has("CollectionPage"));
}
for (const [url, links] of alternatives) {
  for (const other of [links.en, links.de]) {
    assert.deepEqual(alternatives.get(other), links, "Reciprocal alternatives for " + url);
  }
}
for (const [url, links] of alternatives) {
  if (links.en !== url) continue;
  const ids = canonical => [...pages.get(new URL(canonical).pathname).matchAll(/ id="([^"]+)"/g)].map(m=>m[1]).sort();
  assert.deepEqual(ids(links.en), ids(links.de), "Switching language must keep fragment destinations: " + url);
}
assert.equal(alternatives.get(origin + "/").en, origin + "/");
assert.equal(alternatives.get(origin + "/").de, origin + "/de");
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
  assert.ok(pages.get(p).includes('href="/en/tools/price-comparison"'),p);
  const de = new URL(alternatives.get(origin+p).de).pathname;
  assert.ok(pages.get(de).includes('href="'+tool+'"'),de);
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

// Inspect anchors in the rendered document, without using the sitemap or
// language switch to bridge gaps in the public navigation of either site.
const edges = new Map([...pages.keys()].map(path => [path, new Set()]));
// Check the HTML that a crawler receives, including fragment destinations.
for (const [path, html] of pages) {
  for (const [, href] of html.matchAll(/<a\b[^>]*?\shref="([^"]+)"/g)) {
    const target = new URL(href, origin + path);
    if (target.origin !== origin || target.pathname === "/mag" || target.pathname.includes(".")) continue;
    const destination = pages.get(target.pathname);
    assert.ok(destination, path + " links to missing page " + href);
    if (path !== target.pathname && language(path) === language(target.pathname)) edges.get(path).add(target.pathname);
    if (language(path) !== language(target.pathname)) {
      assert.equal(target.href, alternatives.get(origin + path)[language(target.pathname)], "Wrong language: " + path + " → " + href);
    }
    if (target.hash) {
      const id = decodeURIComponent(target.hash.slice(1));
      assert.ok(destination.includes(' id="' + id + '"'), path + " links to missing anchor " + href);
    }
  }
}
// Keep the expected public routes and enquiry topics independent of the page data.
const shopifyTopics = {
  development: "build", seo: "seo", "speed-optimization": "speed",
  "theme-customization": "liquid", "product-import": "data",
  "conversion-optimization": "growth", maintenance: "care",
};
const faqText = html => [...html.matchAll(/<details\b(?![^>]*\shidden\b)[^>]*>\s*<summary\b[^>]*>([\s\S]*?)<\/summary>([\s\S]*?)<\/details>/gi)]
  .map(([, question, answer]) => [question, answer].map(part => part.replace(/<[^>]*>/g, "").trim()))
  .filter(([question, answer]) => question && answer);

function checkShopifyCluster(hub) {
  const children = Object.keys(shopifyTopics).map(slug => hub + "/" + slug);
  for (const [slug, topic] of Object.entries(shopifyTopics)) {
    const path = hub + "/" + slug;
    const html = pages.get(path);
    assert.ok(html, "Missing Shopify page in sitemap: " + path);
    assert.ok(edges.get(hub).has(path), hub + " must link directly to " + path);
    for (const target of [hub, ...children]) {
      if (target !== path) assert.ok(edges.get(path).has(target), path + " must link directly to " + target);
    }
    const en = origin + "/services/shopify/" + slug;
    const de = origin + "/de/services/shopify/" + slug;
    assert.deepEqual(alternatives.get(origin + path), { en, de, "x-default": en }, path);
    const card = "/shopify-social/" + language(path) + "/" + slug;
    assert.ok(html.includes('property="og:image" content="' + origin + card + '"'), path);
    const png = readFileSync(new URL(card.slice(1) + ".body", root));
    assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [1200,630], path);
    const faq = faqText(html);
    assert.ok(faq.length >= 2, path + " needs visible questions and answers in the HTML");
    if (language(path) === "de") {
      assert.notDeepEqual(faq, faqText(pages.get(new URL(en).pathname)), path + " needs localized FAQ content");
    }
    assert.match(html, /<a\b[^>]*\shref="#contact"/, path + " needs a link to the enquiry form");
    const select = html.match(/<form\b[^>]*>[\s\S]*?<select\b[^>]*\sname="service"[^>]*>([\s\S]*?)<\/select>/i)?.[1];
    assert.ok(select, path + " needs an enquiry form with a service selector");
    const selected = [...select.matchAll(/<option\b[^>]*>/gi)]
      .filter(([tag]) => /\sselected(?:[\s=>])/.test(tag))
      .map(([tag]) => tag.match(/\svalue="([^"]+)"/)?.[1]);
    assert.deepEqual(selected, [topic], path + " preselected enquiry topic");
  }
}

for (const home of ["/", "/de"]) {
  const local = suffix => (home === "/" ? "" : home) + suffix;
  const visited = new Set([home]);
  for (const path of visited) for (const to of edges.get(path)) visited.add(to);
  for (const path of pages.keys()) if (language(path) === language(home)) {
    assert.ok(visited.has(path), "No internal path from " + home + " to " + path);
  }
  for (const [service, parent] of [["seo","marketing-growth"],["amazon","e-commerce"],["shopify","e-commerce"]]) {
    const path = local("/services/" + service);
    for (const from of [home, local("/services"), local("/services/" + parent), local("/case-studies")]) {
      assert.ok(edges.get(from).has(path), from + " must link directly to " + path);
    }
    if (service === "shopify") {
      checkShopifyCluster(path);
      assert.ok(edges.get(local("/services/seo")).has(path+"/seo"));
      const guide = home === "/" ? "/en/tools/price-comparison/guides/update-shopify-prices"
        : "/tools/preisvergleich/ratgeber/shopify-preise-automatisch-aktualisieren";
      assert.ok(edges.get(guide).has(path+"/product-import"));
      const shop = pages.get(path);
      assert.match(shop, /<option[^>]*value="review"[^>]*selected=""/, path);
      for (const [, slug] of shop.matchAll(/href="#contact-([^"]+)"/g)) {
        assert.ok(shop.includes('<option value="' + slug + '"'), path + " missing enquiry topic " + slug);
      }
      for (const campaign of ["alpha-arbutin-2-serum", "hpr-retinoid-0-3-serum"])
        assert.ok(shop.includes('href="https://onelogy.com/pages/' + campaign + '"'), path);
      continue;
    }
    const topic = service === "seo" ? "SEO" : "Amazon";
    assert.match(pages.get(path), new RegExp('<option[^>]*value="' + topic + '"[^>]*selected=""'), path);
  }
  for (const slug of ["web-design", "performance-marketing", "e-commerce", "marketing-growth"]) {
    assert.ok(edges.get(home).has(local("/services/" + slug)), "Missing home link: " + slug);
  }
}
console.log("Both languages pass the navigation, service graph, topic and internal link checks.");
