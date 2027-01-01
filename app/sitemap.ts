import { slugs as amazonSlugs } from "./(en)/services/amazon/content";
import type { MetadataRoute } from "next";
import { localize } from "@/lib/i18n";
import { siteUrl, languageUrls } from "@/lib/site";
import { guides, guidePath } from "./tools/preisvergleich/ratgeber/catalog";
import { tools, keys } from "./tools/_kit/catalog";
import { slugs, specialtyPath } from "./(en)/services/shopify/specialties/catalog";
import { categories } from "./(en)/services/categories";

export default function sitemap(): MetadataRoute.Sitemap {
  // Only public, canonical routes. A build date isn't a content modification date.
  return [
    "/", "/contact", "/case-studies", "/services",
    ...guides.map(({ slug }) => guidePath(slug)),
    ...categories.map(({ slug }) => `/services/${slug}`),
    "/services/web-design", "/services/seo", "/services/amazon", "/services/shopify", "/services/performance-marketing",
    ...slugs.map(specialtyPath),
    ...amazonSlugs.map(slug => "/services/amazon/" + slug),
    ...keys.map(key => tools[key].path), "/impressum", "/datenschutz",
  ].flatMap(path => [localize(path, "en"), localize(path, "de")])
    .map(path => ({ url: siteUrl(path), alternates: { languages: languageUrls(path) } }));
}
