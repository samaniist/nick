import Image from "next/image";
import Link from "next/link";
import {ArrowUpRight, ArrowDown, ArrowUp} from "@/components/icons";
import LanguageSwitch from "@/components/language-switch";
import {ServiceData} from "@/app/structured-data";
import {localize, type Lang} from "@/lib/i18n";
import {pageMetadata} from "@/lib/site";
import ObjectViewer from "./object-viewer";
import Directory from "./specialties/directory";
import ProjectPicker from "./project-picker";
import ReviewForm from "./review-form";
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
const work=[
  ["hpr-retinoid-0-3-serum","HPR Retinoid 0.3%","retinoid.jpg","Freshly activated night skincare","Target fine lines with a Megadose® of Retinoid.","Shop HPR Retinoid","A cost per dose beside the first purchase link gives visitors a way to compare pack sizes before choosing one.","Der Preis pro Anwendung steht beim ersten Kauflink. So lassen sich Packungsgrößen vor der Auswahl vergleichen."],
  ["alpha-arbutin-2-serum","Alpha Arbutin 2%","arbutin.png","Freshly activated skincare","Target dark spots with a Megadose® of Alpha Arbutin.","Shop Alpha Arbutin","A product comparison and a short demonstration show how a dry tablet becomes a serum. The first button jumps straight to pack selection.","Ein Produktvergleich und eine kurze Anleitung zeigen, wie aus einer Tablette ein Serum wird. Der erste Button führt direkt zur Packungsauswahl."],
];
const tools=[
  ["/tools/preisvergleich","Compare supplier prices","Lieferantenpreise vergleichen","Match two price lists before updating your catalogue.","Zwei Preislisten vor der Übernahme abgleichen."],
  ["/tools/margenrechner","Check your margin","Marge prüfen","Check what remains after the purchase cost.","Berechnen, was nach dem Wareneinsatz bleibt."],
  ["/tools/verkaufspreisrechner","Set a selling price","Verkaufspreis berechnen","Work backwards from a target gross margin.","Vom Margenziel zum Verkaufspreis rechnen."],
  ["/tools/csv-duplikate-finden","Find duplicate SKUs","Doppelte SKUs finden","Identify repeated product codes in a CSV file.","Mehrfach vorkommende Artikelnummern in einer CSV finden."],
];
const jobs=[
  ["fix","Theme bug fix","Theme-Fehler","A reproducible issue, a preview and a list of changes.","Ein reproduzierbarer Fehler, eine Vorschau und eine Änderungsliste."],
  ["speed","Speed review","Ladezeit prüfen","A before-and-after check of an agreed template.","Vorher-Nachher-Messung einer vereinbarten Vorlage."],
  ["data","Catalogue cleanup","Produktdaten bereinigen","A cleaned file and a separate list of uncertain matches.","Bereinigte Datei mit separater Liste unklarer Zuordnungen."],
  ["liquid","Liquid section","Liquid-Abschnitt","An editable section tested on mobile and desktop.","Ein editierbarer Abschnitt, mobil und am Desktop geprüft."],
  ["tracking","Tracking setup","Tracking einrichten","An event map and a purchase test with an order ID.","Ereignisplan und Kaufprüfung anhand einer Bestellnummer."],
  ["audit","Full SEO audit","SEO-Audit","A prioritised list of fixes with example URLs and checks.","Priorisierte Maßnahmen mit Beispiel-URLs und Prüfschritten."],
];
const plans=[
  ["care","Care","Keep an existing store running.","Für den laufenden Betrieb.","Theme maintenance, bug fixes and release checks.","Theme-Pflege, Fehlerbehebung und Tests vor Veröffentlichung."],
  ["monthly-growth","Growth","Improve the buying journey.","Für die Optimierung des Kaufprozesses.","Care plus search visibility, product page tests and reporting.","Care plus SEO, Tests auf Produktseiten und Auswertung."],
  ["partnership","Partnership","Run store and campaigns together.","Für Shop und Kampagnen aus einer Hand.","Development, campaign management and monthly planning. Ad spend is separate.","Entwicklung, Kampagnenbetreuung und Monatsplanung. Werbebudget separat."],
];

export default function Shop({lang}:{lang:Lang}){
  const de=lang==="de";
  const l=(path:string)=>localize(path,lang);
  const c=(en:string,ger:string)=>de?ger:en;
  const e=de?2:1;
  return <div id="top" className={s.root} lang={lang}>
    <header className={s.header}>
      <Link href={l("/")} aria-label={c("Nexlytic home","Nexlytic Startseite")}><Image src="/nexlytic.svg" alt="Nexlytic" width={147} height={33} priority/></Link>
      <nav aria-label={c("Main navigation","Hauptnavigation")}>
        <Link href={l("/services")}>{c("Services","Leistungen")}</Link>
        <a href="#work">{c("Our work","Projekte")}</a>
        <a href="#contact">{c("Contact","Kontakt")} <ArrowUpRight/></a>
      </nav>
      <LanguageSwitch/>
    </header>
    <main>
      <section className={s.hero}>
        <div className={s.lead}>
          <div className={s.eyebrow}><span className={s.dot}/>{c("Shopify agency  /  Munich","Shopify-Agentur  /  München")}</div>
          <h1>{de?<>Shopify-Shops,<br/><em>die mitwachsen.</em></>:<>Shopify stores<br/><em>built to grow.</em></>}</h1>
          <p>{c("We design Shopify stores, build custom themes and test the path from the first product view to a tracked order.","Wir gestalten Shopify-Shops, entwickeln eigene Themes und testen den Kaufweg von der Produktseite bis zum Bestelltracking.")}</p>
          <div className={s.actions}>
            <a href="#contact-review" className={s.cta}>{c("Get a free store review","Kostenloser Shop-Check")}<ArrowUpRight/></a>
            <a href="#specialties" className={s.lineLink}>{c("Explore services","Leistungen")}<ArrowDown/></a>
          </div>
        </div>
        <ObjectViewer lang={lang}/>
      </section>

      <Directory lang={lang}/>
      <section className={s.match} id="services">
        <p className={s.eyebrow}>01 / {c("Your project","Ihr Projekt")}</p>
        <h2>{c("What does your store need?","Was braucht Ihr Shop?")}</h2>
        <ProjectPicker lang={lang}/>
      </section>

      <section className={s.split} id="expertise">
        <div><p className={s.eyebrow}>02 / {c("Shopify services","Shopify-Leistungen")}</p>
          <h2>{c("Inside the store.","Im Shop.")}</h2>
          <p className={s.body}>{c("A new storefront needs a working catalogue behind it. Choose a service to see what we check and what we build.","Hinter der Oberfläche muss der Produktkatalog funktionieren. Wählen Sie eine Leistung, um die einzelnen Schritte zu sehen.")}</p>
        </div>
        <div className={s.details}>{services.map(([slug,en,ger,body,bodyDE],i)=><details key={en} open={i===0}>
          <summary>{c(en,ger)}<i aria-hidden="true"/></summary>
          <p className={s.body}>{c(body,bodyDE)}</p>
          <a className={s.lineLink} href={"#contact-"+slug}>{c("Discuss the scope","Umfang besprechen")} <ArrowUpRight/></a>
        </details>)}</div>
      </section>

      <section className={s.work} id="work">
        <p className={s.eyebrow}>03 / {c("Selected Shopify work","Shopify-Referenzen")}</p>
        <h2>Onélogy<span>.</span></h2>
        <p className={s.body}>{c("Two Shopify landing pages for a skincare brand. Explore how the product explanation and the pack selector fit together on the live pages.","Zwei Shopify-Landingpages für eine Hautpflegemarke. Sehen Sie direkt im Shop, wie Produkterklärung und Packungsauswahl zusammenspielen.")}</p>
        <div className={s.cases}>{work.map(([slug,name,src,label,title,button,en,ger],i)=>
          <article key={slug}>
            <a href={"https://onelogy.com/pages/"+slug} target="_blank" rel="noopener noreferrer" aria-label={c("Open Onélogy landing page for ","Onélogy-Landingpage öffnen für ")+name}>
              <div className={s.browser} lang="en" aria-hidden="true">
                <div className={s.bar}><i/><i/><i/><span>onelogy.com / {name}</span></div>
                <div className={s.preview}>
                  <div><small>{label}</small><strong>{title}</strong><span>{button} <ArrowUpRight/></span></div>
                  <div className={s.photo}><Image src={"/services/shopify/"+src} alt="" fill sizes="(max-width:780px) 44vw, 22vw" style={{objectPosition:i?"50% 50%":"50% 48%"}}/></div>
                </div>
              </div>
              <h3>{name}<ArrowUpRight/></h3>
            </a>
            <p className={s.body}>{c(en,ger)}</p>
          </article>)}</div>
      </section>

      <section id="tools" className={s.split}>
        <div><p className={s.eyebrow}>04 / {c("Free tools","Kostenlose Tools")}</p>
          <h2>{c("Check before you import.","Erst prüfen, dann importieren.")}</h2>
          <p className={s.body}>{c("Run these checks in your browser. The files stay on your device. Nothing is written to Shopify.","Prüfen Sie die Daten im Browser. Ihre Dateien bleiben auf Ihrem Gerät. Ihr Shopify-Shop bleibt unverändert.")}</p>
          <Link className={s.lineLink} href={l("/tools/preisvergleich/ratgeber/shopify-preise-automatisch-aktualisieren")}>{c("Guide to updating Shopify prices","Shopify-Preise aktualisieren")} <ArrowUpRight/></Link>
        </div>
        <div className={s.toolList}>{tools.map(item=><Link key={item[0]} href={l(item[0])}>
          <h3>{item[e]} <ArrowUpRight/></h3><p className={s.body}>{item[e+2]}</p>
        </Link>)}</div>
      </section>

      <section className={s.jobs} id="projects">
        <p className={s.eyebrow}>05 / {c("One-off projects","Einzelprojekte")}</p>
        <h2>{c("One task at a time.","Eine konkrete Aufgabe.")}</h2>
        <p className={s.body}>{c("Pick the job you need. We confirm the deliverables, timing and price by email before any paid work starts.","Wählen Sie eine Aufgabe. Umfang, Termin und Preis stimmen wir vor dem kostenpflichtigen Auftrag per E-Mail ab.")}</p>
        <div>{jobs.map(item=><a href={"#contact-"+item[0]} key={item[0]}>
          <strong>{item[e]} <ArrowUpRight/></strong><span>{item[e+2]}</span>
        </a>)}</div>
      </section>

      <section className={s.plans} id="support">
        <p className={s.eyebrow}>06 / {c("Monthly support","Monatliche Betreuung")}</p>
        <h2>{c("After launch.","Nach dem Start.")}</h2>
        <div>{plans.map(([slug,name,intro,introDE,copy,copyDE])=><article key={slug}>
          <h3>{name}</h3><strong>{c(intro,introDE)}</strong>
          <p className={s.body}>{c(copy,copyDE)}</p>
          <a href={"#contact-"+slug} className={s.lineLink}>{de?name+" anfragen":"Discuss "+name} <ArrowUpRight/></a>
        </article>)}</div>
      </section>

      <section className={s.split+" "+s.contact} id="contact">
        {topics.map(([key])=><span className={s.anchor} id={"contact-"+key} key={key} aria-hidden="true"/>)}
        <div><p className={s.eyebrow}>07 / {c("Contact","Kontakt")}</p>
          <h2>{c("A second look at your store.","Ein frischer Blick auf Ihren Shop.")}</h2>
          <p className={s.body}>{c("For a free review, share a public store URL and one concern. We’ll email three observations about the mobile buying experience. No admin access needed.","Für den kostenlosen Check reichen die öffentliche Shop-URL und eine Frage. Sie erhalten per E-Mail drei Hinweise zum mobilen Einkauf. Wir brauchen keinen Adminzugang.")}</p>
          <a href="mailto:hello@nexlytic.de" className={s.lineLink}>hello@nexlytic.de <ArrowUpRight/></a>
        </div>
        <ReviewForm lang={lang}/>
      </section>
    </main>
    <footer className={s.footer}>
      <Link href={l("/")}>© Nexlytic</Link>
      <Link href={l("/services/e-commerce")}>E-Commerce</Link>
      <Link href={l("/services/amazon")}>Amazon</Link>
      <Link href={l("/impressum")}>{c("Legal notice","Impressum")}</Link>
      <Link href={l("/datenschutz")}>{c("Privacy","Datenschutz")}</Link>
      <a href="#top" aria-label={c("Back to top","Nach oben")}><ArrowUp/></a>
    </footer>
    <ServiceData path={l(url)} name={c("Shopify design and development in Munich","Shopify-Agentur in München")} description={desc[lang]}/>
  </div>;
}
