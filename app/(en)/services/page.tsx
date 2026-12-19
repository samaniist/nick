import { pageMetadata } from "@/lib/site";
import ServicesHero from "./services-hero";

import ServicesFooter from "./services-footer";
import ServiceCatalog from "./service-catalog";

export const metadata = pageMetadata(
  "/services", "Creative Web Design, AI Automation & Growth in Munich",
  "Munich-based studio for motion design, web development, AI automation, SEO, paid ads and e-commerce. Work directly with Nexlytic or bring us in as your white-label agency partner.",
);

export default function ServicesPage() {
  return (
    <main id="top" className="bg-white font-sans">
      <ServicesHero />
      <ServiceCatalog />

      <ServicesFooter />
    </main>
  );
}
