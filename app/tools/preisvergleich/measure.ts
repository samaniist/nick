import { trackEvent } from "@/lib/measurement";
import type { Tool } from "../_kit/catalog";

const common = ["beispiel", "kontakt", "anfrage"] as const;
const actions = {
  preischeck: [...common, "vergleich", "export"],
  marge: [...common, "berechnung"],
  verkaufspreis: [...common, "berechnung"],
  duplikate: [...common, "pruefung", "export"],
} as const satisfies Record<Tool, readonly string[]>;

// Static paths keep the counters separate in the existing hosting dashboard.
// No values, URLs, files or identifiers are attached to a counting request.
export function measure<T extends Tool>(tool: T, action: typeof actions[T][number]) {
  if (!Object.hasOwn(actions, tool) || !(actions[tool] as readonly string[]).includes(action)) return;
  // The shared enquiry form already measures starts and confirmed leads.
  if (action !== "anfrage" && action !== "kontakt") {
    try { trackEvent("tool_action", { tool, action }); } catch { /* Optional. */ }
  }
  void fetch("/api/" + tool + "/" + action, {
    method: "POST",
    headers: { "X-Preischeck": "1" },
    credentials: "omit",
    referrerPolicy: "origin",
    mode: "same-origin",
    redirect: "error",
    cache: "no-store",
    keepalive: true,
  }).catch(() => {});
}

// Calculator events require a valid result and both primary fields edited.
// Repeated keystrokes and changes to an example alone must not count.
export function calculationCounter() {
  let cost = false, goal = false, counted = false;
  return (key:string, valid:boolean) => {
    if (key === "cost") cost = true;
    if (key === "price" || key === "target") goal = true;
    if (!cost || !goal || !valid || counted) return false;
    counted = true;
    return true;
  };
}
