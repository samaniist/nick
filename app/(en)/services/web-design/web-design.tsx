import { localize, type Lang } from "@/lib/i18n";
import { ServiceData } from "@/app/structured-data";
import { pageMetadata } from "@/lib/site";
import Atelier from "./atelier";
import Performance from "./performance";
import Studio from "./studio";

const descriptionEn = "Custom web design and development in Munich. Explore Nexlytic’s work, compare website packages and request a quote for a responsive, search-friendly site.";

function content(lang: Lang) {
  const de = lang === "de";
  return {
    path: localize("/services/web-design", lang),
    name: de ? "Webdesign in München" : "Web design in Munich",
    title: de ? "Webdesign & Webentwicklung in München" : "Custom Web Design & Development in Munich",
    description: de ? "Webdesign aus München für responsive, suchmaschinenfreundliche Websites. Entdecken Sie unsere Projekte, vergleichen Sie Pakete und fragen Sie Ihr Angebot an." : descriptionEn,
  };
}

export function webDesignMetadata(lang: Lang) {
  const {path, title, description} = content(lang);
  return pageMetadata(path, title, description, lang === "de" ? "de_DE" : "en_GB");
}

export default function WebDesignPage({lang}: {lang: Lang}) {
  const {path, name, description} = content(lang);
  return <main id="top" tabIndex={-1}>
    <link rel="preload" as="image" href="/media/atelier/mobile.avif" media="(max-aspect-ratio: 1/1)" fetchPriority="high"/>
    <link rel="preload" as="image" href="/media/atelier/opening.webp" media="(aspect-ratio > 1/1)" fetchPriority="high"/>
    <Atelier lang={lang}/>
    <Performance lang={lang}/>
    <Studio lang={lang}/>
    <ServiceData path={path} name={name} description={description}/>
  </main>;
}
