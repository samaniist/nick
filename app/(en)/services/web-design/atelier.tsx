"use client";

import { localize, type Lang } from "@/lib/i18n";
import LanguageSwitch from "@/components/language-switch";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUpRight } from "@/components/icons";
import { createScrollVideo } from "@/lib/scroll-video";
import { createScrollVideoSource } from "@/lib/scroll-video-source";
import Gallery, { projectCount } from "./gallery";
import s from "./atelier.module.css";

const shotsEn = [
  { label: "Material", lines: ["Web design", "in Munich."], accent: "Made to fit." },
  { label: "Composition", lines: ["A frame", "for your"], accent: "story." },
  { label: "Layers", lines: ["Every layer", "has a"], accent: "purpose." },
];

const layersEn = [
  ["Strategy", "We map what your visitors need to know before they book, buy or get in touch."],
  ["UX", "We turn those questions into a clear path from the first click to the right page."],
  ["Design", "Type, spacing and motion give your brand a voice people recognise on any screen."],
  ["Development", "We build responsive pages with keyboard controls, fast-loading images and smooth interactions."],
  ["SEO", "We match pages to real searches and track which visits turn into enquiries."],
];
const stepsEn = [
  ["Discover", "We agree on who the site serves and what a good enquiry looks like for your business.", "Project brief · Success metrics"],
  ["Structure", "We map the route from the first search to the enquiry form, then sketch each page.", "Sitemap · Wireframes"],
  ["Design", "You can try the layouts, type and motion on your phone before we start building.", "Interactive prototype"],
  ["Develop", "We turn the prototype into responsive pages and test forms, keyboard access and load times.", "Working preview · Test results"],
  ["Launch", "We check redirects and search visibility, then review where visitors drop off after launch.", "Live site · Analytics review"],
];
const stops = [0, .5, .94, 1.28, 1.68, 1.98, 2.26, 2.54, 2.88, 3.18, 3.47, 3.82, 4.16, 4.48, 5];
const cuts = [.31, .69, 1.04, 1.55, 1.84, 2.12, 2.4, 2.68, 3.04, 3.32, 3.64, 3.99, 4.33, 4.68];
const clamp = (n: number) => Math.min(1, Math.max(0, n));

const shotsDe = [
  { label: "Material", lines: ["Webdesign", "in München."], accent: "Nach Maß." },
  { label: "Komposition", lines: ["Ein Rahmen", "für Ihre"], accent: "Geschichte." },
  { label: "Ebenen", lines: ["Jede Ebene", "hat ihren"], accent: "Sinn." },
];
const layersDe = [
  ["Strategie", "Wir klären, was Ihre Besucher wissen müssen, bevor sie buchen, kaufen oder Kontakt aufnehmen."],
  ["UX", "Aus diesen Fragen entwickeln wir klare Wege vom ersten Klick zur richtigen Seite."],
  ["Design", "Schrift, Abstände und Bewegung machen Ihre Marke auf jedem Bildschirm wiedererkennbar."],
  ["Entwicklung", "Wir entwickeln responsive Seiten mit Tastatursteuerung, schnell ladenden Bildern und flüssigen Übergängen."],
  ["SEO", "Wir richten Ihre Seiten auf konkrete Suchanfragen aus und messen, welche Besuche zu Anfragen führen."],
];
const stepsDe = [
  ["Ziel", "Wen soll die Seite ansprechen? Gemeinsam legen wir fest, welche Anfragen für Ihr Unternehmen wertvoll sind.", "Briefing · Erfolgskriterien"],
  ["Struktur", "Wir planen den Weg von der Suche bis zum Kontaktformular und skizzieren den Aufbau jeder Seite.", "Sitemap · Seitenskizzen"],
  ["Design", "Sie testen Layout, Schrift und Animationen auf Ihrem Smartphone, bevor wir mit der Entwicklung beginnen.", "Interaktiver Prototyp"],
  ["Umsetzung", "Wir setzen den Entwurf responsiv um und prüfen Formulare, Tastaturbedienung und Ladezeiten.", "Vorschau · Testergebnisse"],
  ["Start", "Wir prüfen Weiterleitungen und Sichtbarkeit in der Suche. Nach dem Start untersuchen wir, wo Besucher abspringen.", "Veröffentlichung · Auswertung"],
];

export default function Atelier({lang}: {lang: Lang}) {
  const de = lang === "de";
  const shots = de ? shotsDe : shotsEn;
  const layers = de ? layersDe : layersEn;
  const steps = de ? stepsDe : stepsEn;
  const root = useRef<HTMLElement>(null);
  const film = useRef<HTMLVideoElement>(null);
  const detail = useRef<HTMLVideoElement>(null);
  const processFilm = useRef<HTMLVideoElement>(null);
  const portal = useRef<HTMLVideoElement>(null);
  const [work, setWork] = useState(-1);
  const [chapter, setChapter] = useState(0);
  useEffect(() => {
    const scene = root.current!;
    const video = film.current!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const portrait = matchMedia("(max-aspect-ratio: 1/1)");
    let active = true;
    let failed = false;
    let progress = 0;
    let target = 0;
    let last = 0;
    let frame = 0;
    let index = 0;
    let processRequested = false;
    let glassRequested = false;
    const scrub = createScrollVideo(video, () => active && !document.hidden && !reduced.matches);
    const glass = detail.current!;
    const extra = createScrollVideoSource(glass, () => { glass.style.visibility = "hidden"; });
    const layersScrub = createScrollVideo(glass, () => active && !document.hidden && !reduced.matches);
    const blueprint = processFilm.current!;
    const processSource = createScrollVideoSource(blueprint, () => { blueprint.style.visibility = "hidden"; });
    const processScrub = createScrollVideo(blueprint, () => active && !document.hidden && !reduced.matches);
    const entrance = portal.current!;
    const portalSource = createScrollVideoSource(entrance, () => { entrance.style.visibility = "hidden"; });
    const portalScrub = createScrollVideo(entrance, () => active && !document.hidden && !reduced.matches);
    let workIndex = -1;
    let portalRequested = false;
    const titles = Array.from(scene.querySelectorAll<HTMLElement>("[data-title]"));
    function paint() {
      const current = cuts.filter(cut => progress >= cut).length;
      if (current !== index) {
        index = current;
        setChapter(index);
      }
      titles.forEach((title, i) => {
        const shift = clamp((progress - (cuts[i - 1] ?? -1) + .022) / .065) -
          clamp(((cuts[i] ?? 6) - progress + .022) / .065);
        title.style.opacity = String((1 - Math.abs(shift)) ** 2);
        title.style.transform = "translateY(" + (-shift * 22) + "px)";
      });
      scene.style.setProperty("--progress", String(progress <= 1 ? progress : progress <= 3 ? (progress - 1) / 2 : (progress - 3) / 2));
      scene.style.setProperty("--depth", String(clamp((progress - .96) / .12)));
      scene.style.setProperty("--through", String(clamp((progress - 5.19) / .12)));
      const reveal = clamp((progress - 4.6) / .16) * (1 - clamp((progress - 5) / .13));
      const exit = clamp((progress - 5) / .13);
      const entry = clamp((progress - 5.56) / .19);
      const project = (progress - 5.68) * projectCount / (7 - 5.68);
      const next = progress < 5.57 ? -1 : Math.min(projectCount - 1, Math.max(0, Math.floor(project)));
      if (next !== workIndex) {
        workIndex = next;
        setWork(next);
      }
      scene.dataset.depth = target >= 2.8 ? "true" : "false";
      scene.style.setProperty("--exit", String(exit));
      scene.style.setProperty("--entry", String(entry));
      scene.style.setProperty("--travel", String(clamp((project - next - .35) / .5)));
      entrance.style.opacity = String(clamp((progress - 5.13) / .09) * (1 - .68 * entry));
      scene.style.setProperty("--reveal", String(reveal));
      scene.style.setProperty("--blue", String(clamp((progress - 3) / .42)));
      blueprint.style.opacity = String(clamp((progress - 3) / .055));
      glass.style.opacity = String(clamp((progress - .99) / .06));
      if (!failed && !reduced.matches) {
        if (target > 0 && target < 1.1 && video.preload !== "auto") video.preload = "auto";
        if (!glassRequested && target >= .14 && target < 3.5) {
          glassRequested = true;
          void extra.load("/media/atelier/glass-" + (portrait.matches ? "portrait" : "wide") + ".mp4");
        }
        if (target >= 3.4 && target < 7 && !portalRequested) {
          portalRequested = true;
          void portalSource.load("/media/atelier/entry-" + (portrait.matches ? "portrait" : "wide") + ".mp4");
        }
        portalScrub.setProgress((progress - 5.17) / .53);
        scrub.setProgress(progress);
        // Start fetching in the preceding chapter, keeping the opening lightweight.
        if (!processRequested && target >= 1.5 && target < 5.7) {
          processRequested = true;
          const size = portrait.matches ? "portrait" : "wide";
          void processSource.load("/media/atelier/process-" + size + ".mp4");
        }
        processScrub.setProgress((progress - 3) / 1.61);
        // Slow down through the macro close-up for the final pullback.
        const t = clamp((progress - 1) / 2);
        layersScrub.setProgress(t < .48 ? t * 1.36 : .653 + (t - .48) * .347 / .52);
      }
    }
    function tick(now: number) {
      frame = 0;
      const dt = last ? Math.min(64, now - last) : 16;
      last = now;
      progress += (target - progress) * (1 - Math.exp(-dt / 85));
      if (Math.abs(progress - target) < .0003) progress = target;
      paint();
      if (progress !== target) frame = requestAnimationFrame(tick);
      else last = 0;
    }
    function measure() {
      if (!active || document.hidden || reduced.matches || failed) return;
      const bounds = scene.getBoundingClientRect();
      const distance = Math.max(1, bounds.height - scene.firstElementChild!.getBoundingClientRect().height);
      target = 7 * clamp(-bounds.top / distance);
      if (!frame && target !== progress) frame = requestAnimationFrame(tick);
    }
    function fallback() {
      failed = true;
      cancelAnimationFrame(frame);
      frame = 0;
      progress = target = 0;
      scene.dataset.mode = "still";
      paint();
    }
    function ready() {
      if (failed || reduced.matches) return;
      scrub.setProgress(progress);
      scene.dataset.mode = "ready";
    }
    function configure() {
      cancelAnimationFrame(frame);
      frame = last = 0;
      glassRequested = false;
      video.removeAttribute("src");
      video.load();
      extra.reset();
      portalSource.reset();
      portalRequested = false;
      entrance.style.visibility = "";
      processSource.reset();
      processRequested = false;
      blueprint.style.visibility = "";
      blueprint.style.opacity = "0";
      glass.style.visibility = "";
      glass.style.opacity = "0";
      if (reduced.matches) return fallback();
      failed = false;
      scene.dataset.mode = "loading";
      measure();
      const size = portrait.matches ? "portrait" : "wide";
      // Fast-start MP4 lets Edge seek using byte ranges before the full download.
      video.preload = "metadata";
      video.src = "/media/atelier/" + size + ".mp4";
      if (!frame) frame = requestAnimationFrame(tick);
    }
    video.addEventListener("loadeddata", ready);
    video.addEventListener("error", fallback);
    window.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    document.addEventListener("visibilitychange", measure);
    for (const q of [portrait, reduced]) q.addEventListener("change", configure);
    configure();
    return () => {
      active = false;
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
      document.removeEventListener("visibilitychange", measure);
      for (const q of [portrait, reduced]) q.removeEventListener("change", configure);
      video.removeEventListener("loadeddata", ready);
      video.removeEventListener("error", fallback);
      scrub.dispose();
      video.removeAttribute("src");
      video.load();
      layersScrub.dispose();
      extra.dispose();
      processScrub.dispose();
      processSource.dispose();
      portalScrub.dispose();
      portalSource.dispose();
    };
  }, []);

  function jump(index: number) {
    const scene = root.current!;
    const distance = scene.offsetHeight - scene.firstElementChild!.getBoundingClientRect().height;
    window.scrollTo({ top: scene.getBoundingClientRect().top + scrollY + distance * (stops[index] ?? 5.76) / 7, behavior: "smooth" });
  }
  return <section ref={root} className={s.scene} aria-label={de ? "Webdesign in München" : "Web design in Munich"}>
    <div className={s.stage}>
      <div className={s.visual} aria-hidden="true">
        <picture>
          <source type="image/avif" media="(max-aspect-ratio: 1/1)" srcSet="/media/atelier/mobile.avif"/>
          <source media="(max-aspect-ratio: 1/1)" srcSet="/media/atelier/mobile.webp"/>
          <Image src="/media/atelier/opening.webp" alt="" fill unoptimized loading="eager" fetchPriority="high" className={s.poster}/>
        </picture>
        <video ref={film} muted playsInline disablePictureInPicture tabIndex={-1}/>
        <video ref={detail} className={s.glass} muted playsInline disablePictureInPicture tabIndex={-1}/>
        <video ref={processFilm} className={s.glass} muted playsInline disablePictureInPicture tabIndex={-1}/>
        <div className={s.grid}/>
      </div>
      <Lens de={de} enabled={chapter === 14 && work < 0}/>
      <video ref={portal} className={s.portal} aria-hidden="true" muted playsInline disablePictureInPicture tabIndex={-1}/>
      <Gallery lang={lang} current={work}/>
      <header className={s.header}>
        <Link prefetch={false} href={localize("/", lang)} aria-label={de ? "Nexlytic Startseite" : "Nexlytic home"}><Image src="/nexlytic.svg" alt="Nexlytic" width={144} height={32}/></Link>
        <nav><Link prefetch={false} href={localize("/services", lang)}>{de ? "Leistungen" : "Services"}</Link><Link prefetch={false} href={localize("/case-studies", lang)}>{de ? "Projekte" : "Our Work"}</Link>
          <LanguageSwitch/>
          <Link className={s.cta} href="#contact">{de ? "Projekt starten" : "Start a project"} <ArrowUpRight/></Link>
        </nav>
      </header>
      <div className={s.copy}>
        <p className={s.kicker}><i/>{chapter >= 9 ? (de ? "03 / Ablauf" : "03 / Our process") + (chapter > 9 ? "   ·   0" + (chapter - 9) : "") : chapter < 3 ? (de ? "Nexlytic  /  Digitalstudio" : "Nexlytic  /  Digital studio") : chapter === 3 ? (de ? "Wie eine Website entsteht" : "The anatomy of a website") : (de ? "Ebene 0" : "Layer 0") + (chapter - 3) + "  /  05"}</p>
        <div className={s.headlines}>
          {shots.map(({lines,accent}, i) => {
            const Heading = i === 0 ? "h1" : "h2";
            return <Heading key={accent} data-title="" aria-hidden={i !== chapter}>
              {lines.map(line => <span key={line}>{line} </span>)}<em>{accent}</em>
            </Heading>;
          })}
        </div>
        <a href="#investment" className={s.shortcut} data-visible={chapter === 0}>
          {de ? "Webdesign-Pakete ansehen" : "Compare web design packages"} <ArrowDown/>
        </a>
      <section className={s.anatomy} aria-label={de ? "Individuelles Webdesign in München" : "Custom web design in Munich"}>
        <h2 data-title="" aria-hidden={chapter !== 3}>{de ? "Schön allein" : "Beautiful"}<br/><em>{de ? "reicht nicht." : "is not enough."}</em></h2>
        {layers.map(([name, description], i) =>
          <div key={name} data-title="" aria-hidden={chapter !== i + 4}>
            <h3>{name}<em>.</em></h3>
            <p>{description}</p>
          </div>)}
      </section>
      <section className={s.process} aria-label={de ? "Unser Ablauf beim Webdesign" : "How our web design process works"}>
        <h2 data-title="" aria-hidden={chapter !== 9}>{de ? "Von der Idee" : "From first"}<br/>{de ? "bis zum" : "thought to"}<br/><em>{de ? "letzten Pixel." : "final pixel."}</em></h2>
        {steps.map(([name, description, output], i) =>
          <div key={name} data-title="" aria-hidden={chapter !== i+10}>
            <h3>{name}<em>.</em></h3>
            <p>{description}</p>
            <small>{output}</small>
          </div>)}
      </section>
      </div>
      <div className={s.controls} inert={work >= 0}>
        <button onClick={()=>jump(chapter+1)} className={s.next}>
          <span><ArrowDown strokeWidth={1.4}/></span>
          {chapter===14 ? (de ? "Projekte" : "Selected work") : (de ? "Weiter scrollen" : "Scroll to explore")}
        </button>
        <div className={s.track} data-layers={chapter >= 3}>
          {chapter >= 3 ? (chapter >= 9 ? steps : layers).map(([name],i) =>
            <button key={name} aria-label={name} aria-current={chapter===i+(chapter >= 9 ? 10 : 4)?"step":undefined}
              onClick={()=>jump(i+(chapter >= 9 ? 10 : 4))}><strong>0{i+1}</strong><span> {name}</span></button>) : shots.map((shot,i)=><button key={shot.label} aria-current={i===chapter?"step":undefined}
            onClick={()=>jump(i)}><b>0{i+1}</b> {shot.label}</button>)}
        </div>
      </div>
    </div>
    <section className={s.staticLayers}>
      <h2>{de ? "Schön allein reicht nicht." : "Beautiful is not enough."}</h2>
      {layers.map(([name, description]) => <div key={name}><h3>{name}</h3><p>{description}</p></div>)}
      <h2>{de ? "Von der Idee bis zum letzten Pixel." : "From first thought to final pixel."}</h2>
      {steps.map(([name,description,output]) => <div key={name}><h3>{name}</h3><p>{description}</p><small>{output}</small></div>)}
      <Lens de={de} enabled/>
      <Gallery lang={lang} current={0} still/>
    </section>
  </section>;
}

function Lens({enabled,de}: {enabled: boolean; de: boolean}) {
  const panel = useRef<HTMLDivElement>(null);
  const position = useRef([62, 45]);
  function move(x: number, y: number) {
    const node = panel.current!;
    position.current = [clamp(x / 100) * 100, clamp(y / 100) * 100];
    node.style.setProperty("--x", position.current[0] + "%");
    node.style.setProperty("--y", position.current[1] + "%");
  }
  function follow(e: React.PointerEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    move(100 * (e.clientX - rect.left) / rect.width, 100 * (e.clientY - rect.top) / rect.height);
  }
  return <div className={s.inspector} data-enabled={enabled} aria-hidden={!enabled}>
    <div className={s.panel} ref={panel} tabIndex={enabled ? 0 : -1}
      role="group" aria-label={de ? "Bauplan von Forma. Bewegen Sie die Lupe mit den Pfeiltasten oder dem Mauszeiger, um das Foto zu sehen." : "Forma blueprint. Move the lens with the arrow keys or your pointer to reveal the photograph."}
      onPointerDown={e=>{ e.currentTarget.setPointerCapture(e.pointerId); follow(e); }}
      onPointerMove={follow}
      onKeyDown={e=>{
        const offset: Record<string,number[]> = {ArrowUp:[0,-6],ArrowDown:[0,6],ArrowLeft:[-6,0],ArrowRight:[6,0]};
        const delta = offset[e.key];
        if (!delta) return;
        e.preventDefault();
        move(position.current[0]+delta[0],position.current[1]+delta[1]);
      }}>
      <div className={s.drawing}/>
      <svg className={s.guides} viewBox="0 0 420 262.5" fill="none" stroke="currentColor" aria-hidden="true">
        <path strokeDasharray="3 3" d="M198 12V234M346 12V236M16 120H404M16 166H404"/>
        <path d="M198 21H346M195 24l6-6m142 6 6-6M172 120v46m-3-43 6-6m-6 52 6-6"/>
        <path strokeWidth="1" d="M198 120V75L306 58l40 6v78l-40 12-73-2v-32ZM198 120l108-2V58M306 118l40-5M233 152v14l73 6 40-15v-15M306 154v18"/>
      </svg>
      <div className={s.print}/>
      <div className={s.rim}/>
      <span>Forma</span>
      <small>{de ? "01 / Haus am Meer" : "01 / Coastal residence"}</small>
    </div>
    <p>{de ? "Bewegen Sie die Lupe, um den Entwurf zu sehen" : "Move the lens to reveal the design"}</p>
  </div>;
}
