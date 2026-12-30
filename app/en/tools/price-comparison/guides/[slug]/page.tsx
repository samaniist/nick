import { GuideArticle, guideMetadata, guideParams, type GuideProps } from "@/app/tools/preisvergleich/ratgeber/article";

export const dynamicParams = false;
export function generateStaticParams() {
  return guideParams("en");
}

export async function generateMetadata({ params }: GuideProps) {
  return guideMetadata((await params).slug, "en");
}

export default async function GuidePage({ params }: GuideProps) {
  return <GuideArticle slug={(await params).slug} lang="en" />;
}
