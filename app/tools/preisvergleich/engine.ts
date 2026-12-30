import type { Lang } from "@/lib/i18n";

export type Sheet = { headers: string[]; rows: string[][] };
export type Mapping = { sku: number; cost: number; sale: number };
export type Result = {
  sku: string;
  oldCost: number | null;
  newCost: number | null;
  sale: number | null;
  change: number | null;
  margin: number | null;
  suggested: number | null;
  status: "loss" | "low" | "ok" | "missing" | "new" | "invalid" | "duplicate" | "noSale";
};

function separator(source: string) {
  // Only inspect the header. Decimal commas in rows must not affect detection.
  const counts = new Map([[";", 0], ["\t", 0], [",", 0]]);
  let quoted = false;
  for (const char of source) {
    if (char === '"') quoted = !quoted;
    if (quoted) continue;
    if (char === "\r" || char === "\n") break;
    if (counts.has(char)) counts.set(char, counts.get(char)! + 1);
  }
  return [...counts].sort((a, b) => b[1] - a[1])[0][0];
}

export function parseCSV(text: string, minColumns: 1 | 2 = 2, preserveValues = false, lang: Lang = "de"): Sheet {
  const en = lang === "en";
  if (text.includes("\0") || text.includes("\uFFFD")) {
    throw new Error(en ? "Could not read the file. Save it as a UTF-8 CSV." : "Die Datei ist nicht lesbar. Bitte als CSV in UTF-8 speichern.");
  }
  let source = text.replace(/^\uFEFF/, "").replace(/^(?:[ \t]*[\r\n])+/, "");
  const excel = /^sep=([;,\t])\r?\n/i.exec(source);
  if (excel) source = source.slice(excel[0].length);
  const delimiter = excel?.[1] ?? separator(source);
  const headers: string[] = [];
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = "";
  let quoted = false;
  let closed = false;
  let count = 0;
  let line = 1;

  for (let i = 0; i <= source.length; i++) {
    const char = source[i];
    if (quoted) {
      if (char === undefined) throw new Error(en ? "A closing quotation mark is missing from the CSV file." : "Ein schließendes Anführungszeichen fehlt in der CSV-Datei.");
      if (char === '"') {
        if (source[i + 1] === '"') { cell += '"'; i++; }
        else { quoted = false; closed = true; }
      } else {
        cell += char;
        if (char === "\n") line++;
      }
    } else if (char === delimiter || char === "\n" || char === "\r" || char === undefined) {
      if (++count > 2_000_000) throw new Error(en ? "Remove unused columns and limit the file to two million cells." : "Bitte die Datei auf die benötigten Spalten und maximal 2 Millionen Zellen kürzen.");
      row.push(preserveValues ? cell : cell.trim());
      cell = "";
      closed = false;
      if (char === delimiter) continue;
      if (row.some((value) => value.trim())) {
        if (!headers.length) {
          if (row.length < minColumns) throw new Error(en ? "Include at least two columns with headings. Separate fields with commas, semicolons or tabs." : "Mindestens zwei Spalten mit Überschriften erforderlich. Trennzeichen können Semikolon, Komma oder Tabulator sein.");
          row.forEach((value, index) => headers.push(preserveValues ? value : value || `${en ? "Column" : "Spalte"} ${index + 1}`));
        } else {
          if (row.length !== headers.length) {
            throw new Error(en ? `Row ${line} contains ${row.length} columns instead of ${headers.length}. Check delimiters and decimal separators.` : `Zeile ${line} hat ${row.length} statt ${headers.length} Spalten. Bitte Trennzeichen und Dezimalkommas prüfen.`);
          }
          if (rows.length >= 50_000) throw new Error(en ? "Limit the file to 50,000 data rows." : "Bitte die Datei auf maximal 50.000 Datenzeilen kürzen.");
          rows.push(row);
        }
      }
      row = [];
      if (char === "\r" && source[i + 1] === "\n") i++;
      line++;
    } else if (char === '"' && !closed && !cell.trim()) {
      quoted = true;
      cell = "";
    } else if (closed || char === '"') {
      if (char !== " " && char !== "\t") throw new Error(en ? `Check the quotation marks in row ${line}.` : `Bitte die Anführungszeichen in Zeile ${line} prüfen.`);
    } else {
      cell += char;
    }
  }
  if (!rows.length) throw new Error(en ? "The CSV needs a header row and at least one data row." : "Die CSV-Datei braucht eine Kopfzeile und mindestens eine Datenzeile.");
  return { headers, rows };
}

export function detect(sheet: Sheet, side: "shop" | "supplier"): Mapping {
  const keys = sheet.headers.map((value) => value.toLowerCase().replace(/ß/g, "ss")
    .normalize("NFKD").replace(/[^a-z0-9]/g, ""));
  function find(candidates: string[], fields: string[]) {
    for (const key of candidates) {
      const index = fields.indexOf(key);
      if (index >= 0) return fields.lastIndexOf(key) === index ? index : -1;
    }
    return -1;
  }
  const sku = find(["sku", "variantsku", "artikelnummer", "artikelnr", "artnr", "artnum", "artikelnrshop", "articleid",
    "artikelid", "artikelcode", "productsku", "itemnumber", "itemno", "articlenumber", "lieferantenartikelnummer",
    "productid", "ean", "ean13", "gtin", "barcode", "id"], keys);
  const prices = keys.map((key) => key.replace(/netto|net|eur/g, ""));
  const cost = find([
    ...(side === "shop" ? ["ekalt", "alterek", "alteinkaufspreis", "altereinkaufspreis", "einkaufspreisalt", "oldcost", "oldprice", "preisalt"]
      : ["ekneu", "neuerek", "neueinkaufspreis", "neuereinkaufspreis", "einkaufspreisneu", "newcost", "newprice", "preisneu"]),
    "ek", "ekpreis", "einkauf", "einkaufspreis", "einstandspreis", "bezugspreis", "lieferantenpreis", "lieferantenek",
    "cost", "costprice", "costperitem", "purchaseprice", "buyprice", "preis", "price", "stueckpreis", "stuckpreis",
  ], prices);
  const sale = side === "shop" ? find(["vk", "vkpreis", "verkaufspreis", "verkauf", "verkaufspreisshop",
    "shoppreis", "sale", "saleprice", "sellingprice", "salesprice", "retailprice", "sellprice", "variantprice"], prices) : -1;
  return { sku, cost, sale };
}

// Strictly positive net EUR prices. All internal calculations use integer cents.
function cents(value: string) {
  let price = value.trim().replace(/^(?:€|EUR)\s*|\s*(?:€|EUR)$/gi, "");
  if (/^\d{1,3}(?:\.\d{3})+,\d{1,2}$/.test(price)) price = price.replace(/\./g, "");
  if (/^\d{1,3}(?:,\d{3})+\.\d{1,2}$/.test(price)) price = price.replace(/,/g, "");
  if (/^\d{1,3}(?:[ \u00a0\u202f]\d{3})+(?:[,.]\d{1,2})?$/.test(price)) price = price.replace(/\s/g, "");
  if (!/^\d{1,9}(?:[,.]\d{1,2})?$/.test(price)) return null;
  const [whole, fraction = ""] = price.split(/[,.]/);
  return Number(whole) * 100 + Number(fraction.padEnd(2, "0")) || null;
}

function indexRows(sheet: Sheet, map: Mapping, en:boolean) {
  const columns = map.sale === -1 ? [map.sku, map.cost] : [map.sku, map.cost, map.sale];
  if (columns.some((i) => !Number.isInteger(i) || i < 0 || i >= sheet.headers.length)
      || new Set(columns).size !== columns.length) {
    throw new Error(en ? "Choose a different column for the item number and each price." : "Bitte für Artikelnummer und Preise jeweils eine eigene Spalte auswählen.");
  }
  // null marks an ambiguous key. Missing keys must never match one another.
  const index = new Map<string | symbol, string[] | null>();
  for (const row of sheet.rows) {
    const key = row[map.sku]?.trim() || Symbol();
    index.set(key, index.has(key) ? null : row);
  }
  return index;
}

function euros(value: number | null) {
  return value === null ? null : value / 100;
}

export function compare(shop: Sheet, supplier: Sheet, shopMap: Mapping, supplierMap: Mapping, target: number, lang: Lang = "de"): Result[] {
  const en = lang === "en";
  const bp = Math.round(target * 100);
  if (!Number.isFinite(target) || bp < 0 || bp >= 10_000 || Math.abs(target - bp / 100) > 1e-10) {
    throw new Error(en ? "Enter a target margin from 0 to 99.99% with up to two decimal places." : "Die Zielmarge muss zwischen 0 und 99,99 % liegen und darf höchstens zwei Nachkommastellen haben.");
  }
  const current = indexRows(shop, shopMap, en);
  const incoming = indexRows(supplier, supplierMap, en);
  const keys = new Set([...current.keys(), ...incoming.keys()]);
  const results: Result[] = [];
  for (const key of keys) {
    const a = current.get(key);
    const b = incoming.get(key);
    const sku = typeof key === "string" ? key : "";
    const old = a ? cents(a[shopMap.cost] ?? "") : null;
    const cost = b ? cents(b[supplierMap.cost] ?? "") : null;
    const rawSale = shopMap.sale < 0 ? "" : a?.[shopMap.sale]?.trim();
    const sale = rawSale ? cents(rawSale) : null;
    const result: Result = {
      sku, oldCost: euros(old), newCost: euros(cost), sale: euros(sale),
      change: null, margin: null, suggested: null, status: "invalid",
    };
    results.push(result);
    if (!sku) continue;
    if (a === null || b === null) { result.status = "duplicate"; continue; }
    if ((a && old === null) || (b && cost === null) || (rawSale && sale === null)) continue;
    if (cost === null) { result.status = "missing"; continue; }
    // Round up to guarantee that the target margin is met even at a cent boundary.
    result.suggested = Math.ceil(cost * 10_000 / (10_000 - bp)) / 100;
    if (old === null) { result.status = "new"; continue; }
    result.change = (cost - old) * 100 / old;
    if (sale === null) { result.status = "noSale"; continue; }
    result.margin = (sale - cost) * 100 / sale;
    result.status = cost > sale ? "loss" : (sale - cost) * 10_000 < sale * bp ? "low" : "ok";
  }
  return results;
}

const labels = {
  loss: "Verlust", low: "Unter Zielmarge", ok: "Zielmarge erreicht", missing: "Beim Lieferanten fehlend",
  new: "Neu beim Lieferanten", invalid: "Daten prüfen", duplicate: "Doppelte Artikelnummer", noSale: "Ohne Verkaufspreis",
};

const englishLabels: typeof labels = {
  loss: "Loss", low: "Below target", ok: "Target met", missing: "Missing from supplier list",
  new: "New in supplier list", invalid: "Check data", duplicate: "Duplicate item number", noSale: "No selling price",
};

function csvSku(value: string) {
  // Quoting alone does not stop spreadsheets from interpreting formulas.
  const safe = /^[\s\u200b-\u200f]*[=+@\-＝＋＠－]/u.test(value) ? "'" + value : value;
  return '"' + safe.replace(/"/g, '""') + '"';
}

export function exportCSV(results: Result[], lang: Lang = "de"): string {
  const en = lang === "en";
  const status = en ? englishLabels : labels;
  const lines = [en
    ? "\uFEFFSKU,Old cost (EUR),New cost (EUR),Change (%),Selling price (EUR),Margin (%),Target price (EUR),Status"
    : "\uFEFFSKU;EK alt (EUR);EK neu (EUR);Änderung (%);VK (EUR);Marge (%);Ziel-VK (EUR);Status"];
  function numberCell(value: number | null) {
    return value === null ? "" : value.toFixed(2).replace(".", en ? "." : ",");
  }
  for (const row of results) {
    lines.push([csvSku(row.sku), numberCell(row.oldCost), numberCell(row.newCost), numberCell(row.change),
      numberCell(row.sale), numberCell(row.margin), numberCell(row.suggested), status[row.status]].join(en ? "," : ";"));
  }
  return lines.join("\r\n") + "\r\n";
}
