import Image from "next/image";
import Link from "next/link";
import { ServiceData } from "@/app/structured-data";
import { pageMetadata } from "@/lib/site";
import { localize, type Lang } from "@/lib/i18n";
import LanguageSwitch from "@/components/language-switch";
import { ArrowDown, ArrowUpRight } from "@/components/icons";
import AmazonAdExample from "@/components/amazon-ad-example";
import ServicesFooter from "../services-footer";
import { getBrief, type Specialty } from "./content";
import s from "./service.module.css";

type Props = { kind: Specialty; lang: Lang };
const path = ({kind, lang}: Props) => localize("/services/" + kind, lang);

export function specialtyMetadata(props: Props) {
  const {title, description} = getBrief(props.kind, props.lang);
  return pageMetadata(path(props), title, description, props.lang === "de" ? "de_DE" : "en_GB");
}

function Example({lang, kind}: Props) {
  const de = lang === "de";
  const report = "/case-studies/veenendaal-google-search-console.png";
  if (kind === "amazon") return <section id="example" className={s.example}>
    <div>
      <p className={s.label}>02 / Amazon PPC</p>
      <h2>{de ? "Was darf eine Bestellung an Werbung kosten?" : "How much can you spend on one order?"}</h2>
      <p className={s.body}>{de
        ? "Vom Nettoverkaufspreis ziehen Sie alle variablen Kosten vor Werbung ab. Der Rest ist die Obergrenze für Werbeausgaben. Für einen Zielwert ziehen Sie zusätzlich den Betrag ab, der für Fixkosten und Gewinn übrig bleiben soll."
        : "Subtract variable costs from net sales to find the most you could spend on advertising for this order. To set a target, first reserve the amount you need for overheads and profit."}</p>
      <Link className={s.textLink} href={localize("/tools/margenrechner", lang)}>{de ? "Marge im Detail berechnen" : "Calculate your product margin"} <ArrowUpRight/></Link>
    </div>
    <AmazonAdExample lang={lang}/>
  </section>;
  return <section id="example" className={s.example}>
    <div>
      <p className={s.label}>02 / Mondzorgpraktijk Veenendaal</p>
      <h2>{de ? "Vom Suchergebnis zum Praxistermin." : "From a search to a dental appointment."}</h2>
      <p className={s.body}>{de
        ? "Für die Zahnarztpraxis in Veenendaal haben wir die Informationen zu Behandlungen mit der Terminanfrage verbunden. Der Bericht der Praxis zeigt, wie oft die Website in der Google-Suche erschien und wie viele Klicks sie erhielt."
        : "For a dental practice in Veenendaal, we connected treatment information with the appointment request. The practice’s report shows how often its site appeared in Google Search and how many clicks it received."}</p>
      <p className={s.body}>{de
        ? "Für die Zahl der Termine braucht es einen zweiten Schritt. Wir prüfen, über welche Seiten Besucher einsteigen und wie viele eine Anfrage abschließen. Aus den Suchdaten allein lässt sich das nicht ablesen."
        : "Booking volume is a separate question. The next step is to check which pages people land on and how many finish an enquiry. The search report alone cannot tell us that."}</p>
      <Link className={s.textLink} href={localize("/case-studies#veenendaal", lang)}>{de ? "Das Praxisprojekt ansehen" : "Explore the practice website"} <ArrowUpRight/></Link>
    </div>
    <figure className={s.report}>
      <a href={report} target="_blank" rel="noopener noreferrer" aria-label={de ? "Originalbericht in neuem Tab öffnen" : "Open original report in a new tab"}>
        <Image src={report} alt={de ? "Google Search Console der Praxis in Veenendaal" : "Google Search Console for the Veenendaal practice"} width={3024} height={1964} sizes="(max-width: 800px) 90vw, 42vw"/>
        <span><ArrowUpRight/></span>
      </a>
      <dl>
        <div><dt>{de ? "Impressionen" : "Impressions"}</dt><dd>{de ? "643 Tsd." : "643K"}</dd></div>
        <div><dt>{de ? "Klicks" : "Clicks"}</dt><dd>{de ? "8,97 Tsd." : "8.97K"}</dd></div>
      </dl>
      <figcaption>{de ? "Kundenbericht aus der Google Search Console · Websuche · 12-Monats-Ansicht · September 2026" : "Client-provided Google Search Console report · Web search · 12-month view · September 2026"}</figcaption>
    </figure>
  </section>;
}

export default function SpecialistService({kind, lang}: Props) {
  const b = getBrief(kind, lang);
  const de = lang === "de";
  const search = kind === "seo";
  const topic = search ? "SEO" : "Amazon";
  return <div id="top" className={s.page} data-kind={kind}>
    <header className={s.header}>
      <Link href={localize("/",lang)} aria-label={de ? "Nexlytic Startseite" : "Nexlytic home"}>
        <Image src="/nexlytic.svg" alt="Nexlytic" width={144} height={32} priority/>
      </Link>
      <nav aria-label={de ? "Hauptnavigation" : "Main navigation"}>
        <Link href={localize("/services",lang)}>{de ? "Leistungen" : "Services"}</Link>
        <Link href={localize("/case-studies",lang)}>{de ? "Referenzen" : "Our work"}</Link>
        <a href="#contact">{de ? "Kontakt" : "Contact"} <ArrowUpRight/></a>
      </nav>
      <LanguageSwitch/>
    </header>
    <main>
      <section className={s.hero}>
        <div className={s.lead}>
          <div className={s.label}><Link href={localize("/services",lang)}>{de ? "Leistungen" : "Services"}</Link> / {search ? (de ? "Suchmaschinenoptimierung" : "Search optimisation") : "Amazon.de"}</div>
          <h1>{b.heading} <span>{b.city}</span></h1>
          <p className={s.body}>{b.intro}</p>
          <div className={s.actions}>
            <a className={s.cta} href="#contact">{b.cta} <ArrowUpRight/></a>
            <a className={s.textLink} href="#example">{b.example} <ArrowDown/></a>
          </div>
        </div>
        <div className={s.art} aria-hidden="true">
          <div className={s.image}>
            <Image src={search ? "/media/axial-drive.webp" : "/media/disciplines/4.webp"} alt="" fill sizes="(max-width:800px) 95vw, 48vw" preload />
          </div>
          <div className={s.focus}><i/><i/><i/><i/></div>
          <div className={s.scan}/>
          <div className={s.readout}>{search ? (de ? "Technik / Inhalte / Lokale Suche" : "Technical / Content / Local search") : (de ? "Produktbeispiel / Listing / PPC" : "Sample product / Listing / PPC")}</div>
        </div>
      </section>
      <section id="scope" className={s.scope}>
        <div>
          <p className={s.label}>01 / {de ? "Leistungen" : "What we do"}</p>
          <h2>{b.scope}</h2>
          {search && <Link className={s.textLink} href={localize("/services/shopify/seo",lang)}>{de ? "Shopify SEO für Kollektionen und Produkte" : "Shopify SEO for collections and products"} <ArrowUpRight/></Link>}
          {!search && <Link className={s.textLink} href={localize("/case-studies#selected-work",lang)}>{de ? "Amazon-Projekt für Fiberglas Discount" : "Amazon work for Fiberglas Discount"} <ArrowUpRight/></Link>}
        </div>
        <ol>
          {b.tasks.map(([label, heading, body],i) => <li key={label}>
            <p className={s.label}>0{i+1} / {label}</p>
            <h3>{heading}</h3>
            <p className={s.body}>{body}</p>
          </li>)}
        </ol>
      </section>
      <Example kind={kind} lang={lang}/>
      <section className={s.faq} id="faq">
        <div>
          <p className={s.label}>03 / {de ? "Häufige Fragen" : "Common questions"}</p>
          <h2>{de ? "Vor dem Start." : "Before we start."}</h2>
        </div>
        <div>
          {b.questions.map(([q,a]) => <details key={q}><summary>{q}</summary><p className={s.body}>{a}</p></details>)}
        </div>
      </section>
      <nav className={s.links} aria-label={de ? "Passende Angebote" : "Related services"}>
        {b.links.map(([to, label]) => <Link key={to} href={localize(to, lang)}>{label} <ArrowUpRight/></Link>)}
      </nav>
    </main>
    <ServicesFooter lang={lang} topic={topic}/>
    <ServiceData path={path({kind,lang})} name={b.heading+" "+b.city.slice(0,-1)} description={b.description}/>
  </div>;
}
