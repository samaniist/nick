import { ArrowUpRight } from "@/components/icons";
import type { Tool } from "./catalog";
import c from "./review.module.css";

const subjects = {
  preischeck: "Wir prüfen die Zuordnung Ihrer Artikel und zeigen, wo Preisänderungen eine manuelle Kontrolle brauchen.",
  marge: "Wir prüfen anhand Ihrer Einkaufspreise und Kosten, wo Ihre Marge unter Druck gerät.",
  verkaufspreis: "Wir prüfen, ob Ihre Preisregeln auch nach Rabatten und Gebühren die Zielmarge abdecken.",
  duplikate: "Wir prüfen, welche Spalten Ihre Varianten eindeutig unterscheiden und wo echte Duplikate vorliegen.",
};
export default function Review({tool}:{tool:Tool}) {
  return <aside className={c.review} aria-label="Kostenlose Stichprobe">
    <div><h3>20 Zeilen kostenlos prüfen lassen</h3><p>{subjects[tool]}</p></div>
    <a href="#kontakt">Zur kostenlosen Prüfung <ArrowUpRight/></a>
  </aside>;
}
