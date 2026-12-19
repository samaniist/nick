import { ServiceData } from "@/app/structured-data";
import { pageMetadata } from "@/lib/site";
import Atelier from "./atelier";
import Performance from "./performance";
import Studio from "./studio";

const path = "/services/web-design";
const description = "Custom web design and development in Munich. Explore Nexlytic’s work, compare website packages and request a quote for a responsive, search-friendly site.";

export const metadata = pageMetadata(path, "Custom Web Design & Development in Munich", description);

export default function WebDesignPage() {
  return <main id="top" tabIndex={-1}>
    <link rel="preload" as="image" href="/media/atelier/mobile.avif" media="(max-aspect-ratio: 1/1)" fetchPriority="high"/>
    <link rel="preload" as="image" href="/media/atelier/opening.webp" media="(aspect-ratio > 1/1)" fetchPriority="high"/>
    <Atelier />
    <Performance />
    <Studio />
    <ServiceData path={path} name="Web design in Munich" description={description}/>
  </main>;
}
