// Each static route has its own request count in Vercel Observability.
// No user identification, payload logging or external analytics client.
export async function count(request: Request) {
  const url = new URL(request.url);
  const from = request.headers.get("origin");
  const valid = request.method === "POST"
    && (from === url.origin || from === "https://www.nexlytic.de")
    && request.headers.get("x-preischeck") === "1"
    && !url.search;
  // Next can wrap an empty POST in a ReadableStream. Never parse client data.
  const reader = valid ? request.body?.getReader() : undefined;
  const empty = !reader || (await reader.read()).done;
  if (!empty) await reader?.cancel();
  return new Response(null, {
    status: valid && empty ? 204 : 400,
    headers: { "Cache-Control": "private, no-store", "X-Robots-Tag": "noindex, nofollow" },
  });
}
