import type { Lang } from "@/lib/i18n";
import { unzipSync } from "fflate";
import { readSheet } from "read-excel-file/universal-single-thread";
import type { Sheet } from "./engine";

class ExcelError extends Error {}

const maxRows = 50_001; // Heading plus 50,000 data rows
const maxCells = 2_000_000;

// XLSX is a ZIP archive. Limit expanded XML *before* the reader allocates
// buffers. It fills sparse worksheets with empty cells, so also check actual
// cell addresses rather than trusting the (often stale) dimension attribute.
function checkWorkbook(buffer: ArrayBuffer, en: boolean) {
  const tooLarge = en
    ? "Reduce the Excel file to 50,000 data rows and keep only the columns you need."
    : "Bitte die Excel-Datei auf 50.000 Datenzeilen und die benötigten Spalten kürzen.";
  let total = 0;
  let entries = 0;
  const xml = unzipSync(new Uint8Array(buffer), {
    filter(file) {
      if (++entries > 2_000) throw new ExcelError(tooLarge);
      if (!/\.xml(\.rels)?$/.test(file.name)) return false;
      total += Math.max(file.originalSize, file.size);
      if (!Number.isSafeInteger(total) || total > 48 * 1024 * 1024) throw new ExcelError(tooLarge);
      return true;
    },
  });
  const decoder = new TextDecoder();
  for (const data of Object.values(xml)) {
    const text = decoder.decode(data);
    if (!text.includes("sheetData")) continue;
    let row = 0, col = 0, width = 0;
    for (const [, tag, attrs] of text.matchAll(/<(?:[\w.-]+:)?(row|c)\b([^<>]*)>/g)) {
      const ref = /\sr\s*=\s*["']([^"']*)["']/.exec(attrs)?.[1];
      if (tag === "row") {
        row = ref ? Number(ref) : row + 1;
        col = 0;
      } else if (ref) {
        const address = /^([A-Z]{1,3})(\d+)$/.exec(ref);
        if (!address) throw new ExcelError(en ? "Invalid cell address. Save the sheet as a CSV." : "Ungültige Zelladresse. Bitte als CSV speichern.");
        row = Math.max(row, Number(address[2]));
        col = 0;
        for (const letter of address[1]) col = col * 26 + letter.charCodeAt(0) - 64;
      } else {
        col++;
      }
      width = Math.max(width, col);
      if (!Number.isInteger(row) || row < 1 || row > maxRows || width > 16_384 || row * width > maxCells) {
        throw new ExcelError(tooLarge);
      }
    }
  }
}

export async function readExcel(buffer: ArrayBuffer, lang: Lang = "de"): Promise<Sheet> {
  const en = lang === "en";
  if (buffer.byteLength > 10 * 1024 * 1024) throw new ExcelError(en ? "The Excel file must be 10 MB or smaller." : "Die Excel-Datei darf höchstens 10 MB groß sein.");
  try {
    checkWorkbook(buffer,en);
    // Keep integer identifiers verbatim. Formulas are never executed. Only
    // values already stored in the selected sheet are available to the reader.
    const cells = await readSheet(buffer, 1, {
      parseNumber: (value) => /^\d+$/.test(value) ? value : String(Number(value)),
    });
    const rows: string[][] = [];
    let headers: string[] = [];
    for (const cellsInRow of cells) {
      const row = cellsInRow.map((c) => c instanceof Date ? c.toISOString() : String(c ?? "").trim());
      if (!row.some(Boolean)) continue;
      if (!headers.length) headers = row.map((h, i) => h || `${en ? "Column" : "Spalte"} ${i + 1}`);
      else rows.push(row);
    }
    if (!rows.length || headers.length < 2) {
      throw new ExcelError(en ? "The first worksheet needs a header row, at least two columns and a data row." : "Das erste Tabellenblatt braucht eine Kopfzeile, mindestens zwei Spalten und eine Datenzeile.");
    }
    return { headers, rows };
  } catch (error) {
    if (error instanceof ExcelError) throw error;
    throw new ExcelError(en ? "Could not read the Excel file. Save a copy as an unprotected XLSX or CSV file." : "Die Excel-Datei konnte nicht gelesen werden. Bitte als ungeschützte XLSX- oder CSV-Datei speichern.");
  }
}
