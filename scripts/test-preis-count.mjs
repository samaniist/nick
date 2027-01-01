import test from "node:test";
import assert from "node:assert/strict";
import { count } from "../app/api/preischeck/counter.ts";
import { registerHooks } from "node:module";

// Next resolves @/lib/measurement in production. Substitute an in-memory
// consent gate when running the client helpers in bare Node.
const stub = "data:text/javascript," + encodeURIComponent(`
  export const events = [];
  let consent = true;
  export function setConsent(next) { consent = next; }
  export function trackEvent(name, params) {
    if (consent) events.push([name, params]);
  }
  export function captureContext(service) {
    return {path: "/services/shopify", lang: "en", service,
      ...(consent ? {attribution:{source:"google",medium:"organic"}} : {})};
  }
`);
const hooks = registerHooks({ resolve(id, context, next) {
  return id === "@/lib/measurement" ? { url: stub, shortCircuit: true } : next(id, context);
} });
const { events: analytics, setConsent } = await import(stub);
const { calculationCounter, measure } = await import("../app/tools/preisvergleich/measure.ts");
const { createEnquiry } = await import("../lib/enquiry.ts");
hooks.deregister();

const origin = "https://www.nexlytic.de";
test("Action requests are local, empty, cookie-free and have distinct paths", async t => {
  const common = ["kontakt","anfrage","beispiel"];
  const events = Object.entries({
    preischeck:[...common,"vergleich","export"], duplikate:[...common,"pruefung","export"],
    marge:[...common,"berechnung"], verkaufspreis:[...common,"berechnung"],
  }).flatMap(([tool,actions])=>actions.map(action => [tool,action]));
  const calls = t.mock.method(globalThis, "fetch", async () => new Response(null, {status:204}));
  for (const [tool,event] of events) measure(tool,event);
  measure("marge", "export");
  measure("duplikate", "../other");
  measure("constructor", "beispiel");
  assert.equal(calls.mock.calls.length, events.length);
  assert.deepEqual(analytics, events.filter(([,a])=>!["kontakt","anfrage"].includes(a))
    .map(([tool,action]) => ["tool_action", {tool,action}]));
  setConsent(false);
  const n = analytics.length;
  measure("marge", "beispiel");
  assert.equal(analytics.length, n);
  assert.equal(calls.mock.calls.length, events.length + 1);
  setConsent(true);
  for (const [i, call] of calls.mock.calls.slice(0, events.length).entries()) {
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

test("one start and one confirmed lead, no form contents in analytics", async t => {
  analytics.length = 0;
  const form = createEnquiry("shopify");
  const fields = {name:"Private",email:"name@example.com",message:"private message",topic:"private subject"};
  const requests = [];
  let success = false;
  t.mock.method(globalThis, "fetch", async (path, options) => {
    assert.equal(path, "/api/contact");
    requests.push(JSON.parse(options.body));
    return Response.json({ok:success});
  });
  form.start();
  form.start();
  form.invalid();
  form.invalid();
  const send = () => form.send(fields,"shopify-speed-audit","invoice");
  await assert.rejects(send());
  success = true;
  await Promise.all([send(), send()]);
  const attributes = {form_id:"shopify",service:"shopify-speed-audit",request_type:"invoice"};
  assert.deepEqual(analytics, [
    ["form_start", {form_id:"shopify"}],
    ["form_error", {form_id:"shopify", error_type:"validation"}],
    ["form_error", {...attributes, error_type:"delivery"}],
    ["generate_lead", attributes],
  ]);
  assert.equal(requests.length, 2);
  assert.match(requests[0].attempt, /^[a-f0-9]{32}$/);
  assert.equal(requests[0].attempt, requests[1].attempt);
  assert.equal(requests[1].context.attribution.source, "google");
  setConsent(false);
  form.start();
  await send();
  assert.equal(analytics.length, 4);
  assert.notEqual(requests[1].attempt, requests[2].attempt);
  assert.equal(requests[2].context.attribution, undefined);
  setConsent(true);
});
