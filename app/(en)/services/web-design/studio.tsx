"use client";

import type { Lang } from "@/lib/i18n";

import Closing from "./closing";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "@/components/icons";
import { getControls, getMotions, getPackages, projectBrief as buildBrief } from "@/lib/web-design-brief";
import { createScrollVideo } from "@/lib/scroll-video";
import { createScrollVideoSource } from "@/lib/scroll-video-source";
import Questions from "./questions";
import s from "./studio.module.css";

const clamp = (n: number) => Math.min(1, Math.max(0, n));

function Packages({onBrief,lang}: {onBrief:(brief:string)=>void;lang:Lang}) {
  const de = lang === "de";
  const controls = getControls(lang);
  const motions = getMotions(lang);
  const packages = getPackages(lang);
  const projectBrief = (code:string) => buildBrief(code, lang);
  const [tier, setTier] = useState(1);
  const [configs, setConfigs] = useState(packages.map(item => item.values));
  const values = configs[tier];
  const brief=projectBrief([tier,...values].join("-"));
  function update(field: number, value: number) {
    onBrief(projectBrief([tier,...values.map((v,i)=>field===i?value:v)].join("-")));
    setConfigs(old => old.map((row, i) => i === tier
      ? row.map((v, j) => j === field ? value : v) : row));
  }
  return <section className={s.packages} aria-labelledby="investment-title">
    <p className={s.label}>{de ? "06 / Pakete" : "06 / Website packages"}</p>
    <h2 id="investment-title">{de ? "Der passende" : "The right scale"}<br/><em>{de ? "Umfang für Sie." : "for your ambition."}</em></h2>
    <div className={s.index}>
      {packages.map(({ name, use }, i) => <button key={name} type="button" aria-pressed={i===tier}
        onClick={()=>{setTier(i);onBrief(projectBrief([i,...configs[i]].join("-")))}}>
        <small>0{i+1}</small>{name}<span>{use}</span>
      </button>)}
    </div>
    <div className={s.fields} role="group" aria-label={packages[tier].name + (de ? " – Projektoptionen" : " project options")}>
      {controls.slice(0,2).map(({name,min,max},i)=><div key={name}>
        <span>{name}</span>
        <button type="button" aria-label={de ? name + " verringern" : "Decrease "+name} disabled={values[i]===min} onClick={()=>update(i,values[i]-1)}>−</button>
        <output aria-label={name}>{values[i]}</output>
        <button type="button" aria-label={de ? name + " erhöhen" : "Increase "+name} disabled={values[i]===max} onClick={()=>update(i,values[i]+1)}>+</button>
      </div>)}
    </div>
    <div className={s.motion} role="group" aria-label={de ? "Animation" : "Motion"}>
      <span>{de ? "Animation" : "Motion"}</span>
      {motions.map((name,i)=><button type="button" key={name} aria-pressed={values[2]===i} onClick={()=>update(2,i)}>{name}</button>)}
    </div>
    <div className={s.quote}><span>{de ? "Preis auf Anfrage" : "Quote on request"}</span>
      <a href="#contact" onClick={()=>onBrief(brief)}>{de ? "Projekt besprechen" : "Discuss my project"} <ArrowUpRight/></a>
    </div>
  </section>;
}

export default function Studio({lang}: {lang: Lang}){
  const de = lang === "de";
  const [brief,setBrief]=useState("");
  const root=useRef<HTMLDivElement>(null);
  const film=useRef<HTMLVideoElement>(null);
  const stageRef=useRef<HTMLDivElement>(null);
  const skipTarget=useRef<HTMLSpanElement>(null);
  useEffect(()=>{
    const scene=root.current!;
    const stage=stageRef.current!;
    const video=film.current!;
    const reduced=matchMedia("(prefers-reduced-motion: reduce)");
    const portrait=matchMedia("(max-aspect-ratio: 1/1)");
    const source=createScrollVideoSource(video,()=>{scene.dataset.fallback="true"});
    const scrub=createScrollVideo(video,()=>!document.hidden && !reduced.matches);
    let frame=0,last=0,progress=0,target=0,requested=false;
    function draw(now:number){
      frame=0;
      const elapsed=last?Math.min(64,now-last):16;
      progress+=(target-progress)*(1-Math.exp(-elapsed/72));
      if(Math.abs(progress-target)<.0002)progress=target;
      const p=progress;
      const set=(name:string,value:number)=>scene.style.setProperty("--"+name,String(clamp(value)));
      set("enter",p/.09);
      set("copy",Math.min((p-.05)/.12,(.57-p)/.11));
      set("archive",(p-.61)/.36);
      set("heading",(p-.76)/.19);
      stage.inert=p<.09 || p>.55;
      const time=clamp((p-.075)/.21)+clamp((p-.47)/.235)+clamp((p-.705)/.295);
      scrub.setProgress(time/3);
      if(progress!==target){last=now;frame=requestAnimationFrame(draw)}else last=0;
    }
    function measure(){
      if(document.hidden||reduced.matches)return;
      const rect=scene.getBoundingClientRect();
      if(!requested && rect.bottom>0 && rect.top<innerHeight*3){
        requested=true;
        void source.load("/media/atelier/archive-"+(portrait.matches?"portrait":"wide")+".mp4");
      }
      target=clamp(-rect.top/Math.max(1,stage.offsetHeight*2.7));
      if(!frame && target!==progress)frame=requestAnimationFrame(draw);
    }
    function reset(){
      source.reset();
      requested=false;
      scene.dataset.fallback="false";
      cancelAnimationFrame(frame);
      frame=last=0;
      if(reduced.matches){stage.inert=false;return}
      measure();
      if(!frame)frame=requestAnimationFrame(draw);
    }
    reset();
    // A direct URL can be opened before the cinematic intro has its full height.
    // Re-align once the preceding scenes have hydrated, also after a locale switch.
    const restore = requestAnimationFrame(() => {
      if (location.hash === "#investment") skipTarget.current?.scrollIntoView({block:"start",behavior:"instant"});
      if (location.hash === "#contact") document.getElementById("contact")?.scrollIntoView({block:"start",behavior:"instant"});
    });
    window.addEventListener("scroll",measure,{passive:true});
    window.addEventListener("resize",measure);
    document.addEventListener("visibilitychange",measure);
    for(const q of [portrait,reduced])q.addEventListener("change",reset);
    return ()=>{
      cancelAnimationFrame(restore);
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll",measure);
      window.removeEventListener("resize",measure);
      document.removeEventListener("visibilitychange",measure);
      for(const q of [portrait,reduced])q.removeEventListener("change",reset);
      scrub.dispose();source.dispose();
    };
  },[]);

  return <><div ref={root} className={s.root}>
    {/* A sticky child would jump to the beginning of its fade, while still inert. */}
    <span ref={skipTarget} className={s.skipTarget} id="investment" />
    <div className={s.stage} ref={stageRef}>
      <div className={s.media}>
        <video ref={film} muted playsInline disablePictureInPicture aria-hidden="true" tabIndex={-1}/>
      </div>
      <Packages lang={lang} onBrief={setBrief}/>
      <div className={s.archive} aria-hidden="true">
        <p className={s.label}>{de ? "07 / Häufige Fragen" : "07 / Knowledge archive"}</p>
        <p>{de ? "Gute Fragen." : "Good questions."}<br/><em>{de ? "Klare Antworten." : "Clear answers."}</em></p>
      </div>
    </div>
    <Questions lang={lang}/>
  </div><Closing lang={lang} brief={brief}/></>;
}
