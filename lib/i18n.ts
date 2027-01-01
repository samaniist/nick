export type Lang = "en" | "de";

// Original URLs are public entry points. Never infer the language from
// the presence of a prefix alone: the original tools are in German.
export const guideSlugs: Record<string, string> = {
  "lieferantenpreise-vergleichen": "compare-supplier-prices",
  "einkaufspreise-vergleichen": "compare-purchase-prices",
  "preisaenderungen-automatisch-erkennen": "detect-price-changes",
  "preislisten-vergleichen-excel": "compare-price-lists-in-excel",
  "marge-berechnen-excel": "calculate-profit-margin-in-excel",
  "verkaufspreise-automatisch-berechnen": "calculate-selling-prices",
  "lieferantenpreislisten-automatisieren": "automate-supplier-price-lists",
  "jtl-einkaufspreise-aktualisieren": "update-purchase-prices-in-jtl",
  "shopify-preise-automatisch-aktualisieren": "update-shopify-prices",
  "woocommerce-preise-aktualisieren": "update-woocommerce-prices",
};

const pairs = [
  ["/impressum", "/en/legal-notice"],
  ["/datenschutz", "/en/privacy"],
  ["/tools/preisvergleich", "/en/tools/price-comparison"],
  ["/tools/margenrechner", "/en/tools/margin-calculator"],
  ["/tools/verkaufspreisrechner", "/en/tools/selling-price-calculator"],
  ["/tools/csv-duplikate-finden", "/en/tools/csv-duplicate-finder"],
  ...Object.entries(guideSlugs).map(([de,en]) => [
    "/tools/preisvergleich/ratgeber/" + de, "/en/tools/price-comparison/guides/" + en,
  ]),
];
const translations = new Map<string, Record<Lang, string>>();
for (const [de, en] of pairs) {
  translations.set(de, {de, en});
  translations.set(en, {de, en});
}

export function localize(href: string, lang: Lang): string {
  if (!href.startsWith("/") || href.startsWith("//")) return href;
  const [base] = href.split(/[?#]/, 1);
  const suffix = href.slice(base.length);
  const path = base.replace(/\/$/, "") || "/";
  const matched = translations.get(path);
  if (matched) return matched[lang] + suffix;
  const original = path.replace(/^\/de(?=\/|$)/, "") || "/";
  if (original !== "/" && !/^\/(?:services(?:\/(?:(?:shopify|amazon)\/)?[^/.]+)?|contact|case-studies)$/.test(original)) return href;
  return (lang === "en" ? original : original === "/" ? "/de" : "/de" + original) + suffix;
}
