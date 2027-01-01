import {Founder,IntroActions} from "@/components/commerce/journey";
import {Exhibit} from "@/components/commerce/exhibit";
import {DecisionBar} from "@/components/commerce/decision-bar";
import {AmazonDemo} from "@/components/commerce/amazon-demo";
import {AmazonWork} from "@/components/commerce/amazon-work";
import type { Metadata } from "next";
import { ServiceData } from "@/app/structured-data";
import { pageMetadata, siteUrl } from "@/lib/site";
import { localize, type Lang } from "@/lib/i18n";
import { ArrowDown, ArrowUpRight, ArrowUp } from "@/components/icons";
import AmazonScene from "@/components/amazon-scene";
import AmazonAdExample from "@/components/amazon-ad-example";
import { copy, slugs, type AmazonKind } from "./content";
import { AmazonRequest } from "./request";
import { Pricing, directOrder } from "./pricing";
import s from "./service.module.css";

const path = (kind: AmazonKind, lang: Lang) =>
  localize("/services/amazon" + (kind === "agency" ? "" : "/" + kind), lang);

export function amazonMetadata(kind: AmazonKind, lang: Lang): Metadata {
  const { title, description } = copy[kind][lang];
  const base = pageMetadata(path(kind, lang),title,description,lang === "de" ? "de_DE" : "en_GB");
  const url = siteUrl("/amazon-social/" + lang + "/" + kind);
  return { ...base,
    openGraph: { ...base.openGraph, images: [{ url, width: 1200, height: 630, alt: title }] },
    twitter: { ...base.twitter, card: "summary_large_image", images: [url] },
  };
}

const all: AmazonKind[] = ["agency",...slugs];
function number(i:number) { return String(i).padStart(2,"0"); }

export function AmazonPage({kind,lang}:{kind:AmazonKind;lang:Lang}) {
  const data = copy[kind][lang];
  const de = lang === "de", agency = kind === "agency", calculator = agency || kind === "ppc";
  const t = (en:string,german:string) => de ? german : en;
  const href = (dest:string) => localize(dest,lang);
  const hub = path("agency", lang);
  const related = Array.from(new Set([...data.related,...all])).filter(k=>k!==kind);
  const directory = <section className={s.directory} id="services">
    <div className={s.wrap}>
      <div className={s.kicker}>{t("Explore services","Leistungen entdecken")}</div>
      <div className={s.links}>
        {(agency ? slugs : related).map(k=><a href={path(k,lang)} key={k}>
          <span>{number(all.indexOf(k)+1)}</span>{copy[k][lang].short}<ArrowUpRight/>
        </a>)}
        <a href={agency ? "#pricing" : hub+"#pricing"}><span>€</span>{t("Compare prices","Preise vergleichen")}<ArrowUpRight/></a>
      </div>
    </div>
  </section>;
  return <div id="top" className={s.root}>
    <ServiceData path={path(kind,lang)} name={data.title} description={data.description}
      parent={agency ? undefined : {name:"Amazon",path:hub}}/>
    <div data-nx-spacer="" aria-hidden="true"/>
    <main>
      <section className={s.hero} data-commerce-intro="">
        <div className={s.wrap}>
          <div className={s.heroGrid}>
            <div className={s.lead}>
              <nav className={s.crumb} aria-label={t("Breadcrumb","Brotkrumennavigation")}>
                <a href={href("/services")}>{t("Services","Leistungen")}</a><span>/</span>
                {agency ? "Amazon" : <><a href={hub}>Amazon</a><span>/</span>{data.short}</>}
              </nav>
              <h1>{data.headline[0]} <em>{data.headline[1]}</em></h1>
              <p>{data.intro}</p>
              <IntroActions brand="amazon" lang={lang} slug={kind}/>
            </div>
            <Exhibit brand="amazon" lang={lang} slug={kind}>
            <div className={s.stage}>
              <div className={s.object}><AmazonScene kind={kind} lang={lang}/></div>
              <span className={s.hint} aria-hidden="true">
                <svg width="26" height="16" viewBox="0 0 26 16" fill="none" stroke="currentColor"><path d="M17 3C28 4 28 12 13 12S-2 4 9 3M5 1l4 2-3 3"/></svg>
                <span>{t("Drag to rotate · Tap to open","Ziehen zum Drehen · Tippen zum Öffnen")}</span>
                <span>{t("Tap to close","Zum Schließen tippen")}</span>
              </span>
            </div>
            </Exhibit>
          </div>
          <div className={s.rail}>
            <span>AMZ &nbsp; / &nbsp; {number(all.indexOf(kind)+1)} — 08</span>
            <a href="#studio">{t("Interactive demo","Demo testen")}</a>
            <a href="#scope">{t("Scope","Umfang")}</a>
            {calculator && <a href="#example">{t("ACoS calculator","ACoS-Rechner")}</a>}
            {directOrder(kind) && <a href="#audits">{t("Book online","Online buchen")}</a>}
            <a href="#faq">FAQ</a>
            <a href="#services">{t("All services","Alle Leistungen")} <ArrowDown/></a>
          </div>
        </div>
      </section>
      <AmazonWork kind={kind} lang={lang}/>
      {agency && directory}
      <AmazonDemo kind={kind} lang={lang}/>
      <section className={s.paper} id="scope">
        <div className={s.wrap}>
          <div className={s.kicker}>{t("Scope of work","Leistungsumfang")}</div>
          <h2>{data.scopeTitle}</h2>
          <div className={s.columns}>
            {data.scope.map(([name,desc],i)=><article key={name}>
              <div className={s.ordinal}>/ {number(i+1)}</div><h3>{name}</h3><p>{desc}</p>
            </article>)}
          </div>
        </div>
      </section>
      {calculator && <section id="example" className={s.calc}>
        <div className={s.wrap}><div className={s.duo}>
          <div>
            <div className={s.kicker}>{t("Free tool","Kostenloses Tool")}</div>
            <h2>{t("What can one sale cost?", "Was darf ein Verkauf kosten?")}</h2>
            <p>{t("Enter the revenue and costs of one order. The calculator shows how much you could spend on ads before your contribution margin disappears.", "Geben Sie Umsatz und Kosten einer Bestellung ein. Der Rechner zeigt, ab welchen Werbekosten kein Deckungsbeitrag mehr übrig bleibt.")}</p>
            <a className={s.textLink} href={href("/tools/margenrechner")}>{t("Calculate product margins","Produktmarge berechnen")} <ArrowUpRight/></a>
          </div><AmazonAdExample lang={lang}/>
        </div></div>
      </section>}
      <Pricing lang={lang} kind={kind}/>
      {!agency && directory}
      <section id="faq" className={s.section}>
        <div className={s.wrap}><div className={s.duo}>
          <div><div className={s.kicker}>{data.short}</div><h2>{t("Questions","Häufige Fragen")}</h2></div>
          <div className={s.disclosures}>
            {data.faq.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}
          </div>
        </div></div>
      </section>
      <section id="contact" className={s.contact}>
        <div className={s.wrap}><div className={s.duo}>
          <div>
            <div className={s.kicker}>{t("Project enquiry","Projektanfrage")}</div>
            <h2>{t("Start with one product.","Beginnen Sie mit einem Produkt.")}</h2>
            <p>{t("Send a public product link, the marketplace and the issue you want to solve. We’ll confirm scope and price before starting.", "Nennen Sie uns einen öffentlichen Produktlink, den Marktplatz und Ihr Anliegen. Vor dem Start bestätigen wir Umfang und Preis.")}</p>
            <Founder lang={lang} brand="amazon"/>
          </div>
          <AmazonRequest kind={kind} lang={lang}/>
        </div></div>
      </section>
      <DecisionBar brand="amazon" lang={lang} slug={kind}/>
    </main>
    <footer className={s.footer}><div className={s.wrap}>
      <a href={href("/")}>Nexlytic</a>
      <a href={href("/services/e-commerce")}>E-Commerce</a>
      <a href={href("/services/shopify/product-import")}>{t("Shopify product import","Shopify-Produktimport")}</a>
      <a href={href("/tools/preisvergleich")}>{t("Compare prices","Preisvergleich")}</a>
      <a href={href("/impressum")}>{t("Legal notice","Impressum")}</a>
      <a href={href("/datenschutz")}>{t("Privacy","Datenschutz")}</a>
      <a href="#top" aria-label={t("Back to top","Nach oben")}><ArrowUp/></a>
    </div></footer>
  </div>;
}
