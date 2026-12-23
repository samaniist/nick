const shell = `<!doctype html>
<html lang="de-AT"><head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="robots" content="noindex,nofollow,noarchive">
<meta name="referrer" content="no-referrer">
<title>Nexlytic | Vorschau</title>
<style>body{margin:0;background:#020305;color:#fff;font:14px system-ui}main{display:grid;place-items:center;height:100dvh}iframe{position:fixed;inset:0;width:100%;height:100%;border:0;background:#020305}</style>
</head><body><main>NEXLYTIC</main>
<script>
(async function () {
  const part = location.pathname.split('/').filter(Boolean).pop().toLowerCase()
  if (!/^[a-z2-9]{10}$/.test(part)) throw Error()
  const box = Uint8Array.from(atob('1E7XDzsz25KDT05T3LpwXlcnwDF88k55+tW7/RVBL/zehr7apJ80v6Ptp4ozKqE8BJp5t2yJG5FsfThV2RP5tecf'), c => c.charCodeAt(0))
  const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(part), 'PBKDF2', false, ['deriveKey'])
  const key = await crypto.subtle.deriveKey({name:'PBKDF2',salt:box.slice(0,16),iterations:600000,hash:'SHA-256'}, base, {name:'AES-GCM',length:256}, false, ['decrypt'])
  const token = await crypto.subtle.decrypt({name:'AES-GCM',iv:box.slice(16,28)}, key, box.slice(28))
  const frame = document.createElement('iframe')
  frame.title = 'Nexlytic | Präsentation'
  frame.referrerPolicy = 'no-referrer'
  frame.src = '/blick-vorschau.html#' + new TextDecoder().decode(token)
  frame.onload = () => { frame.focus(); document.title = frame.contentDocument.title }
  document.body.replaceChildren(frame)
})().catch(() => {document.querySelector('main').textContent='Bitte öffnen Sie den vollständigen Link zur Vorschau.'})
</script></body></html>`

export async function GET(_request: Request, { params }: { params: Promise<{ code: string }> }) {
  const { code } = await params
  const headers = {
    'Content-Type': 'text/html; charset=utf-8',
    'Cache-Control': 'private, no-store',
    'X-Robots-Tag': 'noindex, nofollow, noarchive',
    'Referrer-Policy': 'no-referrer',
    'Content-Security-Policy': "frame-ancestors 'self'; frame-src 'self'"
  }
  if (!/^[a-z2-9]{10}$/i.test(code)) return new Response(null, { status: 404, headers })
  return new Response(shell, { headers })
}
