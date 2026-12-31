"use client";

import { localize, type Lang } from "@/lib/i18n";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import ContactForm from "@/components/contact/contact-form";
import { ArrowUp, ArrowUpRight } from "@/components/icons";
import { createScrollVideo } from "@/lib/scroll-video";
import { createScrollVideoSource } from "@/lib/scroll-video-source";
import s from "./closing.module.css";

const clamp = (n: number) => Math.min(1, Math.max(0, n));

function Signature({de}: {de: boolean}) {
  const section = useRef<HTMLDivElement>(null);
  const film = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const scene = section.current!;
    const stage = scene.firstElementChild as HTMLElement;
    const video = film.current!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const portrait = matchMedia("(max-aspect-ratio: 1/1)");
    const fallback = () => { video.style.visibility = "hidden"; };
    const source = createScrollVideoSource(video, fallback);
    const scrub = createScrollVideo(video, () => !reduced.matches && !document.hidden);
    let frame = 0, last = 0, target = 0, progress = 0, loaded = false;
    function draw(now: number) {
      frame = 0;
      const dt = last ? Math.min(64, now-last) : 16;
      progress += (target-progress)*(1-Math.exp(-dt/65));
      if (Math.abs(target-progress)<.0002) progress=target;
      const p=progress;
      scene.style.setProperty("--bridge",String(1-clamp((p-.27)/.14)));
      scene.style.setProperty("--light",String(1-clamp(p/.34)));
      scene.style.setProperty("--appear",String(clamp((p-.2)/.2)));
      scene.style.setProperty("--title",String(clamp((p-.65)/.25)));
      scene.style.setProperty("--finish",String(clamp((p-.5)/.35)));
      scrub.setProgress((p-.32)/.56);
      if (target!==progress) { last=now;frame=requestAnimationFrame(draw); }
      else last=0;
    }
    function measure() {
      if (reduced.matches || document.hidden) return;
      const rect=scene.getBoundingClientRect();
      if (!loaded && rect.top < innerHeight*2.5) {
        loaded=true;scene.dataset.loaded="true";
        void source.load("/media/atelier/signature-"+(portrait.matches?"portrait":"wide")+".mp4");
      }
      target=clamp((stage.offsetHeight-rect.top)/Math.max(1,rect.height));
      if (!frame && target!==progress) frame=requestAnimationFrame(draw);
    }
    function configure() {
      cancelAnimationFrame(frame);
      frame=last=0;
      loaded=false;
      source.reset();
      video.style.visibility="";
      measure();
    }
    configure();
    video.addEventListener("error",fallback);
    window.addEventListener("scroll",measure,{passive:true});
    window.addEventListener("resize",measure);
    document.addEventListener("visibilitychange",measure);
    for(const q of [portrait,reduced]) q.addEventListener("change",configure);
    return ()=>{
      cancelAnimationFrame(frame);
      video.removeEventListener("error",fallback);
      window.removeEventListener("scroll",measure);
      window.removeEventListener("resize",measure);
      document.removeEventListener("visibilitychange",measure);
      for(const q of [portrait,reduced]) q.removeEventListener("change",configure);
      scrub.dispose();source.dispose();
    };
  },[]);
  return <div ref={section} className={s.scene}>
    <div className={s.stage}>
      <div className={s.prism} aria-hidden="true"/>
      <div className={s.mark} aria-hidden="true" onPointerMove={e=>{
        const box=e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--spot",100*(e.clientX-box.left)/box.width+"%");
      }}>
        <video ref={film} muted playsInline disablePictureInPicture tabIndex={-1}/>
      </div>
      <div className={s.invite}>
        <span className={s.label}>{de ? "08 / Gründer & Kontakt" : "08 / Founder & contact"}</span>
        <h2>{de ? "Ihr nächstes" : "Your next"}<br/>{de ? "Kapitel" : "chapter"}<br/><em>{de ? "beginnt hier." : "starts here."}</em></h2>
        <a href="#contact">{de ? "Kontakt aufnehmen" : "Start a conversation"} <ArrowUpRight/></a>
      </div>
    </div>
  </div>;
}

export default function Closing({brief,lang}:{brief:string;lang:Lang}) {
  const de = lang === "de";
  const veil=useRef<HTMLDivElement>(null);
  function restart(e:React.MouseEvent<HTMLAnchorElement>){
    const node=veil.current;
    if(!node || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || matchMedia("(prefers-reduced-motion: reduce)").matches)return;
    e.preventDefault();
    node.style.setProperty("--veil-image","url(/media/atelier/mark-2.webp)");
    const flight=node.animate([{opacity:0,transform:"scale(1)"},{opacity:1,transform:"scale(1.6)",offset:.38},{opacity:1,transform:"scale(4)"}],{duration:480,fill:"forwards"});
    flight.onfinish=()=>{
      window.scrollTo({top:0,behavior:"instant"});
      history.replaceState(history.state,"","#top");
      document.getElementById("top")?.focus({preventScroll:true});
      const fade=node.animate([{opacity:1},{opacity:0}],{duration:520});
      fade.onfinish=()=>flight.cancel();
    };
  }
  return <div className={s.closing}>
    <Signature de={de}/>
    <section id="contact" tabIndex={-1} className={s.contact} aria-labelledby="web-contact-heading">
      <div className={s.founder}>
        <div className={s.person}>
          <Image src="/founder-avatar.jpg" width={80} height={80} alt="Saman Pouryaghma"/>
          <div>Saman Pouryaghma<small>{de ? "Gründer von Nexlytic · München" : "Founder of Nexlytic · Munich"}</small></div>
        </div>
        <h2 id="web-contact-heading">{de ? "Planen wir" : "Let’s build"}<br/><em>{de ? "Ihre Website." : "your website."}</em></h2>
        <p>{de ? "Was planen Sie und was sollen Besucher auf Ihrer Website tun? Ich helfe Ihnen, Umfang, Zeitplan und Budget festzulegen." : "Tell me what you’re building and what you want visitors to do. I’ll help you work out the scope, timing and budget."}</p>
        <a href="mailto:hello@nexlytic.de">hello@nexlytic.de <ArrowUpRight/></a>
        <a href="https://wa.me/4917670767725">{de ? "Auf WhatsApp schreiben" : "Talk on WhatsApp"} <ArrowUpRight/></a>
      </div>
      <div className={s.form}>
        <h3>{de ? "Hallo Saman," : "Hey Saman,"}</h3>
        <ContactForm lang={lang} idPrefix="atelier" letter initialTopic={de ? "Webdesign & Entwicklung" : "Web Design & Development"} initialBrief={brief}/>
      </div>
    </section>
    <footer className={s.footer}>
      <div className={s.directory}>
        <p>{de ? "In München zu Hause." : "Based in Munich."}<br/><em>{de ? "Weltweit tätig." : "Working worldwide."}</em></p>
        <nav aria-label="Studio"><span className={s.label}>Studio</span>
          <Link href={localize("/services", lang)}>{de ? "Leistungen" : "Services"}</Link><Link href={localize("/case-studies", lang)}>{de ? "Projekte" : "Our Work"}</Link><a href="#faq">{de ? "Fragen zum Webdesign" : "Web design FAQs"}</a>
        </nav>
        <nav aria-label="Expertise"><span className={s.label}>Expertise</span>
          <Link href={localize("/services/creative-design", lang)}>{de ? "Kreation & Design" : "Creative design"}</Link><Link href={localize("/services/seo", lang)}>{de ? "SEO in München" : "SEO in Munich"}</Link><Link href={localize("/services/ai-automation", lang)}>{de ? "KI-Automatisierung" : "AI automation"}</Link><Link href={localize("/services/white-label", lang)}>{de ? "White-Label" : "White label"}</Link>
        </nav>
        <nav aria-label={de ? "Rechtliches" : "Legal"}><span className={s.label}>{de ? "Rechtliches" : "Legal"}</span><Link href={localize("/impressum", lang)}>{de ? "Impressum" : "Legal notice"}</Link><Link href={localize("/datenschutz", lang)}>{de ? "Datenschutz" : "Privacy"}</Link></nav>
      </div>
      <Link href={localize("/", lang)} aria-label={de ? "Nexlytic Startseite" : "Nexlytic home"} className={s.wordmark} onPointerMove={e=>{
        const rect=e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--x",100*(e.clientX-rect.left)/rect.width+"%");
      }}/>
      <div className={s.bottom}><span>© {new Date().getFullYear()} Nexlytic</span><a href="#top" onClick={restart}>{de ? "Nach oben" : "Back to top"} <ArrowUp/></a></div>
    </footer>
    <div className={s.veil} ref={veil} aria-hidden="true"/>
  </div>;
}
