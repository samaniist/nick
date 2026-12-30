"use client";

import LanguageSwitch from "@/components/language-switch";
import { localize, type Lang } from "@/lib/i18n";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUpRight } from "@/components/icons";
import s from "./services-hero.module.css";

const modesEn = [
  ["Design", "We turn brand identities into interactive stories with art direction, motion and cinematic web design."],
  ["Build", "We build custom Next.js websites, online shops and automated workflows that connect your tools."],
  ["Grow", "We connect SEO, paid campaigns and AI-assisted follow-ups to turn visits into booked calls and sales."],
];

const modesDe = [
  ["Design", "Wir geben Ihrer Marke mit Bildsprache, Typografie und Bewegung einen eigenen Auftritt im Web."],
  ["Technik", "Wir entwickeln Websites mit Next.js, bauen Onlineshops und verbinden Ihre Systeme mit automatisierten Abläufen."],
  ["Wachstum", "Wie werden aus Besuchen Termine und Verkäufe? Wir verbinden SEO und Anzeigen mit KI-gestützter Kontaktpflege."],
];

export default function ServicesHero({lang}: {lang: Lang}) {
  const de = lang === "de";
  const modes = de ? modesDe : modesEn;
  const section = useRef<HTMLElement>(null);
  const [mode, select] = useState(0);
  useEffect(() => {
    const root = section.current!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    const paint = () => {
      frame = 0;
      const rect = root.getBoundingClientRect();
      root.style.setProperty("--travel", String(reduced.matches ? 0 : Math.min(1, Math.max(0, -rect.top / rect.height))));
    };
    const scroll = () => { if (!frame) frame = requestAnimationFrame(paint); };
    paint();
    window.addEventListener("scroll", scroll, { passive: true });
    reduced.addEventListener("change", scroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scroll);
      reduced.removeEventListener("change", scroll);
    };
  }, []);
  return <section ref={section} className={s.hero} aria-label={de ? "Leistungen von Nexlytic" : "Nexlytic services"}
    onPointerMove={e => {
      if (e.pointerType !== "mouse") return;
      const r = e.currentTarget.getBoundingClientRect();
      e.currentTarget.style.setProperty("--x", String((e.clientX-r.left)/r.width-.5));
      e.currentTarget.style.setProperty("--y", String((e.clientY-r.top)/r.height-.5));
    }}>
    <header className={s.nav}>
      <Link href={localize("/",lang)} aria-label={de ? "Nexlytic Startseite" : "Nexlytic home"}><Image src="/nexlytic.svg" width={144} height={32} alt="Nexlytic" priority /></Link>
      <nav aria-label={de ? "Hauptnavigation" : "Primary navigation"}>
        <Link href={localize("/",lang)}>{de ? "Start" : "Home"}</Link>
        <Link href={localize("/case-studies",lang)}>{de ? "Referenzen" : "Our Work"}</Link>
        <a className={s.agency} href="#white-label">{de ? "Für Agenturen" : "For agencies"}</a>
        <LanguageSwitch/>
        <Link href={localize("/contact",lang)}>{de ? "Erstgespräch" : "Book a free call"} <ArrowUpRight /></Link>
      </nav>
    </header>
    <div className={s.stage}>
      <div className={s.copy}>
        <p className={s.label}><i /> {de ? "Leistungen" : "Services"} <span>/</span> {de ? "München · Weltweit" : "Munich · Worldwide"}</p>
        <h1>{modes.map(([name]) => <span key={name}>{name}.</span>)}</h1>
        <p className={s.description} aria-live="polite" key={mode}>{modes[mode][1]}</p>
      </div>
      <button className={s.object} data-mode={mode} onClick={()=>select((mode+1)%3)} aria-label={de ? "Nächsten Schwerpunkt zeigen" : "Show next service focus"}>
        <span className={s.tilt}><span className={s.spin}>
          <Image unoptimized priority src="/services/core.webp" width={1200} height={1200} alt="" />
        </span></span>
      </button>
    </div>
    <div className={s.rail}>
      <a href="#what-we-do"><span><ArrowDown /></span>{de ? "Leistungen entdecken" : "Explore services"}</a>
      <div className={s.controls} role="group" aria-label={de ? "Schwerpunkte" : "Service focus"}>
        {modes.map(([name],i)=><button key={name} onClick={()=>select(i)} aria-pressed={mode===i}><small>0{i+1}</small>{name}</button>)}
      </div>
    </div>
  </section>;
}
