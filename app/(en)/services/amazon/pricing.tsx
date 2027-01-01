import {Preview,samples} from "@/components/commerce/journey";
import { ArrowDown, ArrowUpRight, Check } from "@/components/icons";
import type { Lang } from "@/lib/i18n";
import type { AmazonKind } from "./content";
import s from "./service.module.css";

type Props = { kind: AmazonKind; lang: Lang };
type Package = [string, string, number, string[]];
type Item = [string, number, boolean];
const purchases = [
  { id: "listing-audit", title: "Amazon Listing Audit", price: 149, url: "https://buy.stripe.com/4gM7sO1rA8p391B6Ep1B603",
    en: "One public ASIN. Get a prioritised report on search terms, copy and gallery issues. You make the changes.",
    de: "Eine öffentliche ASIN. Sie erhalten einen priorisierten Bericht zu Suchbegriffen, Text und Galerie. Die Umsetzung übernehmen Sie." },
  { id: "listing-optimization", title: "Amazon Listing Optimization", price: 349, url: "https://buy.stripe.com/5kQdRcfiq9t7cdNe6R1B604",
    en: "The Essential package. We research and rewrite one listing for one market in one language. You receive copy ready to upload and two rounds of revisions.",
    de: "Das Essential-Paket. Wir recherchieren und texten ein Listing für einen Marktplatz in einer Sprache. Inklusive zwei Korrekturrunden und fertiger Texte zum Einpflegen." },
  { id: "ppc-audit", title: "Amazon PPC Audit", price: 390, url: "https://buy.stripe.com/9B69AW9Y69t7a5Fe6R1B605",
    en: "Up to ten campaigns in one market. We review search terms, spend and bids and send a plan. We’ll arrange a secure report transfer after checkout. No campaign edits.",
    de: "Bis zu zehn Kampagnen auf einem Marktplatz. Sie erhalten einen Maßnahmenplan zu Suchbegriffen, Kosten und Geboten. Die sichere Übermittlung der Berichte klären wir nach dem Kauf. Keine Änderungen an Kampagnen." },
] as const;

export const directOrder = (kind: AmazonKind) => ["agency","listing-optimization","ppc"].includes(kind);

function euros(lang: Lang, amount: number, exact = false) {
  return new Intl.NumberFormat(lang === "de" ? "de-DE" : "en-IE", {
    style: "currency", currency: "EUR", minimumFractionDigits: exact ? 2 : 0, maximumFractionDigits: exact ? 2 : 0,
  }).format(amount);
}

function Stack({ count }: {count: number}) {
  return <svg width="48" height="48" viewBox="0 0 48 48" fill="none" aria-hidden="true">
    {Array.from({ length: count }, (_, i) =>
      <path key={i} d="M24 19 45 29 24 39 3 29Z" transform={"translate(0 " + (-i * 8) + ")"}
        stroke="currentColor" fill="#171716" strokeWidth="1.25" />)}
  </svg>;
}

export function Pricing({ kind, lang }: Props) {
  const de = lang === "de";
  const t = (en: string, german: string) => de ? german : en;
  const agency = kind === "agency";
  const listing = agency || kind === "listing-optimization";
  const store = agency || kind === "brand-store";
  const monthly = agency || kind === "account-management" || kind === "ppc";
  const items: [AmazonKind, ...Item][] = [
    ["listing-optimization", t("Listing copy and keywords · 1 ASIN", "Listing-Texte und Keywords · 1 ASIN"),349,false],
    ["product-images", t("Gallery design · 7 images", "Galeriegestaltung · 7 Produktbilder"),590,false],
    ["aplus-content", t("Standard A+ Content · 5 modules", "Standard A+ Content · 5 Module"),690,false],
    ["aplus-content", t("Brand Story · 1 brand", "Brand Story · 1 Marke"),490,false],
    ["ppc", t("PPC campaign setup", "PPC-Kampagnen einrichten"),490,true],
    ["catalog-management", t("Repair a parent–child variation family", "Eine Variantenfamilie reparieren"),390,true],
    ["listing-optimization", t("Additional marketplace · per product", "Weiterer Marktplatz · pro Produkt"),249,true],
  ];
  const shown = items.filter(([key]) => agency || key === kind);
  const scope = t("One product, one marketplace, one language. Two rounds of revisions and desktop and mobile checks. Supply your photos and verified product details. We check A+ eligibility before quoting.",
    "Ein Produkt, ein Marktplatz, eine Sprache. Zwei Korrekturrunden und Prüfung auf Desktop und Smartphone. Sie liefern Fotos und belegbare Produktangaben. Wir prüfen die A+ Berechtigung vor dem Angebot.");
  const plans = (id: string, name: string, note: string, packages: Package[]) =>
    <div className={s.plans} id={id}>
      <h3>{name}</h3>
      <p className={s.note}>{note}</p>
      <div className={s.cards}>
        {packages.map(([code, title, price, features], i) => <article key={code} className={s.package}>
          <div className={s.planLabel}><h4>{title}</h4><Stack count={i+1}/></div>
          <div className={s.price}>{euros(lang,price)}{id === "monthly" && <small>{t(" / month"," / Monat")}</small>}</div>
          <ul>{features.map(text => <li key={text}><Check/>{text}</li>)}</ul>
          <a className={s.outline} href={"#contact-" + code}>{t("Request a quote","Angebot anfragen")} <ArrowUpRight/></a>
        </article>)}
      </div>
    </div>;

  return <section className={s.section} id="pricing">
    <div className={s.wrap}>
      <div className={s.kicker}>{t("Pricing","Preise")} / EUR</div>
      <h2>{t("What does it cost?", "Was kostet das?")}</h2>
      <p className={s.note}>{t("Business prices excluding VAT. Amazon fees and advertising spend are separate.", "Nettopreise für Unternehmen zzgl. USt. Amazon-Gebühren und Werbebudget kommen separat hinzu.")}</p>
      {agency && <div className={s.jump}>{[["audits",t("Book online","Online buchen")],["listings","Listings"],["stores","Brand Stores"],["monthly",t("Monthly plans","Monatspakete")],["individual",t("Individual services","Einzelleistungen")]].map(([id,label])=><a href={"#"+id} key={id}>{label}<ArrowDown/></a>)}</div>}
      {directOrder(kind) && <div id="audits" className={s.plans}>
        <h3>{t("Book online","Online buchen")}</h3>
        <p className={s.note}>{t("German businesses can pay once via Stripe. Have a public ASIN or Amazon link ready. Based elsewhere? Request an invoice so we can confirm the applicable tax first.", "Unternehmen mit Sitz in Deutschland zahlen einmalig über Stripe. Halten Sie eine ASIN oder einen öffentlichen Amazon-Link bereit. Bei Sitz im Ausland klären wir die Steuer vorab per Rechnungsanfrage.")}</p>
        <p className={s.clock}>{t("Estimates start once we receive all required details and reports. We confirm your delivery date by email.", "Die Zeitangaben gelten ab Eingang aller nötigen Angaben und Berichte. Den Liefertermin bestätigen wir per E-Mail.")}</p>
        <div className={s.checkout}>
          {purchases.filter(p => agency || (kind === "ppc") === (p.id === "ppc-audit")).map(p =>
            <article key={p.id} className={s.order} data-days={samples[p.id][0]}>
              <div><h4>{p.id === "listing-optimization" ? t("Amazon Listing Optimization","Amazon Listing-Optimierung") : p.title}</h4><p>{p[lang]}</p><Preview lang={lang} id={p.id}/></div>
              <div><strong>{euros(lang,p.price)} <small>{t("net","netto")}</small></strong><p>{euros(lang, p.price * 119 / 100, true)} {t("incl. 19% VAT","inkl. 19 % USt.")}</p></div>
              <div><a className={s.cta} href={p.url} aria-label={p.title + " · " + t("Pay via Stripe","Mit Stripe bezahlen")}>{t("Pay via Stripe","Mit Stripe bezahlen")} <ArrowUpRight/></a>
                <a className={s.invoice} href={"#contact-"+p.id}>{t("Request an invoice","Rechnung anfragen")}</a></div>
            </article>)}
        </div>
      </div>}
      {listing && plans("listings",t("Product listings","Produktlistings"),scope,[
        ["essential","Essential",349,[t("Keyword research","Keyword-Recherche"),t("Title, bullets and description","Titel, Stichpunkte und Beschreibung"),t("Backend search terms","Backend-Suchbegriffe")]],
        ["growth","Growth",849,[t("Everything in Essential","Alle Essential-Leistungen"),t("Seven product images","Sieben Produktbilder"),t("Gallery sequence and infographics","Galerieabfolge und Infografiken")]],
        ["premium","Premium",1490,[t("Everything in Growth","Alle Growth-Leistungen"),t("Five Standard A+ modules","Fünf Standard-A+ Module"),t("Module copy and layouts","Modultexte und Gestaltung")]],
      ])}
      {store && plans("stores","Amazon Brand Stores",t("One marketplace. We check Store access and eligibility before quoting. You provide brand assets and the product list.", "Ein Marktplatz. Wir prüfen Zugang und Berechtigung vor dem Angebot. Sie liefern Markenmaterial und Produktliste."),[
        ["store-launch","Launch",890,[t("One homepage","Eine Startseite"),t("Up to 10 products","Bis zu 10 Produkte")]],
        ["store-signature","Signature",1690,[t("Three pages in total","Insgesamt drei Seiten"),t("Up to 30 products","Bis zu 30 Produkte")]],
        ["store-premium","Premium",2990,[t("Six pages in total","Insgesamt sechs Seiten"),t("Up to 60 products","Bis zu 60 Produkte")]],
      ])}
      {monthly && plans("monthly",t("Monthly management","Monatliche Betreuung"),t("Each plan covers one marketplace. The monthly hours include reporting, reviews and agreed Seller Central cases. We agree extra work with you first.", "Je Paket ein Marktplatz. Berichte, Prüfungen und vereinbarte Seller-Central-Fälle zählen zum Stundenbudget. Mehrarbeit stimmen wir vorab mit Ihnen ab."),[
        ["monthly-ppc","PPC",790,[t("Up to 5 products and €3,000 ad spend","Bis 5 Produkte und 3.000 € Werbebudget"),t("7 hours for advertising only","7 Stunden nur für Werbung"),t("Monthly reporting","Monatsbericht")]],
        ["monthly-growth","Growth",1490,[t("Up to 10 products and €7,500 ad spend","Bis 10 Produkte und 7.500 € Werbebudget"),t("14 hours including PPC and 2 listing updates","14 Stunden inkl. PPC und 2 Listing-Updates"),t("Stock and catalogue checks, selected cases","Bestands- und Katalogprüfung, einzelne Supportfälle"),t("Reports every two weeks","Bericht alle zwei Wochen")]],
        ["monthly-full","Full Management",2490,[t("Up to 25 products and €15,000 ad spend","Bis 25 Produkte und 15.000 € Werbebudget"),t("24 hours including PPC and 4 listing updates","24 Stunden inkl. PPC und 4 Listing-Updates"),t("Stock alerts, catalogue checks and cases","Bestandswarnungen, Katalog und Supportfälle"),t("Weekly reporting","Wöchentlicher Bericht")]],
      ])}
      {shown.length > 0 && <div className={s.plans} id="individual">
        <h3>{t("Individual services","Einzelleistungen")}</h3>
        {["product-images","aplus-content"].includes(kind) && <p className={s.note}>{scope}</p>}
        <dl className={s.rates}>{shown.map(([,label,price,from])=><div key={label}><dt>{label}</dt><dd>{from && t("from ","ab ")}{euros(lang,price)}</dd></div>)}</dl>
      </div>}
      <div className={s.fine}>
        <p>{t("New photography, additional design work, warehousing and tax services are excluded. For large catalogues we first review a sample of product families and quote a pilot.", "Neue Fotos, zusätzliche Gestaltung, Lagerhaltung und Steuerberatung sind nicht enthalten. Bei großen Katalogen prüfen wir zunächst ausgewählte Produktfamilien und kalkulieren ein Pilotprojekt.")}</p>
        <a href="#contact">{t("Discuss your project","Projekt besprechen")} <ArrowUpRight/></a>
      </div>
    </div>
  </section>;
}
