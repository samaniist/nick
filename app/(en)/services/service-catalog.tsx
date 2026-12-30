import Image from "next/image";
import { ArrowUpRight } from "@/components/icons";
import Badge from "./badge";
import s from "./catalog.module.css";

import Link from "next/link";
import { categories } from "./categories";

const related: Partial<Record<string, [string, string]>> = {
  "Brand strategy & identity": ["/services/web-design", "Custom web design in Munich"],
  "UI & UX design": ["/services/development", "Web development"],
  "Interactive storytelling": ["/case-studies#samaniist", "See Samaniist"],
  "Creative web development": ["/case-studies#mag", "See the MAG concept"],
  "API & system integration": ["/services/ai-automation", "CRM automation"],
  "Lead generation & booking": ["/services/marketing-growth", "SEO and lead generation"],
  "SEO & local search": ["/case-studies#veenendaal", "Dental search data"],
  "Google & Meta Ads": ["/services/performance-marketing", "Performance marketing"],
  "Amazon": ["/case-studies#selected-work", "Amazon case study"],
  "Design partner": ["/services/web-design", "Web design services"],
  "Development partner": ["/services/development", "Development services"],
};

export function Chapter({index, full = false}: {index: number; full?: boolean}) {
  const {slug, title, intro, items, overview, sectionTitle, heading} = categories[index];
  return <section id={slug} className={s.chapter}>
    <div className={s.sticky}>
      <p className={s.tag}>0{index+1} / Nexlytic services</p>
      <h2>{full ? sectionTitle : title}</h2>
      <p className={s.body}>{full ? overview : intro}</p>
      {!full && <Link className={s.explore} href={`/services/${slug}`}>Explore {heading} <ArrowUpRight/></Link>}
      {slug === "e-commerce" && <Link className={s.toolLink} href="/tools/preisvergleich" hrefLang="de">
        Free supplier price checker (DE) <ArrowUpRight/>
      </Link>}
      <svg className={s.orbit} viewBox="-180 -105 360 210" aria-hidden="true">
        {Array.from({length:36}, (_,i)=><ellipse key={i} rx={82-index*6} ry={35+index*9}
          transform={`translate(${(i-17.5)*5} 0) rotate(${i*(4+index)})`} />)}
      </svg>
    </div>
    <div>{items.map(([name, copy, custom],i)=>
      <details id={name === "Amazon" ? "amazon" : name === "Conversion optimisation" ? "conversion" : undefined} key={name} open={full || i===0}>
        <summary><small>0{i+1}</small>{name}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12h20M12 2v20"/></svg></summary>
        <p>{custom && <strong className={s.custom}>By enquiry</strong>}{copy}</p>
        {related[name] ? (
          <Link href={related[name][0]}>{related[name][1]} <ArrowUpRight/></Link>
        ) : (
          <a href="#contact">{custom ? "Check feasibility" : "Discuss a project"} <ArrowUpRight/></a>
        )}
      </details>)}</div>
  </section>
}

export default function ServiceCatalog(){
  return <div id="what-we-do" className={s.catalog}>
    <nav aria-label="Services">{categories.map(({slug,short})=><a key={slug} href={`#${slug}`}>{short}</a>)}</nav>
    <div id="it-digital">
      {categories.slice(0,-1).map(({slug},index)=><Chapter key={slug} index={index}/>)}
    </div>
    <section className={s.partner} id="white-label">
      <div>
        <p className={s.tag}>06 / White-label for agencies</p>
        <h2>Your name.<br/>Our team.</h2>
        <p className={s.body}>Keep the client relationship. Our Munich studio works behind the scenes on design, development and campaigns for agencies worldwide.</p>
        <ol>
          <li>Share the brief and your brand guidelines.</li>
          <li>Agree on a single project or ongoing capacity.</li>
          <li>Review the work and deliver it under your name.</li>
        </ol>
        <p className={s.body}>{categories[5].items.map(([name])=>name).join(" · ")}</p>
        <Link className={s.cta} href="/services/white-label">Explore white-label services <ArrowUpRight/></Link>
        <a className={s.direct} href="mailto:hello@nexlytic.de?subject=White-label%20partnership">Talk partnerships <ArrowUpRight/></a>
      </div>
      <Badge/>
    </section>
    <section id="projects" className={s.work}>
      <p className={s.tag}>07 / Selected projects</p>
      <h2>In practice.</h2>
      <div className={s.grid}>
        {[["MAG","mag","/mag","Renovation · Concept"],["Onelogy","onelogy","https://onelogy.com","Skincare · E-commerce"]].map(([title,file,url,category])=>
          <a key={file} href={url}>
            <div><Image src={`/case-studies/${file}-home.png`} alt={file === "mag" ? "MAG Rénovation landing page concept" : "Onelogy skincare storefront"} fill sizes="(max-width: 760px) 90vw, 44vw"/></div>
            <strong>{title} <ArrowUpRight/></strong>{category}
          </a>)}
      </div>
      <a className={s.cta} href="/case-studies">View case studies <ArrowUpRight/></a>
    </section>
  </div>
}
