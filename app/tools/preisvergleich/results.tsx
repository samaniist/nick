import type { Lang } from "@/lib/i18n";
import { useMemo, useState } from "react";
import { ArrowDown, ArrowLeft, ArrowRight } from "@/components/icons";
import { exportCSV, type Result } from "./engine";
import { measure } from "./measure";
import s from "./preis.module.css";

const labels = {
  de: {
    all: "Alle Ergebnisse", higher: "EK gestiegen", lower: "EK gesunken", same: "EK unverändert",
    risk: "Unter Ziel inkl. Verlust", ok: "Ziel erreicht", low: "Unter Zielmarge", loss: "Verlust",
    noSale: "Ohne VK", invalid: "Daten prüfen", duplicate: "Nummer doppelt", new: "Neu in Liste 2", missing: "Fehlt in Liste 2",
  },
  en: {
    all: "All results", higher: "Cost increased", lower: "Cost decreased", same: "Cost unchanged",
    risk: "Below target incl. losses", ok: "Target met", low: "Below target", loss: "Loss",
    noSale: "No selling price", invalid: "Check data", duplicate: "Duplicate SKU", new: "New in list 2", missing: "Missing from list 2",
  },
};
const rules: Record<string, (row: Result) => boolean> = {
  all: () => true,
  higher: r => (r.change ?? 0) > 0,
  lower: r => (r.change ?? 0) < 0,
  same: r => r.change === 0,
  risk: r => ["low", "loss"].includes(r.status),
};
const stats = [
  ["matched", (r: Result) => r.change !== null],
  ["higher", rules.higher],
  ["risk", rules.risk],
  ["loss", (r: Result) => r.status === "loss"],
] as const;
const formats = {
  de: {
    money: new Intl.NumberFormat("de-DE", {style: "currency", currency: "EUR"}),
    decimal: new Intl.NumberFormat("de-DE", {maximumFractionDigits: 2}),
    columns: ["Artikel-Nr.", "EK bisher", "EK neu", "Änderung", "VK", "Marge", "Ziel-VK", "Status"],
  },
  en: {
    money: new Intl.NumberFormat("en-GB", {style: "currency", currency: "EUR"}),
    decimal: new Intl.NumberFormat("en-GB", {maximumFractionDigits: 2}),
    columns: ["SKU", "Old cost", "New cost", "Change", "Selling price", "Margin", "Target price", "Status"],
  },
};
const pageSize = 25;

export default function Results({ lang, rows, target, demo, onClose }: {
  lang: Lang; rows: Result[]; target: number; demo: boolean; onClose: () => void;
}) {
  const en = lang === "en";
  const {money, decimal, columns} = formats[lang];
  const status = labels[lang];
  const price = (value: number | null) => value === null ? "—" : money.format(value);
  const percent = (value: number | null) => value === null ? "—" : decimal.format(value) + (en ? "%" : " %");
  const [filter, setFilter] = useState("all");
  const [term, setTerm] = useState("");
  const [page, setPage] = useState(0);
  const hits = useMemo(() => {
    const search = term.trim().toLowerCase();
    return rows.filter(row => (rules[filter]?.(row) ?? row.status === filter) && (!search || row.sku.toLowerCase().includes(search)));
  }, [term, rows, filter]);
  const counts = useMemo(() => stats.map(([, test]) => rows.filter(test).length), [rows]);
  const hasMargins = rows.some(row => row.margin !== null);
  const pages = Math.ceil(hits.length / pageSize);

  function download() {
    const blob = new Blob([exportCSV(hits, lang)], {type: "text/csv;charset=utf-8"});
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = en ? (demo ? "Nexlytic-sample.csv" : "Nexlytic-price-comparison.csv") : (demo ? "Nexlytic-Beispiel.csv" : "Nexlytic-Preischeck.csv");
    link.click();
    if (!demo) measure("preischeck", "export");
    setTimeout(() => URL.revokeObjectURL(link.href), 30000);
  }
  function changePage(next: number) {
    setPage(next);
    document.getElementById("treffer")?.scrollIntoView({block: "start"});
  }

  return <section className={s.report} id="ergebnis" tabIndex={-1} data-demo={demo}>
    <div className={s.toolHead}>
      <h2>{demo ? (en ? "Sample results." : "Beispielauswertung.") : (en ? "Your results." : "Ihre Auswertung.")}</h2>
      <button type="button" className={s.under} onClick={onClose}><ArrowLeft/>{demo ? (en ? "Compare your own lists" : "Eigene Listen vergleichen") : (en ? "Back to settings" : "Zu den Einstellungen")}</button>
    </div>
    <p className={s.help}>{demo && (en ? "Fictional sample data · " : "Fiktive Beispieldaten · ")}{en ? "Target margin " : "Zielmarge "}{percent(target)}{en ? " · All prices in euros excluding VAT" : " · Alle Preise netto in Euro"}</p>
    <dl className={s.summary}>
      {stats.map(([label], i) => <div key={label}>
        <dt>{label === "matched" ? (en ? "Matched" : "Abgeglichen") : status[label]}</dt>
        <dd>{!hasMargins && i >= 2 ? "—" : decimal.format(counts[i])}</dd>
      </div>)}
    </dl>
    {!counts[0] && <p className={s.error} role="alert">{en ? "No matching items to compare. Check your column selections, item numbers and price format." : "Keine vergleichbaren Artikel. Prüfen Sie die gewählten Spalten, die Schreibweise der Artikelnummern und das Preisformat."}</p>}
    {!!counts[0] && !hasMargins && <p className={s.help}>{en ? "To calculate margins, include a valid selling price in the first list." : "Für die Margenberechnung fehlt ein gültiger Verkaufspreis (VK) in der ersten Liste."}</p>}
    {rows.some(r => r.status === "duplicate" || r.status === "invalid") &&
      <p className={s.help}>{en ? "Each duplicate SKU appears once. Check flagged rows for missing item numbers and invalid prices. Prices must be positive with up to two decimal places." : "Doppelte Nummern erscheinen einmal. Prüfen Sie markierte Zeilen auf leere Artikelnummern und ungültige Preise. Preise müssen positiv sein und dürfen maximal zwei Nachkommastellen haben."}</p>}
    <div className={s.filters} id="treffer">
      <input type="search" aria-label={en ? "Search by SKU" : "Artikelnummer suchen"} placeholder={en ? "Search by SKU" : "Artikelnummer suchen"} value={term} onChange={e => { setTerm(e.target.value); setPage(0); }}/>
      <select aria-label={en ? "Filter results" : "Ergebnisse filtern"} value={filter} onChange={e => { setFilter(e.target.value); setPage(0); }}>
        {Object.entries(status).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
      </select>
      <button className={s.primary} type="button" onClick={download} disabled={!hits.length}>
        {term.trim() || filter !== "all" ? (en ? "Download selection" : "Auswahl als CSV") : (en ? "Download CSV" : "CSV herunterladen")} <ArrowDown/>
      </button>
    </div>
    <div className={s.tableWrap} role="region" tabIndex={0} aria-label={en ? "Price comparison results" : "Ergebnisse des Preisvergleichs"}>
      <table>
        <thead><tr>{columns.map(label =>
          <th scope="col" key={label}>{label}</th>)}</tr></thead>
        <tbody>
          {hits.slice(page * pageSize, (page + 1) * pageSize).map((row, i) => <tr key={i}>
            <th scope="row">{row.sku || "—"}</th>
            <td data-label={columns[1]}>{price(row.oldCost)}</td><td data-label={columns[2]}>{price(row.newCost)}</td>
            <td data-label={columns[3]}>{(row.change ?? 0) > 0 && "+"}{percent(row.change)}</td>
            <td data-label={columns[4]}>{price(row.sale)}</td><td data-label={columns[5]}>{percent(row.margin)}</td><td data-label={columns[6]}>{price(row.suggested)}</td>
            <td data-label={columns[7]}><span className={s.status} data-kind={row.status}>{status[row.status]}</span></td>
          </tr>)}
        </tbody>
      </table>
    </div>
    <div className={s.pager}>
      <p role="status">{hits.length ? decimal.format(hits.length) + (en ? (hits.length === 1 ? " result" : " results") : " Treffer") : (en ? "No matching results" : "Keine Treffer für diese Auswahl")}</p>
      {pages > 1 && <div>
        <button type="button" disabled={!page} onClick={() => changePage(page - 1)} aria-label={en ? "Previous page" : "Vorherige Seite"}><ArrowLeft/></button>
        {page + 1} / {pages}
        <button type="button" disabled={page === pages - 1} onClick={() => changePage(page + 1)} aria-label={en ? "Next page" : "Nächste Seite"}><ArrowRight/></button>
      </div>}
    </div>
    <p className={s.help}>{en ? "Margin = (selling price − new purchase cost) / selling price × 100. Other costs are excluded." : "EK = Einkaufspreis · VK = Verkaufspreis · Marge = (VK − neuer EK) / VK × 100. Die Berechnung berücksichtigt keine weiteren Kosten."}</p>
    <div className={s.next}>
      {demo ? <button className={s.primary} type="button" onClick={onClose}>{en ? "Choose your own files" : "Eigene Dateien wählen"} <ArrowRight/></button> :
        <button className={s.under} type="button" onClick={onClose}>{en ? "Change target margin" : "Zielmarge ändern"} <ArrowLeft/></button>}
    </div>
  </section>;
}
