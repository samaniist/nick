"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowUpRight } from "@/components/icons";
import type { Lang } from "@/lib/i18n";
import s from "./shopify-work.module.css";

// Excerpts from the two public campaigns below, using the imagery on those pages.
// The studio tour is separate from the merchant's storefront and checkout.
const campaigns = [
  { key: "hpr", name: "HPR Retinoid 0.3%", url: "https://onelogy.com/pages/hpr-retinoid-0-3-serum" },
  { key: "alpha", name: "Alpha Arbutin 2%", url: "https://onelogy.com/pages/alpha-arbutin-2-serum" },
] as const;

type Intro = [string, string, number, number];
const stories: Record<string, Intro> = {
  development: [
    "We built two Shopify landing pages for Onélogy. A shopper can jump straight to the right product form or see how the serum works first.",
    "Für Onélogy haben wir zwei Shopify-Landingpages entwickelt. Wer sich schon entschieden hat, gelangt direkt zur Packungsauswahl. Alle anderen können sich zuerst die Anwendung ansehen.",
    0, 0,
  ],
  seo: [
    "Onélogy sells serum in tablets. On these two pages, the headings name the ingredient and the questions below them explain the unfamiliar format.",
    "Onélogy verkauft Serum in Tablettenform. Auf beiden Seiten nennen die Überschriften den Wirkstoff. Die Fragen darunter erklären das ungewohnte Format.",
    1, 0,
  ],
  "speed-optimization": [
    "Which image should load first? On both Onélogy pages, the main product photograph gets priority. The steps further down load as the shopper approaches them.",
    "Welches Bild soll zuerst laden? Bei Onélogy hat das Produktfoto auf beiden Seiten Vorrang. Die Bilder zur Anwendung laden erst, wenn man sich dem Abschnitt nähert.",
    0, 1,
  ],
  "theme-customization": [
    "Two products needed different buying options. We built a simple pack selector for Alpha Arbutin and a choice between one-time orders and subscriptions for HPR.",
    "Zwei Produkte brauchten unterschiedliche Kaufoptionen. Für Alpha Arbutin haben wir eine Packungsauswahl entwickelt, bei HPR kommt die Wahl zwischen Einzelkauf und Abo hinzu.",
    1, 2,
  ],
  "product-import": [
    "What does a Shopify variant look like to a customer? On these pages, each pack size has its own price and passes its own variant to the cart.",
    "Wie sieht eine Shopify-Variante für Käufer aus? Auf beiden Seiten hat jede Packungsgröße einen eigenen Preis. Im Warenkorb landet die gewählte Variante.",
    0, 2,
  ],
  "conversion-optimization": [
    "One page answers “What does a dose cost?” The other shows how a tablet replaces a bottle. We designed both paths to end at the pack selector.",
    "Was kostet eine Anwendung? Wie ersetzt eine Tablette das Fläschchen? Wir haben für Onélogy zwei Seiten entwickelt, die von diesen Fragen zur Packungswahl führen.",
    0, 2,
  ],
  maintenance: [
    "A theme update can affect both buying journeys. These Onélogy pages show why we check the jump to the offer, the selected pack and the purchase type separately.",
    "Ein Theme-Update kann beide Kaufwege verändern. Die Onélogy-Seiten zeigen, warum wir den Sprung zum Angebot, die Packungsauswahl und die Kaufart einzeln prüfen.",
    1, 2,
  ],
};
const overview: Intro = [
  "How do you sell a serum that starts as a dry tablet? We built two Shopify landing pages for Onélogy. Explore the decisions behind each one.",
  "Wie verkauft man ein Serum, das als trockene Tablette beginnt? Für Onélogy haben wir zwei Shopify-Landingpages entwickelt. Entdecken Sie, wie beide Seiten zum Kauf führen.",
  0, 0,
];

const ritual = ["open", "water", "mix", "apply"] as const;

export function ShopifyWork({ lang, slug }: { lang: Lang; slug: string }) {
  const de = lang === "de";
  const t = (en: string, german: string) => de ? german : en;
  const [en, german, firstBrand, firstStep] = stories[slug] ?? overview;
  const [brand, setBrand] = useState(firstBrand);
  const [step, setStep] = useState(firstStep);
  const current = campaigns[brand];
  const hpr = current.key === "hpr";
  const src = (file: string) => "/commerce/shopify/" + current.key + "-" + file + ".webp";

  const scenes = [
    {
      label: t("First view", "Einstieg"),
      title: hpr ? t("A price buyers can compare.", "Ein Preis, den man vergleichen kann.") :
        t("Start with the shopper’s question.", "Die Frage der Käufer zuerst."),
      text: hpr ?
        t("The opening shows the pack price, the number of tablets and the cost of one dose together. A single tap takes the shopper to the sizes.",
          "Direkt beim Einstieg stehen Packungspreis, Tablettenzahl und Preis pro Anwendung zusammen. Ein Klick führt zur Auswahl der Größe.") :
        t("The headline names the skin concern. Just below it, two short answers explain how to activate the serum and what to expect from the formula.",
          "Die Überschrift nennt das Hautanliegen. Direkt darunter erklären zwei kurze Antworten die Anwendung und die Besonderheiten der Rezeptur."),
    },
    {
      label: t("How it works", "Anwendung"),
      title: t("Four pictures explain the format.", "Vier Bilder erklären das Prinzip."),
      text: hpr ?
        t("The sequence shows the tablet turning into a serum, from peeling the seal to applying it. Each step has its own caption, so it works without sound.",
          "Die Bildfolge zeigt, wie die Tablette zum Serum wird, vom Öffnen bis zum Auftragen. Jeder Schritt hat einen eigenen Text und funktioniert ohne Ton.") :
        t("A side-by-side comparison explains what changes when the serum comes in tablets. These four photographs then show the routine.",
          "Ein direkter Vergleich erklärt den Unterschied zum Serum aus der Flasche. Anschließend zeigen diese vier Fotos die Anwendung."),
    },
    {
      label: t("Pack choice", "Packungswahl"),
      title: hpr ? t("Size first. Then frequency.", "Erst die Menge, dann der Rhythmus.") :
        t("One choice before the cart.", "Eine Auswahl vor dem Warenkorb."),
      text: hpr ?
        t("The form pairs 32, 64 and 96 tablets with the price per dose. A separate control lets buyers choose a one-time order or a subscription.",
          "Das Formular zeigt für 32, 64 und 96 Tabletten jeweils den Preis pro Anwendung. Danach folgt die Wahl zwischen Einzelkauf und Abo.") :
        t("Shoppers select one, two or three packs with a total price beside each option. The selected variant goes to the cart. Subscription details stay on the product page.",
          "Einzel-, Doppel- und Dreierpack stehen jeweils mit Gesamtpreis zur Wahl. Die gewählte Variante kommt in den Warenkorb. Details zum Abo bleiben auf der Produktseite."),
    },
  ];
  const scene = scenes[step];
  const sequence = [t("Peel", "Öffnen"), t("Add water", "Wasser dazu"), t("Mix", "Mischen"), t("Apply", "Auftragen")];
  const packAlt = t("Onélogy packaging and tablets", "Onélogy Verpackung und Tabletten") + " · " + current.name;
  return (
    <section className={s.work} id="work" aria-labelledby="onelogy-title">
      <div className={s.intro}>
        <div>
          <div className={s.eyebrow}>{t("Client work", "Kundenprojekt")} <span>/</span> Shopify</div>
          <h2 id="onelogy-title">Onélogy<span>.</span></h2>
        </div>
        <p>{t(en,german)}</p>
      </div>
      <div className={s.tabs} role="group" aria-label={t("Choose a landing page", "Landingpage wählen")}>
        {campaigns.map((c,i) =>
          <button key={c.key} type="button" aria-pressed={i===brand} onClick={() => setBrand(i)}>
            <span aria-hidden="true">0{i+1}</span> {c.name}
          </button>)}
      </div>
      <div className={s.spread}>
        <div className={s.photos} data-grid={step===1 ? "quad" : "pair"} data-product={current.key} key={current.key+step}>
          {step === 1 ? ritual.map((file,i) =>
            <div className={s.frame} key={file}>
              <Image fill unoptimized src={src(file)} alt={sequence[i] + " · " + current.name}/>
              <span>{i+1} · {sequence[i]}</span>
            </div>) :
          <>
            <div className={s.frame + " " + s.pack}><Image fill unoptimized src={src("pack")} alt={packAlt}/></div>
            <div className={s.frame}>
              <Image fill unoptimized src={src(step===0 ? "apply" : "texture")}
                alt={step===0 ? t("Applying the serum", "Auftragen des Serums") : t("Serum texture","Textur des Serums")}/>
            </div>
          </>}
        </div>
        <div className={s.story}>
          <div className={s.track} role="group" aria-label={t("Explore this page", "Seite erkunden")}>
            {scenes.map(({ label },i)=>
              <button type="button" key={label} aria-pressed={i===step} onClick={()=>setStep(i)}>{label}</button>)}
          </div>
          <div className={s.content} aria-live="polite" aria-atomic="true">
            <span className={s.sr}>{current.name} · </span>
            <h3>{scene.title}</h3>
            <p>{scene.text}</p>
          </div>
          <div className={s.position}>
            <span aria-hidden="true">0{step+1} / 03</span>
            <button type="button" onClick={()=>setStep((step+1)%scenes.length)}>
              {step===2?t("Start again","Von vorn"):t("Next detail","Weiter")}
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="M3 12h17M13 5l7 7-7 7"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
      <div className={s.links}>
        <p>{t("Open the live pages", "Im Live-Shop ansehen")}</p>
        {campaigns.map(c=><a key={c.key} href={c.url} target="_blank" rel="noopener noreferrer"
          aria-label={t("Open Onélogy landing page for ", "Onélogy-Landingpage öffnen für ")+c.name}>
          {c.name} <ArrowUpRight/>
        </a>)}
        <a className={s.pricing} href="#pricing">{t("See pricing","Zu den Preisen")} <ArrowUpRight/></a>
      </div>
    </section>
  );
}
