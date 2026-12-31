import Services from "@/app/(en)/services/services";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "/de/services", "Leistungen unserer Digitalagentur in München",
  "Webdesign, Entwicklung, SEO, Anzeigen, Onlineshops, Amazon und Automatisierung. Vergleichen Sie Leistungen und White-Label-Angebote von Nexlytic.",
  "de_DE",
);

export default function ServicesPage() {
  return <Services lang="de"/>;
}
