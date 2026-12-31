"use client";

import { useId, useState } from "react";
import { Check } from "@/components/icons";
import s from "./build-demo.module.css";

type Props = {
  slug: "development" | "theme-customization" | "maintenance";
  lang: "en" | "de";
};

const euros = (amount: number, de: boolean) => new Intl.NumberFormat(de ? "de-DE" : "en-IE", {
  style: "currency", currency: "EUR",
}).format(amount);

function Choices({ label, options, value, select }: {
  label: string; options: string[]; value: number; select: (index: number) => void;
}) {
  return <div className={s.choices} data-count={options.length} role="group" aria-label={label}>
    {options.map((option, index) => <button key={option} type="button" aria-pressed={index === value}
      onClick={() => select(index)}>{option}</button>)}
  </div>;
}

function Delivery({ de }: { de: boolean }) {
  // Prices belong only to this sample basket and never leave the browser.
  const [cart, setCart] = useState(2);
  const [outside, setOutside] = useState(false);
  const sofa = cart !== 1, cushion = cart !== 0;
  const blocked = sofa && outside;
  const shipping = (sofa ? 39 : 0) + (cushion ? 5 : 0);
  const method = de
    ? ["Spedition", "Paket", "Spedition + Paket"]
    : ["Freight", "Parcel", "Freight + parcel"];
  return <>
    <div className={s.label}>{de ? "Warenkorb zusammenstellen" : "Choose the basket contents"}</div>
    <svg className={s.art} viewBox="0 0 310 116" fill="none" stroke="#154933" strokeWidth="1.55"
      strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
      <path d="M5 102H305" stroke="#b3c9b9"/>
      <g className={s.item} data-active={sofa}>
        <ellipse cx="104" cy="99" rx="89" ry="4" fill="#cedfd2" stroke="none"/>
        <path d="M27 81H39L36 101H30ZM166 81H178L175 101H169Z" fill="#154933"/>
        <rect x="25" y="19" width="157" height="62" rx="16" fill="#a5d6b3"/>
        <rect x="35" y="22" width="68" height="47" rx="10" fill="#d4ecd8"/>
        <rect x="104" y="22" width="68" height="47" rx="10" fill="#d4ecd8"/>
        <path d="M33 53H173V86H33Z" fill="#599473"/>
        <rect x="35" y="54" width="68" height="19" rx="8" fill="#b8e4c4"/>
        <rect x="104" y="54" width="68" height="19" rx="8" fill="#b8e4c4"/>
        <path d="M14 54a12 12 0 0 1 24 0V76H169V54a12 12 0 0 1 24 0V80q0 9-9 9H23q-9 0-9-9Z" fill="#85ba97"/>
        <path d="M19 54q1-7 8-7M174 54q1-7 8-7M41 80h123" stroke="#e0f6e5"/>
      </g>
      <g className={s.item} data-active={cushion}>
        <ellipse cx="258" cy="99" rx="37" ry="3" fill="#cedfd2" stroke="none"/>
        <path d="M220 48L249 35L293 45L263 59Z" fill="#d3ebda"/>
        <path d="M220 48L263 59V99L220 86Z" fill="#a9d8b8"/>
        <path d="M293 45L263 59V99L293 84Z" fill="#71ad86"/>
        <path d="M239 52L269 40L277 42L247 55V67L239 65Z" fill="#f3faf3"/>
        <path d="M226 81V70L239 74V85Z" fill="#f3faf3"/>
        <path d="M229 74L235 76M229 78L232 79M276 85L287 80"/>
      </g>
      <path d="M201 62H211M206 57V67" opacity={cart === 2 ? 1 : 0}/>
    </svg>
    <Choices label={de ? "Artikel" : "Items"} options={de ? ["Sofa", "Kissen", "Beides"] : ["Sofa", "Cushion", "Both"]}
      value={cart} select={setCart}/>
    <label className={s.check}>
      <input type="checkbox" checked={outside} onChange={event => setOutside(event.target.checked)}/>
      {de ? "Außerhalb des Speditionsgebiets" : "Outside the freight delivery area"}
    </label>
    <div role="status" aria-atomic="true" className={s.result}>
      {blocked ? <span className={s.warning}>{de ? "Für das Sofa ist hier keine Lieferung möglich." : "The sofa can’t be delivered to this address."}</span>
        : <><span>{method[cart]}</span><strong>{euros(shipping, de)}</strong></>}
    </div>
  </>;
}

function Packs({ de }: { de: boolean }) {
  const [pack, setPack] = useState(0);
  const { count, total } = [{ count: 15, total: 18 }, { count: 45, total: 36 }][pack];
  const foil = useId();
  return <>
    <div className={s.label}>{de ? "Packungsgröße wählen" : "Choose a pack size"}</div>
    <svg className={s.art} viewBox="0 0 310 116" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={foil}>
          <stop stopColor="#80ae91"/><stop offset=".18" stopColor="#d3f0d7"/>
          <stop offset=".62" stopColor="#a4d5b3"/><stop offset="1" stopColor="#649c7f"/>
        </linearGradient>
      </defs>
      <ellipse cx="153" cy="107" rx="100" ry="5" fill="#cdded1"/>
      <g className={s.item} data-active={pack === 0} stroke="#164533" strokeWidth="1.4" strokeLinejoin="round">
        <path d="M61 35L77 27H139L123 35Z" fill="#d2ebd6"/>
        <path d="M123 35L139 27V97L123 106Z" fill="#428360"/>
        <path d="M61 35H123V106H61Z" fill={`url(#${foil})`}/>
        <path d="M69 45H97M69 49H88M69 97H114M108 45H115M111.5 41V49"/>
        <text x="92" y="85" fill="#153f30" textAnchor="middle" stroke="none" fontSize="29" letterSpacing="-2">15</text>
      </g>
      <g className={s.item} data-active={pack === 1} stroke="#164533" strokeWidth="1.4" strokeLinejoin="round">
        <path d="M164 10H250V24C241 41 256 84 250 103Q207 112 164 103C158 84 173 41 164 24Z" fill={`url(#${foil})`}/>
        <path d="M165 19H249M165 23H249M176 34H202M176 38H193M231 34H239M235 30V38M174 93Q207 99 240 93"/>
        <path d="M170 27Q175 36 169 79M242 29Q238 45 245 79" stroke="#e3f7e6" strokeWidth="2"/>
        <text x="206" y="80" fill="#153f30" textAnchor="middle" stroke="none" fontSize="36" letterSpacing="-2">45</text>
      </g>
    </svg>
    <Choices label={de ? "Packung" : "Pack"} options={de ? ["Einzelpackung", "Nachfüllpackung"] : ["Single pack", "Refill"]}
      value={pack} select={setPack}/>
    <div className={s.prices} role="status" aria-atomic="true">
      <div><span>{count} {de ? "Anwendungen" : "uses"}</span><b>{euros(total, de)}</b></div>
      <div><span>{de ? "Je Anwendung" : "Per use"}</span><b>{euros(total / count, de)}</b></div>
    </div>
  </>;
}

function Basket({ de }: { de: boolean }) {
  const [fixed, setFixed] = useState(0);
  const [quantity, setQuantity] = useState(2);
  const drawer = fixed ? quantity : 1;
  const matches = drawer === quantity;
  return <>
    <div className={s.label}>{de ? "Warenkorb testen" : "Test the basket"}</div>
    <Choices label={de ? "Version" : "Version"} options={de ? ["Vor Korrektur", "Nach Korrektur"] : ["Before fix", "After fix"]}
      value={fixed} select={setFixed}/>
    <div className={s.counter}>
      <span>{de ? "Artikelmenge" : "Quantity"}</span>
      <div>
        <button type="button" aria-label={de ? "Menge verringern" : "Decrease quantity"} disabled={quantity === 0}
          onClick={() => setQuantity(n => n - 1)}>−</button>
        <b>{quantity}</b>
        <button type="button" aria-label={de ? "Menge erhöhen" : "Increase quantity"} disabled={quantity === 9}
          onClick={() => setQuantity(n => n + 1)}>+</button>
      </div>
    </div>
    <div role="status" aria-atomic="true">
      <div className={s.compare}>
        <div><span>{de ? "Warenkorb" : "Basket page"}</span><b>{quantity}</b></div>
        <div><span>{de ? "Mini-Warenkorb" : "Slide-out basket"}</span><b className={!matches ? s.warning : undefined}>{drawer}</b></div>
      </div>
      <div className={s.result}>
        {matches
          ? <span className={s.ok}><Check/>{de ? "Beide Angaben stimmen überein." : "Both counts match."}</span>
          : <span className={s.warning}>{de ? "Der Mini-Warenkorb zeigt die alte Menge." : "The slide-out basket still shows the old quantity."}</span>}
      </div>
    </div>
  </>;
}

export default function BuildDemo({ slug, lang }: Props) {
  const de = lang === "de";
  return <div className={s.demo}>
    <div className={s.panel}>
      {slug === "development" ? <Delivery de={de}/> : slug === "theme-customization" ? <Packs de={de}/> : <Basket de={de}/>}
    </div>
  </div>;
}
