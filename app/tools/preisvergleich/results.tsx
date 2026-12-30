import { useMemo, useState } from "react";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight } from "@/components/icons";
import { exportCSV, type Result } from "./engine";
import { measure } from "./measure";
import s from "./preis.module.css";

const status = {
  ok: "Ziel erreicht", low: "Unter Zielmarge", loss: "Verlust", noSale: "Ohne VK",
  invalid: "Daten prüfen", duplicate: "Nummer doppelt", new: "Neu in Liste 2", missing: "Fehlt in Liste 2",
};
const rules: Record<string, (row: Result) => boolean> = {
  "Alle Ergebnisse": () => true,
  "EK gestiegen": r => (r.change ?? 0) > 0,
  "EK gesunken": r => (r.change ?? 0) < 0,
  "EK unverändert": r => r.change === 0,
  "Unter Ziel inkl. Verlust": r => ["low", "loss"].includes(r.status),
  ...Object.fromEntries(Object.entries(status).map(([key, title]) => [title, (row: Result) => row.status === key])),
};
const money = new Intl.NumberFormat("de-DE", {style: "currency", currency: "EUR"});
const decimal = new Intl.NumberFormat("de-DE", {maximumFractionDigits: 2});
const price = (value: number | null) => value === null ? "—" : money.format(value);
const percent = (value: number | null) => value === null ? "—" : decimal.format(value) + " %";
const pageSize = 25;
const stats = [
  ["Abgeglichen", (r: Result) => r.change !== null],
  ["EK gestiegen", rules["EK gestiegen"]],
  ["Unter Ziel inkl. Verlust", rules["Unter Ziel inkl. Verlust"]],
  ["Verlust", rules.Verlust],
] as const;

export default function Results({ rows, target, demo, onClose }: {
  rows: Result[]; target: number; demo: boolean; onClose: () => void;
}) {
  const [filter, setFilter] = useState("Alle Ergebnisse");
  const [term, setTerm] = useState("");
  const [page, setPage] = useState(0);
  const hits = useMemo(() => {
    const search = term.trim().toLowerCase();
    return rows.filter(row => rules[filter](row) && (!search || row.sku.toLowerCase().includes(search)));
  }, [term, rows, filter]);
  const counts = useMemo(() => stats.map(([, test]) => rows.filter(test).length), [rows]);
  const hasMargins = rows.some(row => row.margin !== null);
  const pages = Math.ceil(hits.length / pageSize);

  function download() {
    const blob = new Blob([exportCSV(hits)], {type: "text/csv;charset=utf-8"});
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = demo ? "Nexlytic-Beispiel.csv" : "Nexlytic-Preischeck.csv";
    link.click();
    if (!demo) measure("export");
    setTimeout(() => URL.revokeObjectURL(link.href), 30000);
  }
  function changePage(next: number) {
    setPage(next);
    document.getElementById("treffer")?.scrollIntoView({block: "start"});
  }

  return <section className={s.report} id="ergebnis" tabIndex={-1} data-demo={demo}>
    <div className={s.toolHead}>
      <h2>{demo ? "Beispielauswertung." : "Ihre Auswertung."}</h2>
      <button type="button" className={s.under} onClick={onClose}><ArrowLeft/>{demo ? "Eigene Listen vergleichen" : "Zu den Einstellungen"}</button>
    </div>
    <p className={s.help}>{demo && "Fiktive Beispieldaten · "}Zielmarge {percent(target)} · Alle Preise netto in Euro</p>
    <dl className={s.summary}>
      {stats.map(([label], i) => <div key={label}>
        <dt>{label}</dt>
        <dd>{!hasMargins && i >= 2 ? "—" : decimal.format(counts[i])}</dd>
      </div>)}
    </dl>
    {!counts[0] && <p className={s.error} role="alert">Keine vergleichbaren Artikel. Prüfen Sie die gewählten Spalten, die Schreibweise der Artikelnummern und das Preisformat.</p>}
    {!!counts[0] && !hasMargins && <p className={s.help}>Für die Margenberechnung fehlt ein gültiger Verkaufspreis (VK) in der ersten Liste.</p>}
    {rows.some(r => r.status === "duplicate" || r.status === "invalid") &&
      <p className={s.help}>Doppelte Nummern erscheinen einmal. Prüfen Sie markierte Zeilen auf leere Artikelnummern und ungültige Preise. Preise müssen positiv sein und dürfen maximal zwei Nachkommastellen haben.</p>}
    <div className={s.filters} id="treffer">
      <input type="search" aria-label="Artikelnummer suchen" placeholder="Artikelnummer suchen" value={term} onChange={e => { setTerm(e.target.value); setPage(0); }}/>
      <select aria-label="Ergebnisse filtern" value={filter} onChange={e => { setFilter(e.target.value); setPage(0); }}>
        {Object.keys(rules).map(label => <option key={label}>{label}</option>)}
      </select>
      <button className={s.primary} type="button" onClick={download} disabled={!hits.length}>
        {term.trim() || filter !== "Alle Ergebnisse" ? "Auswahl als CSV" : "CSV herunterladen"} <ArrowDown/>
      </button>
    </div>
    <div className={s.tableWrap} role="region" tabIndex={0} aria-label="Ergebnisse des Preisvergleichs">
      <table>
        <thead><tr>{["Artikel-Nr.", "EK bisher", "EK neu", "Änderung", "VK", "Marge", "Ziel-VK", "Status"].map(label =>
          <th scope="col" key={label}>{label}</th>)}</tr></thead>
        <tbody>
          {hits.slice(page * pageSize, (page + 1) * pageSize).map((row, i) => <tr key={i}>
            <th scope="row">{row.sku || "—"}</th>
            <td data-label="EK bisher">{price(row.oldCost)}</td><td data-label="EK neu">{price(row.newCost)}</td>
            <td data-label="Änderung">{(row.change ?? 0) > 0 && "+"}{percent(row.change)}</td>
            <td data-label="VK">{price(row.sale)}</td><td data-label="Marge">{percent(row.margin)}</td><td data-label="Ziel-VK">{price(row.suggested)}</td>
            <td data-label="Status"><span className={s.status} data-kind={row.status}>{status[row.status]}</span></td>
          </tr>)}
        </tbody>
      </table>
    </div>
    <div className={s.pager}>
      <p role="status">{hits.length ? decimal.format(hits.length) + " Treffer" : "Keine Treffer für diese Auswahl"}</p>
      {pages > 1 && <div>
        <button type="button" disabled={!page} onClick={() => changePage(page - 1)} aria-label="Vorherige Seite"><ArrowLeft/></button>
        {page + 1} / {pages}
        <button type="button" disabled={page === pages - 1} onClick={() => changePage(page + 1)} aria-label="Nächste Seite"><ArrowRight/></button>
      </div>}
    </div>
    <p className={s.help}>EK = Einkaufspreis · VK = Verkaufspreis · Marge = (VK − neuer EK) / VK × 100. Die Berechnung berücksichtigt keine weiteren Kosten.</p>
    <div className={s.next}>
      {demo ? <button className={s.primary} type="button" onClick={onClose}>Eigene Dateien wählen <ArrowRight/></button> :
        <button className={s.under} type="button" onClick={onClose}>Zielmarge ändern <ArrowLeft/></button>}
      <a href="#kontakt" className={s.under}>Preisabgleich automatisieren <ArrowUpRight/></a>
    </div>
  </section>;
}
