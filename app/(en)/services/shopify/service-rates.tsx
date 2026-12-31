import { ArrowUpRight } from "@/components/icons";
import type { Lang } from "@/lib/i18n";
import type { services } from "./inquiry-types";
import type { Specialty } from "./specialties/catalog";
import s from "./service-rates.module.css";

type Topic = typeof services[number][0];
type Project = {
  topic: Topic;
  price: number | null;
  fixed?: boolean;
  en: [string, string];
  de: [string, string];
};

const projects = {
  fix: {
    topic: "fix", price: 190,
    en: ["Theme bug fix", "One reproducible issue on a single template. We confirm the price after checking the affected page."],
    de: ["Theme-Fehler beheben", "Ein nachvollziehbarer Fehler in einer Vorlage. Wir prüfen die betroffene Seite und bestätigen den Preis."],
  },
  liquid: {
    topic: "liquid", price: 590,
    en: ["Custom Liquid section", "One section your team can edit in Shopify, tested on mobile and desktop."],
    de: ["Individueller Liquid-Abschnitt", "Ein im Theme-Editor anpassbarer Abschnitt, getestet auf dem Smartphone und am Desktop."],
  },
  tracking: {
    topic: "tracking", price: 590,
    en: ["Purchase tracking", "We configure purchase tracking for one analytics property and verify the order ID and value with a test purchase."],
    de: ["Kauftracking einrichten", "Wir richten das Kauftracking für eine Analytics-Property ein und prüfen Bestellnummer und Wert mit einem Testkauf."],
  },
  seo: {
    topic: "seo", price: 1290,
    en: ["Shopify SEO implementation", "We agree which pages to update, apply the selected SEO fixes and check the published changes."],
    de: ["Shopify SEO umsetzen", "Wir legen mit Ihnen die Seiten fest, setzen die vereinbarten SEO-Maßnahmen um und prüfen das Ergebnis im Live-Shop."],
  },
  speed: {
    topic: "speed", price: 890,
    en: ["Speed improvements", "We fix the agreed loading issues and measure the same pages before and after the changes."],
    de: ["Ladezeit verbessern", "Wir beheben die vereinbarten Ursachen langer Ladezeiten und messen dieselben Seiten vor und nach der Anpassung."],
  },
  conversion: {
    topic: "growth", price: 1490,
    en: ["Conversion improvements", "We implement the agreed changes to the buying journey and test the updated steps on mobile and desktop."],
    de: ["Kaufprozess optimieren", "Wir setzen die vereinbarten Änderungen am Kaufprozess um und testen die angepassten Schritte mobil und am Desktop."],
  },
  pilot: {
    topic: "data", price: 350, fixed: true,
    en: ["Product import pilot", "After reviewing 20 sample rows, we test one supplier file with up to 25 products and 100 variants in total. You receive an error list. We quote data cleanup and live imports separately."],
    de: ["Testimport", "Nach Prüfung von 20 Beispielzeilen testen wir eine Lieferantendatei mit bis zu 25 Produkten und insgesamt höchstens 100 Varianten. Sie erhalten eine Fehlerliste. Datenbereinigung und Live-Import bieten wir separat an."],
  },
  full: {
    topic: "data", price: null,
    en: ["Full catalogue import", "Share the number of variants, source files and images. We confirm the cost of data cleanup and the live import before updating your catalogue."],
    de: ["Gesamten Katalog importieren", "Nennen Sie uns die Anzahl der Varianten, Quelldateien und Bilder. Sie erhalten vorab ein Angebot für die Datenbereinigung und den Import in Ihren Shop."],
  },
} satisfies Record<string, Project>;

const projectKeys = {
  development: [],
  seo: ["seo"],
  "speed-optimization": ["speed"],
  "theme-customization": ["liquid", "fix"],
  "product-import": ["pilot", "full"],
  "conversion-optimization": ["tracking", "conversion"],
  maintenance: ["fix"],
  hub: ["fix", "liquid", "tracking", "seo", "speed", "conversion", "pilot"],
} satisfies Record<Specialty | "hub", (keyof typeof projects)[]>;

const plans = [
  {
    topic: "care", name: "Care", price: 390, hours: 3,
    en: "Theme maintenance, bug fixes and checks before each agreed release.",
    de: "Theme-Pflege, Fehlerbehebung und Tests vor jeder vereinbarten Veröffentlichung.",
  },
  {
    topic: "monthly-growth", name: "Growth", price: 1190, hours: 8,
    en: "Care plus SEO, conversion tests on product pages and a review of the results.",
    de: "Care plus SEO, Conversion-Tests auf Produktseiten und Auswertung der Ergebnisse.",
  },
  {
    topic: "partnership", name: "Partnership", price: 2490, hours: 16,
    en: "Store development, campaign management and monthly planning for your team.",
    de: "Shop-Entwicklung, Kampagnenbetreuung und monatliche Planung mit Ihrem Team.",
  },
] as const satisfies readonly {
  topic: Topic; name: string; price: number; hours: number; en: string; de: string;
}[];

function Hours({ hours, lang }: { hours: number; lang: Lang }) {
  return <div className={s.hours}>
    <svg viewBox="0 0 42 42" aria-hidden="true">
      {Array.from({ length: 16 }, (_, i) =>
        <path key={i} transform={`rotate(${i * 22.5} 21 21)`}
          d={i % 4 === 0 ? "M21 2v8" : "M21 2v5"} stroke={i < hours ? "currentColor" : "#51665c"}
          strokeWidth="2" strokeLinecap="round" />
      )}
      <path d="M21 13v8l5 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" fill="none" />
    </svg>
    {lang === "de" ? `Bis zu ${hours} Stunden` : `Up to ${hours} hours`}
  </div>;
}

export default function ServiceRates({lang, slug}: {lang: Lang; slug?: Specialty}) {
  if (slug === "development") return null;
  const de = lang === "de";
  const items: Project[] = projectKeys[slug ?? "hub"].map(key => projects[key]);
  const support = !slug || slug === "maintenance";
  const money = new Intl.NumberFormat(de ? "de-DE" : "en-GB", {
    style: "currency", currency: "EUR", maximumFractionDigits: 0, minimumFractionDigits: 0,
  });
  const taxNote = de
    ? "Nur für Unternehmen. Alle Preise netto zzgl. ggf. anfallender Umsatzsteuer."
    : "For businesses only. All prices exclude VAT where applicable.";
  return <>
    <section id="projects" aria-labelledby="project-rates-title" className={s.rates} data-detail={!!slug}>
      <p className={s.label}>{!slug && "05 / "}{de ? "Einzelprojekte" : "One-off projects"}</p>
      <h2 id="project-rates-title">{de ? "Projektpreise." : "Project pricing."}</h2>
      <p className={s.intro}>{de
        ? "Sie erhalten vor dem Start ein Angebot mit Umfang, Preis und Termin."
        : "Before work begins, you get a quote covering the scope, fee and delivery date."}</p>
      <div className={s.items}>
        {items.map(({topic, price, fixed, ...copy}) => {
          const [name, detail] = copy[lang];
          const id = "rate-" + topic + (price === null ? "-quote" : "");
          return <a className={s.row} key={id} href={"#contact-" + topic}
            aria-labelledby={id + " " + id + "-price " + id + "-action"} aria-describedby={id + "-detail"}>
            <h3 id={id}>{name}</h3>
            <p id={id + "-detail"}>{detail}</p>
            <div className={s.amount} id={id + "-price"}>
              {price !== null && <small>{fixed ? (de ? "Festpreis" : "Fixed fee") : (de ? "ab" : "from")}</small>}
              <strong>{price === null ? (de ? "Auf Anfrage" : "On request") : money.format(price)}</strong>
            </div>
            <span className={s.arrow}><ArrowUpRight/></span>
            <span className={s.sr} id={id + "-action"}>{de ? "Projekt anfragen" : "Request a quote"}</span>
          </a>;
        })}
      </div>
      <p className={s.note}>{taxNote}</p>
    </section>
    {support && <section id="support" aria-labelledby="monthly-rates-title" className={s.support}>
      <p className={s.label}>{!slug && "06 / "}{de ? "Monatliche Betreuung" : "Monthly support"}</p>
      <h2 id="monthly-rates-title">{de ? "Nach dem Start." : "After launch."}</h2>
      <p className={s.intro}>{de
        ? "Wir vereinbaren den Umfang gemeinsam. Das monatliche Stundenkontingent gilt für alle Leistungen des Pakets zusammen."
        : "We agree the scope with you first. The monthly hours cover all work in the plan combined."}</p>
      <div className={s.plans}>
        {plans.map(plan=><article key={plan.topic}>
          <div className={s.heading}>
            <h3>{plan.name}</h3>
            <Hours lang={lang} hours={plan.hours}/>
          </div>
          <div className={s.month}><strong>{money.format(plan.price)}</strong> {de ? "/ Monat" : "/ month"}</div>
          <p>{plan[lang]}</p>
          <a href={"#contact-" + plan.topic}>{de ? plan.name + " anfragen" : "Discuss " + plan.name}<ArrowUpRight/></a>
        </article>)}
      </div>
      <p className={s.note}>{taxNote} {de ? "Werbebudget und Lizenzen sind separat zu zahlen." : "Ad spend and licences are separate."}</p>
    </section>}
  </>;
}
