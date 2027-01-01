import { ImageResponse } from "next/og";
import { copy, slugs, type AmazonKind } from "@/app/(en)/services/amazon/content";
import { shareCard } from "../../card";

export const dynamic = "force-static";
export const dynamicParams = false;
const pages: AmazonKind[] = ["agency", ...slugs];

export function generateStaticParams() {
  return ["en", "de"].flatMap(lang => pages.map(slug => ({ lang, slug })));
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ lang: string; slug: string }> },
) {
  const { lang, slug } = await params;
  if ((lang !== "en" && lang !== "de") || !Object.hasOwn(copy, slug)) {
    return new Response(null, { status: 404 });
  }
  const key = slug as AmazonKind;
  const card = await shareCard(key, lang, pages.indexOf(key) + 1, copy[key][lang].headline);
  return new ImageResponse(card, { width: 1200, height: 630 });
}
