import type { Lang } from "@/lib/i18n";
import { ArrowUpRight } from "@/components/icons";
import type { Tool } from "./catalog";
import c from "./review.module.css";

const subjects = {
  preischeck: "Wir prüfen die Zuordnung Ihrer Artikel und zeigen, wo Preisänderungen eine manuelle Kontrolle brauchen.",
  marge: "Wir prüfen anhand Ihrer Einkaufspreise und Kosten, wo Ihre Marge unter Druck gerät.",
  verkaufspreis: "Wir prüfen, ob Ihre Preisregeln auch nach Rabatten und Gebühren die Zielmarge abdecken.",
  duplikate: "Wir prüfen, welche Spalten Ihre Varianten eindeutig unterscheiden und wo echte Duplikate vorliegen.",
};
const englishSubjects: typeof subjects = {
  preischeck: "We’ll check how your items match across lists and flag price changes that need a closer look.",
  marge: "We’ll review your purchase prices and expenses to show where you’re losing margin.",
  verkaufspreis: "We’ll check whether your pricing rules protect your target margin after discounts and fees.",
  duplikate: "We’ll identify the columns that distinguish your variants and flag genuine duplicates.",
};
export default function Review({tool,lang="de"}:{tool:Tool;lang?:Lang}) {
  const en = lang==="en";
  return <aside className={c.review} aria-label={en ? "Free sample review" : "Kostenlose Stichprobe"}>
    <div><h3>{en ? "Get 20 rows checked for free" : "20 Zeilen kostenlos prüfen lassen"}</h3><p>{(en ? englishSubjects : subjects)[tool]}</p></div>
    <a href="#kontakt">{en ? "Request a free review" : "Zur kostenlosen Prüfung"} <ArrowUpRight/></a>
  </aside>;
}
