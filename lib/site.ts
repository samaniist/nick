import { localize } from "./i18n";
import type { Metadata } from "next";

export const origin = "https://www.nexlytic.de";
export const siteUrl = (path: string) => new URL(path, origin).href;
export const organizationId = siteUrl("/#organization");
export const websiteId = siteUrl("/#website");

export function languageUrls(path: string) {
  const en = siteUrl(localize(path, "en"));
  return { en, de: siteUrl(localize(path, "de")), "x-default": en };
}

export function pageMetadata(
  path: string, title: string, description: string, locale = "en_GB",
): Metadata {
  const url = siteUrl(path);
  const image = siteUrl("/nexlytic-studio.jpg");
  const socialTitle = (path === "/" || path === "/de") ? title : title + " | Nexlytic";
  return {
    title: { absolute: socialTitle },
    description,
    alternates: { canonical: url, languages: languageUrls(path) },
    openGraph: {
      type: "website", siteName: "Nexlytic", locale, url, alternateLocale: locale.startsWith("de") ? "en_GB" : "de_DE",
      title: socialTitle, description,
      images: [{ url: image, width: 1200, height: 630, alt: "Nexlytic" }],
    },
    twitter: {
      card: "summary_large_image", title: socialTitle, description, images: [image],
    },
  };
}
