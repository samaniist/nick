"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUpRight } from "@/components/icons";
import s from "./services-hero.module.css";

const modes = [
  ["Design", "We turn brand identities into interactive stories with art direction, motion and cinematic web design."],
  ["Build", "We build custom Next.js websites, online shops and automated workflows that connect your tools."],
  ["Grow", "We connect SEO, paid campaigns and AI-assisted follow-ups to turn visits into booked calls and sales."],
];

export default function ServicesHero() {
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
  return <section ref={section} className={s.hero} aria-label="Nexlytic services"
    onPointerMove={e => {
      if (e.pointerType !== "mouse") return;
      const r = e.currentTarget.getBoundingClientRect();
      e.currentTarget.style.setProperty("--x", String((e.clientX-r.left)/r.width-.5));
      e.currentTarget.style.setProperty("--y", String((e.clientY-r.top)/r.height-.5));
    }}>
    <header className={s.nav}>
      <Link href="/" aria-label="Nexlytic home"><Image src="/nexlytic.svg" width={144} height={32} alt="Nexlytic" priority /></Link>
      <nav aria-label="Primary navigation">
        <Link href="/">Home</Link><Link href="/case-studies">Our Work</Link>
        <a className={s.agency} href="#white-label">For agencies</a>
        <Link href="/contact">Book a free call <ArrowUpRight /></Link>
      </nav>
    </header>
    <div className={s.stage}>
      <div className={s.copy}>
        <p className={s.label}><i /> Services <span>/</span> Munich · Worldwide</p>
        <h1><span>Design.</span><span>Build.</span><span>Grow.</span></h1>
        <p className={s.description} aria-live="polite" key={mode}>{modes[mode][1]}</p>
      </div>
      <button className={s.object} data-mode={mode} onClick={()=>select((mode+1)%3)} aria-label="Show next service focus">
        <span className={s.tilt}><span className={s.spin}>
          <Image unoptimized priority src="/services/core.webp" width={1200} height={1200} alt="" />
        </span></span>
      </button>
    </div>
    <div className={s.rail}>
      <a href="#what-we-do"><span><ArrowDown /></span>Explore services</a>
      <div className={s.controls} role="group" aria-label="Service focus">
        {modes.map(([name],i)=><button key={name} onClick={()=>select(i)} aria-pressed={mode===i}><small>0{i+1}</small>{name}</button>)}
      </div>
    </div>
  </section>;
}
