"use client";

import { useState } from "react";
import s from "./growth-demo.module.css";

type Slug = "seo" | "speed-optimization" | "conversion-optimization" | "product-import";
type Local = { de: boolean; second: boolean };

function Collection({ de, second }: Local) {
  return <>
    <div className={s.search}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <circle cx="10" cy="10" r="6.8"/><path d="m15 15 6 6"/>
      </svg>
      {de ? "Leinenhemden" : "Linen shirts"}
    </div>
    <div className={s.routes} aria-hidden="true">
      <svg viewBox="0 0 200 40" preserveAspectRatio="none" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M100 0V8Q100 18 90 18H42Q32 18 32 28V40" stroke={second ? "#a0b4a9" : "currentColor"} strokeDasharray={second ? "3 3" : undefined}/>
        <path d="M100 0V8Q100 18 110 18H158Q168 18 168 28V40" stroke={second ? "currentColor" : "#a0b4a9"} strokeDasharray={second ? undefined : "3 3"}/>
      </svg>
    </div>
    <div className={s.choices}>
      {[false,true].map(direct => <div key={String(direct)} data-active={direct===second}>
        <svg aria-hidden="true" viewBox="0 0 56 48">
          <path fill={direct === second ? "#a4efbb" : "#c2d5cb"} d="m20 3-10 5L1 23l10 5 3-5v21q14 3 28 0V23l3 5 10-5-9-15-10-5Z"/>
          <path d="m18 4 4 10 6-4 6 4 4-10M28 10v35M14 12v11m28-11v11" fill="none" stroke="#214b36" strokeWidth="1.1"/>
          <path fill="#28533d" d="M20 3q8-2 16 0l-8 7Z"/>
        </svg>
        <span>{direct ? (de ? "Kollektion" : "Collection") : (de ? "Sommer + Filter" : "Summer + filter")}</span>
      </div>)}
    </div>
    <div className={s.caption}>{second
      ? (de ? "Menü und Ratgeber führen direkt zu den Leinenhemden." : "The menu and guide link directly to the linen collection.")
      : (de ? "Käufer wählen in der Sommerkollektion den Filter „Leinen“." : "Shoppers filter the summer collection by fabric.")}</div>
  </>;
}

function Banner({ de, second }: Local) {
  return <>
    <div className={s.landscape}>
      <svg viewBox="0 0 480 180" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="campaign-sky" x2="0" y2="1">
            <stop stopColor="#92c8bf"/><stop offset="1" stopColor="#fce2b3"/>
          </linearGradient>
          <linearGradient id="campaign-lake" x2="0" y2="1">
            <stop stopColor="#b5ecda"/><stop offset="1" stopColor="#4a8f84"/>
          </linearGradient>
        </defs>
        <path fill="url(#campaign-sky)" d="M0 0h480v180H0z"/>
        <circle cx="237" cy="55" r="31" fill="#ffffd9"/>
        <path d="M0 120V75l72-27 79 26 19-9 68 33 65-42 33 7 52-28 92 31v54Z" fill="#6ca293"/>
        <path d="M0 111V49q49 26 96 24t120 36l59-23 27 3 39-12 33 2 106-39v71Z" fill="#386e61"/>
        <path fill="url(#campaign-lake)" d="M0 110h480v70H0z"/>
        <path stroke="#d3fae0" strokeWidth="1.8" d="M211 115h45m-26 6h28m-18 6h34m-88 8h51m-89 6h60m12 6h32m-16 9h44M113 119h27m171 6h49"/>
        <path fill="#123d31" d="M0 180V83Q59 99 78 119l93 22-53 2 38 14 64 23Zm480 0V94l-49 14-30 20-84 10 28 9-45 18-51 15Z"/>
        <path d="M210 37q4-1 8 3 3-6 7-6m25-10q4-1 7 2 2-4 6-4" fill="none" stroke="#2b5246" strokeWidth="1.6" strokeLinecap="round"/>
      </svg>
      <div data-cropped={second} className={s.crop}/>
    </div>
    <div className={s.file}>
      <span>{second ? (de ? "Zuschnitt" : "Cropped image") : (de ? "Volle Breite" : "Full width")}</span>
      <strong>{second ? "720 × 900" : "2400 × 900"} px</strong>
    </div>
    <div className={s.caption}>{second
      ? (de ? "Die mobile Datei enthält nur den sichtbaren Ausschnitt." : "The mobile file contains only the visible crop.")
      : (de ? "Das Handy lädt auch die abgedunkelten Bildbereiche." : "The phone also downloads the shaded areas.")}</div>
  </>;
}

function Packs({ de, second }: Local) {
  return <>
    <div className={s.packs}>
      {[7,28].map((doses,i) => <div key={doses} className={s.pack}>
        <div className={s.box} aria-hidden="true"><span>{String(doses).padStart(2,"0")}</span></div>
        <strong>{i ? (de ? "Nachfüllpack" : "Refill") : (de ? "Starterset" : "Starter")}</strong>
        <span>{de ? doses+" Dosen" : doses+" doses"} · {de ? (i ? "70 €" : "21 €") : (i ? "€70" : "€21")}</span>
        <b>{second ? (de ? (i ? "2,50 €" : "3,00 €") + " / Dosis" : (i ? "€2.50" : "€3.00") + " / dose") : (de ? "Gesamtpreis" : "Total price")}</b>
      </div>)}
    </div>
    <div className={s.caption}>{second
      ? (de ? "Die Nachfüllpackung kostet pro Dosis 0,50 € weniger." : "Each dose costs €0.50 less with the refill.")
      : (de ? "Welches Angebot ist pro Dosis günstiger?" : "Which pack costs less per dose?")}</div>
  </>;
}

function Import({ de, second }: Local) {
  return <>
    <div className={s.file}>
      <strong>{de ? "Jacken.csv" : "Jackets.csv"}</strong>
      <span className={s.state} data-ok={second}>{second ? (de ? "Vorschlag" : "Proposed match") : (de ? "Konflikt" : "Conflict")}</span>
    </div>
    <table className={s.csv}>
      <thead><tr><th>{de ? "Größe" : "Size"}</th><th>Barcode</th><th>SKU</th></tr></thead>
      <tbody>{["M","L"].map((size,i) => <tr key={size}>
        <td>{size}</td><td>…{i ? "8524" : "8517"}</td>
        <td><span data-ok={second}>JK-42{second && "-"+size}</span></td>
      </tr>)}</tbody>
    </table>
    <div className={s.caption}>{second
      ? (de ? "Beide Barcodes passen zu eigenen Varianten. Die Freigabe steht aus." : "Each barcode matches a separate variant. Both changes await approval.")
      : (de ? "Eine SKU kommt zweimal vor. Beide Zeilen bleiben gesperrt." : "A repeated SKU puts both rows on hold.")}</div>
  </>;
}

const demos = {
  seo: [Collection, ["Filter route","Direct link"], ["Über Filter","Direktlink"]],
  "speed-optimization": [Banner, ["Desktop file","Mobile crop"], ["Desktopbild","Mobilbild"]],
  "conversion-optimization": [Packs, ["Total price","Price per dose"], ["Gesamtpreis","Preis je Dosis"]],
  "product-import": [Import, ["Supplier file","Match barcodes"], ["Lieferdatei","Barcode prüfen"]],
} as const;

export default function GrowthDemo({slug,lang}:{slug:Slug;lang:"en"|"de"}) {
  const de = lang === "de";
  const [index, setIndex] = useState(0);
  const [Graphic, enLabels, deLabels] = demos[slug];
  return <div className={s.demo}>
    <div className={s.card}>
      <div className={s.switcher} role="group" aria-label={de ? "Ansicht wechseln" : "Change view"}>
        {(de ? deLabels : enLabels).map((text,i) => <button key={text} type="button" onClick={()=>setIndex(i)} aria-pressed={i===index}>{text}</button>)}
      </div>
      <div aria-live="polite" aria-atomic="true" className={s.content}>
        <Graphic de={de} second={index===1}/>
      </div>
    </div>
  </div>;
}
