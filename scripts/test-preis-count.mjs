import test from "node:test";
import assert from "node:assert/strict";
import { count } from "../app/api/preischeck/counter.ts";
import { measure } from "../app/tools/preisvergleich/measure.ts";

const origin = "https://www.nexlytic.de";
test("Action requests are local, empty, cookie-free and have distinct paths", async t => {
  const events = ["vergleich", "export", "anfrage", "beispiel"];
  const calls = t.mock.method(globalThis, "fetch", async () => new Response(null, {status:204}));
  for (const event of events) measure(event);
  assert.equal(calls.mock.calls.length, events.length);
  for (const [i, call] of calls.mock.calls.entries()) {
    const [path, options] = call.arguments;
    assert.equal(path, "/api/preischeck/" + events[i]);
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
