import { localize, type Lang } from "@/lib/i18n";
import type { ComponentProps } from "react";
import type MegaPreview from "./mega-preview";

export type Section = "services" | "shopify" | "amazon" | "tools";
type Kind = ComponentProps<typeof MegaPreview>["kind"];

export const glyphs = {
  window: "M3 5h18v14H3zM3 9h18M6 7h.2M9 7h.2M10 9v10",
  image: "M3 4h18v16H3zM3 17l5-5 5 5 4-4 4 4M17 9a2 2 0 1 1-4 0 2 2 0 1 1 4 0Z",
  pen: "m3 3 6 16 7-3 3-7L3 3Zm0 0 8 8m-1 1a2 2 0 1 0 4 0 2 2 0 1 0-4 0m4 8 6-6",
  code: "M7 6 1.5 12 7 18m10-12 5.5 6-5.5 6M14 4l-4 16",
  nodes: "M3 3h6v6H3zM15 15h6v6h-6zM9 6h6q3 0 3 3v2m-3 7H9q-3 0-3-3v-2m10-4 2 2 2-2M4 15l2-2 2 2",
  search: "M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0Zm-2 5 6 6",
  chart: "M3 17 10 10l4 4 7-9m-6 0h6v6M3 21h18",
  target: "M20 12.5a8.5 8.5 0 1 1-8.5-8.5M16 12.5a4.5 4.5 0 1 1-4.5-4.5m0 4.5 5-5m0 0V5L20 1.5V4h2.5L19 7.5Z",
  shop: "M4 10v10h16V10M2 9l2-6h16l2 6q-2.5 5-5 0-2.5 5-5 0-2.5 5-5 0-2.5 5-5 0Zm7 11v-6h6v6",
  bag: "M4 7h16l1.5 14h-19L4 7Zm4 3V7a4 4 0 1 1 8 0v3",
  box: "m12 2 9 5v10l-9 5-9-5V7zM3 7l9 5 9-5m-9 5v10M7.5 4.5l9 5",
  layers: "m12 3 10 5-10 5L2 8zM2 12l10 5 10-5M2 16l10 5 10-5",
  controls: "M3 7h4m4 0h10M3 17h10m4 0h4M7 4h4v6H7zM13 14h4v6h-4z",
  upload: "M3 14v6h18v-6M12 16V3M7 8l5-5 5 5",
  speed: "M3.3 18A10 10 0 1 1 21 18ZM12 14l5-6M5 12l1 .5M8 8l.5 1M12 6v1",
  pointer: "m4 3 16 8-7 2-2 7zM14 14l7 7",
  care: "M12 2 3.5 5v6c0 5 4.5 9 8.5 11 4-2 8.5-6 8.5-11V5zM8 12l3 3 5-6",
  audit: "M7 4H4v17h16V4h-3M8 2h8v4H8zM8 11h8m-8 5h5",
  compare: "M3 7h17m-4-4 4 4-4 4m5 6H4m4 4-4-4 4-4",
  percent: "M4 20 20 4M10 7a3 3 0 1 1-6 0 3 3 0 1 1 6 0Zm10 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z",
  tag: "M3 3h9l10 10-9 9L3 12zM9 7.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 1 1 3 0Z",
  copy: "M8 8h13v13H8zM4 16H3V3h13v1",
  guide: "M5 2h9l5 5v15H5zM14 2v6h5M9 12h6m-6 4h4",
};

type Item = { href: string; label: string; icon: keyof typeof glyphs; kind: Kind; detail?: string };
type Group = { title: string; items: Item[] };
export type Menu = { id: Section; title: string; groups: Group[]; overview: string; href: string };

export function menuCatalog(lang: Lang): Menu[] {
  const t = (en: string, de: string) => lang === "en" ? en : de;
  const item = (href: string, icon: Item["icon"], kind: Kind, label: string, detail?: string): Item =>
    ({ href: localize(href, lang), icon, kind, label, detail });
  const shop = "/services/shopify";
  const amazon = "/services/amazon";
  const price = "/tools/preisvergleich";
  const guide = (slug: string, en: string, de: string) =>
    item(price + "/ratgeber/" + slug, "guide", "guide", t(en, de));

  return [
    { id: "services", title: t("Services", "Leistungen"), href: localize("/services", lang),
      overview: t("All services", "Alle Leistungen"), groups: [
        { title: t("Design & development", "Design & Entwicklung"), items: [
          item("/services/web-design", "window", "design", t("Web design", "Webdesign"), t("Websites & landing pages", "Websites & Landingpages")),
          item("/services/creative-design", "pen", "design", t("Branding & design", "Branding & Design"), t("Visual identity & campaigns", "Markenauftritt & Kampagnen")),
          item("/services/development", "code", "code", t("Development", "Entwicklung"), t("Web apps & integrations", "Web-Apps & Schnittstellen")),
          item("/services/ai-automation", "nodes", "tools", t("AI & automation", "KI & Automatisierung"), t("Workflows & data", "Workflows & Daten")),
        ]},
        { title: t("Marketing & growth", "Marketing & Wachstum"), items: [
          item("/services/seo", "search", "search", "SEO", t("Technical, local & content", "Technik, Local SEO & Inhalte")),
          item("/services/performance-marketing", "target", "speed", "Performance Marketing", "Google Ads & Meta Ads"),
          item("/services/marketing-growth", "chart", "growth", t("Digital marketing", "Online-Marketing"), t("Strategy, tracking & CRO", "Strategie, Tracking & CRO")),
        ]},
        { title: t("Commerce & partners", "Handel & Partner"), items: [
          item("/services/e-commerce", "shop", "commerce", "E-Commerce", t("Shops & marketplaces", "Shops & Marktplätze")),
          item(shop, "bag", "shop", "Shopify", t("Store builds & support", "Shopaufbau & Betreuung")),
          item(amazon, "box", "commerce", "Amazon", t("Listings & advertising", "Listings & Werbung")),
          item("/services/white-label", "layers", "code", "White Label", t("For partner agencies", "Für Partneragenturen")),
        ]},
      ] },
    { id: "shopify", title: "Shopify", href: localize(shop, lang),
      overview: t("Shopify overview", "Shopify im Überblick"), groups: [
        { title: t("Build your store", "Shop aufbauen"), items: [
          item(shop + "/development", "bag", "shop", t("Store development", "Shop-Entwicklung"), t("Setup, payments & launch", "Einrichtung, Zahlungen & Start")),
          item(shop + "/theme-customization", "controls", "code", t("Theme customisation", "Theme-Anpassung"), t("Liquid & custom sections", "Liquid & eigene Abschnitte")),
          item(shop + "/product-import", "upload", "tools", t("Product import", "Produktimport"), t("CSV, variants & migration", "CSV, Varianten & Migration")),
        ]},
        { title: t("Grow sales", "Umsatz steigern"), items: [
          item(shop + "/seo", "search", "search", "Shopify SEO", t("Products & collections", "Produkte & Kollektionen")),
          item(shop + "/speed-optimization", "speed", "speed", t("Speed optimisation", "Ladezeit optimieren"), "Core Web Vitals"),
          item(shop + "/conversion-optimization", "pointer", "growth", t("Conversion optimisation", "Conversion-Optimierung"), t("From product page to cart", "Vom Produkt zum Warenkorb")),
        ]},
        { title: t("Pricing & support", "Preise & Betreuung"), items: [
          item(shop + "#build-pricing", "layers", "design", t("Pricing & packages", "Preise & Pakete"), t("Compare three store builds", "Drei Shop-Pakete vergleichen")),
          item(shop + "#audits", "audit", "search", t("Book an audit", "Audit buchen"), t("Speed, conversion or SEO", "Ladezeit, Conversion oder SEO")),
          item(shop + "/maintenance", "care", "code", t("Maintenance", "Wartung"), t("Updates, fixes & ongoing help", "Updates, Fehlerbehebung & Hilfe")),
        ]},
      ] },
    { id: "amazon", title: "Amazon", href: localize(amazon, lang),
      overview: t("Amazon overview", "Amazon im Überblick"), groups: [
        { title: t("Product pages", "Produktseiten"), items: [
          item(amazon + "/listing-optimization", "search", "search", t("Listing optimisation", "Listing-Optimierung"), t("Amazon SEO & copywriting", "Amazon SEO & Produkttexte")),
          item(amazon + "/product-images", "image", "design", t("Product images", "Produktbilder"), t("Gallery & infographics", "Galerie & Infografiken")),
          item(amazon + "/aplus-content", "layers", "guide", "A+ Content", t("Module design & comparisons", "Module & Modellvergleiche")),
        ]},
        { title: t("Store & sales", "Store & Verkauf"), items: [
          item(amazon + "/brand-store", "shop", "shop", "Brand Store", t("Storefront & category pages", "Markenshop & Kategorieseiten")),
          item(amazon + "/catalog-management", "box", "commerce", t("Catalogue & variations", "Katalog & Varianten"), t("SKU mapping & fixes", "SKU-Zuordnung & Korrekturen")),
          item(amazon + "/ppc", "target", "growth", "Amazon PPC", t("Campaigns, bids & budgets", "Kampagnen, Gebote & Budgets")),
        ]},
        { title: t("Pricing & support", "Preise & Betreuung"), items: [
          item(amazon + "#pricing", "tag", "design", t("Pricing & packages", "Preise & Pakete"), t("Compare listing packages", "Listing-Pakete vergleichen")),
          item(amazon + "#audits", "audit", "search", t("Book an audit", "Audit buchen"), t("Listing or PPC review", "Listing oder PPC prüfen lassen")),
          item(amazon + "/account-management", "controls", "tools", t("Account management", "Kontobetreuung"), t("Monthly Seller Central support", "Seller Central im Monatsplan")),
        ]},
      ] },
    { id: "tools", title: t("Free Tools", "Kostenlose Tools"), href: localize(price + "#ratgeber", lang),
      overview: t("All guides & tutorials", "Alle Ratgeber & Anleitungen"), groups: [
        { title: t("Free tools", "Kostenlose Tools"), items: [
          item(price, "compare", "tools", t("Price comparison", "Preisvergleich"), t("Compare supplier files", "Lieferantendateien vergleichen")),
          item("/tools/margenrechner", "percent", "growth", t("Margin calculator", "Margenrechner"), t("Profit after fees", "Gewinn nach Gebühren")),
          item("/tools/verkaufspreisrechner", "tag", "commerce", t("Selling price calculator", "Verkaufspreisrechner"), t("Price for a target margin", "Preis nach Zielmarge")),
          item("/tools/csv-duplikate-finden", "copy", "code", t("CSV duplicate finder", "CSV-Duplikate finden"), t("Check product records", "Artikeldaten prüfen")),
        ]},
        { title: t("Pricing guides", "Ratgeber zu Preisen"), items: [
          guide("lieferantenpreise-vergleichen", "Compare supplier prices", "Lieferantenpreise vergleichen"),
          guide("einkaufspreise-vergleichen", "Compare purchase prices", "Einkaufspreise vergleichen"),
          guide("preisaenderungen-automatisch-erkennen", "Detect price changes", "Preisänderungen erkennen"),
          guide("preislisten-vergleichen-excel", "Compare price lists in Excel", "Preislisten in Excel vergleichen"),
          guide("marge-berechnen-excel", "Calculate margins in Excel", "Marge in Excel berechnen"),
        ]},
        { title: t("Automation guides", "Automatisierung"), items: [
          guide("verkaufspreise-automatisch-berechnen", "Calculate selling prices", "Verkaufspreise berechnen"),
          guide("lieferantenpreislisten-automatisieren", "Automate supplier price lists", "Preislisten automatisieren"),
          guide("jtl-einkaufspreise-aktualisieren", "Update JTL purchase prices", "Einkaufspreise in JTL ändern"),
          guide("shopify-preise-automatisch-aktualisieren", "Update Shopify prices", "Shopify-Preise aktualisieren"),
          guide("woocommerce-preise-aktualisieren", "Update WooCommerce prices", "WooCommerce-Preise ändern"),
        ]},
      ] },
  ];
}
