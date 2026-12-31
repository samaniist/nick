import { pageMetadata } from "@/lib/site";
import Services from "./services";

export const metadata = pageMetadata(
  "/services", "Digital Agency Services in Munich",
  "Compare Nexlytic’s services for web design, development, SEO, paid ads, online shops, Amazon and automation. Explore project scopes and white-label options.",
);

export default function ServicesPage() {
  return <Services lang="en"/>;
}
