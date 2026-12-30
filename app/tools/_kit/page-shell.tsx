import Image from "next/image";
import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "@/components/icons";
import { JsonLd } from "@/app/structured-data";
import { organizationId, pageMetadata, siteUrl, websiteId } from "@/lib/site";
import Contact from "../preisvergleich/contact";
import s from "../preisvergleich/preis.module.css";
import { tools, copy, type Kind } from "./catalog";
import Related from "./related";
import Start from "./start";
import k from "./tools.module.css";

export function toolMetadata(kind: Kind) {
  const {title,description} = copy[kind];
  const base = pageMetadata(tools[kind].path, title, description, "de_DE");
  const url = siteUrl("/services/"+kind+"-vorschau.jpg");
  return {
    ...base,
    openGraph:{...base.openGraph,images:[{url,width:1200,height:630,alt:tools[kind].name+" von Nexlytic"}]},
    twitter:{...base.twitter,images:[url]},
  };
}

export default function ToolPage({kind}:{kind:Kind}) {
  const {name,path} = tools[kind];
  const url = siteUrl(path);
  const {hero,intro,button,heading,story,steps,faq,contact,pitch,description,title} = copy[kind];
  return <div id="top" className={s.page}>
    <a className={s.skip} href="#rechner">Direkt zum Tool</a>
    <header className={s.header}>
      <Link href="/" aria-label="Nexlytic Startseite"><Image src="/nexlytic.svg" alt="Nexlytic" width={148} height={33} priority/></Link>
      <nav aria-label="Hauptnavigation">
        <a href="#rechner">{kind==="duplikate" ? "Duplikate prüfen" : "Rechner"}</a>
        <a href="#anleitung">So geht’s</a>
        <a href="#faq">FAQ</a>
        <a href="#tools">Tools</a>
        <a className={s.contactLink} href="#kontakt">Kontakt <ArrowUpRight/></a>
      </nav>
    </header>
    <main>
      <Start {...{kind,name,hero,intro,button}}/>
      <section id="anleitung" className={s.guide}>
        <div>
          <p className={s.tag}>02 / Anleitung</p>
          <h2 className={k.heading}>{heading.map((text,i)=><span key={text}>{i>0 && <> <br/></>}{text}</span>)}</h2>
          <p className={s.explain}>{story}</p>
          <a className={s.under} href="#rechner">Selbst ausprobieren <ArrowUp className="size-4"/></a>
        </div>
        <ol>{steps.map(([label,body])=><li key={label}><h3>{label}</h3><p>{body}</p></li>)}</ol>
      </section>
      <section id="faq" className={s.faq}>
        <div><p className={s.tag}>03 / FAQ</p><h2>Häufige <br/>Fragen.</h2></div>
        <div>{faq.map(([q,a])=><details key={q}>
          <summary>{q}<span aria-hidden="true"/></summary><p>{a}</p>
        </details>)}</div>
      </section>
      <Related current={kind}/>
      <section className={s.contact} id="kontakt">
        <div>
          <p className={s.tag}>05 / Nexlytic · München</p>
          <h2 className={k.heading}>{contact[0]} <br/><em>{contact[1]}</em></h2>
          <p className={s.explain}>{pitch}</p>
          <a className={s.under} href="mailto:hello@nexlytic.de">hello@nexlytic.de <ArrowUpRight/></a>
        </div>
        <Contact topic={name}/>
      </section>
    </main>
    <footer className={s.footer}>
      <Link href="/" aria-label="Nexlytic Startseite"><Image src="/nexlytic.svg" alt="Nexlytic" width={144} height={32}/></Link>
      <nav aria-label="Weitere Seiten">
        <Link href="/services/e-commerce" hrefLang="en">E-Commerce</Link>
        <Link href="/impressum">Impressum</Link>
        <Link href="/datenschutz">Datenschutz</Link>
      </nav>
      <a href="#top" aria-label="Nach oben"><ArrowUp className="size-5"/></a>
    </footer>
    <JsonLd data={{"@context":"https://schema.org","@graph":[
      {"@type":"WebPage","@id":url,url,name:title,description,inLanguage:"de-DE",isPartOf:{"@id":websiteId},
        mainEntity:{"@id":url+"#rechner"},breadcrumb:{"@id":url+"#pfad"}},
      {"@type":"WebApplication","@id":url+"#rechner",url,name:"Nexlytic "+name,description,inLanguage:"de-DE",
        applicationCategory:"BusinessApplication",operatingSystem:"Web",browserRequirements:"JavaScript",
        offers:{"@type":"Offer",price:0,priceCurrency:"EUR"},publisher:{"@id":organizationId},isAccessibleForFree:true,
        image:siteUrl("/services/"+kind+"-vorschau.jpg"),featureList:steps.map(([label])=>label)},
      {"@type":"BreadcrumbList","@id":url+"#pfad",itemListElement:[["Nexlytic","/"],["E-Commerce","/services/e-commerce"],[name,path]]
        .map(([label,href],i)=>({"@type":"ListItem",position:i+1,name:label,item:siteUrl(href)}))},
    ]}}/>
  </div>;
}
