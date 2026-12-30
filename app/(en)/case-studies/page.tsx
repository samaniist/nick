import { pageMetadata } from "@/lib/site";
import Work from "./work";

export const metadata = pageMetadata(
  "/case-studies", "Web Design, SEO & Amazon Case Studies",
  "Explore Nexlytic’s work for dental practices, skincare brands and online retailers, including organic search data and an Amazon sales case study.",
);

export default function CaseStudiesPage() {
  return <Work />;
}
