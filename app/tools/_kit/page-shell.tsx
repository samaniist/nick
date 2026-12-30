import { localize, type Lang } from "@/lib/i18n";
import { Header, Footer } from "./navigation";
import { ArrowUp, ArrowUpRight } from "@/components/icons";
import { JsonLd } from "@/app/structured-data";
import { organizationId, pageMetadata, siteUrl, websiteId } from "@/lib/site";
import Contact from "../preisvergleich/contact";
import s from "../preisvergleich/preis.module.css";
import { getTools, copy, englishCopy, type Kind } from "./catalog";
import Related from "./related";
import Start from "./start";
import k from "./tools.module.css";

export function toolMetadata(kind: Kind, lang:Lang="de") {
  const en = lang==="en";
  const tools = getTools(lang);
  const {title,description} = (en ? englishCopy : copy)[kind];
  const base = pageMetadata(tools[kind].path, title, description, en ? "en_GB" : "de_DE");
  const url = siteUrl(en ? "/nexlytic-studio.jpg" : "/services/"+kind+"-vorschau.jpg");
  return {
    ...base,
    openGraph:{...base.openGraph,images:[{url,width:1200,height:630,alt:tools[kind].name+(en ? " by Nexlytic" : " von Nexlytic")}]},
    twitter:{...base.twitter,images:[url]},
  };
}

export default function ToolPage({kind,lang="de"}:{kind:Kind;lang?:Lang}) {
  const en = lang==="en";
  const tools = getTools(lang);
  const {name,path} = tools[kind];
  const url = siteUrl(path);
  const {hero,intro,button,heading,story,steps,faq,contact,pitch,description,title} = (en ? englishCopy : copy)[kind];
  return <div id="top" className={s.page}>
    <Header lang={lang} tool={kind}/>
    <main>
      <Start {...{lang,kind,name,hero,intro,button}}/>
      <section id="anleitung" className={s.guide}>
        <div>
          <p className={s.tag}>02 / {en ? "How it works" : "Anleitung"}</p>
          <h2 className={k.heading}>{heading.map((text,i)=><span key={text}>{i>0 && <> <br/></>}{text}</span>)}</h2>
          <p className={s.explain}>{story}</p>
          <a className={s.under} href="#rechner">{en ? "Try it yourself" : "Selbst ausprobieren"} <ArrowUp className="size-4"/></a>
        </div>
        <ol>{steps.map(([label,body])=><li key={label}><h3>{label}</h3><p>{body}</p></li>)}</ol>
      </section>
      <section id="faq" className={s.faq}>
        <div><p className={s.tag}>03 / FAQ</p><h2>{en ? <>Common <br/>questions.</> : <>Häufige <br/>Fragen.</>}</h2></div>
        <div>{faq.map(([q,a])=><details key={q}>
          <summary>{q}<span aria-hidden="true"/></summary><p>{a}</p>
        </details>)}</div>
      </section>
      <Related current={kind} lang={lang}/>
      <section className={s.contact} id="kontakt">
        <div>
          <p className={s.tag}>05 / Nexlytic · {en ? "Munich" : "München"}</p>
          <h2 className={k.heading}>{contact[0]} <br/><em>{contact[1]}</em></h2>
          <p className={s.explain}>{pitch}</p>
          <a className={s.under} href="mailto:hello@nexlytic.de">hello@nexlytic.de <ArrowUpRight/></a>
        </div>
        <Contact tool={kind} lang={lang}/>
      </section>
    </main>
    <Footer lang={lang}/>
    <JsonLd data={{"@context":"https://schema.org","@graph":[
      {"@type":"WebPage","@id":url,url,name:title,description,inLanguage:en ? "en-GB" : "de-DE",isPartOf:{"@id":websiteId},
        mainEntity:{"@id":url+"#rechner"},breadcrumb:{"@id":url+"#pfad"}},
      {"@type":"WebApplication","@id":url+"#rechner",url,name:"Nexlytic "+name,description,inLanguage:en ? "en-GB" : "de-DE",
        applicationCategory:"BusinessApplication",operatingSystem:"Web",browserRequirements:"JavaScript",
        offers:{"@type":"Offer",price:0,priceCurrency:"EUR"},publisher:{"@id":organizationId},isAccessibleForFree:true,
        image:siteUrl(en ? "/nexlytic-studio.jpg" : "/services/"+kind+"-vorschau.jpg"),featureList:steps.map(([label])=>label)},
      {"@type":"BreadcrumbList","@id":url+"#pfad",itemListElement:[["Nexlytic","/"],["E-Commerce","/services/e-commerce"],[name,path]]
        .map(([label,href],i)=>({"@type":"ListItem",position:i+1,name:label,item:siteUrl(localize(href,lang))}))},
    ]}}/>
  </div>;
}
