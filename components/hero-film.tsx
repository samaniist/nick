"use client";

import type { Lang } from "@/lib/i18n";

import { createScrollVideo } from "@/lib/scroll-video";
import { createScrollVideoSource } from "@/lib/scroll-video-source";
import { trackScrollSkew } from "@/lib/scroll-skew";
import { ArrowDown } from "./icons";
import Image from "next/image";
import { useEffect, useRef, type ReactNode } from "react";
import ConnectedGrowth from "@/components/connected-growth";
import "./hero-film.css";
import Disciplines from "./home/disciplines";

const FILM = "/media/hero/digital-engine-scroll.mp4";
const JOIN = .43;
const CHAPTERS = ["Digital engine", "Blueprint to browser", "What we do"];
const GERMAN_CHAPTERS = ["Digitales Studio", "Vom Plan zur Website", "Leistungen"];
const DURATION = 3.35;
const clamp = (n: number) => Math.max(0, Math.min(1, n));
const smooth = (n: number) => { const t = clamp(n); return t * t * (3 - 2 * t); };

export default function HeroFilm({ children, lang="en" }: { children: ReactNode; lang?:Lang }) {
  const de = lang === "de";
  const chapters = de ? GERMAN_CHAPTERS : CHAPTERS;
  const scene = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const opening = useRef<HTMLDivElement>(null);
  const connection = useRef<HTMLElement>(null);
  const services = useRef<HTMLElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const chapter = useRef<HTMLSpanElement>(null);
  const chapterLabel = useRef<HTMLSpanElement>(null);
  const skipLabel = useRef<HTMLSpanElement>(null);
  const skip = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const root = scene.current!;
    const film = video.current!;
    const openingContent = opening.current!;
    const nextContent = connection.current!;
    const gallery = services.current!;
    const slides = Array.from(gallery.querySelectorAll("article"));
    const intro = gallery.querySelector("h2")!;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    let frame = 0;
    let target = 0;
    let displayed = 0;
    let lastTime = 0;
    let active = true;
    let disposed = false;
    let pointerX = 0, pointerY = 0, currentX = 0, currentY = 0;
    let failedHero = false;
    let contentStage = -1;
    let lastPaint = -1;
    let focusChapter: HTMLElement | null = null;

    const source = createScrollVideoSource(film, () => { failedHero = true; root.dataset.failed = "true"; });
    const scrub = createScrollVideo(film, () => !disposed && active && !document.hidden && !reduced.matches);
    const seek = () => scrub.setProgress(clamp(displayed / JOIN));
    const updateContent = () => {
      const stage = reduced.matches ? 4 : displayed < JOIN ? 0 : displayed < .485 ? 1 : displayed < 1.03 ? 2 : 3;
      if (contentStage === stage) return;
      contentStage = stage;
      openingContent.inert = stage !== 0 && stage !== 4;
      nextContent.inert = stage !== 2 && stage !== 4;
      gallery.inert = stage < 3;
      openingContent.setAttribute("aria-hidden", String(openingContent.inert));
      nextContent.setAttribute("aria-hidden", String(nextContent.inert));
      if (stage === 2 && focusChapter === nextContent) {
        nextContent.focus({ preventScroll: true });
        focusChapter = null;
      }
      if (skip.current) {
        skip.current.href = stage === 3 ? "#process" : stage === 2 ? "#capabilities" : "#connected-growth";
        skipLabel.current!.textContent = de ? (stage === 3 ? "Unser Ablauf" : stage === 2 ? "Leistungen" : "Studio entdecken") : stage === 3 ? "How we build" : stage === 2 ? "What we do" : "Explore the studio";
      }
    };
    const paint = () => {
      root.style.setProperty("--pointer-x", currentX.toFixed(3));
      root.style.setProperty("--pointer-y", currentY.toFixed(3));
      if (lastPaint === displayed) return;
      if (lastPaint < 0 || (lastPaint > 0) !== (displayed > 0)) {
        root.toggleAttribute("data-moving", displayed > 0);
        if (displayed > 0 && mobile && !film.hasAttribute("src")) loadFilm();
      }
      lastPaint = displayed;
      updateContent();
      const handoff = smooth((displayed - JOIN) / .19);
      const workReveal = smooth((displayed - 0.97) / 0.20);
      root.style.setProperty("--work-opacity", String(workReveal));
      // Each spread has a readable hold between the two opposing movements.
      const position = (displayed - 1.49) / .34;
      const current = Math.round(position);

      intro.style.opacity = String(1 - smooth((position + .86) / .39));
      intro.style.transform = `translateX(${-smooth((position + .86) / .39)*35}vw)`;
      slides.forEach((slide, i) => {
        const offset = i - position;
        if (reduced.matches || Math.abs(offset) < 1.65) slide.dataset.loaded ||= "true";
        const visible = reduced.matches || Math.abs(offset) < .83;
        if (slide.hidden === visible) slide.hidden = !visible;
        const inert = !reduced.matches && i !== current;
        if (slide.inert !== inert) slide.inert = inert;
        if (!visible) return;
        const shift = Math.sign(offset) * smooth((Math.abs(offset) - .18) / .65);
        slide.style.setProperty("--shift", String(shift));
        slide.style.setProperty("--phase", String(clamp(.5 - offset)));
        slide.style.opacity = String(1 - smooth((Math.abs(offset)-.31)/.36));
      });
      root.classList.toggle("paper-scene", current === slides.length-1 && !reduced.matches);
      if (displayed >= 1.17 && focusChapter === gallery) {
        gallery.focus({preventScroll:true});
        focusChapter = null;
      }
      const textReveal = smooth((displayed - .47) / .06);
      root.style.setProperty("--handoff", String(handoff));
      root.style.setProperty("--lift", String(smooth((displayed - .48) / .23)));
      root.style.setProperty("--render", String(smooth((displayed - .69) / .20)));
      root.style.setProperty("--connection-reveal", String(smooth((displayed - .47) / .12)));
      root.style.setProperty("--opening-opacity", String(1 - smooth((displayed - .34) / .09)));
      root.style.setProperty("--connection-opacity", String(textReveal * (1 - workReveal)));

      if (bar.current) bar.current.style.transform = `scaleX(${displayed / DURATION})`;
      const chapterIndex = displayed < 0.43 ? 0 : displayed < 1.03 ? 1 : 2;
      if (chapter.current && chapter.current.dataset.chapter !== String(chapterIndex)) {
        chapter.current.dataset.chapter = String(chapterIndex);
        chapter.current.style.setProperty("--chapter", String(chapterIndex));
        const label = chapterLabel.current!;
        label.textContent = `/ ${chapters[chapterIndex]}`;
        // Restart the label's entry animation for the new chapter.
        label.style.animation = "none"; void label.offsetWidth; label.style.animation = "";
      }
      seek();
    };
    const tick = (now: number) => {
      frame = 0;
      if (disposed || !active || document.hidden) return;
      const dt = lastTime ? Math.min(64, now - lastTime) : 16;
      lastTime = now;
      displayed += (target - displayed) * (1 - Math.exp(-dt / 100));
      currentX += (pointerX - currentX) * (1 - Math.exp(-dt / 180));
      currentY += (pointerY - currentY) * (1 - Math.exp(-dt / 180));
      if (Math.abs(target - displayed) < 0.0002) displayed = target;
      if (Math.abs(pointerX - currentX) < 0.001) currentX = pointerX;
      if (Math.abs(pointerY - currentY) < 0.001) currentY = pointerY;
      paint();
      if (displayed !== target || currentX !== pointerX || currentY !== pointerY) frame = requestAnimationFrame(tick);
      else lastTime = 0;
    };
    const schedule = () => { if (!frame && !disposed) frame = requestAnimationFrame(tick); };
    const measure = () => {
      if (!active) return;
      const rect = root.getBoundingClientRect();
      const stageHeight = root.firstElementChild?.getBoundingClientRect().height ?? window.innerHeight;
      const distance = Math.max(1, root.offsetHeight - stageHeight);
      target = reduced.matches ? 0 : clamp(-rect.top / distance) * DURATION;

      schedule();
    };
    const mobile = window.matchMedia("(max-width: 767px) and (pointer: coarse)").matches;
    const poster = root.querySelector<HTMLImageElement>(".hero-film-poster")!;
    const loadFilm = () => {
      if (!reduced.matches && !failedHero && !disposed) {

        // Mobile can start scrubbing the fast-start file before the full download.
        // Keep local random access on desktop for rapid trackpad reversals.
        if (mobile) {
          if (!film.hasAttribute("src")) {
            film.preload = "auto";
            film.src = "/media/hero/engine-mobile.mp4";
          }
        } else {
          void source.load(FILM);
        }
      }
    };
    // Give the browser a paint opportunity before fetching the full scroll film.
    let loadFrame = 0;
    const queueFilm = () => {
      if (mobile && !displayed) return;
      cancelAnimationFrame(loadFrame);
      loadFrame = requestAnimationFrame(() => { loadFrame = requestAnimationFrame(loadFilm); });
    };
    if (mobile) window.addEventListener("touchstart", loadFilm, { passive: true, once: true });
    poster.addEventListener("load", queueFilm);
    poster.addEventListener("error", loadFilm);
    const configure = () => {
      root.dataset.reduced = String(reduced.matches);
      if (reduced.matches) {
        source.reset();

        root.dataset.ready = "false";
        pointerX = pointerY = currentX = currentY = displayed = 0;
      } else {
        if (poster.complete) queueFilm();
      }
      contentStage = lastPaint = -1;
      updateContent();
      root.dataset.enhanced = "true";
      measure();
    };
    const ready = () => { root.dataset.ready = "true"; measure(); seek(); };
    const fail = () => { failedHero = true; root.dataset.failed = "true"; };
    const pointerMove = (event: PointerEvent) => {
      if (!active || reduced.matches || !finePointer.matches || event.pointerType === "touch") return;
      const rect = root.firstElementChild!.getBoundingClientRect();
      pointerX = Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width - 0.5) * 2));
      pointerY = Math.max(-1, Math.min(1, ((event.clientY - rect.top) / rect.height - 0.5) * 2));
      schedule();
    };
    const resetPointer = () => { pointerX = pointerY = 0; schedule(); };
    const visibility = () => {
      lastTime = 0;
      if (document.hidden) { cancelAnimationFrame(frame); frame = 0; }
      else if (active) { measure(); lastPaint = -1; displayed = target; paint(); }
    };
    const jumpChapter = (event: MouseEvent) => {
      const destination = skip.current?.getAttribute("href");
      if (!["#connected-growth", "#capabilities"].includes(destination ?? "") || reduced.matches) return;
      event.preventDefault();
      const distance = root.offsetHeight - root.firstElementChild!.getBoundingClientRect().height;
      const position = destination === "#capabilities" ? 1.22 : .92;
      window.scrollTo({top:window.scrollY + root.getBoundingClientRect().top + distance * position / DURATION, behavior:"smooth"});
      focusChapter = destination === "#capabilities" ? gallery : nextContent;
      focusChapter.tabIndex = -1;
    };
    const observer = new IntersectionObserver(([entry]) => {
      active = entry.isIntersecting;
      root.dataset.active = String(active);
      if (active) {
        // Resume at the actual scroll position, not the last offscreen frame.
        measure();
        lastPaint = -1;
        displayed = target;
        lastTime = 0;
        paint();
      }
      else { cancelAnimationFrame(frame); frame = 0; lastTime = 0; }
    });
    const resize = new ResizeObserver(measure);
    observer.observe(root);
    resize.observe(root);
    film.addEventListener("loadeddata", ready);
    film.addEventListener("error", fail);
    reduced.addEventListener("change", configure);
    finePointer.addEventListener("change", resetPointer);
    root.addEventListener("pointermove", pointerMove, { passive: true });
    root.addEventListener("pointerleave", resetPointer);
    skip.current?.addEventListener("click", jumpChapter);
    const skipLink = skip.current;
    window.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    document.addEventListener("visibilitychange", visibility);
    configure();
    const stopSkew = trackScrollSkew(root);
    return () => {
      disposed = true;
      stopSkew();
      cancelAnimationFrame(frame);
      observer.disconnect(); resize.disconnect();
      scrub.dispose();
      cancelAnimationFrame(loadFrame);
      window.removeEventListener("touchstart", loadFilm);
      poster.removeEventListener("load", queueFilm);
      poster.removeEventListener("error", loadFilm);
      source.dispose();
      film.removeEventListener("loadeddata", ready); film.removeEventListener("error", fail);
      reduced.removeEventListener("change", configure); finePointer.removeEventListener("change", resetPointer);
      root.removeEventListener("pointermove", pointerMove); root.removeEventListener("pointerleave", resetPointer);
      skipLink?.removeEventListener("click", jumpChapter);
      window.removeEventListener("scroll", measure); window.removeEventListener("resize", measure);
      document.removeEventListener("visibilitychange", visibility);
      delete root.dataset.enhanced;
    };
  }, [chapters, de]);

  return (
    <section ref={scene} className="hero-film engine" data-scroll-scene aria-label={de ? "Nexlytic kennenlernen" : "The Nexlytic story"}>
      <div className="hero-film-stage">
        <div className="hero-film-visual" aria-hidden="true">
          <Image src="/media/hero/digital-engine-poster.jpg" alt="" fill preload fetchPriority="high" sizes="100vw" className="hero-film-poster" />
          <video ref={video} className="hero-film-first" muted playsInline preload="auto" tabIndex={-1} disablePictureInPicture aria-hidden="true" />
          <div className="engine-beam" />
          <div className="engine-screen">
            <svg viewBox="0 0 340 236" fill="none" stroke="currentColor" strokeWidth=".65">
              <defs>
                <pattern id="engine-grid" width="17" height="17" patternUnits="userSpaceOnUse">
                  <path d="M17 0H0V17" opacity=".23"/>
                </pattern>
              </defs>
              <rect width="340" height="236" fill="url(#engine-grid)"/>
              <path d="M13 11h23m97 0h60m88 0h46M13 33h314M13 203h314M13 224h30m230 0h54"/>
              <path d="M97 38h229v156H97zM97 38l229 156M326 38 97 194" opacity=".6"/>
              <path d="M13 70h120v21H13zm0 28h98v21H13zm0 28h182v21H13z" fill="#07141c"/>
              <path d="M13 171h42m-42 5h31m-31 5h26"/>
            </svg>
            <Image src="/case-studies/mag-home.png" alt="" fill sizes="(max-width:767px) 85vw, 43vw" />
            <i />
          </div>
        </div>
        <div ref={opening} className="hero-film-opening">{children}</div>
        <ConnectedGrowth lang={lang} sectionRef={connection} />
        <Disciplines lang={lang} sectionRef={services}/>
        <div className="hero-film-timeline">
          <span ref={chapter} className="hero-film-chapter" aria-hidden="true"><span className="hero-film-odometer"><span>{chapters.map((_, i) => <span key={i}>0{i + 1}</span>)}</span></span> <span ref={chapterLabel}>/ {chapters[0]}</span></span>
          <div aria-hidden="true"><span ref={bar} /></div>
          <span className="hero-film-instruction">{de ? "Weiter scrollen" : "Scroll to explore"}</span>
          <a ref={skip} href="#connected-growth"><span ref={skipLabel}>{de ? "Studio entdecken" : "Explore the studio"}</span><ArrowDown/></a>
        </div>
      </div>
    </section>
  );
}
