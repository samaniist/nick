import { pageMetadata } from "@/lib/site";
import Work from "@/app/(en)/case-studies/work";

export const metadata = pageMetadata(
  "/de/case-studies", "Referenzen für Webdesign, SEO und Amazon",
  "Entdecken Sie unsere Projekte für Zahnarztpraxen, Kosmetikmarken und Onlinehändler mit Einblicken in die organische Suche und den Verkauf auf Amazon.", "de_DE",
);

export default function CaseStudiesPage() {
  return <Work lang="de" />;
}
