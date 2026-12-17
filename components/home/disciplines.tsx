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

export default function Disciplines({sectionRef}: {sectionRef: RefObject<HTMLElement|null>}) {
  return <section id="capabilities" ref={sectionRef} className="disciplines" aria-labelledby="disciplines-title" tabIndex={-1}>
    <h2 id="disciplines-title">What<br/>we do<span>.</span></h2>
    {services.map(([title,slug,copy,ink,paper,size],i)=>
      <article key={slug} style={{"--art":`url(/media/disciplines/${i}.webp)`, "--ink":ink, "--paper":paper, "--size":size+"vw"} as CSSProperties}>
        <div className="dc-picture" aria-hidden="true"/>
        <div className="dc-index"><span>0{i+1} / 06</span><i/>Nexlytic services</div>
        <h3>{title}<span aria-hidden="true">{title}</span></h3>
        <div className="dc-description">
          <p>{copy}</p>
          <Link href={`/services/${slug}`}>Explore {title.toLowerCase().replace("ai &","AI &")} <ArrowUpRight/></Link>
        </div>
      </article>
    )}
  </section>;
}
