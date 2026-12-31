import {staticSlugs} from "@/app/(en)/services/shopify/specialties/catalog";
import {Detail, detailMetadata, type PageProps} from "@/app/(en)/services/shopify/specialties/detail";

export const dynamicParams = false;
export function generateStaticParams() { return staticSlugs(); }
export async function generateMetadata({params}: PageProps) {
  return detailMetadata((await params).slug, "de");
}
export default async function Page({params}: PageProps) {
  return <Detail slug={(await params).slug} lang="de"/>;
}
