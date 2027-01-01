import { test } from "node:test";
import assert from "node:assert/strict";
import { createHmac, randomBytes } from "node:crypto";
import nodemailer from "nodemailer";
import { POST } from "../app/api/contact/route.ts";

const key = randomBytes(32).toString("base64url");
const env = {
  NEXLYTIC_ORDER_RELAY_KEY: key, SMTP_HOST: "smtp.invalid", SMTP_PORT: "587",
  SMTP_USER: "team@example.com", SMTP_PASS: "mock",
};
const origin = "https://www.nexlytic.de";
const payload = {
  name:"Test person",email:"test@example.com",topic:"Service",message:"Request\nAdditional line",
  phone:"+49 0000",attempt:"f".repeat(32),
  context: {path:"/de/services/amazon/product-images",lang:"de",service:"amazon-product-images",
    attribution:{source:"google",medium:"organic",campaign:"winter",landing:"/de"}},
};
function post(changes = {}, headers = {}) {
  return POST(new Request(origin + "/api/contact", {
    method:"POST", headers:{origin,"content-type":"application/json", ...headers},
    body:JSON.stringify({...payload,...changes}),
  }));
}

function mocks(t) {
  const original = process.env;
  t.after(() => {process.env = original;});
  process.env = {...env};
  const calls = {smtp:[],crm:[],warnings:[]};
  const settings = {mail:true,failures:0,ack:true};
  t.mock.method(console, "warn", message => calls.warnings.push(message));
  t.mock.method(nodemailer,"createTransport", config => ({
    async sendMail(mail) {
      calls.smtp.push({config,mail});
      if (!settings.mail) throw Error("SMTP simulated outage");
      return {accepted:[mail.to]};
    },
  }));
  t.mock.method(globalThis,"fetch",async (url,options)=>{
    const data = JSON.parse(options.body);
    calls.crm.push({url,options,data});
    if (settings.failures-- > 0) return new Response(null,{status:503});
    return Response.json({ok:true,reference:settings.ack ? data.reference : "other"});
  });
  return {calls,settings};
}

test("contact signs the bounded CRM payload, retries idempotently and delivers email once",async t=>{
  const {calls,settings} = mocks(t);
  settings.failures = 1;
  const response = await post();
  assert.equal(response.status,200);
  assert.deepEqual(await response.json(),{ok:true});
  assert.equal(calls.smtp.length,1);
  assert.equal(calls.crm.length,2);
  assert.equal(calls.crm[0].options.body,calls.crm[1].options.body);
  const {url,options,data} = calls.crm[0];
  assert.equal(url,"https://crm.nexlytic.de/api/website-enquiry");
  assert.equal(options.redirect,"error");
  assert.equal(options.cache,"no-store");
  const stamp=options.headers["x-nexlytic-timestamp"];
  assert.equal(options.headers["x-nexlytic-signature"],createHmac("sha256",key)
    .update("website-enquiry.v1."+stamp+"."+options.body).digest("hex"));
  assert.match(data.reference,/^[a-f0-9]{32}$/);
  assert.notEqual(data.reference,payload.attempt);
  const {attempt,...expected}=payload;
  assert.ok(attempt);
  assert.deepEqual(data,{...expected,reference:data.reference});
  assert.equal(calls.smtp[0].mail.to,"hello@nexlytic.de");
  assert.equal(calls.smtp[0].mail.replyTo,payload.email);
  assert.ok(calls.smtp[0].mail.messageId.includes(data.reference));
  assert.equal(calls.smtp[0].config.requireTLS,true);
  await post({context:{path:"/",lang:"de",service:"contact"}});
  assert.equal(calls.crm.at(-1).data.reference,data.reference);
  assert.equal(calls.crm.at(-1).data.context.attribution,undefined);
  await post({message:"Changed"});
  assert.notEqual(calls.crm.at(-1).data.reference,data.reference);
});

test("email survives missing or unconfirmed CRM, CRM survives SMTP failure, both failed means no lead",async t=>{
  const {calls,settings}=mocks(t);
  settings.ack=false;
  assert.equal((await post()).status,200);
  assert.equal(calls.crm.length,2);
  assert.equal(calls.smtp.length,1);
  settings.mail=false;
  assert.equal((await post()).status,502);
  settings.ack=true;
  assert.equal((await post()).status,200);
  settings.mail=true;
  delete process.env.NEXLYTIC_ORDER_RELAY_KEY;
  assert.equal((await post()).status,200);
  assert.equal(calls.crm.length,5);
  delete process.env.SMTP_PASS;
  assert.equal((await post()).status,503);
  assert.ok(!JSON.stringify(calls.warnings).includes(payload.email));
});

test("reject malformed payloads and discard unknown or private campaign data",async t=>{
  const {calls}=mocks(t);
  for(const [changes, headers, expected] of [
    [{email:"test@example.com\r\nCC: spam@example.com"}, {},400],
    [{name:" "},{},400],
    [{message:"x".repeat(5001)},{},400],
    [{message:"x".repeat(41000)},{},413],
    [{},{origin:"https://other.invalid"},403],
    [{},{"content-type":"text/plain"},415],
  ]) assert.equal((await post(changes,headers)).status,expected);
  assert.equal(calls.smtp.length,0);
  assert.equal(calls.crm.length,0);
  assert.equal((await post({
    topic:"Hello\nBcc: other", message:"",
    context:{lang:"fr",path:"/contact?email=private",service:"test@example.com",clientId:"secret",
      attribution:{campaign:"test@example.com",medium:"0987654321",source:"?a=b",landing:"//example.com"}},
  })).status,200);
  assert.deepEqual(calls.crm[0].data.context,{lang:"en",path:"/",service:"contact"});
  assert.doesNotMatch(calls.smtp[0].mail.subject,/[\r\n]/);
  assert.equal(calls.crm[0].data.message,"");
});
