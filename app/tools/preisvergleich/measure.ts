import type { Tool } from "../_kit/catalog";

type Common = "beispiel" | "kontakt" | "anfrage";
type Events = {
  preischeck: Common | "vergleich" | "export";
  marge: Common | "berechnung";
  verkaufspreis: Common | "berechnung";
  duplikate: Common | "pruefung" | "export";
};

// Static paths keep the counters separate in the existing hosting dashboard.
// No values, URLs, files or identifiers are attached to a counting request.
export function measure<T extends Tool>(tool: T, action: Events[T]) {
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
