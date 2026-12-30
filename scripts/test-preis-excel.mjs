// Run with Node 24 via node scripts/test-preis-excel.mjs.
import assert from "node:assert/strict";
import { strToU8, zipSync } from "fflate";
import { readExcel } from "../app/tools/preisvergleich/excel.ts";

const office = "http://schemas.openxmlformats.org/officeDocument/2006/relationships";
function workbook(rows) {
  const files = {
    "xl/workbook.xml": `<workbook xmlns:r="${office}"><sheets>
      <sheet name="Preise" sheetId="1" r:id="r1"/>
      <sheet name="Andere" sheetId="2" r:id="r2"/>
    </sheets></workbook>`,
    "xl/_rels/workbook.xml.rels": `<Relationships>
      <Relationship Id="r1" Type="${office}/worksheet" Target="worksheets/sheet2.xml"/>
      <Relationship Id="r2" Type="${office}/worksheet" Target="worksheets/sheet1.xml"/>
    </Relationships>`,
    "xl/sharedStrings.xml": "<sst><si><t>Artikelnummer</t></si><si><t>00123</t></si></sst>",
    "xl/worksheets/sheet1.xml": "<worksheet><sheetData/></worksheet>",
    "xl/worksheets/sheet2.xml": `<worksheet><sheetData>${rows}</sheetData></worksheet>`,
  };
  return zipSync(Object.fromEntries(Object.entries(files).map(([file, xml]) => [file, strToU8(xml)]))).buffer;
}
const head = `<row r="2"><c r="A2" t="s"><v>0</v></c>
  <c r="B2" t="inlineStr"><is><t>EK</t></is></c><c r="D2" t="inlineStr"><is><t>Größe</t></is></c></row>`;
const test = workbook(head + `
  <row r="4"><c r="A4" t="s"><v>1</v></c><c r="B4"><v>15.30</v></c></row>
  <row r="5"><c r="A5"><v>24242424242424242</v></c><c r="B5"><f>6+2</f><v>8</v></c></row>
  <row r="6"><c r="A6" t="inlineStr"><is><t>ABC &amp; DEF</t></is></c><c r="B6" t="inlineStr"><is><t>7,89</t></is></c></row>
`);
assert.deepEqual(await readExcel(test), {
  headers: ["Artikelnummer", "EK", "Spalte 3", "Größe"],
  rows: [["00123", "15.3", "", ""], ["24242424242424242", "8", "", ""], ["ABC & DEF", "7,89", "", ""]],
});
await assert.rejects(readExcel(workbook(head)), /Kopfzeile/);
await assert.rejects(readExcel(workbook(head + '<row r="50002"><c r="A50002"><v>1</v></c></row>')), /50.000/);
await assert.rejects(readExcel(workbook(head + '<row r="1000"><c r="XFD1000"><v>1</v></c></row>')), /50.000/);
await assert.rejects(readExcel(new ArrayBuffer(12)), /nicht gelesen/);
await assert.rejects(readExcel(new ArrayBuffer(10 * 1024 * 1024 + 1)), /10 MB/);
assert.deepEqual((await readExcel(test, "en")).headers, ["Artikelnummer", "EK", "Column 3", "Größe"]);
await assert.rejects(readExcel(workbook(head), "en"), /first worksheet needs a header row/);
await assert.rejects(readExcel(new ArrayBuffer(12), "en"), /Could not read the Excel file/);
console.log("XLSX checks passed.");
