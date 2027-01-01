import { createCipheriv, createHmac, randomBytes } from "node:crypto";

// Server-only. Call after consent, never for a denied or unknown state.
// Stripe Payment Links accept up to 200 characters from the URL-safe alphabet.
const keyFor = key => createHmac("sha256", key).update("nexlytic.checkout.v1").digest();
const tag = (s, max) => {
  if (s === "(direct)" || s === "(none)") s = s.slice(1, -1);
  return typeof s === "string" && /^[a-z0-9._-]{1,100}$/i.test(s)
    && !/\d{8,}/.test(s) ? s.slice(0, max) : "";
};

function compactLanding(path) {
  if (typeof path !== "string" || !/^\/[a-z0-9_/-]{0,199}$/.test(path)
    || path.includes("//") || /\d{8,}/.test(path)) return "";
  return path.replace(/^\/(de\/)?services\/(amazon|shopify)(?=\/|$)/,
    (_, de, brand) => (de ? "d" : "e") + (brand === "amazon" ? "a" : "s"));
}

export function encodeReference(context, key) {
  if (!context || typeof key !== "string" || !/^[\w-]{43}$/.test(key)) return "";
  const { clientId, sessionId, source, medium, campaign, landing } = context;
  const cid = typeof clientId === "string" && /^\d{1,15}\.\d{1,15}$/.test(clientId) ? clientId : "";
  const sid = cid && ["string", "number"].includes(typeof sessionId) && /^[1-9]\d{0,14}$/.test(String(sessionId)) ? String(sessionId) : "";
  const src = tag(source, 18);
  const channel = tag(medium, 14);
  const page = compactLanding(landing);
  const name = tag(campaign, 60);
  if (!cid && !src && !channel && !page && !name) return "";
  // 4 prefix chars + 196 base64url chars allow 147 bytes. Reserve 12 for
  // the IV, 16 for the GCM tag, 4 for issuance and 5 field separators.
  const available = 110 - cid.length - sid.length - src.length - channel.length;
  const route = page.slice(0, available - Math.min(12, name.length));
  const fields = [cid, sid, src, channel, name.slice(0, available - route.length), route];
  const issued = Buffer.alloc(4);
  issued.writeUInt32BE(Math.floor(Date.now() / 1000));
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", keyFor(key), iv);
  const plain = Buffer.concat([issued, Buffer.from(fields.join("|"))]);
  const parts = [iv, cipher.update(plain), cipher.final(), cipher.getAuthTag()];
  return "nx1_" + Buffer.concat(parts).toString("base64url");
}
