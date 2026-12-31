import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "@/components/icons";
import { localize, type Lang } from "@/lib/i18n";
import Badge from "./badge";
import s from "./catalog.module.css";
import { getCategories } from "./categories";

// Keep fragment ids independent of the display language. A service with its
// own page goes there directly, otherwise the index opens its full chapter.
const specialists: Partial<Record<string,string>> = {
  ux: "web-design", seo: "seo", ads: "performance-marketing", amazon: "amazon",
};

const related: Partial<Record<string, [path:string, en:string, de:string]>> = {
  identity: ["/case-studies#samaniist", "See the Samaniist identity", "Markenauftritt von Samaniist"],
  ux: ["/services/web-design", "Custom web design", "Individuelles Webdesign"],
  motion: ["/services/development#creative-development", "Interactive development", "Interaktive Entwicklung"],
  "creative-development": ["/case-studies#mag", "See the MAG concept", "MAG-Konzept ansehen"],
  wordpress: ["/services/seo", "SEO for a relaunch", "SEO beim Relaunch"],
  integrations: ["/services/ai-automation#crm", "CRM automation", "CRM automatisieren"],
  booking: ["/services/marketing-growth#conversion", "Conversion optimisation", "Conversion-Optimierung"],
  seo: ["/services/seo", "SEO audits and local search", "SEO-Audits und lokale Suche"],
  ads: ["/services/performance-marketing", "Performance marketing", "Performance-Marketing"],
  tracking: ["/case-studies#veenendaal", "Dental practice search data", "Suchdaten der Zahnarztpraxis"],
  shopify: ["/tools/preisvergleich/ratgeber/shopify-preise-automatisch-aktualisieren", "Updating Shopify prices", "Shopify-Preise aktualisieren"],
  amazon: ["/services/amazon", "Amazon listings and PPC", "Amazon-Listings und PPC"],
  woocommerce: ["/tools/preisvergleich/ratgeber/woocommerce-preise-aktualisieren", "Updating WooCommerce prices", "WooCommerce-Preise aktualisieren"],
  marketplaces: ["/case-studies#selected-work", "Amazon case study", "Amazon-Fallstudie"],
  "design-partner": ["/services/web-design", "Web design services", "Webdesign"],
  "development-partner": ["/services/development", "Development services", "Webentwicklung"],
};

export function Chapter({index, full = false, lang}: {index: number; full?: boolean; lang: Lang}) {
  const de = lang === "de";
  const {slug, title, intro, items, overview, sectionTitle, heading} = getCategories(lang)[index];
  return <section id={slug} className={s.chapter}>
    <div className={s.sticky}>
      <p className={s.tag}>0{index+1} / {de ? "Nexlytic Leistungen" : "Nexlytic services"}</p>
      <h2>{full ? sectionTitle : title}</h2>
      <p className={s.body}>{full ? overview : intro}</p>
      {!full && <Link className={s.explore} href={localize(`/services/${slug}`,lang)}>{de ? "Mehr über" : "Explore"} {heading} <ArrowUpRight/></Link>}
      {slug === "e-commerce" && <Link className={s.toolLink} href={localize("/tools/preisvergleich",lang)} hrefLang={lang}>
        {de ? "Lieferantenpreise kostenlos vergleichen" : "Free supplier price checker"} <ArrowUpRight/>
      </Link>}
      <svg className={s.orbit} viewBox="-180 -105 360 210" aria-hidden="true">
        {Array.from({length:36}, (_,i)=><ellipse key={i} rx={82-index*6} ry={35+index*9}
          transform={`translate(${(i-17.5)*5} 0) rotate(${i*(4+index)})`} />)}
      </svg>
    </div>
    {!full ? <ul className={s.directory}>
      {items.map(([key, name], i) => {
        const specialist = specialists[key];
        const destination = specialist ? `/services/${specialist}` : `/services/${slug}#${key}`;
        return <li id={key} key={key}>
          <Link href={localize(destination, lang)}>
            <small>0{i+1}</small><span>{name}</span><ArrowUpRight/>
          </Link>
        </li>;
      })}
    </ul> : <div>{items.map(([key, name, copy, custom],i)=>{
      const link = related[key];
      return <details id={key} key={key} open>
        <summary><small>0{i+1}</small>{name}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12h20M12 2v20"/></svg></summary>
        <p>{custom && <strong className={s.custom}>{de ? "Auf Anfrage" : "By enquiry"}</strong>}{copy}</p>
        {link ? (
          <Link href={localize(link[0],lang)}>{link[de ? 2 : 1]} <ArrowUpRight/></Link>
        ) : (
          <a href="#contact">{custom ? (de ? "Machbarkeit klären" : "Check feasibility") : (de ? "Projekt besprechen" : "Discuss a project")} <ArrowUpRight/></a>
        )}
      </details>;
    })}</div>}
  </section>
}

export default function ServiceCatalog({lang}: {lang: Lang}){
  const de = lang === "de";
  const list = getCategories(lang);
  return <div id="what-we-do" className={s.catalog}>
    <nav aria-label={de ? "Leistungen" : "Services"}>{list.map(({slug,short})=><a key={slug} href={`#${slug}`}>{short}</a>)}</nav>
    <div id="it-digital">
      {list.slice(0,-1).map(({slug},index)=><Chapter key={slug} index={index} lang={lang}/>)}
    </div>
    <section className={s.partner} id="white-label">
      <div>
        <p className={s.tag}>06 / {de ? "White Label für Agenturen" : "White-label for agencies"}</p>
        <h2>{de ? <>Ihr Name.<br/>Unser Team.</> : <>Your name.<br/>Our team.</>}</h2>
        <p className={s.body}>{de ? "Sie bleiben der Ansprechpartner für Ihre Kunden. Unser Münchner Studio arbeitet im Hintergrund für Agenturen weltweit an Design, Entwicklung und Kampagnen." : "Keep the client relationship. Our Munich studio works behind the scenes on design, development and campaigns for agencies worldwide."}</p>
        <ol>
          <li>{de ? "Sie schicken uns Briefing und Markenrichtlinien." : "Share the brief and your brand guidelines."}</li>
          <li>{de ? "Wir planen ein einzelnes Projekt oder eine laufende Zusammenarbeit." : "Agree on a single project or ongoing capacity."}</li>
          <li>{de ? "Sie prüfen das Ergebnis und präsentieren es unter Ihrem Namen." : "Review the work and deliver it under your name."}</li>
        </ol>
        <ul className={s.partners}>
          {list[5].items.map(([key,name]) => <li key={key} id={key}>
            <Link href={localize(`/services/white-label#${key}`,lang)}>{name}</Link>
          </li>)}
        </ul>
        <Link className={s.cta} href={localize("/services/white-label",lang)}>{de ? "White-Label-Angebot ansehen" : "Explore white-label services"} <ArrowUpRight/></Link>
        <a className={s.direct} href={de ? "mailto:hello@nexlytic.de?subject=White-Label-Partnerschaft" : "mailto:hello@nexlytic.de?subject=White-label%20partnership"}>{de ? "Partnerschaft anfragen" : "Talk partnerships"} <ArrowUpRight/></a>
      </div>
      <Badge lang={lang}/>
    </section>
    <section id="projects" className={s.work}>
      <p className={s.tag}>07 / {de ? "Ausgewählte Projekte" : "Selected projects"}</p>
      <h2>{de ? "Aus der Praxis." : "In practice."}</h2>
      <div className={s.grid}>
        {[
          ["MAG","mag","/mag",de ? "Renovierung · Konzept" : "Renovation · Concept",de ? "Entwurf der Landingpage für MAG Rénovation" : "MAG Rénovation landing page concept"],
          ["Onelogy","onelogy","https://onelogy.com",de ? "Hautpflege · E-Commerce" : "Skincare · E-commerce",de ? "Onlineshop für Hautpflege von Onelogy" : "Onelogy skincare storefront"],
        ].map(([title,file,url,category,alt])=>
          <a key={file} href={url}>
            <div><Image src={`/case-studies/${file}-home.png`} alt={alt} fill sizes="(max-width: 760px) 90vw, 44vw"/></div>
            <strong>{title} <ArrowUpRight/></strong>{category}
          </a>)}
      </div>
      <Link className={s.cta} href={localize("/case-studies",lang)}>{de ? "Alle Referenzen" : "View case studies"} <ArrowUpRight/></Link>
    </section>
  </div>
}
