"use client";

import type { Lang } from "@/lib/i18n";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import "./live-build.css";
import NeuralCore from "./neural-core";
import ProjectCanvas from "./project-canvas";

const STEPS = [
  ["Strategy", "We map the shortest route from a visitor’s first question to the action that matters to your business."],
  ["Design", "We shape the type, colour and interactions around that journey, then test a working prototype with you."],
  ["Build", "We turn the prototype into responsive components, connect your tools and test on real devices."],
  ["Grow", "We follow the journey after launch, find where people drop off and test one improvement at a time."],
];
const STEPS_DE = [
  ["Strategie", "Wir planen den Weg von der ersten Frage Ihrer Besucher bis zur Buchung, Anfrage oder Bestellung."],
  ["Design", "Wir gestalten Schrift, Farben und Interaktionen. Gemeinsam mit Ihnen testen wir den ersten Prototyp."],
  ["Umsetzung", "Wir entwickeln die Website, verbinden Ihre Systeme und testen auf echten Geräten."],
  ["Wachstum", "Nach dem Start prüfen wir, wo Besucher abspringen, und testen gezielt einzelne Verbesserungen."],
];
const SPAN = 13.8;

const clamp = (n: number) => Math.max(0, Math.min(1, n));
const smooth = (n: number) => { const t = clamp(n); return t * t * (3 - 2 * t); };

function inspect(e: PointerEvent<HTMLDivElement>) {
  const box = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", (e.clientX-box.left)+"px");
  e.currentTarget.style.setProperty("--my", (e.clientY-box.top)+"px");
}

export default function LiveBuild({ lang="en" }: {lang?: Lang}) {
  const de = lang === "de";
  const [stop,setStop] = useState(0);
  const dissolve = useRef(0);
  const scene = useRef<HTMLElement>(null);
  const items = useRef<(HTMLLIElement | null)[]>([]);
  const goTo = useRef<(i: number) => void>(() => {});

  useEffect(() => {
    const root = scene.current;
    if (!root) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let target = 0, displayed = 0, frame = 0, lastTime = 0, active = false, step = -1, disposed = false;

    let lastStop = 0;
    const core = root.querySelector<HTMLElement>("#automation")!;
    const canvas = root.querySelector<HTMLElement>(".canvas-stage")!;
    const copy = root.querySelector<HTMLElement>(".lb-copy")!;
    const distance = () => Math.max(1, root.offsetHeight - (root.firstElementChild as HTMLElement).offsetHeight);
    const paint = () => {
      const p = displayed;
      const open = smooth(p/.6) * (1-smooth((p-3.55)/.76));
      const zoom = smooth((p-4.1)/.85);
      const reveal = smooth((p-4.44)/.55);
      const next = Math.min(3, Math.floor(p));
      const set = (key:string,value:number) => root.style.setProperty("--"+key,value.toFixed(4));
      set("open",open);
      set("orbit",open * (smooth((p-.45)/3.2) - .5));
      set("zoom",zoom);
      set("reveal",reveal);
      set("scan",smooth((p-.2)/.4)*(1-smooth((p-3.55)/.35)));
      set("scan-x",.5-.22*Math.cos(p*Math.PI));
      set("scan-y",.68-.12*p);
      set("progress", Math.min(1,p/4));
      const stop = p < 4.65 ? -1 : p < 5.65 ? 0 : p < 6.42 ? 1 : p < 7.19 ? 2 : 3;
      if (stop !== lastStop) {
        lastStop = stop;
        setStop(stop);
      }
      set("collapse",smooth((p-7.82)/.78));
      const birth = smooth((p-8.55)/.76);
      const shift = smooth((p-9.24)/.78);
      const exit = smooth((p-11.78)/1.07);
      dissolve.current = exit;
      set("birth",birth);
      core.style.setProperty("--core-display",birth > 0 ? "block" : "none");
      set("shift",shift*(1-smooth((p-11.78)/.62)));
      set("exit",exit);
      set("transfer",smooth((p-12.86)/.77));
      set("demo",smooth((p-10.05)/.55)*(1-smooth((p-11.7)/.35)));
      core.inert = p < 10.25 || p > 11.95;
      const gallery = p >= 4.77 && p < 8.15;
      copy.inert = p >= 4.77;
      if (canvas.inert === gallery) {
        canvas.inert = !gallery;
        root.dataset.gallery = String(gallery);
      }
      if (next !== step) {
        step = next;
        root.dataset.step = String(step);
        items.current.forEach((li, i) => {
          if (!li) return;
          li.dataset.on = String(i === step);
          if (i === step) li.setAttribute("aria-current", "step");
          else li.removeAttribute("aria-current");
        });
      }
    };
    const tick = (now: number) => {
      frame = 0;
      if (disposed || !active || document.hidden) { lastTime = 0; return; }
      const dt = lastTime ? Math.min(64, now - lastTime) : 16;
      lastTime = now;
      displayed += (target - displayed) * (1 - Math.exp(-dt / 110));
      if (Math.abs(target - displayed) < 0.0005) displayed = target;
      paint();
      if (displayed !== target) frame = requestAnimationFrame(tick);
      else lastTime = 0;
    };
    const schedule = () => { if (!frame && active && !disposed) frame = requestAnimationFrame(tick); };
    const measure = () => {
      if (reduced.matches || !active) return;
      target = clamp(-root.getBoundingClientRect().top / distance()) * SPAN;
      schedule();
    };
    const configure = () => {
      cancelAnimationFrame(frame); frame = 0;
      root.dataset.enhanced = String(!reduced.matches);
      if (reduced.matches) {
        core.inert = canvas.inert = copy.inert = false;
        dissolve.current = 0;
        delete root.dataset.gallery;
        root.style.removeProperty("--collapse");
        root.style.removeProperty("--reveal");
        lastStop = 0;
        setStop(0);
        items.current.forEach((li) => { li?.removeAttribute("data-on"); li?.removeAttribute("aria-current"); li?.style.removeProperty("--f"); });
        step = -1;
        return;
      }
      target = clamp(-root.getBoundingClientRect().top / distance()) * SPAN;
      displayed = target;
      paint();
    };
    goTo.current = (i: number) => {
      if (reduced.matches) { items.current[i]?.scrollIntoView({ block: "start" }); return; }
      // Land where that step's visual has fully formed.
      const top = window.scrollY + root.getBoundingClientRect().top + distance() * (i + 0.65) / SPAN;
      window.scrollTo({ top, behavior: "smooth" });
    };
    const observer = new IntersectionObserver(([entry]) => {
      active = entry.isIntersecting;
      root.dataset.active = String(active);
      if (active) root.dataset.visited = "true";
      if (active) { measure(); if (!reduced.matches) { displayed = target; paint(); } }
      else { cancelAnimationFrame(frame); frame = 0; lastTime = 0; }
    });
    const visibility = () => { if (!document.hidden) measure(); };
    observer.observe(root);
    reduced.addEventListener("change", configure);
    window.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    document.addEventListener("visibilitychange", visibility);
    configure();
    // The browser may have followed the fragment before the scroll scenes expanded.
    const fragment = window.location.hash;
    const anchorFrame = fragment && requestAnimationFrame(() => {
      if (window.location.hash === fragment) {
        document.getElementById(fragment.slice(1))?.scrollIntoView({ behavior: "instant" });
      }
    });
    return () => {
      if (anchorFrame) cancelAnimationFrame(anchorFrame);
      disposed = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
      reduced.removeEventListener("change", configure);
      window.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
      document.removeEventListener("visibilitychange", visibility);
      delete root.dataset.enhanced;
    };
  }, []);

  return (
    <section ref={scene} id="process" className="live-build" aria-labelledby="live-build-title">
      <div className="lb-stage">
        <ProjectCanvas lang={lang} stop={stop} layers={<div aria-hidden="true" className="lb-stack">
          <div className="lb-sheet lb-map"><RouteMap de={de}/></div>
          <div className="lb-sheet lb-grid"><Blueprint/></div>
          <div className="lb-sheet lb-code"><Code de={de}/></div>
        </div>}/>
        <div className="lb-copy">
          <h2 id="live-build-title">{de ? "So arbeiten wir" : "How we build"}<span>.</span></h2>
          <p className="lb-kicker">{de ? "04 / Ablauf" : "04 / Process"}</p>
          <ol>
            {(de ? STEPS_DE : STEPS).map(([title,text],i)=><li key={title} ref={el=>{ items.current[i]=el; }}>
              <button onClick={()=>goTo.current(i)}><small>0{i+1}</small>{title}</button>
              <p>{text}</p>
            </li>)}
          </ol>
          <div className="lb-track"/>
        </div>
        <div aria-hidden="true" className="lb-inspect"
          onPointerDown={inspect} onPointerMove={inspect}
          onPointerLeave={e=>{
            e.currentTarget.style.removeProperty("--mx");
            e.currentTarget.style.removeProperty("--my");
          }}>
          <div className="lb-cut"><RouteMap de={de}/><Blueprint/><Code de={de}/><div className="lb-heat"/></div>
          <div className="lb-ring"/>
          <span>{de ? "Details erkunden" : "Move to inspect"}</span>
        </div>
        <NeuralCore lang={lang} dissolve={dissolve}/>
      </div>
    </section>
  );
}

function RouteMap({de}:{de:boolean}){
  return <svg viewBox="0 0 540 330" fill="none" stroke="currentColor">
    <path d="M0 164H110C180 164 160 68 230 68H290C375 68 320 158 410 158H540M110 164C180 164 160 260 230 260H290C375 260 320 158 410 158" strokeWidth="2" strokeDasharray="7 5"/>
    {(de ? [[110,164,"Besuch"],[260,68,"Entdecken"],[260,260,"Vergleichen"],[410,158,"Handeln"]] : [[110,164,"Visit"],[260,68,"Discover"],[260,260,"Compare"],[410,158,"Act"]]).map(([x,y,label])=><g key={label} transform={`translate(${x} ${y})`}><circle r="9" fill="#bcefff"/><text y="32" fill="white" stroke="none" textAnchor="middle" fontSize="16">{label}</text></g>)}
  </svg>
}

function Blueprint(){
  return <svg viewBox="0 0 540 330" fill="none" stroke="currentColor">
    <path d="M18 18H522V312H18ZM18 50H522M260 50V312M260 50L522 312M522 50L260 312"/>
    <path strokeWidth="9" d="M34 34H110M375 34H498M36 97H233M36 118H185"/>
    <path strokeWidth="3" d="M36 153H210M36 165H172M36 177H190"/>
    <rect x="36" y="214" width="100" height="32" rx="16"/>
    <circle cx="390" cy="181" r="81"/>
  </svg>
}

function Code({de}:{de:boolean}){
  return <pre>{`<main>
  <ProductHero
    image={product.cover}
    title={product.name}
  />
  <Button onClick={addToCart}>
    ${de ? "In den Warenkorb" : "Add to cart"}
  </Button>
</main>`}</pre>
}
