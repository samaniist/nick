type Action = "vergleich" | "export" | "anfrage" | "beispiel";

// Count actions, not people. No user or file data enters the request.
// Measurement must never block a comparison, download or enquiry.
export function measure(action: Action) {
  void fetch("/api/preischeck/" + action, {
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
