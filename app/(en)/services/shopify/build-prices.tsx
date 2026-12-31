import { ArrowUpRight, Check } from "@/components/icons";
import type { Lang } from "@/lib/i18n";
import s from "./build-prices.module.css";

const packages = [
  {
    key: "launch", name: "Launch", price: 1290,
    en: [
      "A free Shopify theme set up for one market and one language",
      "Up to 5 products without variants",
      "You provide the finished copy, photos and brand assets",
      "Payment and delivery setup with a test order",
      "1 round of revisions",
    ],
    de: [
      "Kostenloses Shopify-Theme für einen Markt und eine Sprache eingerichtet",
      "Bis zu 5 Produkte ohne Varianten",
      "Sie liefern fertige Texte, Fotos und Markenmaterial",
      "Zahlung und Versand einrichten und eine Testbestellung durchführen",
      "1 Korrekturrunde",
    ],
  },
  {
    key: "signature", name: "Signature", price: 3490,
    en: [
      "A theme tailored to your brand",
      "Up to 20 products and 50 variants in total",
      "2 custom Liquid sections",
      "Technical on-page SEO and a tracking check",
      "2 rounds of revisions",
    ],
    de: [
      "Individuell an Ihre Marke angepasstes Theme",
      "Bis zu 20 Produkte und insgesamt 50 Varianten",
      "2 individuell entwickelte Liquid-Abschnitte",
      "Technische Onpage-SEO und Prüfung des Trackings",
      "2 Korrekturrunden",
    ],
  },
  {
    key: "custom", name: "Custom", price: 6490,
    en: [
      "Custom shopping experience and page templates",
      "Up to 2 languages with translations you supply",
      "Planning for complex variants and collections",
      "Launch and redirect plan",
      "3 rounds of revisions",
    ],
    de: [
      "Individueller Kaufprozess und eigene Seitenvorlagen",
      "Bis zu 2 Sprachen mit Ihren Übersetzungen",
      "Planung komplexer Varianten und Kollektionen",
      "Plan für den Shopstart und die Weiterleitungen",
      "3 Korrekturrunden",
    ],
  },
] as const;

// A shared oblique projection keeps the illuminated fascias, glass and plinths
// aligned as the storefront grows from a single window to a full showroom.
function Storefront({ tier }: { tier: number }) {
  const width = 108 + tier * 40;
  const height = 78 + tier * 7;
  const sign = 24 + tier * 5;
  const panes = 2 + tier;
  const bay = (width - 16) / panes;
  const id = "build-model-" + tier;
  const paint = (part: string) => "url(#" + id + "-" + part + ")";
  const body = "M0 0h" + width + "l44 -26h-" + width + "Z";
  return (
    <svg className={s.model} viewBox="0 0 320 180" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={id + "-metal"}>
          <stop stopColor="#64897b"/><stop offset=".04" stopColor="#254941"/>
          <stop offset=".38" stopColor="#8fb9a6"/><stop offset=".63" stopColor="#365e51"/>
          <stop offset=".96" stopColor="#0d2821"/><stop offset="1" stopColor="#85bfaa"/>
        </linearGradient>
        <linearGradient id={id + "-glass"} x1="0" x2=".8" y1="0" y2="1">
          <stop stopColor="#264840"/><stop offset=".28" stopColor="#0b211d"/>
          <stop offset=".69" stopColor="#194539"/><stop offset="1" stopColor="#76d5ab"/>
        </linearGradient>
        <linearGradient id={id + "-light"} x1="0" y1="0" x2=".8" y2="1">
          <stop stopColor="#f1fff0"/><stop offset=".52" stopColor="#9bffc9"/>
          <stop offset="1" stopColor="#2fa675"/>
        </linearGradient>
        <linearGradient id={id + "-roof"} x1=".2" y1="0" x2=".8" y2="1">
          <stop stopColor="#1c3430"/><stop offset="1" stopColor="#508675"/>
        </linearGradient>
      </defs>
      <ellipse cx="160" cy="142" rx={width * .53 + 24} ry="15" fill="#030b09" opacity=".6" />
      <g transform={`translate(${138 - width / 2} ${136 - width * .085}) skewY(9.65)`} strokeLinejoin="round">
        <path d={`M-12 6h${width + 23}l55 -33v7L${width + 11} 13H-12Z`} fill={paint("metal")} />
        <path d={`M-12 6h${width + 23}l55 -33H43Z`} fill="#26483e" stroke="#90d4b8"/>
        <path d={`M-12 10h${width + 23}l55 -33`} fill="none" stroke="#9dffcc" strokeWidth="1.2"/>
        <g transform={`translate(0 ${-height})`}>
          <path d={body} fill={paint("roof")} stroke="#a8d7c6"/>
          <path d={`M11 -4h${width - 19}l28 -17H39Z`} fill="#162621" stroke="#6b9484"/>
          <g transform={`translate(${width} 0) skewY(-30.58)`}>
            <rect width="44" height={height} fill="#142b24" stroke="#649b85"/>
            {Array.from({ length: 7 }, (_, i) =>
              <path key={i} d={`M${5 + i * 5.6} 7v${height - 13}`} stroke="#43695c" strokeWidth="1.8"/>
            )}
            <rect width="44" height="2" fill={paint("light")}/>
          </g>
          <rect width={width} height={height} fill="#101e1c" stroke="#799e92"/>
          <rect width={width} height="2.4" fill={paint("light")}/>
          <rect y="4" width={width} height={sign - 4} fill={paint("metal")} opacity=".42"/>
          <path d="M-9 5H9L-9 6Z" fill="#c6ffdc" transform={`translate(${width/2} ${sign/2 - 2})`}/>
          <path d="M-10 5V-5H-6L-1 1V-5H2V5H-2L-7-1V5ZM4-5H10L4 5Z" fill="#ddffec" transform={`translate(${width / 2} ${sign / 2 + 1})`}/>
          {Array.from({length: panes}, (_, i) => {
            const door = i === Math.floor(panes / 2);
            return <g key={i} transform={`translate(${9 + i * bay} ${sign + 3})`}>
              <rect width={bay - 2} height="51" fill={paint("glass")} stroke="#6a9c8b"/>
              <path d="M1 1H24L1 39ZM29 1H35L4 50H1V45Z" fill="#ddffea" opacity=".1"/>
              {door ? <>
                <rect x="3" y="3" width={bay - 8} height="48" stroke="#97d6bb" fill="none"/>
                <rect x="6" y="22" width="1.8" height="14" rx=".8" fill="#ccffe9"/>
              </> : <>
                <rect x="3" y="40" width={bay - 8} height="10" fill="#123d30"/>
                <rect x="3" y="39" width={bay - 8} height="1" fill="#97f4be"/>
                <path d="M13 25H25L28 39H10ZM15 25Q15 16 19 16T23 25" stroke="#bafdd6" strokeWidth="1.4" fill="none"/>
                <path d="M13 25H25L28 39H10Z" fill={paint("light")}/>
              </>}
            </g>;
          })}
          {tier === 0 ? <g transform={`translate(0 ${sign - 5})`}>
            {Array.from({length: 9}, (_, i) => <g key={i} transform={`translate(${12 * i} 0)`}>
              <path d="M0 0H12L1 14H-11Z" fill={i % 2 ? "#246a50" : paint("light")}/>
              <path d="M-11 14H1V16Q-5 24-11 16Z" fill={i % 2 ? "#174a39" : "#86d9a6"}/>
            </g>)}
          </g> : <g transform={`translate(0 ${sign})`}>
            <path d={`M0 0H${width}l-16 9H-16Z`} fill={paint("roof")} stroke="#54826c"/>
            <rect x="-16" y="9" width={width} height="2.5" fill={paint("light")}/>
            {tier === 2 && [-14, width - 5].map(x=>
              <rect key={x} x={x} y="12" width="3" height="47" fill={paint("metal")}/>
            )}
          </g>}
        </g>
      </g>
    </svg>
  );
}

export default function BuildPrices({lang}: {lang: Lang}) {
  const de = lang === "de";
  const price = new Intl.NumberFormat(de ? "de-DE" : "en-GB", {
    style: "currency", currency: "EUR", maximumFractionDigits: 0,
  });

  return <section id="build-pricing" className={s.section} aria-labelledby="build-heading">
    <p className={s.kicker}>Shopify / {de ? "Projektpreise" : "Build pricing"}</p>
    <h2 id="build-heading">{de ? "Ihr Shop, drei Pakete." : "Three ways to build your store."}</h2>
    <p className={s.terms}>
      {de
        ? "Nur für Unternehmen. Einmalige Nettopreise zzgl. ggf. anfallender MwSt. Sie erhalten vor der Zahlung ein individuelles Angebot."
        : "For businesses only. One-off prices exclude VAT where applicable. You’ll receive a tailored quote before payment."}
    </p>
    <div className={s.grid}>
      {packages.map((plan, index) => <article key={plan.key} className={s.package}>
        <Storefront tier={index}/>
        <div className={s.details}>
          <h3>{plan.name}</h3>
          <p className={s.price}>
            <span>{de ? "ab" : "from"}</span>{" "}<strong>{price.format(plan.price)}</strong>
          </p>
          <ul>{plan[lang].map(item => <li key={item}><Check/><span>{item}</span></li>)}</ul>
          <a href={"#contact-" + plan.key}>
            {de ? plan.name + " anfragen" : "Enquire about " + plan.name}<ArrowUpRight/>
          </a>
        </div>
      </article>)}
    </div>
    <p className={s.note}>{de
      ? "Shopify-Gebühren, Lizenzen für Premium-Themes und Apps, Werbebudget und Übersetzungen sind nicht enthalten. Für Integrationen und größere Sortimente erstellen wir ein separates Angebot."
      : "Shopify fees, premium theme and app licences, ad spend and translation costs are separate. We quote integrations and larger catalogues individually."}</p>
  </section>;
}
