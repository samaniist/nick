import type { Metadata } from "next";
import ServicesHero from "./services-hero";

import ServicesFooter from "./services-footer";
import ServiceCatalog from "./service-catalog";

export const metadata: Metadata = {
  title: "Creative Web Design, AI Automation & Growth in Munich",
  description:
    "Munich-based studio for motion design, web development, AI automation, SEO, paid ads and e-commerce. Work directly with Nexlytic or bring us in as your white-label agency partner.",
  alternates: { canonical: "https://www.nexlytic.de/services" },
  openGraph: {
    title: "Services | Nexlytic",
    description: "Creative design, development, AI automation, marketing, e-commerce and white-label partnerships.",
    url: "https://www.nexlytic.de/services",
  },
};

export default function ServicesPage() {
  return (
    <main id="top" className="bg-white font-sans">
      <ServicesHero />
      <ServiceCatalog />

      <ServicesFooter />
    </main>
  );
}
