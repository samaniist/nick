import { createHmac, randomBytes } from "node:crypto";
import nodemailer from "nodemailer";

export const runtime = "nodejs";

const endpoint = "https://crm.nexlytic.de/api/website-enquiry";
const maxBytes = 40 * 1024;
const emailPattern = /^[^\s<>@,;:"\\]+@[^\s<>@,;:"\\]+\.[^\s<>@,;:"\\]+$/u;
const headers = { "Cache-Control": "private, no-store" };
const fail = (status: number, error: string) => Response.json({ error }, { status, headers });

function object(value: unknown): Record<string, unknown> {
  return value && typeof value === "object" && !Array.isArray(value)
    ? value as Record<string, unknown> : {};
}

function line(value: unknown, limit: number) {
  return typeof value === "string"
    ? value.replace(/[\p{Cc}\p{Cf}\p{Zl}\p{Zp}]+/gu, " ").trim().slice(0, limit)
    : "";
}

function path(value: unknown) {
  return typeof value === "string" && value.length <= 200 && !/\d{8,}/.test(value) &&
    /^\/(?:[a-z0-9_-]+(?:\/[a-z0-9_-]+)*)?$/.test(value) ? value : "";
}

function tag(value: unknown) {
  if (value === "(direct)") return "direct";
  if (value === "(none)") return "none";
  return typeof value === "string" && /^[A-Za-z0-9._-]{1,100}$/.test(value) && !/\d{8,}/.test(value) ? value : "";
}

// Do not forward arbitrary JSON, search strings, browser IDs or referrer URLs.
// Only an opted-in browser supplies the optional acquisition fields.
function contextFor(value: unknown) {
  const ctx = object(value), raw = object(ctx.attribution);
  const attribution = {
    source: tag(raw.source), medium: tag(raw.medium), campaign: tag(raw.campaign),
    landing: path(raw.landing),
  };
  return {
    path: path(ctx.path) || "/",
    lang: ctx.lang === "de" ? "de" : "en",
    service: typeof ctx.service === "string" && /^[a-z0-9-]{1,80}$/.test(ctx.service)
      ? ctx.service : "contact",
    ...(Object.values(attribution).some(Boolean) ? { attribution } : {}),
  };
}

type Enquiry = {
  reference: string; name: string; email: string; topic: string; phone: string;
  message: string; context: ReturnType<typeof contextFor>;
};

async function relay(enquiry: Enquiry, key: string) {
  const body = JSON.stringify(enquiry);
  // A retry has the same CRM identity, even after a lost acknowledgement.
  for (let attempt = 0; attempt < 2; attempt++) {
    const timestamp = String(Math.floor(Date.now() / 1000));
    const signature = createHmac("sha256", key)
      .update("website-enquiry.v1." + timestamp + "." + body).digest("hex");
    try {
      const result = await fetch(endpoint, {
        method: "POST", cache: "no-store", redirect: "error", signal: AbortSignal.timeout(4000),
        headers: {
          "Content-Type": "application/json",
          "x-nexlytic-timestamp": timestamp,
          "x-nexlytic-signature": signature,
        },
        body,
      });
      if (result.status === 200) {
        const receipt = await result.json();
        if (receipt?.ok === true && receipt.reference === enquiry.reference) return true;
      } else if (result.status < 500 && ![408, 429].includes(result.status)) {
        return false;
      }
    } catch { /* Transient network errors can be retried once. */ }
  }
  return false;
}

async function notify(enquiry: Enquiry) {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_FROM, SMTP_TO } = process.env;
  const { name, email, topic, phone, message, context, reference } = enquiry;
  const port = Number(SMTP_PORT);
  const transporter = nodemailer.createTransport({
    host: SMTP_HOST, port, secure: port === 465, requireTLS: true,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
    connectionTimeout: 5000, greetingTimeout: 4000, socketTimeout: 10000,
    disableFileAccess: true, disableUrlAccess: true,
  });
  const a = context.attribution;
  const sent = await transporter.sendMail({
    from: SMTP_FROM || `Nexlytic Website <${SMTP_USER}>`,
    to: SMTP_TO || "hello@nexlytic.de",
    replyTo: email,
    messageId: `<website-${reference}@nexlytic.de>`,
    subject: `Project inquiry${topic ? ` — ${topic}` : ""} (${name})`,
    text: [
      message || "(no project details provided)", "", "— " + name, email, phone,
      topic && "Topic · " + topic,
      "Page · " + context.path + " · " + context.lang,
      "Service · " + context.service,
      a?.source && "Source · " + a.source,
      a?.medium && "Medium · " + a.medium,
      a?.campaign && "Campaign · " + a.campaign,
      a?.landing && "Landing · " + a.landing,
      "Reference · " + reference,
    ].filter(Boolean).join("\n"),
  });
  return sent.accepted.length > 0;
}

export async function POST(req: Request) {
  const origin = req.headers.get("origin");
  const url=new URL(req.url);
  const local=url.hostname==="localhost" && origin==="http://127.0.0.1:"+url.port;
  if (origin && !local && origin !== url.origin && origin !== "https://www.nexlytic.de")
    return fail(403, "invalid-request");
  if (req.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !== "application/json")
    return fail(415, "invalid-request");
  if (Number(req.headers.get("content-length")) > maxBytes) return fail(413, "too-large");
  if (!req.body) return fail(400, "bad-json");
  let body: Record<string, unknown>;
  try {
    const reader = req.body.getReader();
    const chunks: Uint8Array[] = [];
    let size = 0;
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > maxBytes) {
        void reader.cancel().catch(() => {});
        return fail(413, "too-large");
      }
      chunks.push(value);
    }
    body = object(JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(Buffer.concat(chunks))));
  } catch {
    return fail(400, "bad-json");
  }

  const name = line(body.name, 200);
  if (!name || typeof body.name !== "string" || body.name.length > 200 ||
      typeof body.email !== "string" || !emailPattern.test(body.email) || body.email.length > 320 ||
      /[\p{Cc}\p{Cf}]/u.test(body.email) ||
      typeof body.message !== "string" || body.message.length > 5000)
    return fail(400, "invalid-fields");

  const fields = {
    name, email: body.email, phone: line(body.phone, 40), topic: line(body.topic, 100),
    message: body.message.replace(/\r\n?/g, "\n").replace(/[^\P{Cc}\n\t]/gu, "").trim(),
  };
  const key = process.env.NEXLYTIC_ORDER_RELAY_KEY;
  const useCRM = key && /^[A-Za-z0-9_-]{43}$/.test(key);
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;
  const useMail = SMTP_HOST && SMTP_PORT && SMTP_USER && SMTP_PASS;
  if (!useMail && !useCRM) return fail(503, "not-configured");

  // A client nonce is not the record key. Scope it to the submitted details
  // and a distinct signing domain, independent of changes in attribution.
  const reference = useCRM && typeof body.attempt === "string" && /^[a-f0-9]{32}$/.test(body.attempt)
    ? createHmac("sha256", key).update("website-enquiry.ref.v1." + body.attempt + "." +
      JSON.stringify(fields)).digest("hex").slice(0, 32)
    : randomBytes(16).toString("hex");
  const enquiry = { ...fields, reference, context: contextFor(body.context) };
  const [recorded, sent] = await Promise.all([
    useCRM ? relay(enquiry, key).catch(() => false) : false,
    useMail ? notify(enquiry).catch(() => false) : false,
  ]);
  if (!sent && !recorded) return fail(502, "send-failed");
  if (!sent) console.warn("Website enquiry saved in CRM only. Check SMTP delivery.");
  if (!recorded) console.warn("Website enquiry delivered by email only. Check CRM relay.");
  return Response.json({ ok: true }, { headers });
}
