"use client";
import {useState} from "react";
import type {Lang} from "@/lib/i18n";
import {ArrowUpRight, ArrowRight} from "@/components/icons";
import s from "./store.module.css";

const needs=[
  ["build","Build a store","Shop aufbauen","Start with a difficult product.","Mit einem komplexen Produkt starten.","We prototype your most complex product, including variants, delivery rules and mobile checkout. You review the buying journey before we roll it out across the catalogue.","An Ihrem anspruchsvollsten Produkt zeigen wir, wie Varianten, Versand und der mobile Checkout zusammenspielen. Erst nach Ihrer Freigabe übertragen wir den Aufbau auf das Sortiment."],
  ["fix","Fix a problem","Fehler beheben","Show us what broke.","Wo hakt es?","Send the page URL and the steps that trigger the problem. We reproduce it in a copy of the theme and share a preview so you can test the fix before publishing.","Schicken Sie uns die URL und die Schritte, die zum Fehler führen. Wir stellen ihn in einer Theme-Kopie nach und schicken Ihnen die Korrektur vor der Veröffentlichung zur Prüfung."],
  ["redesign","Redesign my shop","Shop neu gestalten","Keep the parts that work.","Bewährtes erhalten.","We map the pages people already find in search and rebuild the shopping experience around them. You get a design preview, a redirect plan and a launch checklist.","Wir prüfen, welche Seiten über die Suche Besucher bringen. Sie erhalten einen Entwurf für den neuen Shop, einen Plan für Weiterleitungen und eine Checkliste für den Wechsel."],
  ["growth","Improve conversion","Mehr Verkäufe","Find the hesitation.","Wo zögern Käufer?","We follow the route from an ad to the product, cart and checkout. We compare mobile and desktop behaviour, check what is measured and propose the first test.","Wir verfolgen den Weg von der Anzeige über Produktseite und Warenkorb bis zum Checkout. Wir vergleichen Mobilgeräte mit dem Desktop, prüfen die Messung und schlagen einen ersten Test vor."],
  ["automation","Automate updates","Abläufe automatisieren","Test one supplier file first.","Zuerst eine Datei prüfen.","We map product and variant IDs to your supplier’s file. A dry run separates valid updates from duplicate SKUs, missing costs and changes that need approval.","Wir ordnen die Lieferantendaten Ihren Varianten zu. Ein Probelauf trennt gültige Änderungen von doppelten Artikelnummern, fehlenden Einkaufspreisen und Freigabefällen."],
  ["care","Manage my store","Shop betreuen","Plan the next release.","Das nächste Update planen.","We agree on a monthly workload and a list of changes. For each release you get a preview, a test record and a clear handover for your team.","Wir vereinbaren den monatlichen Umfang und priorisieren die Änderungen gemeinsam. Zu jedem Update erhalten Sie eine Vorschau, ein Prüfprotokoll und Hinweise für Ihr Team."],
];
export default function ProjectPicker({lang}:{lang:Lang}){
  const de=lang==="de", [index,select]=useState(0);
  const item=needs[index];
  return <div className={s.picker}>
    <div role="group" aria-label={de?"Projekt auswählen":"Choose your project"}>{needs.map(([key,en,ger],i)=>
      <button key={key} type="button" aria-pressed={index===i} aria-controls="next-step" onClick={()=>select(i)}><small>0{i+1}</small>{de?ger:en}<ArrowRight/></button>)}</div>
    <div className={s.advice} id="next-step" aria-live="polite">
      <small className={s.eyebrow}>0{index+1} / {de?"Vorgehen":"Approach"}</small>
      <h3>{item[de?4:3]}</h3><p className={s.body}>{item[de?6:5]}</p>
      <a className={s.lineLink} href={"#contact-"+item[0]}>{de?"Projekt anfragen":"Discuss this project"} <ArrowUpRight/></a>
    </div>
  </div>;
}
