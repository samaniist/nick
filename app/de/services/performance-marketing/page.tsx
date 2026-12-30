import PerformanceMarketingPage, { performanceMetadata } from "@/app/(en)/services/performance-marketing/performance-marketing";

export const metadata = performanceMetadata("de");

export default function Page() {
  return <PerformanceMarketingPage lang="de"/>;
}
