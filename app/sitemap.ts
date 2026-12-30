import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";
import { categories } from "./(en)/services/categories";

export default function sitemap(): MetadataRoute.Sitemap {
  // Only public, canonical routes. A build date isn't a content modification date.
  return [
    "/", "/contact", "/case-studies", "/services",
    ...categories.map(({ slug }) => `/services/${slug}`),
    "/services/web-design", "/services/performance-marketing", "/tools/preisvergleich", "/impressum", "/datenschutz",
  ].map(path => ({ url: siteUrl(path) }));
}
