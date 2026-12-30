"use client";

import { ArrowUpRight, ArrowUp } from "./icons";
import Image from "next/image";
import Link from "next/link";
import { Mrs_Saint_Delafield } from "next/font/google";
import { useEffect, useRef, useState } from "react";
import ContactForm from "@/components/contact/contact-form";
import FooterParticles from "@/components/footer-particles";
import { trackScrollSkew } from "@/lib/scroll-skew";
import "./story-footer.css";

const signatureFont = Mrs_Saint_Delafield({ weight: "400", subsets: ["latin"], display: "swap" });

function MunichClock() {
  const [time,setTime]=useState("");
  useEffect(()=>{
    const clock=new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Berlin",hour:"2-digit",minute:"2-digit"});
    const update=()=>setTime(clock.format(new Date()));
    update();
    const timer=setInterval(update,10000);
    return ()=>clearInterval(timer);
  },[]);
  return <time>{time}</time>;
}

export default function StoryFooter() {
  const root = useRef<HTMLElement>(null);
  const wordmark = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLElement>(null);
  const [paused, setPaused] = useState(false);
  const portal=useRef<HTMLDivElement>(null);
  function backToTop(event:React.MouseEvent<HTMLAnchorElement>){
    const overlay=portal.current;
    const mark=wordmark.current;
    if(!overlay||!mark||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey||
      matchMedia("(prefers-reduced-motion: reduce)").matches)return;
    event.preventDefault();
    if(overlay.dataset.running)return;
    const box=mark.getBoundingClientRect();
    const x=box.left+box.width*.145,y=box.top+box.height*.45;
    overlay.style.setProperty("--glass-width",box.width+"px");
    overlay.style.setProperty("--glass-left",box.left+"px");
    overlay.style.setProperty("--glass-top",box.top+"px");
    overlay.style.transformOrigin=x+"px "+y+"px";
    overlay.dataset.running="true";
    const flight=overlay.animate([
      {transform:"none",opacity:0},
      {transform:"none",opacity:1,offset:.12},
      {transform:`translate(${innerWidth/2-x}px,${innerHeight/2-y}px) scale(12)`,opacity:1,filter:"brightness(2) blur(1px)"}
    ],{duration:760,easing:"cubic-bezier(.68,0,.32,1)",fill:"forwards"});
    flight.onfinish=()=>{
      window.scrollTo({top:0,behavior:"instant"});
      history.replaceState(history.state,"","#top");
      document.getElementById("top")?.focus({preventScroll:true});
      const fade=overlay.animate([{opacity:1},{opacity:0}],{duration:540});
      fade.onfinish=()=>{flight.cancel();delete overlay.dataset.running};
    };
  }
  useEffect(() => {
    const footer = root.current!;
    const stopSkew = trackScrollSkew(footer);
    // Reveal the opening lines once they scroll into view (only armed when JS and motion are available).
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return stopSkew;
    footer.dataset.reveal = "armed";
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      footer.dataset.reveal = "done";
      observer.disconnect();
    }, { threshold: 0.4 });
    observer.observe(heading.current!);
    return () => { stopSkew(); observer.disconnect(); delete footer.dataset.reveal; };
  }, []);

  return <footer ref={root} id="hero-clients" className="story-footer" onPointerMove={e => {
    if (paused) return;
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--footer-light", `${((e.clientX-r.left)/r.width)*100}%`);
    const mark = wordmark.current!.getBoundingClientRect();
    e.currentTarget.style.setProperty("--wm-x", `${e.clientX - mark.left}px`);
    e.currentTarget.style.setProperty("--wm-y", `${e.clientY - mark.top}px`);
    e.currentTarget.style.setProperty("--wm-on", "1");
  }} onPointerLeave={e => e.currentTarget.style.setProperty("--wm-on", "0")}>
    <div className="footer-ambient" aria-hidden="true"><FooterParticles paused={paused}/></div>
    <div className="footer-light" aria-hidden="true"/>
    <div className="footer-inner" id="contact">
      <header ref={heading} className="footer-opening">
        <p className="footer-eyebrow"><span>08 / Founder &amp; contact</span><span>Munich · <MunichClock/></span></p>
        <h2><span className="reveal-line"><span>Behind every pixel,</span></span><span className="reveal-line"><span><em>there’s a person.</em></span></span></h2>
      </header>
      <div className="footer-conversation">
        <section className="footer-founder" id="about-saman" aria-label="Meet the founder">
          <div className="footer-person">
            <div className="footer-portrait"><Image src="/founder-avatar.jpg" alt="Saman Pouryaghma" width={480} height={480} sizes="110px"/></div>
            <div><p>Hi, I’m Saman.<br/><strong>Founder of Nexlytic.</strong></p><span>Munich, Germany · Working worldwide</span></div>
          </div>
          <p className="footer-personal-note">From the first sketch to launch, you’ll work directly with me and the team I bring together for your project.</p>
          <div className="footer-signature"><span className={signatureFont.className} aria-hidden="true">Saman Pouryaghma</span></div>
          <div className="footer-direct"><a href="https://wa.me/4917670767725" target="_blank" rel="noopener noreferrer">Let’s talk on WhatsApp <span aria-hidden="true"><ArrowUpRight/></span></a><a href="mailto:hello@nexlytic.de">hello@nexlytic.de <span aria-hidden="true"><ArrowUpRight/></span></a></div>
        </section>
        <section className="footer-form" aria-labelledby="footer-form-title">
          <div className="footer-form-heading"><span>New message</span><span>To / Saman Pouryaghma</span></div>
          <h3 id="footer-form-title">Hey Saman,</h3>
          <ContactForm idPrefix="home" letter/>
        </section>
      </div>
      <div className="footer-directory">
        <div className="footer-studio"><span className="footer-label">NEXLYTIC / CREATIVE DIGITAL STUDIO</span><p>We design.<br/>We engineer. We grow.</p></div>
        <nav aria-label="Explore Nexlytic"><span className="footer-label">EXPLORE</span><Link href="/services">Services</Link><Link href="/case-studies">Our Work</Link><Link href="/tools/preisvergleich" hrefLang="de" prefetch={false}>Free price checker (DE) <ArrowUpRight/></Link><a href="#about-saman">Meet Saman</a><Link href="/services/white-label">For agencies</Link><Link href="/contact">Contact</Link></nav>
        <div><span className="footer-label">GET IN TOUCH</span><a href="mailto:hello@nexlytic.de">hello@nexlytic.de</a><a href="tel:+4917670767725">+49 176 70767725</a><a href="https://wa.me/4917670767725" target="_blank" rel="noopener noreferrer">WhatsApp <ArrowUpRight/></a></div>
        <div><span className="footer-label">FIND US</span><a href="https://maps.google.com/?q=M%C3%BCnchen%2C+Deutschland" target="_blank" rel="noopener noreferrer">Munich, Germany <ArrowUpRight/></a><span className="footer-location-note">Local understanding.<br/>International perspective.</span></div>
      </div>
      <div ref={wordmark} className="footer-wordmark" role="img" aria-label="Nexlytic"><div/></div>
      <div aria-hidden="true" ref={portal} className="footer-portal"/>
      <div className="footer-bottom"><p>© {new Date().getFullYear()} Nexlytic</p><button type="button" onClick={() => setPaused(p => !p)} aria-pressed={paused}>{paused ? "Play background" : "Pause background"}</button><nav aria-label="Legal information"><Link href="/datenschutz">Datenschutz</Link><Link href="/impressum">Impressum</Link><a href="#top" onClick={backToTop}>Back to top <ArrowUp/></a></nav></div>
    </div>
  </footer>;
}
