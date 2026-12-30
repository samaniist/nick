"use client";

import type { Lang } from "@/lib/i18n";
import Image from "next/image";
import { useState, type PointerEvent } from "react";
import { ArrowDown } from "@/components/icons";
import type { Kind } from "./catalog";
import { measure } from "../preisvergleich/measure";
import Review from "./review";
import Calculator from "./calculator";
import Finder from "../csv-duplikate-finden/finder";
import s from "../preisvergleich/preis.module.css";
import k from "./tools.module.css";

function move(e: PointerEvent<HTMLDivElement>) {
  if (e.pointerType !== "mouse") return;
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--x", String((e.clientX-r.left)/r.width-.5));
  e.currentTarget.style.setProperty("--y", String((e.clientY-r.top)/r.height-.5));
}
type Props = { lang:Lang; kind:Kind; name:string; hero:string[]; intro:string; button:string };
export default function Start({lang,kind,name,hero,intro,button}:Props) {
  const en = lang==="en";
  const [demo, setDemo] = useState(0);
  function example() {
    measure(kind, "beispiel");
    setDemo(v => v + 1);
    requestAnimationFrame(() => {
      const area = document.getElementById("rechner");
      area?.focus({preventScroll:true});
      area?.scrollIntoView({block:"start",behavior:matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth"});
    });
  }
  return <>
    <div className={s.hero} onPointerMove={move}>
      <div className={s.copy}>
        <p className={s.kicker}><i/> E-Commerce <span>/</span> {en ? "Free tool" : "Kostenloses Tool"}</p>
        <h1 className={kind==="marge" ? undefined : k.wide}>{hero[0]} <br/><em>{hero[1]}</em></h1>
        <p className={s.intro}>{intro}</p>
        <div className={s.actions}>
          <a className={s.primary} href="#rechner">{button} <ArrowDown/></a>
          <button type="button" className={s.play} onClick={example}>
            <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10.5" stroke="currentColor" fill="none"/><path d="M10 8l6 4-6 4z" fill="currentColor"/></svg>
            {en ? "Try an example" : "Beispiel testen"}
          </button>
        </div>
      </div>
      <div className={s.art} aria-hidden="true">
        <Image src={"/services/"+kind+".webp"} alt="" width={1100} height={1100} unoptimized priority draggable={false}/>
      </div>
    </div>
    <section className={s.tool} id="rechner" tabIndex={-1}>
      <div className={s.topline}>
        <p className={s.tag}>01 / {name}</p>
        <span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><rect x="4" y="10" width="16" height="12" rx="3"/><path d="M7 10V7a5 5 0 0 1 10 0v3M12 15v3"/></svg>
          {en ? (kind==="duplikate" ? "Files stay in your browser" : "Calculated in your browser") : (kind==="duplikate" ? "Ihre Dateien bleiben im Browser" : "Berechnung lokal im Browser")}
        </span>
      </div>
      <noscript>{en ? "Enable JavaScript to use this tool." : "Bitte aktivieren Sie JavaScript, um das Tool zu verwenden."}</noscript>
      {kind==="duplikate" ? <Finder lang={lang} demo={demo}/> : <Calculator lang={lang} key={demo} mode={kind} demo={demo>0}/>}
      <Review lang={lang} tool={kind}/>
    </section>
  </>;
}
