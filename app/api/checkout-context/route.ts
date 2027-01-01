import { encodeReference } from "@/lib/checkout-reference.mjs";
import { measuredPages } from "@/lib/measured-pages";

export const runtime = "nodejs";
const headers = { "Cache-Control":"private, no-store", "X-Robots-Tag":"noindex" };
const stop = (status:number) => new Response(null,{status,headers});

// The client never sees a key and Stripe receives only an expiring opaque ID.
// The order webhook independently verifies Stripe, product, amount and payment.
export async function POST(request:Request) {
  const url = new URL(request.url);
  const from = request.headers.get("origin");
  const local=url.hostname==="localhost" && from==="http://127.0.0.1:"+url.port;
  if (!(local || from === url.origin || from === "https://www.nexlytic.de") ||
    request.headers.get("x-nx-measurement") !== "1" || url.search ||
    !request.headers.get("content-type")?.startsWith("application/json")) return stop(403);
  const length = Number(request.headers.get("content-length"));
  if (!Number.isInteger(length) || length < 2 || length > 5600) return stop(413);
  let body;
  try { body = await request.json() } catch { return stop(400) }
  if (!body || typeof body !== "object") return stop(400);
  if (body.withdraw === true) {
    const references=body.references;
    if (!Array.isArray(references) || !references.length || references.length>20 ||
      references.some(r => typeof r !== "string" || !/^nx1_[\w-]{40,196}$/.test(r))) return stop(400);
    try {
      const result = await fetch("https://crm.nexlytic.de/api/checkout-withdrawal",{
        method:"POST", body:JSON.stringify({references}), headers:{"Content-Type":"application/json"},
        signal:AbortSignal.timeout(6000), redirect:"error", cache:"no-store",
      });
      return stop(result.status===204?204:502);
    } catch {return stop(503)}
  }
  if (body.consent!=="granted" || !measuredPages.has(body.landing)) return stop(400);
  const reference=encodeReference(body,process.env.NEXLYTIC_ORDER_RELAY_KEY);
  return reference?Response.json({reference},{headers}):stop(503);
}
