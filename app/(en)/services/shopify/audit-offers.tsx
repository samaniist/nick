import {Preview,samples} from "@/components/commerce/journey";
import Link from "next/link";
import { ArrowUpRight } from "@/components/icons";
import { localize, type Lang } from "@/lib/i18n";
import type { Specialty } from "./specialties/catalog";
import type { services } from "./inquiry-types";
import s from "./audit-offers.module.css";

type Audit = {
  slug: Specialty;
  topic: typeof services[number][0];
  name: string;
  net: number;
  checkout: `https://buy.stripe.com/${string}`;
  en: string;
  de: string;
};

// Stripe amounts include German VAT. Change the payment link when changing a price.
const audits = [
  {
    slug: "speed-optimization", topic: "speed-audit", name: "Speed", net: 290,
    checkout: "https://buy.stripe.com/00w4gCb2adJn3Hh6Ep1B601",
    en: "We test your home, collection and product pages on mobile. See which images, scripts and apps to tackle first.",
    de: "Wir testen Start-, Kategorie- und Produktseite auf dem Smartphone. Sie erfahren, welche Bilder, Skripte und Apps den Shop bremsen.",
  },
  {
    slug: "conversion-optimization", topic: "cro-audit", name: "Conversion", net: 490,
    checkout: "https://buy.stripe.com/00w7sO3zIdJn3HhbYJ1B600",
    en: "We follow one buying journey from product page to cart and checkout. Get specific changes to test at each step.",
    de: "Wir prüfen einen Kaufweg von der Produktseite über den Warenkorb bis zum Checkout. Sie erhalten konkrete Testideen für jeden Schritt.",
  },
  {
    slug: "seo", topic: "audit", name: "SEO", net: 690,
    checkout: "https://buy.stripe.com/7sY00m8U2fRv2DdfaV1B602",
    en: "We review up to 50 URLs in one language for indexing issues, competing pages and gaps in internal links. Get examples for each fix.",
    de: "Wir prüfen bis zu 50 URLs in einer Sprache auf Indexierungsprobleme, konkurrierende Seiten und fehlende interne Links. Jede Empfehlung enthält ein Beispiel.",
  },
] as const satisfies readonly Audit[];

function AuditIcon({ name }: { name: string }) {
  return <svg className={s.icon} viewBox="0 0 86 70" fill="none" stroke="currentColor"
    strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {name === "Speed" ? <>
      {Array.from({ length: 31 }, (_, i) => <path key={i} d={i%5 ? "M43 7v5" : "M43 5v10"}
        strokeWidth={i%5 ? 1.3 : 2} transform={`rotate(${i * 8 - 120} 43 40)`} opacity={i > 22 ? .28 : 1}/>)}
      <circle cx="43" cy="40" r="5" fill="currentColor" />
      <path d="M37 44l28-19-20 19Z" fill="currentColor"/>
    </> : name === "SEO" ? <>
      {[25,21,17,13,9].map((r,i) => <circle key={r} cx={36+i} cy={30+i} r={r} opacity={1-i*.17}/>)}
      <path d="M54 48l16 16" strokeWidth="5"/>
      <path d="M31 30h10m-5-5v10" />
    </> : <>
      {[0,1,2,3,4,5].map(i=><ellipse key={i} cx="43" cy={16+i*8} rx={35-i*5} ry={10-i*.85}
        fill="currentColor" fillOpacity=".04" strokeWidth="1.5" opacity={.45+i*.11}/>)}
      <path d="M43 12v45" strokeDasharray="1 4"/>
    </>}
  </svg>;
}

export default function AuditOffers({ lang, slug }: { lang: Lang; slug?: Specialty }) {
  const list = audits.filter(audit => !slug || slug === audit.slug);
  if (!list.length) return null;
  const de = lang === "de";
  const c = (en: string, german: string) => de ? german : en;
  const money = (price: number, decimals: number) => new Intl.NumberFormat(de ? "de-DE" : "en-GB", {
    style: "currency", currency: "EUR", minimumFractionDigits: decimals, maximumFractionDigits: decimals,
  }).format(price);
  return <section id="audits" className={s.section + (slug ? " " + s.single : "")} aria-labelledby="audit-title">
    <div className={s.intro}>
      <p className={s.label}>{c("Shopify / One-off audits", "Shopify / Einmalige Audits")}</p>
      <h2 id="audit-title">{c("What to fix first.", "Was hat Priorität?")}</h2>
      <p>{c(
        "Choose a report for one public store. Delivery estimates start when we have your full brief. We confirm the date by email. Implementation is quoted separately.",
        "Sie erhalten einen Bericht für einen öffentlich zugänglichen Shop mit Maßnahmen nach Priorität. Die voraussichtliche Bearbeitungszeit beginnt mit vollständigen Angaben. Den Termin bestätigen wir per E-Mail. Die Umsetzung bieten wir separat an."
      )}</p>
      <p>{c(
        "Business customers only. Pay via Stripe if your company is based in Germany. Elsewhere, request an invoice so we can check the applicable VAT first.",
        "Nur für Unternehmen. Mit Firmensitz in Deutschland zahlen Sie über Stripe. Für andere Länder fragen Sie bitte eine Rechnung an, damit wir die Umsatzsteuer vorab klären können."
      )} <Link href={localize("/datenschutz#stripe", lang)}>{c("Privacy", "Datenschutz")}</Link></p>
    </div>
    <div className={s.cards}>
      {list.map(a => {
        const name = a.name + c(" Audit", "-Audit");
        const total = money(a.net * 119 / 100, 2);
        return <article data-days={samples[a.topic][0]} key={a.slug} className={s.card} id={a.topic + "-offer"}>
          <div className={s.head}><AuditIcon name={a.name}/><h3>{name}</h3></div>
          <div className={s.included}><p>{a[lang]}</p><Preview id={a.topic} lang={lang}/></div>
          <div className={s.price}>
            <strong>{money(a.net,0)}</strong> {c("net", "netto")}
            <span>{total} {c("incl. 19% German VAT", "inkl. 19 % MwSt.")}</span>
          </div>
          <a className={s.pay} href={a.checkout} rel="noreferrer" aria-label={name + " · " + c("Germany, pay via Stripe", "Deutschland, über Stripe zahlen") + " · " + total}>
            {c("Germany · Pay via Stripe", "Deutschland · Zu Stripe")} <ArrowUpRight/>
          </a>
          <a className={s.enquiry} href={"#contact-" + a.topic}
            aria-label={name + " · " + c("Outside Germany, request an invoice", "Außerhalb Deutschlands, Rechnung anfragen")}>
            {c("Other countries · Request invoice", "Andere Länder · Rechnung anfragen")} <ArrowUpRight/>
          </a>
        </article>;
      })}
    </div>
  </section>;
}
