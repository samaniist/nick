// Run with Node 24, no browser, network, real credentials or payment required.
import { test } from "node:test";
import assert from "node:assert/strict";
import { registerHooks } from "node:module";
import { setImmediate as flush } from "node:timers/promises";

const origin = "https://www.nexlytic.de";
const checkout = "/api/checkout-context";
const stripe = "https://buy.stripe.com/";
const paths = new Map([
  ["./measured-pages", "../lib/measured-pages.ts"],
  ["@/lib/measured-pages", "../lib/measured-pages.ts"],
  ["@/lib/checkout-reference.mjs", "../lib/checkout-reference.mjs"],
]);
registerHooks({resolve(id, context, next) {
  const local = paths.get(id);
  return local ? {url:new URL(local, import.meta.url).href,shortCircuit:true} : next(id, context);
}});
const { POST } = await import("../app/api/checkout-context/route.ts");
const serverKey = "z".repeat(43); // synthetic, isolated to this process
const format = /^nx1_[\w-]{50,196}$/;
const fakeIds = {client_id:"1734108990.1763300000",session_id:1763300001};

function mockServer(t, implementation) {
  const env = process.env;
  process.env = {NEXLYTIC_ORDER_RELAY_KEY:serverKey};
  t.after(() => { process.env = env; });
  t.mock.method(globalThis, "fetch", implementation);
}

function request(body, headers = {}, query = "") {
  const text = typeof body === "string" ? body : JSON.stringify(body);
  return new Request(origin + checkout + query, {
    method:"POST", body:text, headers:{origin,"content-type":"application/json",
      "content-length":String(Buffer.byteLength(text)),"x-nx-measurement":"1",...headers},
  });
}

function storage() {
  const data = new Map();
  return {
    getItem:key=>data.get(key) ?? null,
    setItem:(key,value)=>data.set(key,String(value)),
    removeItem:key=>data.delete(key),
    contents:()=>[...data.entries()],
  };
}

class Link extends URL {
  isConnected = true;
  target = "";
  closest(selector) { return selector === "a[href]" ? this : null; }
}

let run = 0;
async function browser(t, path="/services/amazon", referrer="", urls=[]) {
  // A separate module instance emulates a new browser session per test.
  const api = await import("../lib/measurement.ts?instance="+(++run));
  const window = new EventTarget(), document = new EventTarget();
  const localStorage = storage(), sessionStorage = storage();
  const navigations=[], scripts=[], links=urls.map(url=>new Link(url)), writes=[], calls=[], withdrawals=[];
  const location = new URL(path,origin);
  window.location = location;
  const config = {answer:true,offline:false};
  const globals={window,document,localStorage,sessionStorage,location,Element:Link};
  const saved=Object.getOwnPropertyDescriptors(globalThis);
  Object.assign(globalThis,globals);
  t.after(()=>{
    cleanup();
    for(const k in globals) {
      if(saved[k])Object.defineProperty(globalThis,k,saved[k]);
      else delete globalThis[k];
    }
  });
  const commands=[];
  const events=()=>commands.filter(row=>row[0]==="event").map(([,name,params])=>[name,params]);
  // Capture Google tag API commands. Only emulate the ID callbacks, never load GTM.
  Object.defineProperty(window,"dataLayer",{get(){return this.queue;},set(queue){
    this.queue=queue;
    const push=queue.push.bind(queue);
    queue.push=(entry)=>{
      if(entry[0]) {
        commands.push([...entry]);
        if(config.answer && entry[0]==="get")queueMicrotask(()=>entry[3](fakeIds[entry[2]]));
      }
      return push(entry);
    };
  }});
  Object.assign(document,{
    title:"Nexlytic · Services",documentElement:{lang:path.startsWith("/de/")?"de":"en"},
    referrer,visibilityState:"visible",
    createElement:type=>type==="a"?{click(){navigations.push(this.href);}}:{type},head:{appendChild:script=>scripts.push(script)},
    querySelectorAll:()=>links,
  });
  const cookies=new Map([["other","keep"]]);
  Object.defineProperty(document,"cookie",{
    get:()=>[...cookies].map(([k,v])=>k+"="+v).join("; "),
    set(line){ writes.push(line); if(line.includes("Max-Age=0"))cookies.delete(line.split("=")[0]); },
  });
  function click(link) {
    const event=new Event("click",{cancelable:true});
    Object.defineProperty(event,"target",{value:typeof link==="string"?new Link(link,location):link});
    Object.defineProperty(event,"button",{value:0});
    document.dispatchEvent(event);
    return event;
  }
  mockServer(t,async (url,options)=>{
    if(url==="https://crm.nexlytic.de/api/checkout-withdrawal") {
      withdrawals.push(JSON.parse(options.body));
      return new Response(null,{status:204});
    }
    calls.push({url,options,body:JSON.parse(options.body)});
    if(config.offline)throw new Error("Offline");
    return POST(request(options.body,options.headers));
  });
  const cleanup=api.installMeasurement();

  return {api,config,navigations,scripts,links,cookies,writes,calls,withdrawals,commands,events,click,
    window,document,localStorage,sessionStorage,location};
}

test("no tag, request or analytics storage before opt-in or after refusal",async t=>{
  const b=await browser(t,"/services/shopify?utm_source=google","",[stripe+"00w4gCb2adJn3Hh6Ep1B601"]);
  const {api}=b;
  for(const choice of [null,"denied"]) {
    if(choice)api.setConsent(choice);
    assert.equal(api.readConsent(),choice);
    api.measurePage();
    api.trackEvent("generate_lead",{service:"shopify-speed-audit"});
    assert.equal(b.click(b.links[0]).defaultPrevented,false);
    b.click("https://wa.me/491234567890");
    assert.deepEqual(api.captureContext("shopify"),{path:"/services/shopify",lang:"en",service:"shopify"});
    await flush();
    assert.equal(b.scripts.length,0);
    assert.equal(b.window.dataLayer,undefined);
    assert.deepEqual(b.calls,[]);
    assert.deepEqual(b.sessionStorage.contents(),[]);
    assert.equal(b.links[0].search,"");
    assert.deepEqual(b.localStorage.contents().map(([k])=>k),choice?["nx.stats.v1"]:[]);
  }
});

test("consent precedes GTM, one clean view per public route with bounded campaign attribution",async t=>{
  const b=await browser(t,"/de/services/amazon?utm_source=linkedin&utm_medium=social&utm_campaign=launch&utm_content=a%40b.de&name=Private#secret",
    "https://www.google.de/search?q=Private");
  const {api}=b;
  api.setConsent("granted");
  api.measurePage();
  api.setConsent("granted");
  assert.equal(b.scripts.length,1);
  assert.equal(b.scripts[0].referrerPolicy,"origin");
  assert.match(b.scripts[0].src,/^https:\/\/www\.googletagmanager\.com\/gtm\.js\?id=GTM-[A-Z0-9]+$/);
  for(const [i,state] of ["denied","granted"].entries()){
    const [cmd,mode,params]=b.commands[i];
    assert.deepEqual([cmd,mode],["consent",i?"update":"default"]);
    assert.equal(params.analytics_storage,state);
    for(const key of ["ad_storage","ad_user_data","ad_personalization"])assert.equal(params[key],"denied");
  }
  assert.equal(b.commands[2][1].send_page_view,false);
  assert.equal(b.commands[2][1].allow_google_signals,false);
  assert.equal(b.events().length,1);
  const [name,info]=b.events()[0];
  assert.equal(name,"page_view");
  assert.equal(info.page_location,origin+"/de/services/amazon");
  assert.equal(info.page_referrer,"https://www.google.de/");
  assert.deepEqual([info.campaign_source,info.campaign_medium,info.campaign_name],["linkedin","social","launch"]);
  b.location.href=origin+"/de/services/shopify/seo?email=Private#pricing";
  api.measurePage();
  api.measurePage();
  assert.equal(b.events().length,2);
  assert.equal(b.events()[1][1].page_referrer,info.page_location);
  assert.deepEqual(api.captureContext("shopify-audit").attribution,
    {source:"linkedin",medium:"social",campaign:"launch",landing:"/de/services/amazon"});
  assert.doesNotMatch(JSON.stringify([b.commands,b.sessionStorage.contents()]),/secret|Private|@|%40|utm_content/);
});

test("private, unknown and 404 paths never emit even with existing consent",async t=>{
  const b=await browser(t,"/proposals/private-id");
  b.api.setConsent("granted");
  for(const path of ["/proposals/private-id","/api/contact","/mag","/services/amazon/unknown","/404"]) {
    b.location.pathname=path;
    assert.equal(b.api.isPublicPage(path),false);
    b.api.measurePage();
    b.api.trackEvent("generate_lead");
    b.click("tel:+49222222");
    assert.deepEqual(b.api.captureContext("contact"),{path:"/",service:"contact",lang:"en"});
  }
  assert.equal(b.scripts.length,0);
  assert.deepEqual(b.commands,[]);
  b.location.pathname="/en/tools/price-comparison";
  b.api.measurePage();
  assert.equal(b.events().length,1);
});

for(const [query,ref,source,medium] of [
  ["","","direct","none"],
  ["","https://www.google.de/search?q=Private","google","organic"],
  ["","https://partner.example/blog/Private","partner.example","referral"],
  ["?gclid=Private","","google","cpc"],
  ["?utm_source=a%40b.de&utm_medium=123456789&utm_campaign=Private%20Value","","direct","none"],
])test("source classification "+source+"/"+medium+" without leaking query or path "+(query?"(query)":"(no query)"),async t=>{
  const b=await browser(t,"/services/shopify"+query,ref);
  b.api.setConsent("granted");
  assert.deepEqual(b.api.captureContext("contact").attribution,
    {source,medium,campaign:"",landing:"/services/shopify"});
  assert.doesNotMatch(JSON.stringify([b.commands,b.sessionStorage.contents()]),/Private|123456789|a@b\.de|%40/);
});

test("only permitted form, tool and contact events, with no free text or direct purchase",async t=>{
  const b=await browser(t);
  b.api.setConsent("granted");
  for(const n of ["form_start","form_error","generate_lead","tool_action","purchase","begin_checkout","unknown"]) {
    b.api.trackEvent(n,{service:"amazon-ppc",form_id:"amazon",email:"secret@example.org",phone:"+491234567890",
      message:"secret",tool:"private@example.org",action:"1234567890",error_type:"unsafe value"});
  }
  for(const link of ["https://wa.me/491234567890?text=secret","mailto:secret@example.org","tel:+491234567890",
    "#work","#pricing","https://wa.me.invalid/path",stripe+"unrecognized"])b.click(link);
  assert.deepEqual(b.events().map(([n])=>n),["page_view","form_start","form_error","generate_lead","tool_action",
    "whatsapp_click","email_click","phone_click","view_portfolio","view_pricing"]);
  assert.equal(b.events()[3][1].service,"amazon-ppc");
  assert.doesNotMatch(JSON.stringify(b.commands),/secret|1234567890|@|unsafe value/);
});

test("all six recognised checkouts alone get opaque references, correct EUR prices and withdrawal",async t=>{
  const offers=[
    ["00w4gCb2adJn3Hh6Ep1B601",290],["00w7sO3zIdJn3HhbYJ1B600",490],["7sY00m8U2fRv2DdfaV1B602",690],
    ["4gM7sO1rA8p391B6Ep1B603",149],["5kQdRcfiq9t7cdNe6R1B604",349],["9B69AW9Y69t7a5Fe6R1B605",390],
  ];
  const urls=[...offers.map(([slug])=>stripe+slug),stripe+"unrecognized","https://other.invalid/"+offers[0][0]];
  const b=await browser(t,"/services/shopify?utm_source=google&utm_medium=cpc&private=example","",urls);
  b.api.setConsent("granted");
  await flush();
  assert.equal(b.calls.length,1);
  const {url,body,options}=b.calls[0];
  assert.equal(url,checkout);
  assert.equal(options.mode,"same-origin");
  assert.equal(options.redirect,"error");
  assert.deepEqual(body,{consent:"granted",clientId:fakeIds.client_id,sessionId:String(fakeIds.session_id),
    source:"google",medium:"cpc",campaign:"",landing:"/services/shopify"});
  const token=b.links[0].searchParams.get("client_reference_id");
  assert.match(token,format);
  for(const [index,link] of b.links.entries()) {
    if(index>=offers.length){assert.equal(link.href,urls[index]); continue;}
    assert.equal(link.href,urls[index]+"?client_reference_id="+token);
    assert.equal(link.href.includes(fakeIds.client_id),false);
    assert.equal(b.click(link).defaultPrevented,false);
    const [name,params]=b.events().at(-1);
    assert.deepEqual([name,params.value,params.currency,params.items[0].quantity],["begin_checkout",offers[index][1],"EUR",1]);
  }
  assert.ok(b.events().every(([name])=>name!=="purchase"));
  b.cookies.set("_ga","fake");b.cookies.set("_ga_TEST","fake");
  b.api.setConsent("denied");
  await flush();
  assert.equal(b.api.readConsent(),"denied");
  assert.deepEqual([...b.cookies.keys()],["other"]);
  assert.deepEqual(b.links.map(a=>a.href),urls);
  assert.deepEqual(b.withdrawals,[{references:[token]}]);
  assert.deepEqual(b.sessionStorage.contents(),[]);
  assert.equal(b.localStorage.getItem("nx.checkout.v1"),null);
  const count=b.events().length;
  b.api.trackEvent("generate_lead");
  b.click(b.links[0]);
  assert.equal(b.events().length,count);
  assert.equal(b.commands.at(-1)[2].analytics_storage,"denied");
});

test("revoking while Google ID callbacks are in flight leaves checkout untouched",async t=>{
  const url=stripe+"4gM7sO1rA8p391B6Ep1B603";
  const b=await browser(t,"/services/amazon","",[url]);
  b.api.setConsent("granted");
  b.api.setConsent("denied");
  await flush();
  assert.equal(b.links[0].href,url);
  assert.deepEqual(b.calls,[]);
});

test("unavailable reference service leaves ordinary Stripe checkout usable",async t=>{
  const url=stripe+"4gM7sO1rA8p391B6Ep1B603";
  const b=await browser(t,"/services/amazon","",[url]);
  b.config.offline=true;
  b.api.setConsent("granted");
  await flush();
  assert.equal(b.links[0].href,url);
  const click=b.click(b.links[0]);
  await flush();
  assert.deepEqual(click.defaultPrevented?b.navigations:[b.links[0].href],[url]);
  assert.equal(b.events().at(-1)[0],"begin_checkout");
});

test("checkout route validates origin, consent, path, body, withdrawal scope and unavailable credentials",async t=>{
  const sent=[];
  mockServer(t,async(url,options)=>{
    sent.push({url,options});
    return new Response(null,{status:204});
  });
  const valid={consent:"granted",source:"google",medium:"organic",landing:"/services/amazon"};
  for(const [body,headers,query,status] of [
    [valid,{origin:"https://other.invalid"},"",403],
    [valid,{"x-nx-measurement":"0"},"",403],
    [valid,{"content-type":"text/plain"},"",403],
    [valid,{},"?a=b",403],
    [valid,{"content-length":"5601"},"",413],
    ["{{",{},"",400],
    [{...valid,consent:"denied"},{},"",400],
    [{...valid,landing:"/proposals/secret"},{},"",400],
    [{withdraw:true,references:["bad"]},{},"",400],
    [{withdraw:true,references:Array(21).fill("nx1_"+"a".repeat(60))},{},"",400],
  ])assert.equal((await POST(request(body,headers,query))).status,status);
  const validResponse=await POST(request(valid));
  assert.equal(validResponse.status,200);
  assert.match(validResponse.headers.get("cache-control"),/no-store/);
  const {reference}=await validResponse.json();
  assert.match(reference,format);
  assert.equal(sent.length,0);
  const withdrawal=await POST(request({withdraw:true,references:[reference],email:"private@example.org"}));
  assert.equal(withdrawal.status,204);
  assert.equal(sent[0].url,"https://crm.nexlytic.de/api/checkout-withdrawal");
  assert.deepEqual(JSON.parse(sent[0].options.body),{references:[reference]});
  delete process.env.NEXLYTIC_ORDER_RELAY_KEY;
  assert.equal((await POST(request(valid))).status,503);
});
