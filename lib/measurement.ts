import { measuredPages } from "./measured-pages";

const tag = "G-G3JL4177PE";
const container = "GTM-NG8K9L49";
const key = "nx.stats.v1";
const visitKey = "nx.visit.v1";
const checkoutKey = "nx.checkout.v1";
const ttl = 180 * 86400000;
const session = 30 * 60000;
type Consent = "granted" | "denied";
type Choice = {state:Consent; at:number};
type Visit = {source:string;medium:string;campaign:string;landing:string};
type Ref = {token:string;at:number};
type Browser = Window & {dataLayer?:unknown[]; "ga-disable-G-G3JL4177PE"?:boolean};
let inMemory: Choice|undefined;
let loaded = false;
let lastPage = "";
let lastURL = "";
let expiry: ReturnType<typeof setTimeout>|undefined;
let generation = 0;
const fallbackAds = {ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied"};
const within = (time:number,period:number) => Number.isFinite(time) && time<=Date.now() && Date.now()-time<period;
const pathNow = () => window.location.pathname;
export const isPublicPage = (path:string) => measuredPages.has(path);

function choice():Choice|undefined {
  try {return JSON.parse(localStorage.getItem(key) || "null") || inMemory}
  catch {return inMemory}
}
export function readConsent():Consent|null {
  if(typeof window==="undefined")return null;
  const c=choice();
  return c && within(c.at,ttl) && (c.state==="granted"||c.state==="denied") ? c.state : null;
}
function allowed(){
  return typeof window!=="undefined" && readConsent()==="granted" && isPublicPage(pathNow());
}

// Use the GTM-managed Google tag. Do not fetch a tag, set identifiers or
// queue analytics before opt-in. The arguments object is the Google tag API.
function gtag(...args:unknown[]){
  void args;
  // eslint-disable-next-line prefer-rest-params
  ((window as Browser).dataLayer??=[]).push(arguments);
}
function start() {
  const w=window as Browser;
  w["ga-disable-G-G3JL4177PE"]=false;
  if(loaded)return;
  loaded=true;
  gtag("consent","default",{...fallbackAds,analytics_storage:"denied"});
  gtag("consent","update",{...fallbackAds,analytics_storage:"granted"});
  gtag("set",{allow_google_signals:false,allow_ad_personalization_signals:false,
    ads_data_redaction:true,send_page_view:false,cookie_expires:15552000,
    page_location:location.origin+pathNow(),page_referrer:referrer()});
  (w.dataLayer??=[]).push({"gtm.start":Date.now(),event:"gtm.js"});
  const script=document.createElement("script");
  script.async=true;
  script.referrerPolicy="origin";
  script.src="https://www.googletagmanager.com/gtm.js?id="+container;
  document.head.appendChild(script);
}
function referrer(){
  try {
    const url=new URL(document.referrer);
    return url.protocol==="https:" ? url.origin+(url.origin===location.origin && isPublicPage(url.pathname)?url.pathname:"/"):"";
  }catch{return ""}
}
const safe=(x:unknown)=>typeof x==="string" && /^[a-z0-9._-]{1,80}$/i.test(x) && !/\d{8,}/.test(x) ? x:"";
function sourceInfo():Visit {
  const q = new URLSearchParams(location.search);
  const campaign = safe(q.get("utm_campaign")), src=safe(q.get("utm_source")), via=safe(q.get("utm_medium"));
  const referring=referrer();
  const host=referring?new URL(referring).hostname.replace(/^www\./,""):"";
  const external=host && !/(^|\.)nexlytic\.de$/.test(host);
  const engine=external && host.match(/^(?:[a-z]+\.)?(google|bing|duckduckgo|yahoo|ecosia|baidu|yandex)\./);
  const paid=q.has("gclid") || q.has("gbraid") || q.has("wbraid");
  let source="direct", medium="none";
  if(src||via||campaign||paid) {
    source=src || (paid?"google":"campaign");
    medium=via || (paid?"cpc":"referral");
  } else if(engine){
    source=engine[1];medium="organic";
  } else if(external){
    source=safe(host)||"external";medium="referral";
  }
  return {source,medium,campaign,landing:pathNow()};
}

function visit():Visit {
  const current=sourceInfo();
  try{
    const prior=JSON.parse(sessionStorage.getItem(visitKey)||"null");
    const now=choice()?.at;
    const result=prior && prior.since===now && within(prior.time,session) &&
      isPublicPage(prior.data?.landing) && safe(prior.data?.source) && safe(prior.data?.medium)
      ? {source:safe(prior.data.source),medium:safe(prior.data.medium),campaign:safe(prior.data.campaign),landing:prior.data.landing}
      : current;
    sessionStorage.setItem(visitKey,JSON.stringify({time:Date.now(),since:now,data:result}));
    return result;
  }catch{return current}
}

export function captureContext(service:string) {
  return {path:isPublicPage(pathNow())?pathNow():"/",service:safe(service)||"contact",
    lang:document.documentElement.lang==="de"?"de":"en", ...(allowed()?{attribution:visit()}:{})};
}
const events = new Set(["form_start","form_error","generate_lead","tool_action","whatsapp_click","email_click","phone_click","view_pricing","view_portfolio"]);
const fields = new Set(["form_id","service","request_type","error_type","tool","action"]);
function emit(name:string,params:Record<string,unknown>) {
  gtag("event",name,{
    send_to:tag, page_location:location.origin+pathNow(), page_title:document.title,
    page_referrer:lastURL||referrer(),language:document.documentElement.lang,...params,
  });
}
export function trackEvent(name:string,params:Record<string,string|number>={}) {
  if(!allowed()||!events.has(name))return;
  const clean:Record<string,string>={};
  for(const [k,v] of Object.entries(params))if(fields.has(k)&&safe(v))clean[k]=safe(v);
  emit(name,clean);
}
function activeRefs():Ref[]{
  try {
    const refs=JSON.parse(localStorage.getItem(checkoutKey)||"[]");
    return refs.filter((r:Ref)=>r&&within(r.at,session)&&/^nx1_[\w-]{40,196}$/.test(r.token)).slice(-20);
  }catch{return []}
}
function saveRefs(refs:Ref[]){
  try {
    if(refs.length) localStorage.setItem(checkoutKey,JSON.stringify(refs.slice(-20)));
    else localStorage.removeItem(checkoutKey);
  }catch{/* Blocked storage cannot interrupt purchases. */}
}
const relay = (data:object,keepalive=false) => fetch("/api/checkout-context",{
  method:"POST",mode:"same-origin",redirect:"error",cache:"no-store",referrerPolicy:"origin",
  headers:{"Content-Type":"application/json","x-nx-measurement":"1"},body:JSON.stringify(data),
  keepalive,signal:AbortSignal.timeout(keepalive?9000:2500)
});
function removeCookies(){
  for(const c of document.cookie.split(";")){
    const id=c.trim().split("=")[0];
    if(!/^_ga(?:_[\w-]+)?$/.test(id))continue;
    for(const domain of ["","; Domain="+location.hostname,"; Domain=nexlytic.de"])
      document.cookie=id+"=; Max-Age=0; Path=/; SameSite=Lax"+domain;
  }
}
function stop(){
  generation++;
  lastPage=lastURL="";
  resetLinks();
  if(loaded){
    (window as Browser)["ga-disable-G-G3JL4177PE"]=true;
    gtag("consent","update",{...fallbackAds,analytics_storage:"denied"});
  }
  const references=activeRefs().map(r=>r.token);
  if(references.length) void relay({withdraw:true,references},true).catch(()=>{});
  saveRefs([]);
  try{sessionStorage.removeItem(visitKey);removeCookies()}catch{}
}

function armExpiry(){
  clearTimeout(expiry);
  const c=choice();
  if(!c||!within(c.at,ttl))return;
  expiry=setTimeout(()=>{
    if(readConsent()===null){
      stop();
      window.dispatchEvent(new Event("nx-consent-change"));
    }else armExpiry();
  },Math.min(86400000,Math.max(1,c.at+ttl-Date.now())));
}

export function setConsent(state:Consent) {
  const previous=readConsent();
  if(previous===state)return;
  inMemory={state,at:Date.now()};
  try{localStorage.setItem(key,JSON.stringify(inMemory))}catch{}
  sync();
}
function sync(){
  armExpiry();
  if(readConsent()==="granted"){
    if(loaded && (window as Browser)["ga-disable-G-G3JL4177PE"]){
      (window as Browser)["ga-disable-G-G3JL4177PE"]=false;
      gtag("consent","update",{...fallbackAds,analytics_storage:"granted"});
    }
    measurePage();
  }else stop();
  window.dispatchEvent(new Event("nx-consent-change"));
}

const offers=new Map<string,[string,number]>([
  ["00w4gCb2adJn3Hh6Ep1B601",["Shopify Speed Audit",290]],
  ["00w7sO3zIdJn3HhbYJ1B600",["Shopify Conversion Audit",490]],
  ["7sY00m8U2fRv2DdfaV1B602",["Shopify SEO Audit",690]],
  ["4gM7sO1rA8p391B6Ep1B603",["Amazon Listing Audit",149]],
  ["5kQdRcfiq9t7cdNe6R1B604",["Amazon Listing Optimization",349]],
  ["9B69AW9Y69t7a5Fe6R1B605",["Amazon PPC Audit",390]],
]);
const offerFor=(a:HTMLAnchorElement)=>a.origin==="https://buy.stripe.com" ? offers.get(a.pathname.slice(1)) : undefined;
const originals=new Map<HTMLAnchorElement,string>();
let refresh: ReturnType<typeof setTimeout>|undefined;
let preparing: Promise<void>|undefined;
function resetLinks(){
  clearTimeout(refresh);
  preparing=undefined;
  for(const [a,href] of originals)a.href=href;
  originals.clear();
}
function googleId(field:"client_id"|"session_id"){
  return new Promise<string>(resolve=>{
    const timeout=setTimeout(()=>resolve(""),2300);
    gtag("get",tag,field,(value:unknown)=>{
      clearTimeout(timeout);
      resolve(typeof value==="number"||typeof value==="string"?String(value):"");
    });
  });
}
async function decorate(version:number,links:HTMLAnchorElement[]){
  const [clientId,sessionId]=await Promise.all([googleId("client_id"),googleId("session_id")]);
  if(!allowed()||generation!==version)return;
  const response=await relay({consent:"granted",clientId,sessionId,...visit()});
  if(!response.ok||!allowed()||generation!==version)return;
  const token=(await response.json()).reference;
  if(!allowed()||generation!==version||typeof token!=="string"||!/^nx1_[\w-]{50,196}$/.test(token))return;
  saveRefs([...activeRefs(),{token,at:Date.now()}]);
  for(const a of links) {
    if(!a.isConnected||!offerFor(a))continue;
    originals.set(a,a.href);
    const url=new URL(a.href);
    url.searchParams.set("client_reference_id",token);
    a.href=url.href;
  }
}
function prepareCheckout(){
  if(!allowed())return;
  const links=Array.from(document.querySelectorAll<HTMLAnchorElement>('a[href^="https://buy.stripe.com/"]')).filter(a=>offerFor(a));
  if(!links.length)return;
  preparing=decorate(generation,links).catch(()=>{}); // plain payment links remain usable
  refresh=setTimeout(()=>{
    resetLinks();
    if(document.visibilityState==="visible")prepareCheckout();
  },25*60000);
}

export function measurePage(){
  if(!allowed() || lastPage===pathNow())return;
  const path=pathNow();
  generation++;
  resetLinks();
  start();
  const v=visit();
  const info: Record<string,string> = {page_location:location.origin+path, page_referrer:lastURL||referrer()};
  if(!lastPage && v.source!=="direct"){
    info.campaign_source=v.source;
    info.campaign_medium=v.medium;
    if(v.campaign)info.campaign_name=v.campaign;
  }
  gtag("set",{page_location:info.page_location,page_referrer:info.page_referrer});
  emit("page_view",info);
  lastPage=path;
  lastURL=info.page_location;
  prepareCheckout();
}
function clicked(event:MouseEvent){
  if(!(event.target instanceof Element)||event.defaultPrevented||!allowed())return;
  const a=event.target.closest<HTMLAnchorElement>("a[href]");
  if(!a)return;
  const offer=offerFor(a);
  if(offer){
    const [item_name,price]=offer;
    emit("begin_checkout",{currency:"EUR",value:price,items:[{item_name,price,quantity:1}]});
    // A very fast click can precede the client ID. Bound the wait and always
    // preserve modified clicks, keyboard navigation and the plain Stripe URL.
    if(!originals.has(a) && preparing && !event.metaKey && !event.ctrlKey && !event.shiftKey &&
       !event.altKey && !a.target && event.button===0){
      const path=pathNow();
      event.preventDefault();
      void Promise.race([preparing,new Promise(resolve=>setTimeout(resolve,700))]).then(()=>{
        if(pathNow()===path && a.isConnected && offerFor(a)){
          // Preserve the link's original referrer policy.
          const link=document.createElement("a");
          link.href=a.href;link.rel="noreferrer";link.click();
        }
      });
    }
  } else if(a.hostname==="wa.me" || a.hostname==="api.whatsapp.com"||a.protocol==="whatsapp:")trackEvent("whatsapp_click");
  else if(a.protocol==="mailto:")trackEvent("email_click");
  else if(a.protocol==="tel:")trackEvent("phone_click");
  else if(a.hash==="#work")trackEvent("view_portfolio");
  else if(/^#(pricing|audits|projects|build-pricing|individual|support|stores|monthly)$/.test(a.hash))trackEvent("view_pricing");
}
export function installMeasurement(){
  function storage(event:StorageEvent){
    if(event.key===key || event.key===null){inMemory=undefined;sync()}
  }
  function visible(){
    if(document.visibilityState!=="visible")return;
    if(readConsent()!=="granted"){
      if(loaded || choice()?.state==="granted")sync();
    }else if(lastPage!==pathNow()){
      sync();
    }else if(!preparing)prepareCheckout();
  }
  if(choice() && readConsent()===null)stop();
  else if(readConsent()==="granted")saveRefs(activeRefs());
  armExpiry();
  document.addEventListener("click",clicked,true);
  document.addEventListener("visibilitychange",visible);
  window.addEventListener("pageshow",visible);
  window.addEventListener("storage",storage);
  return ()=>{
    document.removeEventListener("click",clicked,true);
    document.removeEventListener("visibilitychange",visible);
    window.removeEventListener("pageshow",visible);
    window.removeEventListener("storage",storage);
    clearTimeout(expiry);
    generation++;
    lastPage=lastURL="";
    resetLinks();
  };
}
