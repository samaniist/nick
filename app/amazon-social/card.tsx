import { readFile } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";
import type { AmazonKind } from "@/app/(en)/services/amazon/content";

const svgUrl = (bytes: string) => "data:image/svg+xml;base64," + Buffer.from(bytes).toString("base64");
const wordmark = readFile(join(process.cwd(), "public", "nexlytic.svg"), "utf8")
  .then(source => svgUrl(source.replace("#b2dce7", "#ffae54")));

const backdrop = svgUrl(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <defs>
    <radialGradient id="warm">
      <stop stop-color="#ff820e" stop-opacity=".34"/>
      <stop offset=".54" stop-color="#ee7e1b" stop-opacity=".14"/>
      <stop offset="1" stop-color="#e76107" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="cool" x2="1" y2="1">
      <stop stop-color="#171a1d"/><stop offset=".7" stop-color="#080a0c"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#cool)"/>
  <ellipse cx="920" cy="292" rx="440" ry="420" fill="url(#warm)"/>
  <g fill="none" stroke="#ffae54" stroke-opacity=".20">
    <circle cx="910" cy="260" r="290" stroke-dasharray="2 7"/>
    <circle cx="910" cy="260" r="270" stroke-opacity=".10"/>
  </g>
</svg>`);

// Convert the same local hero artwork to a format supported by ImageResponse.
export async function shareCard(kind: AmazonKind, lang: "en" | "de", number: number, headline: [string, string]) {
  const [logo, image] = await Promise.all([
    wordmark,
    sharp(join(process.cwd(), "public", "amazon-scene", kind + ".webp")).resize(576).png().toBuffer(),
  ]);
  const size = Math.min(88, Math.floor(1120 / Math.max(...headline.map(line => line.length))));
  return (
    <div style={{
      display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%", height: "100%",
      padding: "58px 66px", backgroundColor: "#080a0c", color: "#f6f7fa",
    }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img alt="" src={backdrop} width={1200} height={630} style={{ position: "absolute", top: 0, left: 0 }} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img alt="" src={"data:image/png;base64," + image.toString("base64")} width={576} height={576}
        style={{ position: "absolute", top: -34, right: 2 }} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={logo} alt="Nexlytic" width={189} height={42} />
      <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", marginTop: 10 }}>
        <div style={{ display: "flex", alignItems: "center", color: "#ffb56a", fontSize: 17, letterSpacing: 3, marginBottom: 21 }}>
          <div style={{ width: 9, height: 9, borderRadius: 9, marginRight: 14, background: "#ffa747" }} />
          {lang === "de" ? "E-COMMERCE   /   MÜNCHEN" : "E-COMMERCE   /   MUNICH"}
        </div>
        {headline.map((line, i) => <div key={i} style={{
          fontSize: size, lineHeight: 1.05, letterSpacing: -size * .064, color: i ? "#ffae54" : "#f7f8fb",
        }}>{line}</div>)}
      </div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between",
        paddingTop: 21, borderTop: "1px solid #554235" }}>
        <span style={{ fontSize: 23, letterSpacing: -.6 }}>nexlytic.de</span>
        <span style={{ fontSize: 16, letterSpacing: 3, color: "#d4c7b9" }}>
          {`AMAZON   /   ${String(number).padStart(2, "0")}`}
        </span>
      </div>
    </div>
  );
}
