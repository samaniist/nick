import { test } from "node:test";
import assert from "node:assert/strict";
import { guideSlugs, localize } from "../lib/i18n.ts";
import { buildPlan, BUSINESSES, GOALS, STAGES } from "../components/home/growth-simulator-data.ts";

test("English first, preserving original URLs, query strings and section IDs", () => {
  for (const [en, de] of [
    ["/", "/de"], ["/services", "/de/services"],
    ["/contact?brief=1#form", "/de/contact?brief=1#form"],
    ["/services/e-commerce#amazon", "/de/services/e-commerce#amazon"],
    ["/services/shopify/product-import?from=tools#contact", "/de/services/shopify/product-import?from=tools#contact"],
    ["/services/amazon/ppc?asin=1#audits", "/de/services/amazon/ppc?asin=1#audits"],
    ["/en/privacy#kontakt", "/datenschutz#kontakt"],
    ["/en/legal-notice", "/impressum"],
    ["/en/tools/price-comparison", "/tools/preisvergleich"],
    ...Object.entries(guideSlugs).map(([de,en]) => ["/en/tools/price-comparison/guides/"+en,"/tools/preisvergleich/ratgeber/"+de]),
  ]) {
    for (const href of [en,de]) {
      assert.equal(localize(href, "de"), de);
      assert.equal(localize(href, "en"), en);
    }
  }
  for (const path of ["/mag", "/proposals/test", "/services/photo.jpg", "https://example.org", "mailto:hello@nexlytic.de", "#contact", "//example.org"]) {
    assert.equal(localize(path, "de"), path);
  }
});

test("The same selections give the same priorities and a localized contact brief in all 48 scenarios", () => {
  for (const {value:business} of BUSINESSES) for (const {value:goal} of GOALS) for (const {value:stage} of STAGES) {
    const input = {business,goal,stage};
    const en = buildPlan(input);
    const de = buildPlan(input, "de");
    assert.deepEqual(de.services, en.services);
    assert.deepEqual(de.nodes, en.nodes);
    assert.equal(de.phases.length, 3);
    assert.match(de.summary, /^Hallo Nexlytic/);
    assert.match(en.summary, /^Hi Nexlytic/);
    assert.ok(["Webdesign & Entwicklung", "SEO", "Performance Marketing", "E-Commerce", "Branding", "Automatisierung & Workflows", "Kundenanfragen & Termine"].includes(de.topic));
    for (const key of ["summary","why","outlook","metric","signals"]) {
      assert.ok(de[key] && de[key] !== en[key] && !de[key].includes("undefined"),key);
    }
  }
});
