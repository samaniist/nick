import { test } from "node:test";
import assert from "node:assert/strict";
import { parseCSV } from "../app/tools/preisvergleich/engine.ts";
import { findDuplicates, exportRows } from "../app/tools/csv-duplikate-finden/engine.ts";

const parse = (text) => parseCSV(text, 1, true);
const source = parse("SKU;Farbe;Preis\n A ;Grün;1\nB;Blau;2\na;Grün;3\nA;Blau;4\n;Blau;5\nB;Blau;6\nA;Grün;7\n ;Blau;8");
const exported = (sheet, result, mode) => parse(exportRows(sheet, result, mode));

test("Single-column imports opt in; Preischeck default trims and requires two columns", () => {
  const csv = "SKU\n001\n1\n001";
  assert.throws(() => parseCSV(csv));
  assert.deepEqual(parseCSV(" SKU ;\n A ; 1 "), { headers: ["SKU", "Spalte 2"], rows: [["A", "1"]] });
  const result = findDuplicates(parse(csv), [0]);
  assert.equal(result.groupCount, 1);
  assert.deepEqual(result.matches.map((m) => m.index), [0, 2]);
  assert.equal(result.removable, 1);
});

test("Trim comparison edges, exclude empty keys and respect case by default", () => {
  const result = findDuplicates(source, [0]);
  assert.equal(result.groupCount, 2);
  assert.equal(result.skipped, 2);
  assert.equal(result.removable, 3);
  assert.deepEqual(result.matches.map(({ index, group }) => [index, group]), [[0, 1], [3, 1], [6, 1], [1, 2], [5, 2]]);
  assert.equal(findDuplicates(source, [0], true).removable, 4);
  assert.equal(findDuplicates(source, [0, 1]).removable, 2);
  assert.equal(findDuplicates(source, [0, 1], true).removable, 3);
  assert.equal(findDuplicates(source, [0, 1, 2]).removable, 0);
  for (const cols of [[], [-1], [3], [0.25]]) assert.throws(() => findDuplicates(source, cols));
});

test("Composite keys keep boundaries, missing parts, line breaks, blank headers and source values", () => {
  const sheet = parse('code\t\tnotes\nA|B\tC\t"  one; ""two""\nthree "\nA\tB|C\tother\nA\t \tfirst\nA\t\tsecond\n A|B\tC\tlast');
  const result = findDuplicates(sheet, [0, 1]);
  assert.equal(result.skipped, 2);
  assert.deepEqual(result.matches.map((m) => m.index), [0, 4]);
  assert.deepEqual(exported(sheet, result, "first"), { headers: sheet.headers, rows: sheet.rows.slice(0, 4) });
});

test("Export either every matching row in groups or unique rows in source order without modifying input", () => {
  const snapshot = structuredClone(source);
  const result = findDuplicates(source, [0]);
  for (const [mode, indices] of [
    ["duplicates", [0, 3, 6, 1, 5]],
    ["first", [0, 1, 2, 4, 7]],
    ["last", [2, 4, 5, 6, 7]],
  ]) {
    assert.deepEqual(exported(source, result, mode), { headers: source.headers, rows: indices.map((i) => source.rows[i]) });
  }
  assert.deepEqual(source, snapshot);
});

test("Dangerous formula prefixes are quoted as text in every CSV export, including header cells", () => {
  const values = ["=1", "+1", "-1", "@test", " \t=1", "\u200b=1", "＝1", "＠bad", "\rtext", " \tvalue"];
  const sheet = { headers: values, rows: [values, values] };
  const expected = values.map((value) => "'" + value);
  const result = findDuplicates(sheet, [0]);
  for (const mode of ["first", "last", "duplicates"]) {
    const output = exported(sheet, result, mode);
    assert.deepEqual(output.headers, expected);
    for (const row of output.rows) assert.deepEqual(row, expected);
  }
});

test("All 50,000 rows allowed, reject excess", () => {
  const csv = "SKU\n" + "A\n".repeat(50_000);
  const result = findDuplicates(parse(csv), [0]);
  assert.equal(result.removable, 49_999);
  assert.equal(result.matches[49_999].last, true);
  assert.throws(() => parse(csv + "B"), /50.000/);
});

test("English duplicate export preserves commas, leading zeros and formula safety", () => {
  const sheet = parse('SKU,Item\n001,"Mug, blue"\n001,Bowl\n002,=1+2');
  const result = findDuplicates(sheet, [0], false, "en");
  const csv = exportRows(sheet, result, "first", "en");
  assert.ok(csv.startsWith('\uFEFF"SKU","Item"\r\n'));
  assert.deepEqual(parse(csv).rows, [["001", "Mug, blue"], ["002", "'=1+2"]]);
  assert.throws(() => findDuplicates(sheet, [], false, "en"), /Select at least one valid column/);
});
