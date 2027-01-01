import Image from "next/image";
import {ArrowDown,ArrowUpRight} from "@/components/icons";
import type {Lang} from "@/lib/i18n";
import {describe,type Focus} from "./offers";
import s from "./journey.module.css";

export function IntroActions(props:Focus) {
  const {item,label,action,jump,de,isShop}=describe(props);
  const c=(en:string,ger:string)=>de?ger:en;
  return <div data-brand={props.brand} className={s.intro}>
    <a className={s.from} href={isShop?"#pricing":"#"+item.target}>
      <span>{item[props.lang]}</span>
      <span>{label} {de?"netto":"net"}</span><ArrowDown/>
    </a>
    <div className={s.actions}>
      <a className={s.primary} href={jump}>{action} {jump==="#contact" ? <ArrowUpRight/> : <ArrowDown/>}</a>
      <a className={s.workLink} href="#work">{isShop ? c("See live work","Live-Projekte") : c("See client work","Referenzen")}<ArrowDown/></a>
    </div>
  </div>;
}

export function Founder({lang,brand}:{lang:Lang;brand:Focus["brand"]}) {
  const de=lang==="de";
  return <div className={s.founder} data-brand={brand}>
    <div className={s.bio}>
      <Image src="/commerce/saman.webp" unoptimized width={660} height={697} alt="Saman Pouryaghma"/>
      <div>
        <span>{de?"Ihr Ansprechpartner":"Your point of contact"}</span>
        <b>Saman Pouryaghma</b>
        <small>{de?"Gründer, Nexlytic · München":"Founder, Nexlytic · Munich"}</small>
      </div>
    </div>
    <p>{de ? "Seit 13 Jahren arbeite ich an Websites und im E-Commerce. Ich lese Ihre Anfrage persönlich und melde mich innerhalb eines Werktags." :
      "I’ve spent 13 years working in web development and e-commerce. I’ll read your brief personally and reply within one business day."}</p>
    <div className={s.direct}>
      <a href="mailto:hello@nexlytic.de">hello@nexlytic.de <ArrowUpRight/></a>
      <a href="https://wa.me/4917670767725" target="_blank" rel="noopener noreferrer">WhatsApp <ArrowUpRight/></a>
    </div>
  </div>;
}

export const samples = {
  "speed-audit": [3,"Mobile speed","Mobile Ladezeit","The first product image loads only after the carousel script runs.","Das erste Produktbild lädt erst, wenn das Galerie-Skript ausgeführt wird.","Put the lead image in the initial HTML. Keep the remaining slides lazy-loaded. Repeat the test on the same device.","Das erste Bild direkt im HTML ausliefern, weitere Bilder erst bei Bedarf laden. Auf demselben Gerät erneut messen."],
  "cro-audit": [5,"Choosing a pack","Packung auswählen","Changing pack size updates the photo but leaves the previous unit price visible.","Beim Wechsel der Packungsgröße ändert sich das Bild, der Stückpreis bleibt gleich.","Update the price, quantity and basket button together. Check the selected variant in the basket.","Preis, Menge und Warenkorb-Button gemeinsam aktualisieren. Die gewählte Variante im Warenkorb prüfen."],
  audit: [7,"Collection pages","Kategorieseiten","A filtered collection and its parent target the same query. Internal links are split between them.","Eine gefilterte Kategorie und ihre Hauptseite bedienen dieselbe Suchanfrage. Interne Links verteilen sich auf beide.","Choose the page that matches the query. Align the collection links and check the canonical and sitemap against that URL.","Passende Zielseite auswählen. Kategorielinks vereinheitlichen und Canonical sowie Sitemap mit der Ziel-URL abgleichen."],
  "listing-audit":[2,"Variant clarity","Varianten unterscheiden","The title names a size, but shoppers have to zoom in to see how many pieces they receive.","Der Titel nennt die Größe. Die Stückzahl erkennt man erst beim Vergrößern des Bildes.","Add the verified pack count beside the dimensions. Check that the same information appears on every child ASIN.","Die bestätigte Stückzahl bei den Maßen ergänzen. Die Angaben für jede Child-ASIN abgleichen."],
  "listing-optimization":[5,"Product title","Produkttitel","Glass storage set, assorted sizes","Vorratsdosen aus Glas, verschiedene Größen","Glass food containers with lids, set of 3, 400 / 700 / 1,000 ml","Glas-Frischhaltedosen mit Deckel, 3er-Set, 400 / 700 / 1.000 ml"],
  "ppc-audit":[5,"Search terms","Suchbegriffe","A broad keyword attracts clicks for a spare part. The listing sells only the complete assembly.","Ein weit gefasstes Keyword führt zu Klicks für ein Ersatzteil. Angeboten wird nur die komplette Baugruppe.","Check the search term report against actual orders and margin. Exclude the exact spare-part query if the offer cannot meet it.","Suchbegriff mit Bestellungen und Marge abgleichen. Die konkrete Ersatzteilanfrage ausschließen, wenn das Angebot sie nicht abdeckt."],
} as const;

export function Preview({id,lang}:{id:keyof typeof samples;lang:Lang}) {
  const de=lang==="de";
  const sample=samples[id];
  const rewrite=id==="listing-optimization";
  return <div className={s.sample} data-days={sample[0]}>
    <div className={s.delivery}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" width="17" height="17" aria-hidden="true">
        <circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>
      </svg>
      {de?"Ca. "+sample[0]+" Arbeitstage":"Est. "+sample[0]+" business days"}
    </div>
    <details>
      <summary>{rewrite?(de?"Textbeispiel ansehen":"See a sample rewrite"):(de?"Beispiel aus einem Audit":"Preview a sample finding")}</summary>
      <div>
        <span>{de?"Beispiel":"Illustration"} · {sample[de?2:1]}</span>
        <dl>
          <dt>{rewrite?(de?"Vorher":"Before"):(de?"Beobachtung":"Finding")}</dt>
          <dd>{sample[de?4:3]}</dd>
          <dt>{rewrite?(de?"Nachher":"After"):(de?"Nächster Schritt":"Next step")}</dt>
          <dd>{sample[de?6:5]}</dd>
        </dl>
      </div>
    </details>
  </div>;
}
