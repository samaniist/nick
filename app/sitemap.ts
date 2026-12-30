import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";
import { guides, guidePath } from "./tools/preisvergleich/ratgeber/catalog";
import { tools, keys } from "./tools/_kit/catalog";
import { categories } from "./(en)/services/categories";

export default function sitemap(): MetadataRoute.Sitemap {
  // Only public, canonical routes. A build date isn't a content modification date.
  return [
    "/", "/contact", "/case-studies", "/services",
    ...guides.map(({ slug }) => guidePath(slug)),
    ...categories.map(({ slug }) => `/services/${slug}`),
    "/services/web-design", "/services/performance-marketing", ...keys.map(key => tools[key].path), "/impressum", "/datenschutz",
  ].map(path => ({ url: siteUrl(path) }));
}
