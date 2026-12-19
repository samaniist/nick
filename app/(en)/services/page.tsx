import { pageMetadata } from "@/lib/site";
import ServicesHero from "./services-hero";

import ServicesFooter from "./services-footer";
import ServiceCatalog from "./service-catalog";

export const metadata = pageMetadata(
  "/services", "Web Design, Development & Marketing Services",
  "Explore web design, development, AI automation, SEO, paid media and e-commerce services from Munich. Choose a project or a white-label partnership.",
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
