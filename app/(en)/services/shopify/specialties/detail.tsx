import Image from "next/image";
import Link from "next/link";
import {notFound} from "next/navigation";
import {ArrowDown, ArrowLeft, ArrowUpRight, ArrowUp} from "@/components/icons";
import LanguageSwitch from "@/components/language-switch";
import {ServiceData} from "@/app/structured-data";
import {localize, type Lang} from "@/lib/i18n";
import {pageMetadata, siteUrl} from "@/lib/site";
import ObjectViewer from "../object-viewer";
import ReviewForm from "../review-form";
import {services as topics} from "../inquiry-types";
import BuildPrices from "../build-prices";
import AuditOffers from "../audit-offers";
import ServiceRates from "../service-rates";
import s from "../store.module.css";
import d from "./detail.module.css";
import Directory from "./directory";
import {slugs, type Specialty, hub, specialties, specialtyPath} from "./catalog";
import {buildCopy} from "./build-copy";
import {growthCopy} from "./growth-copy";
import BuildDemo from "./build-demo";
import GrowthDemo from "./growth-demo";
import type {DetailCopy} from "./types";

export type PageProps = {params: Promise<{slug:string}>};
const content={...buildCopy,...growthCopy} satisfies Record<Specialty, Record<Lang,DetailCopy>>;

function isSpecialty(key:string):key is Specialty {
  return Object.hasOwn(specialties,key);
}
export function detailMetadata(slug:string,lang:Lang) {
  if(!isSpecialty(slug))notFound();
  const copy=content[slug][lang];
  const base=pageMetadata(localize(specialtyPath(slug),lang),copy.title,copy.description,lang==="de"?"de_DE":"en_GB");
  const image={url:siteUrl("/shopify-social/"+lang+"/"+slug),width:1200,height:630,alt:copy.headline.join(" ")+" | Nexlytic"};
  return {...base,openGraph:{...base.openGraph,images:[image]},twitter:{...base.twitter,images:[image]}};
}

export function Detail({slug,lang}:{slug:string;lang:Lang}) {
  if(!isSpecialty(slug))notFound();
  const de=lang==="de", l=(path:string)=>localize(path,lang);
  const c=(en:string,ger:string)=>de?ger:en;
  const copy:DetailCopy=content[slug][lang], spec=specialties[slug];
  const [url,enText,deText]=spec.resource;
  const number=slugs.indexOf(slug)+1;
  const heading=copy.headline;
  const fromHub=l(hub);
  return <div id="top" className={s.root} lang={lang}>
    <header className={s.header}>
      <Link href={l("/")} aria-label={c("Nexlytic home","Nexlytic Startseite")}><Image priority src="/nexlytic.svg" alt="Nexlytic" width={147} height={33}/></Link>
      <nav aria-label={c("Main navigation","Hauptnavigation")}>
        <Link href={fromHub}>Shopify</Link>
        <a href="#pricing">{c("Pricing","Preise")}</a>
        <a href="#faq">FAQ</a>
        <a href="#contact">{c("Contact","Kontakt")} <ArrowUpRight/></a>
      </nav>
      <LanguageSwitch/>
    </header>
    <main>
      <section className={s.hero+" "+d.hero}>
        <div className={s.lead}>
          <div className={s.eyebrow+" "+d.parent}>
            <Link href={fromHub}><ArrowLeft/>{c("Shopify services","Shopify-Leistungen")}</Link>
            <span>0{number} / 07</span>
          </div>
          <h1>{heading[0]}{" "}<em>{heading[1]}</em></h1>
          <p>{copy.intro}</p>
          <div className={s.actions}>
            <a className={s.cta} href="#contact">{c("Request a quote","Angebot anfragen")} <ArrowUpRight/></a>
            <a href="#pricing" className={s.lineLink}>{c("View pricing","Preise ansehen")} <ArrowDown/></a>
          </div>
        </div>
        <ObjectViewer key={slug} specialty={slug} lang={lang}/>
      </section>

      <section className={s.split+" "+s.match+" "+d.scope} id="scope">
        <div>
          <p className={s.eyebrow}>01 / {c("Scope","Leistungsumfang")}</p>
          <h2>{copy.scopeTitle}</h2>
          <a className={s.lineLink} href="#example">{c("Try the example","Demo testen")} <ArrowDown/></a>
        </div>
        <div className={d.deliverables}>{copy.scope.map(([name,body],i)=>
          <article key={name}>
            <small aria-hidden="true">0{i+1}</small>
            <div><h3>{name}</h3><p className={s.body}>{body}</p></div>
          </article>)}</div>
      </section>

      <section className={s.split+" "+d.example} id="example">
        <div>
          <p className={s.eyebrow}>02 / {c("Interactive example","Interaktives Beispiel")}</p>
          <h2>{copy.exampleTitle}</h2>
          <p className={s.body}>{copy.example}</p>
          <Link className={s.lineLink} href={l(url)} {...(url.startsWith("https:")?{target:"_blank",rel:"noopener noreferrer"}:{})}>{c(enText,deText)} <ArrowUpRight/></Link>
          {slug==="product-import"&&<Link className={s.lineLink} href={l("/tools/preisvergleich/ratgeber/shopify-preise-automatisch-aktualisieren")}>{c("Guide to Shopify price updates","Shopify-Preise aktualisieren")} <ArrowUpRight/></Link>}
        </div>
        <div className={d.demo}>
          {slug==="development"||slug==="theme-customization"||slug==="maintenance"
            ?<BuildDemo key={slug} slug={slug} lang={lang}/>
            :<GrowthDemo key={slug} slug={slug} lang={lang}/>}
          <p>{c("Illustration with sample data. Your store stays unchanged.","Beispiel mit Musterdaten. Ihr Shop bleibt unverändert.")}</p>
        </div>
      </section>

      <div id="pricing">
        {slug==="development"&&<BuildPrices lang={lang}/>}
        <AuditOffers lang={lang} slug={slug}/>
        <ServiceRates lang={lang} slug={slug}/>
      </div>

      <section className={s.plans+" "+d.process} id="process">
        <p className={s.eyebrow}>03 / {c("Process","Ablauf")}</p>
        <h2>{c("How we work.","So gehen wir vor.")}</h2>
        <div>{copy.steps.map(([name,text],i)=>
          <article key={name}>
            <span className={s.eyebrow}><span className={s.dot}/>0{i+1}</span>
            <h3>{name}</h3><p className={s.body}>{text}</p>
          </article>)}</div>
      </section>

      <section className={s.split} id="faq">
        <div>
          <p className={s.eyebrow}>04 / FAQ</p>
          <h2>{c("Before we start.","Vor dem Start.")}</h2>
          <a href="#contact" className={s.lineLink}>{c("Ask your question","Eigene Frage stellen")} <ArrowUpRight/></a>
        </div>
        <div className={s.details}>{copy.faq.map(([q,a],i)=><details key={q} open={i===0}>
          <summary>{q}<i aria-hidden="true"/></summary><p className={s.body}>{a}</p>
        </details>)}</div>
      </section>
      <Directory lang={lang} current={slug}/>
      <section className={s.split+" "+d.contact} id="contact">
        {topics.map(([key])=><span className={s.anchor} id={"contact-"+key} key={key} aria-hidden="true"/>)}
        <div>
          <p className={s.eyebrow}>05 / {c("Your project","Ihr Projekt")}</p>
          <h2>{c("Questions or a quote?","Frage oder Angebot?")}</h2>
          <p className={s.body}>{copy.brief}</p>
          <a className={s.lineLink} href="mailto:hello@nexlytic.de">hello@nexlytic.de <ArrowUpRight/></a>
        </div>
        <ReviewForm key={slug} initialTopic={spec.topic} lang={lang}/>
      </section>
    </main>
    <footer className={s.footer}>
      <Link href={l("/")}>© Nexlytic</Link>
      <Link href={l("/services")}>{c("Services","Leistungen")}</Link>
      <Link href={fromHub}>Shopify</Link>
      <Link href={l("/case-studies")}>{c("Our work","Projekte")}</Link>
      <Link href={l("/impressum")}>{c("Legal notice","Impressum")}</Link>
      <Link href={l("/datenschutz")}>{c("Privacy","Datenschutz")}</Link>
      <a href="#top" aria-label={c("Back to top","Nach oben")}><ArrowUp/></a>
    </footer>
    <ServiceData path={l(specialtyPath(slug))} name={heading.join(" ").replace(/\.$/,"")} description={copy.description} parent={{name:"Shopify",path:fromHub}}/>
  </div>;
}
