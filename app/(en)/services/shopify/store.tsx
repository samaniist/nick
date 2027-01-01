import {Founder,IntroActions} from "@/components/commerce/journey";
import {Exhibit} from "@/components/commerce/exhibit";
import {DecisionBar} from "@/components/commerce/decision-bar";
import {ShopifyWork} from "@/components/commerce/shopify-work";
import Link from "next/link";
import {ArrowUpRight, ArrowDown, ArrowUp} from "@/components/icons";
import {ServiceData} from "@/app/structured-data";
import {localize, type Lang} from "@/lib/i18n";
import {pageMetadata} from "@/lib/site";
import ObjectViewer from "./object-viewer";
import Directory from "./specialties/directory";
import ProjectPicker from "./project-picker";
import ReviewForm from "./review-form";
import BuildPrices from "./build-prices";
import AuditOffers from "./audit-offers";
import ServiceRates from "./service-rates";
import { services as topics } from "./inquiry-types";
import s from "./store.module.css";

const url="/services/shopify";
const desc={
  en:"Shopify design and development in Munich. Explore live Onélogy landing pages, request a theme fix or get a free review of your store’s mobile shopping journey.",
  de:"Shopify-Agentur in München für Shopdesign, Liquid-Entwicklung, Produktdaten und Tracking. Sehen Sie zwei Live-Projekte und fragen Sie den kostenlosen Shop-Check an.",
};
export function shopMetadata(lang:Lang){
  const de=lang==="de";
  return pageMetadata(localize(url,lang),de?"Shopify-Agentur München für Design und Entwicklung":"Shopify Design & Development Agency in Munich",desc[lang],de?"de_DE":"en_GB");
}

const services=[
  ["build","Store development","Shop-Entwicklung","We build collections, set up shipping and payments and test an order from product selection through cancellation.","Wir richten Kollektionen, Versand und Zahlungsarten ein und prüfen eine Bestellung von der Auswahl bis zur Stornierung."],
  ["liquid","Custom Liquid themes","Individuelle Liquid-Themes","Add a pack selector, size guide or comparison table that your team can edit in the theme editor.","Wir entwickeln eine Packungsauswahl, Größentabelle oder Vergleichsansicht, die Sie im Theme-Editor selbst pflegen können."],
  ["seo","Shopify SEO","Shopify SEO","We check which collections and variants compete in search, then review titles, canonical URLs, redirects and internal links.","Wir prüfen Überschneidungen zwischen Kollektionen und Varianten sowie Seitentitel, Canonicals, Weiterleitungen und interne Links."],
  ["growth","Conversion optimisation","Conversion-Optimierung","We check the mobile buying path for unclear prices, hard-to-find variants and friction between product and basket.","Wir prüfen den mobilen Einkauf auf unklare Preise, schwer auffindbare Varianten und Hürden beim Hinzufügen zum Warenkorb."],
  ["data","Product data & imports","Produktdaten und Import","We map supplier files to variant SKUs, prepare a sample import and flag ambiguous rows for your review.","Wir ordnen Lieferantendaten den Varianten zu, bereiten einen Testimport vor und kennzeichnen unklare Zeilen zur Prüfung."],
  ["automation","Store automation","Shop-Automatisierung","We define the source of truth for stock and price changes and design approval rules before scheduling updates.","Wir legen fest, welches System für Bestand und Preis maßgeblich ist und welche Änderungen Ihre Freigabe erfordern."],
  ["ads","Google & Meta Ads","Google und Meta Ads","We match the ad, landing page and featured offer, then review spend against product margin and recorded orders.","Wir stimmen Anzeigen, Landingpages und Angebote ab. Die Kosten vergleichen wir mit Produktmargen und erfassten Bestellungen."],
  ["tracking","Conversion tracking","Conversion-Tracking","We follow a test order into your analytics and compare its ID, currency and value to the Shopify order record.","Wir verfolgen eine Testbestellung in der Analyse und vergleichen Bestellnummer, Währung und Wert mit den Daten von Shopify."],
];
const tools=[
  ["/tools/preisvergleich","Compare supplier prices","Lieferantenpreise vergleichen","Match two price lists before updating your catalogue.","Zwei Preislisten vor der Übernahme abgleichen."],
  ["/tools/margenrechner","Check your margin","Marge prüfen","Check what remains after the purchase cost.","Berechnen, was nach dem Wareneinsatz bleibt."],
  ["/tools/verkaufspreisrechner","Set a selling price","Verkaufspreis berechnen","Work backwards from a target gross margin.","Vom Margenziel zum Verkaufspreis rechnen."],
  ["/tools/csv-duplikate-finden","Find duplicate SKUs","Doppelte SKUs finden","Identify repeated product codes in a CSV file.","Mehrfach vorkommende Artikelnummern in einer CSV finden."],
];
export default function Shop({lang}:{lang:Lang}){
  const de=lang==="de";
  const l=(path:string)=>localize(path,lang);
  const c=(en:string,ger:string)=>de?ger:en;
  const e=de?2:1;
  return <div id="top" className={s.root} lang={lang}>
    <div data-nx-spacer="" aria-hidden="true" />
    <main>
      <section data-commerce-intro="" className={s.hero}>
        <div className={s.lead}>
          <div className={s.eyebrow}><span className={s.dot}/>{c("Shopify agency  /  Munich","Shopify-Agentur  /  München")}</div>
          <h1>{de?<>Shopify-Shops,<br/><em>die verkaufen.</em></>:<>Shopify stores<br/><em>built for buyers.</em></>}</h1>
          <p>{c("From the first product photo to the last tap at checkout, we design and build Shopify stores around how your customers choose.","Vom ersten Produktbild bis zum letzten Klick im Checkout gestalten und entwickeln wir Ihren Shopify-Shop rund um die Kaufentscheidung Ihrer Kunden.")}</p>
          <IntroActions brand="shopify" lang={lang} slug="agency"/>
        </div>
        <Exhibit brand="shopify" lang={lang} slug="agency"><ObjectViewer lang={lang}/></Exhibit>
      </section>

      <ShopifyWork lang={lang} slug="hub"/>
      <Directory lang={lang}/>
      <section className={s.match} id="services">
        <p className={s.eyebrow}>{c("Your project","Ihr Projekt")}</p>
        <h2>{c("What does your store need?","Was braucht Ihr Shop?")}</h2>
        <ProjectPicker lang={lang}/>
      </section>

      <div id="pricing">
        <nav className={s.priceNav} aria-label={c("Shopify pricing","Shopify-Preise")}>
          <a href="#build-pricing">{c("New stores","Neue Shops")} <ArrowDown/></a>
          <a href="#audits">Audits <ArrowDown/></a>
          <a href="#projects">{c("One-off projects","Einzelprojekte")} <ArrowDown/></a>
          <a href="#support">{c("Monthly support","Betreuung")} <ArrowDown/></a>
        </nav>
        <BuildPrices lang={lang}/>
        <AuditOffers lang={lang}/>
        <ServiceRates lang={lang}/>
      </div>

      <section className={s.split} id="expertise">
        <div><p className={s.eyebrow}>{c("Shopify services","Shopify-Leistungen")}</p>
          <h2>{c("Inside the store.","Im Shop.")}</h2>
          <p className={s.body}>{c("A new storefront needs a working catalogue behind it. Choose a service to see what we check and what we build.","Hinter der Oberfläche muss der Produktkatalog funktionieren. Wählen Sie eine Leistung, um die einzelnen Schritte zu sehen.")}</p>
          <a href="#work" className={s.lineLink}>{c("Our Shopify work","Shopify-Referenzen")} <ArrowDown/></a>
        </div>
        <div className={s.details}>{services.map(([slug,en,ger,body,bodyDE],i)=><details key={en} open={i===0}>
          <summary>{c(en,ger)}<i aria-hidden="true"/></summary>
          <p className={s.body}>{c(body,bodyDE)}</p>
          <a className={s.lineLink} href={"#contact-"+slug}>{c("Discuss the scope","Umfang besprechen")} <ArrowUpRight/></a>
        </details>)}</div>
      </section>

      <section id="tools" className={s.split}>
        <div><p className={s.eyebrow}>{c("Free tools","Kostenlose Tools")}</p>
          <h2>{c("Check before you import.","Erst prüfen, dann importieren.")}</h2>
          <p className={s.body}>{c("Run these checks in your browser. The files stay on your device. Nothing is written to Shopify.","Prüfen Sie die Daten im Browser. Ihre Dateien bleiben auf Ihrem Gerät. Ihr Shopify-Shop bleibt unverändert.")}</p>
          <Link className={s.lineLink} href={l("/tools/preisvergleich/ratgeber/shopify-preise-automatisch-aktualisieren")}>{c("Guide to updating Shopify prices","Shopify-Preise aktualisieren")} <ArrowUpRight/></Link>
        </div>
        <div className={s.toolList}>{tools.map(item=><Link key={item[0]} href={l(item[0])}>
          <h3>{item[e]} <ArrowUpRight/></h3><p className={s.body}>{item[e+2]}</p>
        </Link>)}</div>
      </section>

      <section className={s.split+" "+s.contact} id="contact">
        {topics.map(([key])=><span className={s.anchor} id={"contact-"+key} key={key} aria-hidden="true"/>)}
        <div><p className={s.eyebrow}>{c("Contact","Kontakt")}</p>
          <h2>{c("Tell us about your store.","Was planen Sie für Ihren Shop?")}</h2>
          <p className={s.body}>{c("Ask about an audit or request a project quote. For a free review, send a public store URL and one concern. We’ll email three observations about the mobile buying experience.","Fragen Sie uns zu einem Audit oder fordern Sie ein Projektangebot an. Für den kostenlosen Check reichen die öffentliche Shop-URL und eine Frage. Sie erhalten per E-Mail drei Hinweise zum mobilen Einkauf.")}</p>
          <Founder lang={lang} brand="shopify"/>
        </div>
        <ReviewForm lang={lang}/>
      </section>
      <DecisionBar brand="shopify" lang={lang} slug="agency"/>
    </main>
    <footer className={s.footer}>
      <Link href={l("/")}>© Nexlytic</Link>
      <Link href={l("/services")}>{c("Services","Leistungen")}</Link>
      <Link href={l("/services/e-commerce")}>E-Commerce</Link>
      <Link href={l("/services/amazon")}>Amazon</Link>
      <Link href={l("/impressum")}>{c("Legal notice","Impressum")}</Link>
      <Link href={l("/datenschutz")}>{c("Privacy","Datenschutz")}</Link>
      <a href="#top" aria-label={c("Back to top","Nach oben")}><ArrowUp/></a>
    </footer>
    <ServiceData path={l(url)} name={c("Shopify design and development in Munich","Shopify-Agentur in München")} description={desc[lang]}/>
  </div>;
}
