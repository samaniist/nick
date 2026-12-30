import type { Lang } from "@/lib/i18n";
import type { Sheet } from "../preisvergleich/engine";

export type Keep = "first" | "last";
type Match = Record<Keep, boolean> & { index: number; group: number };

export function findDuplicates(sheet: Sheet, columns: number[], ignoreCase = false, lang: Lang = "de") {
  if (!columns.length || columns.some((c) => !Number.isInteger(c) || c < 0 || c >= sheet.headers.length)) {
    throw new Error(lang === "en" ? "Select at least one valid column." : "Bitte wählen Sie mindestens eine gültige Spalte aus.");
  }
  const groups = new Map<string, number[]>();
  let skipped = 0;
  sheet.rows.forEach((row, index) => {
    const values = columns.map((col) => row[col].trim());
    if (values.includes("")) {
      skipped++;
      return;
    }
    // Serialize the tuple to keep column boundaries even in free text.
    const key = JSON.stringify(ignoreCase ? values.map((value) => value.toLowerCase()) : values);
    const group = groups.get(key);
    if (group) group.push(index);
    else groups.set(key, [index]);
  });

  const matches: Match[] = [];
  let groupCount = 0;
  for (const indices of groups.values()) {
    if (indices.length < 2) continue;
    groupCount++;
    indices.forEach((index, i) => matches.push({
      index, group: groupCount, first: i === 0, last: i === indices.length - 1,
    }));
  }
  return { matches, groupCount, skipped, removable: matches.length - groupCount };
}

function quote(cell: string) {
  // Neutralize formula prefixes, including concealed and full-width variants.
  const text = cell.replace(/^[\p{C}\s]*/u, "");
  const unsafe = /^[=+@\-＝＋＠－]/u.test(text) || /^[ \t]*[\t\n\r]/.test(cell);
  return '"' + (unsafe ? "'" : "") + cell.replaceAll('"', '""') + '"';
}

export function exportRows(sheet: Sheet, result: ReturnType<typeof findDuplicates>, mode: Keep | "duplicates", lang: Lang = "de") {
  const csvRow = (row: string[]) => row.map(quote).join(lang === "en" ? "," : ";");
  const lines = [csvRow(sheet.headers)];
  if (mode === "duplicates") {
    for (const match of result.matches) lines.push(csvRow(sheet.rows[match.index]));
  } else {
    const omit = new Set(result.matches.filter((match) => !match[mode]).map((match) => match.index));
    sheet.rows.forEach((row, i) => {
      if (!omit.has(i)) lines.push(csvRow(row));
    });
  }
  return "\uFEFF" + lines.join("\r\n") + "\r\n";
}
