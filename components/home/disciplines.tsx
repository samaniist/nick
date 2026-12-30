import { localize, type Lang } from "@/lib/i18n";
import Link from "next/link";
import type { CSSProperties, RefObject } from "react";
import { ArrowUpRight } from "../icons";
import "./disciplines.css";

const services = [
  ["Creative", "creative-design", "Brand identity, art direction and motion that make your work recognisable.", "#ff4935", "#180605", "17"],
  ["Development", "development", "Custom websites and applications, from the first interaction to the systems behind it.", "#86ceff", "#04101c", "11.8"],
  ["AI & automation", "ai-automation", "Connect your tools and turn repeat enquiries into scheduled follow-ups.", "#d3adff", "#11071c", "9.2"],
  ["Marketing", "marketing-growth", "Bring the right people to your site through search, advertising and conversion testing.", "#ff8c38", "#190c06", "14"],
  ["E-commerce", "e-commerce", "Design the product page, build the store and simplify the path to checkout.", "#c7f658", "#0b1203", "12"],
  ["White label", "white-label", "Our designers and developers work behind the scenes. Your agency delivers under its own name.", "#24231f", "#f2f1eb", "13"],
];

const german:Record<string,[string,string,string]> = {
  "creative-design":["Design","Wir entwickeln Marken, die man an ihren Farben, Bildern und Bewegungen erkennt.","19"],
  development:["Entwicklung","Wir bauen Websites und Anwendungen und verbinden sie mit Ihren Systemen.","12"],
  "ai-automation":["KI & Prozesse","Wir verbinden Ihre Tools und planen die nächsten Schritte nach einer Anfrage automatisch.","10.8"],
  "marketing-growth":["Marketing","Mit SEO, Anzeigen und Tests erreichen Sie Menschen, die nach Ihrem Angebot suchen.","14"],
  "e-commerce":["E-Commerce","Wir gestalten Produktseiten, bauen Ihren Shop und vereinfachen den Weg zur Kasse.","12"],
  "white-label":["White Label","Unser Team gestaltet und entwickelt im Hintergrund. Ihre Agentur liefert unter eigenem Namen.","13"],
};

export default function Disciplines({sectionRef,lang="en"}: {sectionRef: RefObject<HTMLElement|null>;lang?:Lang}) {
  const de = lang === "de";
  return <section id="capabilities" ref={sectionRef} className="disciplines" aria-labelledby="disciplines-title" tabIndex={-1}>
    <h2 id="disciplines-title">{de ? "Was wir" : "What"}<br/>{de ? "tun" : "we do"}<span>.</span></h2>
    {services.map(([enTitle,slug,enCopy,ink,paper,enSize],i)=>{
      const [title,copy,size] = de ? german[slug] : [enTitle,enCopy,enSize];
      return (
      <article key={slug} style={{"--art":`url(/media/disciplines/${i}.webp)`, "--ink":ink, "--paper":paper, "--size":size+"vw"} as CSSProperties}>
        <div className="dc-picture" aria-hidden="true"/>
        <div className="dc-index"><span>0{i+1} / 06</span><i/>{de ? "Nexlytic Leistungen" : "Nexlytic services"}</div>
        <h3>{title}<span aria-hidden="true">{title}</span></h3>
        <div className="dc-description">
          <p>{copy}</p>
          <Link href={localize(`/services/${slug}`,lang)}>{de ? "Mehr erfahren" : "Explore " + title.toLowerCase().replace("ai &","AI &")} <ArrowUpRight/></Link>
        </div>
      </article>
    )})}
  </section>;
}
