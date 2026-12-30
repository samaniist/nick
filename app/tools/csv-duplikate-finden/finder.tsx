"use client";

import { useMemo, useRef, useState } from "react";
import { ArrowDown, ArrowLeft, ArrowRight } from "@/components/icons";
import { measure } from "../preisvergleich/measure";
import { detect, parseCSV, type Sheet } from "../preisvergleich/engine";
import { exportRows, findDuplicates, type Keep } from "./engine";
import s from "./finder.module.css";

const format = new Intl.NumberFormat("de-DE");
const pageSize = 10;
const example = parseCSV(
  "SKU;Farbe;Artikel;EK netto\nNX-120;Sand;Schale;8,40\nNX-304;Blau;Becher;4,20\nNX-120;Grau;Schale;8,40\nNX-220;Sand;Kanne;21,00\nNX-304;Blau;Becher;4,80\nNX-120;Sand;Schale;8,90\n;Weiß;Teller;9,90\nnx-220;Sand;Kanne;21,50"
);

async function readFile(file: File) {
  if (!file.size) throw new Error("Die Datei ist leer.");
  if (file.size > 10_000_000) throw new Error("Bitte verwenden Sie eine Datei mit maximal 10 MB.");
  if (!/\.(csv|tsv|xlsx)$/i.test(file.name)) throw new Error("Bitte wählen Sie eine CSV-, TSV- oder XLSX-Datei.");
  const buffer = await file.arrayBuffer();
  if (/\.xlsx$/i.test(file.name)) {
    const { readExcel } = await import("../preisvergleich/excel");
    return readExcel(buffer);
  }
  let text: string;
  try { text = new TextDecoder("utf-8", { fatal: true }).decode(buffer); }
  catch { text = new TextDecoder("windows-1252").decode(buffer); }
  return parseCSV(text, 1, true);
}

function download(csv: string, name: string) {
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 30_000);
}

function Inspection({ sheet, sample, onClear }: { sheet: Sheet; sample: boolean; onClear: () => void }) {
  const [columns, setColumns] = useState(() => [Math.max(0, detect(sheet, "shop").sku)]);
  const [ignoreCase, setIgnoreCase] = useState(false);
  const [keep, setKeep] = useState<Keep>("first");
  const [page, setPage] = useState(0);
  const result = useMemo(() => columns.length ? findDuplicates(sheet, columns, ignoreCase) : null,
    [sheet, columns, ignoreCase]);
  const all = columns.length === sheet.headers.length;
  const selected = new Set(columns);
  const display = [...columns, ...sheet.headers.map((_, i) => i).filter((i) => !selected.has(i))];
  const pages = Math.ceil((result?.matches.length ?? 0) / pageSize);

  function choose(indices: number[]) {
    setColumns(indices);
    setPage(0);
  }
  function save(mode: Keep | "duplicates") {
    if (!result) return;
    const filename = mode === "duplicates" ? "duplikate" : "bereinigt";
    if (!sample) measure("duplikate","export");
    download(exportRows(sheet, result, mode), (sample ? "beispiel-" : "") + filename + ".csv");
  }

  return <>
    <div className={s.card}>
      <div>
        <h3>Welche Spalten müssen übereinstimmen?</h3>
        <p>Wählen Sie zum Beispiel SKU und Farbe, um Varianten getrennt zu prüfen. Leerzeichen am Anfang und Ende zählen beim Vergleich nicht.</p>
        <label className={s.check}>
          <input type="checkbox" checked={ignoreCase} onChange={(e) => { setIgnoreCase(e.target.checked); setPage(0); }}/>
          Groß- und Kleinschreibung ignorieren
        </label>
      </div>
      <fieldset className={s.selector}>
        <legend>Vergleichsspalten</legend>
        <div className={s.top}>
          <span>{columns.length} von {sheet.headers.length} ausgewählt</span>
          <button type="button" className={s.link} onClick={() => choose(all ? [] : sheet.headers.map((_, i) => i))}>
            {all ? "Alle abwählen" : "Alle auswählen"}
          </button>
        </div>
        <div className={s.chips}>
          {sheet.headers.map((name, i) => <label key={i} data-active={selected.has(i)}>
            <input type="checkbox" checked={selected.has(i)} onChange={(e) =>
              choose(e.target.checked ? [...columns, i] : columns.filter((col) => col !== i))}/>
            <span>{name.trim() || "Spalte " + (i + 1)}</span>
            <small>{i + 1}</small>
          </label>)}
        </div>
      </fieldset>
    </div>
    {!result ? <p className={s.warning} role="status">Bitte wählen Sie mindestens eine Vergleichsspalte aus.</p> : <>
      <dl className={s.stats} aria-live="polite" aria-atomic="true">
        <div><dt>Duplikatgruppen</dt><dd>{format.format(result.groupCount)}</dd></div>
        <div><dt>Zeilen in Gruppen</dt><dd>{format.format(result.matches.length)}</dd></div>
        <div><dt>Entfernbare Zeilen</dt><dd>{format.format(result.removable)}</dd></div>
        <div><dt>Zeilen nach Bereinigung</dt><dd>{format.format(sheet.rows.length - result.removable)}</dd></div>
      </dl>
      {result.skipped > 0 && <p className={s.note}>Bei {format.format(result.skipped)} von {format.format(sheet.rows.length)} Datenzeilen fehlen Vergleichswerte. Diese Zeilen bleiben in der bereinigten Liste erhalten und zählen beim Vergleich nicht mit.</p>}
      {result.matches.length ? <>
        <div className={s.top}>
          <h3>Treffer prüfen</h3>
          <label className={s.choice}>Je Gruppe
            <select value={keep} onChange={(e) => setKeep(e.target.value as Keep)}>
              <option value="first">Erste Zeile behalten</option>
              <option value="last">Letzte Zeile behalten</option>
            </select>
          </label>
        </div>
        <p className={s.note}>Datenzeilen zählen ab 1, ohne Kopf- und Leerzeilen. Die gewählten Spalten stehen in der Vorschau vorn.</p>
        <div className={s.tableWrap} role="region" aria-label="Treffer nach Gruppe" tabIndex={0}>
          <table>
            <thead><tr>
              <th scope="col">Gruppe</th><th scope="col">Zeile</th><th scope="col">Bereinigung</th>
              {display.map((i) => <th key={i} scope="col" data-selected={selected.has(i)}>
                {sheet.headers[i].trim() || "Spalte " + (i + 1)}
              </th>)}
            </tr></thead>
            <tbody>{result.matches.slice(page * pageSize, (page + 1) * pageSize).map((match) => (
              <tr key={match.index} data-new={match.first}>
                <th scope="row">{format.format(match.group)}</th>
                <td>{format.format(match.index + 1)}</td>
                <td><span className={s.status} data-keep={match[keep]}>{match[keep] ? "Bleibt" : "Entfällt"}</span></td>
                {display.map((i) => <td key={i}><div>{sheet.rows[match.index][i]}</div></td>)}
              </tr>
            ))}</tbody>
          </table>
        </div>
        {pages > 1 && <div className={s.pages}>
          <button type="button" disabled={!page} aria-label="Vorherige Seite" onClick={() => setPage(page - 1)}><ArrowLeft/></button>
          <span aria-live="polite">Seite {format.format(page + 1)} von {format.format(pages)}</span>
          <button type="button" disabled={page === pages - 1} aria-label="Nächste Seite" onClick={() => setPage(page + 1)}><ArrowRight/></button>
        </div>}
      </> : <h3 className={s.clear}>{result.skipped === sheet.rows.length ? "Keine vollständigen Vergleichswerte." : "Keine Duplikate gefunden."}</h3>}
      <div className={s.actions}>
        <button type="button" onClick={() => save(keep)}>Bereinigte CSV <ArrowDown/></button>
        {!!result.matches.length && <button type="button" onClick={() => save("duplicates")}>Alle Treffer als CSV <ArrowDown/></button>}
      </div>
      <p className={s.note}>Die bereinigte Liste behält die ursprüngliche Reihenfolge. {!!result.matches.length && "Die Trefferliste enthält alle Zeilen je Gruppe, auch die beibehaltenen. "}Jeder Export enthält alle Spalten als Werte (UTF-8, Semikolon). Ein Apostroph schützt vor möglichen Formeln.</p>
    </>}
    <button className={s.link} type="button" onClick={onClear}>{sample ? "Beispiel schließen" : "Zurücksetzen"}</button>
  </>;
}

export default function Finder({ demo }: { demo: number }) {
  const input = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<{ name: string; sheet: Sheet } | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [drag, setDrag] = useState(false);
  const [closedDemo, setClosedDemo] = useState(0);
  const showDemo = demo !== closedDemo;

  async function load(files: FileList | null) {
    if (!files?.length || busy) return;
    if (files.length !== 1) { setError("Bitte wählen Sie nur eine Datei aus."); return; }
    const source = files[0];
    setError("");
    setBusy(true);
    try {
      const sheet = await readFile(source);
      if (sheet.rows.length > 50_000 || sheet.headers.length > 1_000) {
        throw new Error("Bitte kürzen Sie die Datei auf maximal 50.000 Datenzeilen und 1.000 Spalten.");
      }
      measure("duplikate","pruefung");
      setFile({ name: source.name, sheet });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Datei nicht lesbar. Bitte als CSV speichern.");
    } finally { setBusy(false); }
  }

  return <div className={s.finder}>
    <div className={s.title}>
      <h2>Duplikate finden.</h2>
      <button type="button" className={s.link} onClick={() => { if (!showDemo) measure("duplikate","beispiel"); setClosedDemo(showDemo ? demo : -1); }}>
        {showDemo ? (file ? "Zurück zu Ihrer Datei" : "Eigene Datei prüfen") : "Beispiel ausprobieren"} <ArrowRight/>
      </button>
    </div>
    {showDemo && <>
      <p className={s.file} role="status">Fiktive Beispieldaten · {example.rows.length} Datenzeilen</p>
      <Inspection key={demo} sheet={example} sample onClear={() => setClosedDemo(demo)}/>
    </>}
    <div hidden={showDemo}>
      {file ? <>
        <div className={s.file}>
          <span>{file.name} · {format.format(file.sheet.rows.length)} Datenzeilen</span>
          <button type="button" className={s.link} onClick={() => setFile(null)}>Datei entfernen</button>
        </div>
        <Inspection sheet={file.sheet} sample={false} onClear={() => setFile(null)}/>
      </> : <div className={s.card}>
        <div>
          <h3>Eine Liste, ein Abgleich.</h3>
          <p>Wählen Sie eine Datei mit Kopfzeile. Anschließend bestimmen Sie, ob eine einzelne Spalte oder eine Kombination übereinstimmen muss.</p>
          <p>CSV, TSV oder XLSX · bis 10 MB und 50.000 Datenzeilen. Bei Excel zählt das erste Blatt mit mindestens zwei Spalten.</p>
        </div>
        <input hidden ref={input} type="file" accept=".csv,.tsv,.xlsx" aria-label="Datei auswählen"
          onChange={(e) => { void load(e.target.files); e.target.value = ""; }}/>
        <button type="button" className={s.drop} disabled={busy} data-drag={drag} onClick={() => input.current?.click()}
          onDragOver={(e) => { e.preventDefault(); setDrag(true); }} onDragLeave={() => setDrag(false)}
          onDrop={(e) => { e.preventDefault(); setDrag(false); void load(e.dataTransfer.files); }}>
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.45" aria-hidden="true">
            <path d="M12 16V3m-5 5 5-5 5 5M3 15v4a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-4"/>
          </svg>
          <span>{busy ? "Wird gelesen …" : "Datei auswählen"}</span>
          <small>oder hier ablegen</small>
        </button>
        {error && <p className={s.warning} role="alert">{error}</p>}
      </div>}
    </div>
  </div>;
}
