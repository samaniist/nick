import { ImageResponse } from "next/og";
import { slugs, type Specialty } from "@/app/(en)/services/shopify/specialties/catalog";
import { buildCopy } from "@/app/(en)/services/shopify/specialties/build-copy";
import { growthCopy } from "@/app/(en)/services/shopify/specialties/growth-copy";
import { shareCard } from "../../card";

const copy = { ...buildCopy, ...growthCopy };

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return ["en", "de"].flatMap(lang => slugs.map(slug => ({ lang, slug })));
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ lang: string; slug: string }> },
) {
  const { lang, slug } = await params;
  if ((lang !== "en" && lang !== "de") || !Object.hasOwn(copy, slug)) {
    return new Response(null, { status: 404 });
  }
  const key = slug as Specialty;
  const number = slugs.indexOf(key) + 1;
  const card = await shareCard(key, lang, number, copy[key][lang].headline);
  return new ImageResponse(card, { width: 1200, height: 630 });
}
