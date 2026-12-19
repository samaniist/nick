import type { Metadata } from "next";

export const origin = "https://www.nexlytic.de";
export const siteUrl = (path: string) => new URL(path, origin).href;
export const organizationId = siteUrl("/#organization");
export const websiteId = siteUrl("/#website");

export function pageMetadata(
  path: string, title: string, description: string, locale = "en_US",
): Metadata {
  const url = siteUrl(path);
  const image = siteUrl("/nexlytic-studio.jpg");
  const socialTitle = path === "/" ? title : title + " | Nexlytic";
  return {
    title: { absolute: socialTitle },
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website", siteName: "Nexlytic", locale, url,
      title: socialTitle, description,
      images: [{ url: image, width: 1200, height: 630, alt: "Nexlytic" }],
    },
    twitter: {
      card: "summary_large_image", title: socialTitle, description, images: [image],
    },
  };
}
