"use client";

import type { Lang } from "@/lib/i18n";
import Image from "next/image";
import { useRef, useState, type FormEvent, type PointerEvent } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight } from "@/components/icons";
import { compare, detect, parseCSV, type Mapping, type Result, type Sheet } from "./engine";
import Review from "../_kit/review";
import Results from "./results";
import { measure } from "./measure";
import s from "./preis.module.css";

type Side = "shop" | "supplier";
type FileData = { name: string; sheet: Sheet; map: Mapping };
type Pair = Record<Side, FileData | null>;
const empty = { shop: null, supplier: null };
const sides = ["shop", "supplier"] as const;
const formats = {de:new Intl.NumberFormat("de-DE"),en:new Intl.NumberFormat("en-GB")};
const samples: Record<Side, string> = {
  shop: "SKU;EK alt;VK netto\r\nNX-100;60,00;100,00\r\nNX-101;15,00;24,50\r\nNX-102;8,50;12,00\r\nNX-103;24,00;45,00\r\nNX-104;12,00;17,00\r\nNX-105;21,00;40,00",
  supplier: "Artikelnummer;EK neu\r\nNX-101;14,00\r\nNX-103;24,00\r\nNX-100;70,00\r\nNX-102;12,50\r\nNX-105;18,00\r\nNX-106;13,80",
};

const englishSamples: Record<Side,string> = {
  shop: "SKU,Old cost,Net selling price\r\nNX-100,60.00,100.00\r\nNX-101,15.00,24.50\r\nNX-102,8.50,12.00\r\nNX-103,24.00,45.00\r\nNX-104,12.00,17.00\r\nNX-105,21.00,40.00",
  supplier: "Item number,New cost\r\nNX-101,14.00\r\nNX-103,24.00\r\nNX-100,70.00\r\nNX-102,12.50\r\nNX-105,18.00\r\nNX-106,13.80",
};

function present(id: string) {
  requestAnimationFrame(() => {
    const node = document.getElementById(id);
    node?.focus({ preventScroll: true });
    node?.scrollIntoView({ block: "start", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  });
}

function demoFiles(lang: Lang) {
  const en = lang === "en";
  function sample(side: Side) {
    const sheet = parseCSV((en ? englishSamples : samples)[side],2,false, lang);
    return { name: side === "shop" ? (en ? "Sample-shop.csv" : "Beispiel-Shop.csv") : (en ? "Sample-supplier.csv" : "Beispiel-Lieferant.csv"), sheet, map: detect(sheet, side) };
  }
  return { shop: sample("shop"), supplier: sample("supplier") };
}

async function readFile(file: File, lang: Lang): Promise<Sheet> {
  const en = lang === "en";
  if (file.size > 10_000_000) throw new Error(en ? "The file exceeds 10 MB. Remove unused columns." : "Die Datei ist größer als 10 MB. Bitte entfernen Sie unnötige Spalten.");
  if (!file.size) throw new Error(en ? "The file is empty." : "Die Datei ist leer.");
  const data = await file.arrayBuffer();
  if (/\.xlsx$/i.test(file.name)) {
    const { readExcel } = await import("./excel");
    return readExcel(data, lang);
  }
  if (!/\.(csv|tsv)$/i.test(file.name)) throw new Error(en ? "Choose a CSV or XLSX file." : "Bitte eine CSV- oder XLSX-Datei auswählen.");
  let text: string;
  try { text = new TextDecoder("utf-8", { fatal: true }).decode(data); }
  catch { text = new TextDecoder("windows-1252").decode(data); }
  return parseCSV(text,2,false, lang);
}

function FileSlot({ lang, side, data, update, busy, setBusy }: {
  lang: Lang; side: Side; data: FileData | null; update: (next: FileData | null) => void; busy: boolean; setBusy: (busy: boolean) => void;
}) {
  const en = lang === "en";
  const [drag, setDrag] = useState(false);
  const [error, setError] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const shop = side === "shop";
  const name = shop ? (en ? "Current price list" : "Bisherige Preisliste") : (en ? "New price list" : "Neue Preisliste");
  async function load(files: FileList | null) {
    if (!files?.length || busy) return;
    if (files.length > 1) { setError(en ? "Choose one file per list." : "Bitte eine Datei pro Feld auswählen."); return; }
    const file = files[0];
    setError(""); setBusy(true); update(null);
    try {
      const sheet = await readFile(file, lang);
      if (sheet.rows.length > 50000 || sheet.headers.length > 1000)
        throw new Error(en ? "Limit the file to 50,000 rows and 1,000 columns." : "Bitte die Datei auf maximal 50.000 Zeilen und 1.000 Spalten kürzen.");
      update({ sheet, map: detect(sheet, side), name: file.name });
    } catch (e) {
      setError(e instanceof Error ? e.message : (en ? "Unable to read the file. Try saving a copy as CSV." : "Datei nicht lesbar. Bitte als CSV speichern."));
    } finally { setBusy(false); }
  }
  const fields: [keyof Mapping, string][] = [["sku", (en ? "Item number" : "Artikelnummer")], ["cost", shop ? (en ? "Old cost" : "EK bisher") : (en ? "New cost" : "EK neu")]];
  if (shop) fields.push(["sale", (en ? "Selling price" : "Verkaufspreis")]);
  return <div className={s.slot}>
    <h3><span>{shop ? "01" : "02"}</span>{name}</h3>
    <p>{shop ? (en ? "Item number, cost and optional selling price" : "Artikelnummer, Einkaufspreis und optional Verkaufspreis") : (en ? "Item number and new purchase cost" : "Artikelnummer und neuer Einkaufspreis")}</p>
    <input type="file" accept=".csv,.tsv,.xlsx" hidden aria-label={name} ref={input}
      onChange={event => { void load(event.target.files); event.target.value = ""; }}/>
    <div className={s.drop} data-drag={drag} data-loaded={!!data}
      onDragOver={event => { event.preventDefault(); setDrag(true); }}
      onDragLeave={() => setDrag(false)}
      onDrop={event => { event.preventDefault(); setDrag(false); void load(event.dataTransfer.files); }}>
      <button type="button" onClick={() => input.current?.click()} disabled={busy} aria-label={en ? (data ? "Change " : "Choose ") + name : name + (data ? " wechseln" : " auswählen")}>
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.45" aria-hidden="true">
          {data ? <path d="M4 13l5 5L20 6"/> : <path d="M12 16V3m-5 5 5-5 5 5M3 15v4a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-4"/>}
        </svg>
        <span>{busy ? (en ? "Reading …" : "Wird gelesen …") : data ? data.name : (en ? "Choose file" : "Datei auswählen")}</span>
        <small>{data ? formats[lang].format(data.sheet.rows.length) + (en ? " rows · Change file" : " Zeilen · Datei wechseln") : (en ? "or drop it here" : "oder hier ablegen")}</small>
      </button>
      {data && <button className={s.remove} type="button" aria-label={en ? "Remove " + name : name + " entfernen"} onClick={() => update(null)}>×</button>}
    </div>
    {error && <p className={s.error} role="alert">{error}</p>}
    {data && <fieldset className={s.mapping}>
      <legend>{en ? "Check the columns" : "Spalten prüfen"}</legend>
      {fields.map(([field, label]) => <label key={field}>{label}
        <select value={data.map[field]} onChange={e => update({ ...data, map: { ...data.map, [field]: Number(e.target.value) } })}>
          <option value={-1}>{field === "sale" ? (en ? "No selling price" : "Ohne Verkaufspreis") : (en ? "Select column" : "Spalte wählen")}</option>
          {data.sheet.headers.map((value, i) =>
            <option key={i} value={i}>{i + 1} · {value.slice(0, 80)} ({data.sheet.rows[0][i]?.slice(0, 32) || "—"})</option>)}
        </select>
      </label>)}
    </fieldset>}
  </div>;
}

function move(e: PointerEvent<HTMLDivElement>) {
  if (e.pointerType !== "mouse") return;
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--x", String((e.clientX - r.left) / r.width - 0.5));
  e.currentTarget.style.setProperty("--y", String((e.clientY - r.top) / r.height - 0.5));
}

export default function PriceCheck({lang}:{lang: Lang}) {
  const en = lang === "en";
  const [files, setFiles] = useState<Pair>(empty);
  const [loading, setLoading] = useState({shop: false, supplier: false});
  const [target, setTarget] = useState("40");
  const [error, setError] = useState("");
  const [report, setReport] = useState<{rows: Result[]; target: number; demo: boolean} | null>(null);
  const [session, setSession] = useState(0);
  const busy = loading.shop || loading.supplier;
  const isDemo = report?.demo ?? false;
  function showExample() {
    const { shop, supplier } = demoFiles(lang);
    measure("preischeck", "beispiel");
    setError("");
    setReport({ rows: compare(shop.sheet, supplier.sheet, shop.map, supplier.map, 40, lang), target: 40, demo: true });
    present("ergebnis");
  }
  function reset() {
    setFiles(empty); setError(""); setReport(null); setTarget("40"); setSession(session + 1);
  }
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    const { shop, supplier } = files;
    if (!shop || !supplier) { setError(en ? "Select both price lists." : "Bitte wählen Sie beide Preislisten aus."); return; }
    if (!/^\d{1,2}([,.]\d{1,2})?$/.test(target.trim())) {
      setError(en ? "Enter a target margin from 0 to 99.99%." : "Bitte geben Sie eine Zielmarge zwischen 0 und 99,99 % ein."); return;
    }
    const margin = Number(target.replace(",", "."));
    try {
      const rows = compare(shop.sheet, supplier.sheet, shop.map, supplier.map, margin, lang);
      setReport({rows, target: margin, demo: false});
      if (rows.some(row => row.change !== null)) measure("preischeck", "vergleich");
      present("ergebnis");
    } catch (e) { setError(e instanceof Error ? e.message : (en ? "Check the selected columns." : "Bitte prüfen Sie die Spalten.")); }
  }

  return <>
    <div className={s.hero} onPointerMove={move}>
      <div className={s.copy}>
        <p className={s.kicker}><i/> E-Commerce <span>/</span>{en ? " Free tool" : " Kostenloses Tool"}</p>
        <h1>{en ? "Compare" : "Preislisten"} <br/><em>{en ? "price lists." : "vergleichen."}</em></h1>
        <p className={s.intro}>{en ? "Compare purchase costs in Excel or CSV files. See where margins are falling and which selling price would protect them." : "Prüfen Sie neue Einkaufspreise aus Excel oder CSV. Sehen Sie, wo Ihre Marge sinkt und welcher Verkaufspreis sie sichert."}</p>
        <div className={s.actions}>
          <a className={s.primary} href="#preischeck" onClick={() => {if (isDemo) setReport(null);}}>{en ? "Start comparing" : "Preischeck starten"} <ArrowDown/></a>
          <button type="button" className={s.play} onClick={showExample} disabled={busy}>
            <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10.5" stroke="currentColor" fill="none"/><path d="M10 8l6 4-6 4z" fill="currentColor"/></svg>
            {en ? "Try an example" : "Beispiel testen"}
          </button>
        </div>
      </div>
      <div className={s.art} aria-hidden="true">
        <Image src="/services/preischeck.webp" alt="" width={1100} height={1100} unoptimized priority draggable={false}/>
      </div>
    </div>
    <section className={s.tool} id="preischeck" tabIndex={-1}>
      <div className={s.topline}>
        <p className={s.tag}>{en ? "01 / Price comparison" : "01 / Preischeck"}</p>
        <span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><rect x="4" y="10" width="16" height="12" rx="3"/><path d="M7 10V7a5 5 0 0 1 10 0v3M12 15v3"/></svg>{en ? " Files stay in your browser" : " Ihre Dateien bleiben im Browser"}</span>
      </div>
      <noscript>{en ? "Enable JavaScript to compare prices in your browser." : "Bitte aktivieren Sie JavaScript für den lokalen Preisvergleich."}</noscript>
      <form onSubmit={submit} hidden={isDemo}>
        <div className={s.toolHead}>
          <h2>{en ? "Choose your lists." : "Listen auswählen."}</h2>
          <button className={s.under} type="button" onClick={showExample} disabled={busy}>{en ? "Try sample data" : "Mit Beispieldaten testen"} <ArrowUpRight/></button>
        </div>
        <p className={s.help}>{en ? "CSV or XLSX · Up to 50,000 rows and 10 MB per file · Prices in euros excluding VAT" : "CSV oder XLSX · Bis 50.000 Zeilen und 10 MB pro Datei · Nur Nettopreise in Euro"}</p>
        <div className={s.inputs}>
          {sides.map(side => <FileSlot lang={lang} key={side + session} side={side} data={files[side]}
            busy={loading[side]} setBusy={value => setLoading(previous => ({...previous, [side]: value}))}
            update={data => { setFiles(previous => ({...previous, [side]: data})); setReport(null); setError(""); }}/>)}
        </div>
        <div className={s.run}>
          <label>{en ? "Target margin" : "Zielmarge"}
            <span><input aria-label={en ? "Target margin as a percentage" : "Zielmarge in Prozent"} inputMode="decimal" maxLength={5} value={target}
              onChange={e => { setTarget(e.target.value); setError(""); setReport(null); }}/> %</span>
          </label>
          <div>
            <button type="button" className={s.clear} onClick={reset} disabled={busy}>{en ? "Reset" : "Zurücksetzen"}</button>
            <button type="submit" className={s.primary} disabled={busy}>{en ? "Compare prices" : "Preise vergleichen"} <ArrowRight/></button>
          </div>
        </div>
        {error && <p className={s.error} role="alert">{error}</p>}
      </form>
      {report && <Results lang={lang} key={String(isDemo)} {...report} onClose={() => {setReport(null); present("preischeck");}}/>}
      <Review lang={lang} tool="preischeck"/>
    </section>
  </>;
}
