import { captureContext, trackEvent } from "@/lib/measurement";

type FormId = "amazon" | "shopify" | "tool" | "contact";
type RequestType = "enquiry" | "invoice" | "review";
type Fields = { name: string; email: string; topic: string; phone?: string; message: string };

// One instance per mounted form. No text, contact details or submission IDs
// are included in analytics. Measuring an action must never block delivery.
export function createEnquiry(formId: FormId) {
  let started = false;
  let attempt = "";
  let pending: Promise<void> | undefined;
  let invalidating = false;
  function report(name: string, attributes: Record<string, string> = {}) {
    try {
      trackEvent(name, { form_id: formId, ...attributes });
    } catch { /* Analytics is optional. */ }
  }
  function start() {
    if (started) return;
    started = true;
    report("form_start");
  }
  function invalid() {
    start();
    // Native validation can report several invalid fields in one submit.
    if (invalidating) return;
    invalidating = true;
    queueMicrotask(() => { invalidating = false; });
    report("form_error", { error_type: "validation" });
  }
  async function submit(fields: Fields, service: string, request_type: RequestType) {
    start();
    const attributes = { service, request_type };
    let context;
    try {
      context = captureContext(service);
    } catch {
      context = { service, path: location.pathname, lang: document.documentElement.lang };
    }
    try {
      // Reuse the attempt on a lost response. The server also scopes it to
      // the submitted fields, so edits cannot overwrite an earlier enquiry.
      attempt ||= globalThis.crypto?.randomUUID?.().replaceAll("-", "") ?? "";
      const result = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        mode: "same-origin", redirect: "error", referrerPolicy: "origin",
        body: JSON.stringify({ ...fields, context, attempt }),
        signal: AbortSignal.timeout(25000),
      });
      if (!result.ok || (await result.json())?.ok !== true) throw new Error("Unconfirmed delivery");
    } catch {
      report("form_error", { ...attributes, error_type: "delivery" });
      throw new Error("Delivery failed");
    }
    report("generate_lead", attributes);
    attempt = "";
    started = false;
  }
  function send(fields: Fields, service: string, requestType: RequestType = "enquiry") {
    pending ??= submit(fields, service, requestType).finally(() => { pending = undefined; });
    return pending;
  }
  return { start, invalid, send };
}
