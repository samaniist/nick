import type {services} from "../inquiry-types";

export const hub = "/services/shopify";
type Service = {
  en: string;
  de: string;
  topic: typeof services[number][0];
  resource: [string, string, string];
};

export const specialties = {
  "development": {
    en: "Store development", de: "Shop-Entwicklung", topic: "build",
    resource: [hub+"#work", "Explore two live Onélogy pages", "Zwei Onélogy-Seiten im Live-Shop ansehen"],
  },
  "seo": {
    en: "Shopify SEO", de: "Shopify SEO", topic: "seo",
    resource: ["/services/seo", "Explore our SEO audits", "Mehr zu unseren SEO-Audits"],
  },
  "speed-optimization": {
    en: "Speed optimisation", de: "Ladezeiten optimieren", topic: "speed",
    resource: [hub+"/theme-customization", "Explore custom theme work", "Anpassungen am Theme ansehen"],
  },
  "theme-customization": {
    en: "Theme customisation", de: "Theme anpassen", topic: "liquid",
    resource: ["https://onelogy.com/pages/alpha-arbutin-2-serum", "See the Onélogy pack selector", "Packungsauswahl bei Onélogy ansehen"],
  },
  "product-import": {
    en: "Product import", de: "Produktimport", topic: "data",
    resource: ["/tools/csv-duplikate-finden", "Check your CSV for duplicates", "CSV auf Duplikate prüfen"],
  },
  "conversion-optimization": {
    en: "Conversion optimisation", de: "Conversion-Optimierung", topic: "growth",
    resource: ["https://onelogy.com/pages/hpr-retinoid-0-3-serum", "See price per dose on Onélogy", "Preis pro Anwendung bei Onélogy ansehen"],
  },
  "maintenance": {
    en: "Store maintenance", de: "Shop-Wartung", topic: "care",
    resource: [hub+"#support", "Compare monthly support options", "Monatliche Betreuung vergleichen"],
  },
} as const satisfies Record<string,Service>;
export type Specialty = keyof typeof specialties;
export const slugs = Object.keys(specialties) as Specialty[];
export const specialtyPath = (slug:Specialty) => hub + "/" + slug;
export const staticSlugs = () => slugs.map(slug => ({slug}));
