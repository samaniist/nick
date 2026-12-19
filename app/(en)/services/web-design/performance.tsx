"use client";

import { useEffect, useRef, useState } from "react";
import { createScrollVideo } from "@/lib/scroll-video";
import { createScrollVideoSource } from "@/lib/scroll-video-source";
import s from "./performance.module.css";

const features = [
  ["Fast", "Speed", "We size images for each screen, defer heavy media and test loading, responsiveness and layout stability with Core Web Vitals."],
  ["Visible", "Search", "Clear headings, direct answers and structured data help people, search engines and AI systems understand what you offer."],
  ["Focused", "Conversion", "We put the next step where visitors need it, whether that’s checking availability or requesting a quote."],
  ["Inclusive", "Access", "We test keyboard navigation, contrast and reduced motion so more people can use your site on their own terms."],
];
const stops = [.385, .51, .635, .76];
const clamp = (x:number) => Math.min(1,Math.max(0,x));

export default function Performance() {
  const section = useRef<HTMLElement>(null);
  const film = useRef<HTMLVideoElement>(null);
  const [step,setStep] = useState(-1);
  useEffect(()=>{
    const root = section.current!;
    const stage = root.firstElementChild as HTMLElement;
    const previous = root.previousElementSibling as HTMLElement;
    const video = film.current!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const portrait = matchMedia("(max-aspect-ratio: 1/1)");
    const source = createScrollVideoSource(video,()=>{video.style.visibility="hidden"});
    const scrub = createScrollVideo(video,()=>!document.hidden && !reduced.matches);
    let frame=0, requested=false, progress=0, target=0, last=0, index=-1;
    function draw(now:number) {
      frame=0;
      const elapsed=last?Math.min(64,now-last):16;
      progress+=(target-progress)*(1-Math.exp(-elapsed/72));
      if(Math.abs(target-progress)<.00015) progress=target;
      const p=progress;
      const next=p<.322?-1:p>=.84?4:Math.min(3,Math.floor((p-.322)/.125));
      if(index!==next){index=next;setStep(next)}
      const set=(key:string,value:number)=>root.style.setProperty("--"+key,String(clamp(value)));
      set("in",p/.075);
      set("white",(p-.135)/.06);
      set("title",Math.min((p-.175)/.045,(.322-p)/.045));
      set("device",(p-.266)/.09);
      set("word",next>=0 && next<4 ? (Math.abs(p-stops[next])-.032)/.033 : 1);
      set("audit",(p-.805)/.075);
      set("track",(p-.322)/.5);
      previous.style.setProperty("--lift", Math.min(1,target*5.5) * 100 + "svh");
      previous.style.setProperty("--leave",String(clamp(p/.075)));
      previous.inert=p>.075;
      scrub.setProgress(p<.19 ? p/.19*.18 : .18+clamp((p-.28)/.53)*.82);
      if(progress!==target){last=now;frame=requestAnimationFrame(draw)}else last=0;
    }
    function measure(){
      if(reduced.matches || document.hidden)return;
      const rect=root.getBoundingClientRect();
      if(!requested && rect.bottom>0 && rect.top < innerHeight*4){
        requested=true;root.dataset.loaded="true";
        void source.load("/media/atelier/scan-"+(portrait.matches?"portrait":"wide")+".mp4");
      }
      target=clamp(-rect.top/Math.max(1,rect.height-stage.offsetHeight));
      if(!frame && (target!==progress)) frame=requestAnimationFrame(draw);
    }
    function reset(){
      cancelAnimationFrame(frame);
      frame=last=0;
      requested=false;
      source.reset();
      video.style.visibility="";
      previous.inert=false;
      previous.style.removeProperty("--leave");
      previous.style.removeProperty("--lift");
      if(reduced.matches){setStep(-1);index=-1;progress=target=0;return}
      measure();
      if(!frame) frame=requestAnimationFrame(draw);
    }
    reset();
    window.addEventListener("scroll",measure,{passive:true});
    window.addEventListener("resize",measure);
    document.addEventListener("visibilitychange",measure);
    for(const q of [portrait,reduced]) q.addEventListener("change",reset);
    return ()=>{
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll",measure);
      window.removeEventListener("resize",measure);
      document.removeEventListener("visibilitychange",measure);
      for(const q of [portrait,reduced]) q.removeEventListener("change",reset);
      previous.inert=false;
      previous.style.removeProperty("--leave");
      previous.style.removeProperty("--lift");
      scrub.dispose();source.dispose();
    };
  },[]);
  function go(i:number){
    const root=section.current!;
    const range=root.offsetHeight-(root.firstElementChild as HTMLElement).offsetHeight;
    window.scrollTo({top:scrollY+root.getBoundingClientRect().top+range*(stops[i]??1),behavior:"smooth"});
  }
  return <section className={s.root} ref={section} aria-label="Website performance and business value">
    <div className={s.stage}>
      <video ref={film} className={s.film} muted playsInline disablePictureInPicture aria-hidden="true" tabIndex={-1}/>
      <div className={s.label}><i/>05 / Built for performance</div>
      <h2 className={s.title}>More than a website.<br/><em>A business tool.</em></h2>
      <div className={s.words}>
        {features.map(([word,,description],i)=><div key={word} data-current={step===i}>
          <h3>{word}<em>.</em></h3>
          <p>{description}</p>
        </div>)}
      </div>
      <nav className={s.nav} aria-label="Performance topics" inert={step<0}>
        {[...features.map(f=>f[1]),"Compare"].map((label,i)=><button type="button" key={label} onClick={()=>go(i)} aria-current={step===i?"step":undefined}>{label}</button>)}
      </nav>
      <div className={s.interactive} inert={step!==4}><Comparison/></div>
    </div>
    <div className={s.static}><Comparison/></div>
  </section>;
}

function Comparison(){
  const [split,setSplit]=useState(23);
  return <div className={s.compare}>
    <div className={s.caption}>
      <small>Forma / Design study</small>
      <h3>One page.<br/><em>Two paths.</em></h3>
      <p>Slide to see how a clearer headline and a visible booking button give visitors a next step.</p>
    </div>
    <div>
      <div className={s.switches}>
        <button type="button" onClick={()=>setSplit(100)}>Before</button>
        <button type="button" onClick={()=>setSplit(0)}>After</button>
      </div>
      <div className={s.sample} style={{"--split":split+"%"} as React.CSSProperties}>
        <div className={s.after} aria-hidden="true"><b>Forma</b><strong>Coastal homes,<br/>built to last.</strong><span>Book a consultation ↗︎</span></div>
        <div className={s.before} aria-hidden="true"><b>Forma</b><strong>Welcome to our website</strong><span>Learn more</span></div>
        <div className={s.divider}><svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true"><path d="M16 15l-5 5 5 5m8-10 5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2"/></svg></div>
        <input aria-label="Compare the original and revised Forma homepage" aria-valuetext={split+"% before, "+(100-split)+"% after"} type="range" min="0" max="100" value={split} onChange={e=>setSplit(Number(e.target.value))}/>
      </div>
    </div>
  </div>
}
