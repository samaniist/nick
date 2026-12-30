// Run with Node.js 22.18+ from the project root: node --test scripts/test-preis-engine.mjs
import assert from "node:assert/strict";
import { test } from "node:test";
import { parseCSV, detect, compare, exportCSV } from "../app/tools/preisvergleich/engine.ts";

function check(shopCsv, supplierCsv, target = 20) {
  const shop = parseCSV(shopCsv);
  const supplier = parseCSV(supplierCsv);
  return compare(shop, supplier, detect(shop, "shop"), detect(supplier, "supplier"), target);
}

test("Excel, quoted delimiters, line breaks, escapes, CRLF, decimal commas and tab-separated files", () => {
  const input = '\uFEFFsep=;\r\n"Artikel-Nr.";"EK alt";"VK netto";Beschreibung\r\n0001;"7,50";10;"Käse; ""mild""\r\n125 g"\r\n';
  const shop = parseCSV(input);
  assert.deepEqual(shop.rows, [["0001", "7,50", "10", 'Käse; "mild"\r\n125 g']]);
  assert.deepEqual(detect(shop, "shop"), { sku: 0, cost: 1, sale: 2 });
  const supplier = "EK neu\tSKU\n8.00\t0001";
  assert.deepEqual(check(input, supplier), [{
    sku: "0001", oldCost: 7.5, newCost: 8, sale: 10, change: 100 / 15, margin: 20, suggested: 10, status: "ok",
  }]);
  assert.equal(check(input, 'EAN,Preis\n0001,"€ 8,00"')[0].status, "ok");
});

test("reject malformed files, inconsistent columns, ambiguous mappings and invalid goals", () => {
  for (const bad of ["", "SKU;EK", "SKU\n1", "a;b\n1;2;3", "a;b\nx", 'a;b\n1;"unclosed',
    'a;b\n1;"2"x', 'a;b\n1;2"', "a;b\nx;\0", "a;b\nX;�"]) assert.throws(() => parseCSV(bad));
  const file = parseCSV("SKU;EK;EK\nA;1;2");
  assert.equal(detect(file, "shop").cost, -1);
  const mapping = { sku: 0, cost: 1, sale: -1 };
  for (const cost of [-1, 0, 0.1, 3]) assert.throws(() => compare(file, file, { ...mapping, cost }, mapping, 25));
  for (const target of [NaN, Infinity, -1, 100, 25.555]) assert.throws(() => compare(file, file, mapping, mapping, target));
});

test("integer cent ceiling, target exactly met, loss and low margins", () => {
  const results = check("sku;old_cost_eur;sale_net_eur\nA;7;10\nB;9;10\nC;12;10\nD;10;10",
    "sku;cost_net_eur\nA;8\nB;8.01\nC;11\nD;10");
  assert.deepEqual(results.map(r => [r.status, r.margin, r.suggested]),
    [["ok", 20, 10], ["low", 19.9, 10.02], ["loss", -10, 13.75], ["low", 0, 12.5]]);
  assert.equal(check("SKU;EK;VK\nA;2.01;3", "SKU;EK\nA;2.01", 33)[0].suggested, 3);
  assert.equal(check("SKU;EK;VK\nA;1;2", "SKU;EK\nA;2", 0)[0].status, "ok");
  assert.equal(check("SKU;EK\nA;1", "SKU;EK\nA;1", 99.99)[0].suggested, 10000);
});

test("exact, case-sensitive text keys, duplicate collisions, optional VK and missing IDs", () => {
  const results = check("SKU;EK;VK\n001;1;2\n002;1;2\n002;2;3\nB;2;3\nX;2;\n;3;4\nY;1;6",
    "SKU;EK\n1;3\n002;1\nb;2\n X ;1\n;3\nY;4\nY;5");
  assert.deepEqual(results.map(r => [r.sku, r.status]), [["001", "missing"], ["002", "duplicate"],
    ["B", "missing"], ["X", "noSale"], ["", "invalid"], ["Y", "duplicate"], ["1", "new"], ["b", "new"], ["", "invalid"]]);
  assert.equal(results[5].suggested, null);
  assert.equal(results[3].change, -50);
  assert.equal(results[3].suggested, 1.25);
  assert.equal(results[3].margin, null);
  assert.equal(check("SKU;EK\n1;1", "SKU;EK\n1;1")[0].status, "noSale");
});

test("grouped net EUR prices and rejected ambiguous, nonpositive or non-EUR values", () => {
  for (const value of ["1.234,56 €", "EUR 1,234.56", "1\u202f234,56", "1234.56"]) {
    assert.equal(check("SKU;EK\nX;100", "SKU;EK\nX;" + value)[0].newCost, 1234.56);
  }
  for (const value of ["0", "", "-1.0", "1,234", "6.789", "12,3,4", "$ 12", "1E2", "NaN", "1/2"]) {
    assert.equal(check("SKU;EK\nA;2", "SKU;EK\nA;" + value)[0].status, "invalid");
  }
  assert.equal(check("SKU;EK;VK\nA;1;0", "SKU;EK\nA;1")[0].status, "invalid");
});

test("spreadsheet-safe German CSV with quoted SKUs, Unicode and literal formulas", () => {
  const shop = 'SKU;EK;VK\n"Z;""ä""";10;20\n=1+1;1;2\n+X;2;3\n@X;4;5\n-X;5;6';
  const output = exportCSV(check(shop, shop));
  assert.ok(output.startsWith("\uFEFFSKU;"));
  const { rows } = parseCSV(output);
  assert.deepEqual(rows[0], ['Z;"ä"', "10,00", "10,00", "0,00", "20,00", "50,00", "12,50", "Zielmarge erreicht"]);
  assert.deepEqual(rows.slice(1).map(r => r[0]), ["'=1+1", "'+X", "'@X", "'-X"]);
});

test("20,000 items, reversed supplier order, report round trip", () => {
  const ids = Array.from({ length: 20_000 }, (_, i) => "Artikel-" + i);
  const shop = "SKU;EK;VK\n" + ids.map(id => id + ";10;20").join("\n");
  const supplier = "SKU;Preis\n" + ids.reverse().map((id, i) => id + ";" + (i % 2 ? 19 : 21)).join("\n");
  const result = check(shop, supplier);
  assert.equal(result.length, 20_000);
  assert.equal(result.filter(r => r.status === "loss").length, 10_000);
  assert.equal(result[0].newCost, 19);
  assert.equal(parseCSV(exportCSV(result)).rows.length, 20_000);
});

test("50,000 data rows per input file, no silent truncation", () => {
  const file = "SKU;EK\n" + "A;1\n".repeat(50_000);
  assert.equal(parseCSV(file).rows.length, 50_000);
  assert.throws(() => parseCSV(file + "B;2"), /50\.000/);
});

test("English price comparison uses recognised headers, comma CSV, point decimals and English statuses", () => {
  const shop = parseCSV('SKU,Old cost,Net selling price\n"A,1",60.00,100.00\n+X,2.50,5.00', 2, false, "en");
  const supplier = parseCSV('Item number,New cost\n+X,8.00\n"A,1",70.00', 2, false, "en");
  const a = detect(shop, "shop");
  const b = detect(supplier, "supplier");
  const rows = compare(shop, supplier, a, b, 40, "en");
  const output = exportCSV(rows, "en");
  assert.ok(output.startsWith("\uFEFFSKU,Old cost (EUR),New cost (EUR),"));
  assert.deepEqual(parseCSV(output).rows, [
    ["A,1", "60.00", "70.00", "16.67", "100.00", "30.00", "116.67", "Below target"],
    ["'+X", "2.50", "8.00", "220.00", "5.00", "-60.00", "13.34", "Loss"],
  ]);
  assert.throws(() => compare(shop, supplier, a, b, 101, "en"), /target margin/);
  assert.throws(() => compare(shop, supplier, { ...a, cost: 0 }, b, 40, "en"), /different column/);
  assert.throws(() => parseCSV("SKU,Cost\nA,1,2", 2, false, "en"), /Row 2 contains 3 columns/);
  assert.deepEqual(parseCSV("SKU,\nA,2", 2, false, "en").headers, ["SKU", "Column 2"]);
});
