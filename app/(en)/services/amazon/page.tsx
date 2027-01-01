import { AmazonPage, amazonMetadata } from "@/app/(en)/services/amazon/service";

export const metadata = amazonMetadata("agency", "en");

export default function Page() {
  return <AmazonPage kind="agency" lang="en" />;
}
