import { pageMetadata } from "@/lib/site";
import Services from "./services";

export const metadata = pageMetadata(
  "/services", "Web Design, Development & Marketing Services",
  "Explore web design, development, AI automation, SEO, paid media and e-commerce services from Munich. Choose a project or a white-label partnership.",
);

export default function ServicesPage() {
  return <Services lang="en"/>;
}
