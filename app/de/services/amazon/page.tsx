import { AmazonPage, amazonMetadata } from "@/app/(en)/services/amazon/service";

export const metadata = amazonMetadata("agency", "de");

export default function Page() {
  return <AmazonPage kind="agency" lang="de" />;
}
