import { readFile } from "node:fs/promises";
import { join } from "node:path";
import type { Specialty } from "@/app/(en)/services/shopify/specialties/catalog";

import { icons } from "@/app/(en)/services/shopify/specialties/silhouettes";

function illustration(slug: Specialty) {
  const ticks = Array.from({ length: 60 }, (_, i) =>
    `<path d="M0 -140v${i % 5 ? 7 : 20}" transform="rotate(${i * 6})" />`).join("");
  const platform = [48, 24, 0].map(y => `
    <g transform="translate(0 ${y})">
      <path d="M40 378v13a194 54 0 0 0 388 0v-13" fill="url(#steel)" stroke="#77d898"/>
      <ellipse cx="234" cy="378" rx="194" ry="54" fill="url(#disc)" stroke="#93f3c4"/>
    </g>`).join("");
  const bevel = Array.from({ length: 21 }, (_, i) =>
    `<path d="${icons[slug]}" transform="translate(${20 - i} ${(20-i)*0.46})" fill="url(#steel)"/>`).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" viewBox="-66 -51 600 600">
    <defs>
      <radialGradient id="halo">
        <stop stop-color="#148361" stop-opacity=".85"/>
        <stop offset="1" stop-color="#0b6044" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="steel">
        <stop stop-color="#84cfb1"/><stop offset=".08" stop-color="#092b26"/>
        <stop offset=".23" stop-color="#236650"/><stop offset=".38" stop-color="#12201f"/>
        <stop offset=".59" stop-color="#8fceaa"/><stop offset=".61" stop-color="#ddffdf"/>
        <stop offset=".67" stop-color="#5a9474"/><stop offset=".8" stop-color="#153c38"/>
        <stop offset=".95" stop-color="#081b16"/><stop offset="1" stop-color="#8affa0"/>
      </linearGradient>
      <linearGradient id="glass" x1="0" y1="0" x2="1" y2=".84">
        <stop stop-color="#206455"/><stop offset=".16" stop-color="#95ffcc"/>
        <stop offset=".29" stop-color="#effff6"/><stop offset=".39" stop-color="#afffc4"/>
        <stop offset=".66" stop-color="#5ee8a0"/><stop offset=".94" stop-color="#0a8067"/>
        <stop offset="1" stop-color="#a7ffd2"/>
      </linearGradient>
      <radialGradient id="disc">
        <stop stop-color="#63fbad"/><stop offset=".52" stop-color="#1b4335"/>
        <stop offset=".75" stop-color="#0a1916"/><stop offset="1" stop-color="#345c4a"/>
      </radialGradient>
    </defs>
    <circle cx="234" cy="248" r="295" fill="url(#halo)"/>
    <g fill="none" stroke="#90ffc7" stroke-opacity=".18">
      <circle cx="234" cy="228" r="219" stroke-dasharray="2 7"/>
      <circle cx="234" cy="228" r="194"/>
      <path d="M0 228h40M428 228h40M234 0v44"/>
    </g>
    ${platform}
    <g transform="translate(234 378) scale(1 .27)" fill="none" stroke="#b3ffdb">
      <circle r="156" stroke-width="2"/><g stroke-width="3">${ticks}</g>
    </g>
    <g transform="translate(76 95) rotate(-8 144 144) scale(1.19 1.16)" fill-rule="evenodd">
      ${bevel}
      <path d="${icons[slug]}" fill="url(#glass)" stroke="#ddffef" stroke-width="2.1" stroke-linejoin="round"/>
    </g>
  </svg>`;
}

const uri = (source: string) => "data:image/svg+xml;base64," + Buffer.from(source).toString("base64");
const wordmark = readFile(join(process.cwd(), "public", "nexlytic.svg"), "utf8").then(uri);

export async function shareCard(slug: Specialty, lang: "en" | "de", number: number, headline: [string, string]) {
  const logo = await wordmark;
  const size = Math.min(87, Math.floor(1330 / Math.max(...headline.map(line => line.length))));
  // ImageResponse accepts inline data URIs. The finished PNG needs no remote fonts or assets.
  return <div style={{
    display: "flex", flexDirection: "column", backgroundColor: "#070a0a", color: "#f5fbff",
    width: "100%", height: "100%", padding: "58px 68px", justifyContent: "space-between",
  }}>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img alt="" src={uri(illustration(slug))} width={600} height={600} style={{ position: "absolute", right: -14, top: -43 }} />
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img alt="Nexlytic" src={logo} width={189} height={42} />
    <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", marginTop: 16 }}>
      <div style={{ display: "flex", alignItems: "center", color: "#a1f9ba", letterSpacing: 3, fontSize: 17, marginBottom: 24 }}>
        <div style={{ width: 9, height: 9, backgroundColor: "#a1f9ba", borderRadius: 9, marginRight: 16 }} />
        {lang === "de" ? "E-COMMERCE   /   MÜNCHEN" : "E-COMMERCE   /   MUNICH"}
      </div>
      {headline.map((line, i) => <div key={i} style={{
        fontSize: size, letterSpacing: -size * 0.06, lineHeight: 1.06, color: i ? "#a1f9ba" : "#f5fbff",
      }}>{line}</div>)}
    </div>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid #355449", paddingTop: 20 }}>
      <span style={{ fontSize: 23, letterSpacing: -0.5 }}>nexlytic.de</span>
      <span style={{ fontSize: 16, letterSpacing: 3, color: "#b3c7c0" }}>{`SHOPIFY   /   ${String(number).padStart(2, "0")}`}</span>
    </div>
  </div>;
}
