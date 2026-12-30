import Services from "@/app/(en)/services/services";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "/de/services", "Webdesign, Entwicklung und Marketing in München",
  "Entdecken Sie Webdesign, Entwicklung, KI, SEO, Anzeigen und E-Commerce von Nexlytic aus München. Wir betreuen eigene Projekte und arbeiten für Agenturen im White Label.",
  "de_DE",
);

export default function ServicesPage() {
  return <Services lang="de"/>;
}
