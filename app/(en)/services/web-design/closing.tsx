"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import ContactForm from "@/components/contact/contact-form";
import { ArrowUp, ArrowUpRight } from "@/components/icons";
import { createScrollVideo } from "@/lib/scroll-video";
import { createScrollVideoSource } from "@/lib/scroll-video-source";
import s from "./closing.module.css";

const clamp = (n: number) => Math.min(1, Math.max(0, n));

function Signature() {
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
        <span className={s.label}>08 / Founder &amp; contact</span>
        <h2>Your next<br/>chapter<br/><em>starts here.</em></h2>
        <a href="#contact">Start a conversation <ArrowUpRight/></a>
      </div>
    </div>
  </div>;
}

export default function Closing({brief}:{brief:string}) {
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
    <Signature/>
    <section id="contact" className={s.contact} aria-labelledby="web-contact-heading">
      <div className={s.founder}>
        <div className={s.person}>
          <Image src="/founder-avatar.jpg" width={80} height={80} alt="Saman Pouryaghma"/>
          <div>Saman Pouryaghma<small>Founder of Nexlytic · Munich</small></div>
        </div>
        <h2 id="web-contact-heading">Let’s build<br/><em>your website.</em></h2>
        <p>Tell me what you’re building and what you want visitors to do. I’ll help you work out the scope, timing and budget.</p>
        <a href="mailto:hello@nexlytic.de">hello@nexlytic.de <ArrowUpRight/></a>
        <a href="https://wa.me/4917670767725">Talk on WhatsApp <ArrowUpRight/></a>
      </div>
      <div className={s.form}>
        <h3>Hey Saman,</h3>
        <ContactForm idPrefix="atelier" letter initialTopic="Web Design & Development" initialBrief={brief}/>
      </div>
    </section>
    <footer className={s.footer}>
      <div className={s.directory}>
        <p>Based in Munich.<br/><em>Working worldwide.</em></p>
        <nav aria-label="Studio"><span className={s.label}>Studio</span>
          <Link href="/services">Services</Link><Link href="/case-studies">Our Work</Link><a href="#faq">Web design FAQs</a>
        </nav>
        <nav aria-label="Expertise"><span className={s.label}>Expertise</span>
          <Link href="/services/creative-design">Creative design</Link><Link href="/services/ai-automation">AI automation</Link><Link href="/services/white-label">White label</Link>
        </nav>
        <nav aria-label="Legal"><span className={s.label}>Legal</span><Link href="/impressum">Impressum</Link><Link href="/datenschutz">Privacy</Link></nav>
      </div>
      <Link href="/" aria-label="Nexlytic home" className={s.wordmark} onPointerMove={e=>{
        const rect=e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--x",100*(e.clientX-rect.left)/rect.width+"%");
      }}/>
      <div className={s.bottom}><span>© {new Date().getFullYear()} Nexlytic</span><a href="#top" onClick={restart}>Back to top <ArrowUp/></a></div>
    </footer>
    <div className={s.veil} ref={veil} aria-hidden="true"/>
  </div>;
}
