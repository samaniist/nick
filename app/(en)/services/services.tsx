import type { Lang } from "@/lib/i18n";
import ServicesHero from "./services-hero";
import ServicesFooter from "./services-footer";
import ServiceCatalog from "./service-catalog";

export default function Services({lang}: {lang: Lang}) {
  return (
    <main id="top" className="bg-white font-sans">
      <ServicesHero lang={lang}/>
      <ServiceCatalog lang={lang}/>
      <ServicesFooter lang={lang}/>
    </main>
  );
}
