import test from "node:test";
import assert from "node:assert/strict";
import { count } from "../app/api/preischeck/counter.ts";
import { calculationCounter, measure } from "../app/tools/preisvergleich/measure.ts";

const origin = "https://www.nexlytic.de";
test("Action requests are local, empty, cookie-free and have distinct paths", async t => {
  const common = ["kontakt","anfrage","beispiel"];
  const events = Object.entries({
    preischeck:[...common,"vergleich","export"], duplikate:[...common,"pruefung","export"],
    marge:[...common,"berechnung"], verkaufspreis:[...common,"berechnung"],
  }).flatMap(([tool,actions])=>actions.map(action => [tool,action]));
  const calls = t.mock.method(globalThis, "fetch", async () => new Response(null, {status:204}));
  for (const [tool,event] of events) measure(tool,event);
  assert.equal(calls.mock.calls.length, events.length);
  for (const [i, call] of calls.mock.calls.entries()) {
    const [path, options] = call.arguments;
    assert.equal(path, "/api/" + events[i].join("/"));
    assert.equal(options.credentials, "omit");
    assert.equal(options.referrerPolicy, "origin");
    assert.equal(options.mode, "same-origin");
    assert.equal(options.body, undefined);
    const req = new Request(origin + path, options);
    req.headers.set("origin", origin);
    assert.equal((await count(req)).status, 204);
    req.headers.set("origin", "https://example.org");
    assert.equal((await count(req)).status, 400);
  }
  const opts = {method:"POST", headers:{origin, "X-Preischeck":"1"}};
  assert.equal((await count(new Request(origin, {...opts,body:"test"}))).status,400);
  assert.equal((await count(new Request(origin+"?sku=test",opts))).status,400);
  assert.equal((await count(new Request(origin))).status,400);
});

test("calculator counts one valid custom calculation and excludes demo changes", () => {
  for (const goal of ["target","price"]) {
    const step = calculationCounter();
    assert.equal(step("fee",true),false);
    assert.equal(step(goal,true),false);
    assert.equal(step("cost",false),false);
    assert.equal(step("cost",true),true);
    assert.equal(step("cost",true),false);
    assert.equal(step(goal,true),false);
  }
});
