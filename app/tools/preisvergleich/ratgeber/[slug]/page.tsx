import { GuideArticle, guideMetadata, guideParams, type GuideProps } from "../article";

export const dynamicParams = false;
export function generateStaticParams() {
  return guideParams("de");
}

export async function generateMetadata({ params }: GuideProps) {
  return guideMetadata((await params).slug, "de");
}

export default async function GuidePage({ params }: GuideProps) {
  return <GuideArticle slug={(await params).slug} lang="de" />;
}
