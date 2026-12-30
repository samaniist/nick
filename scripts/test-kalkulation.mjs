import { test } from "node:test";
import assert from "node:assert/strict";
import { calculate, empty, parseNumber, sample } from "../app/tools/_kit/math.ts";

const sale = values => calculate("verkaufspreis", {...empty, ...values});
const margin = values => calculate("marge", {...empty, ...values});
test("German decimals, leading comma and grouping without silently changing precision", () => {
  for (const [v,n] of [["0",0],[" .9 ",90],[",01",1],["10.99",1099],["1.239,01",123901],["99.999.999,99",9999999999]]) assert.equal(parseNumber(v),n);
  for (const v of ["-1","1.234","12,345","1e4","3 4","", "12,","1,0.2","100000000"]) assert.equal(parseNumber(v),null);
});
test("raw margin, markup and contribution have distinct bases", () => {
  const r = margin(sample("marge")).result;
  assert.equal(r.margin,40);
  assert.equal(r.markup.toFixed(2),"66.67");
  assert.equal(r.contribution,2500);
  assert.equal(r.rate,25);
  assert.equal(r.breakEven,7223);
  assert.equal(margin({cost:"0",price:"1"}).result.markup,null);
  assert.equal(margin({cost:"2",price:"1"}).result.rate,-100);
});
test("net target, discount and optional VAT on the list price", () => {
  const r = sale({...sample("verkaufspreis"),vat:"19"}).result;
  assert.equal(r.price,5834);
  assert.equal(r.list,6142);
  assert.equal(r.gross,7309);
  assert.equal(sale({cost:"70",target:"40"}).result.price,11667);
  assert.equal(sale({cost:"0,07",target:"30"}).result.price,10);
  assert.equal(sale({cost:"1",target:"0",discount:"50"}).result.list,200);
  assert.equal(sale({cost:"1",target:"99,99"}).result.price,1000000);
});
test("cent thresholds are minimal and sufficient, including fractional fees", () => {
  for(let i=1;i<=2000;i++){
    const r=sale({cost:String(i/100),target:String((i%4550)/100),fee:"12,34",discount:"17,89"}).result;
    const den=10000-r.fee-r.target;
    assert.ok(r.price*den>=10000*i && (r.price-1)*den<10000*i);
    assert.ok(r.list*8211>=10000*r.price && (r.list-1)*8211<10000*r.price);
  }
});
test("impossible, incomplete and oversized calculations have no result", () => {
  for(const raw of [{},{cost:"0",target:"0"},{cost:"2",target:"90",fee:"10"},{cost:"1",target:"20",discount:"100"},{target:"99,99",discount:"99,99",cost:"99999999"}]) assert.equal(sale(raw).result,null);
  assert.ok(margin({cost:"2",price:"0"}).errors.price);
  assert.equal(margin({cost:"2",price:"1",fixed:"-1"}).result,null);
});

test("English calculators parse grouped prices with cents and explain invalid inputs", () => {
  assert.equal(parseNumber("1,234.56", "en"), 123456);
  assert.equal(parseNumber("1,234", "en"), null);
  const input = { ...empty, cost: "1,200.00", price: "2,000.00", target: "40" };
  assert.equal(calculate("marge", input, "en").result.margin, 40);
  assert.equal(calculate("verkaufspreis", input, "en").result.price, 200000);
  assert.match(calculate("marge", { ...input, price: "0" }, "en").errors.price, /selling price/);
  assert.match(calculate("verkaufspreis", { ...input, fee: "60" }, "en").errors.target, /less than 100%/);
});
