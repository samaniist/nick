import { notFound } from "next/navigation";
import { AmazonPage, amazonMetadata } from "@/app/(en)/services/amazon/service";
import { slugs } from "@/app/(en)/services/amazon/content";

export const dynamicParams = false;
export function generateStaticParams() {
  return slugs.map(slug => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };
async function getKind({ params }: Props) {
  const { slug } = await params;
  return slugs.find(item => item === slug) ?? notFound();
}

export async function generateMetadata(props: Props) {
  return amazonMetadata(await getKind(props), "en");
}

export default async function Page(props: Props) {
  return <AmazonPage kind={await getKind(props)} lang="en" />;
}
