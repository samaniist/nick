import PerformanceMarketingPage, { performanceMetadata } from "@/app/(en)/services/performance-marketing/performance-marketing";

export const metadata = performanceMetadata("en");

export default function Page() {
  return <PerformanceMarketingPage lang="en"/>;
}
