"use client";

import type { Lang } from "@/lib/i18n";

import { useEffect, useRef, useState, type RefObject } from "react";
import "./neural-core.css";

const englishScenarios = [
  {name:"Website", message:"Can we book a call about our new clinic website?", steps:[
    ["AI","Identifies a website enquiry"],["CRM","Creates a lead for the clinic"],["Calendar","Offers two available call times"]]},
  {name:"E-commerce", message:"Where’s my order #2048?",steps:[
    ["AI","Recognises a delivery question"],["Store","Checks the latest shipment status"],["Email","Drafts a reply with the tracking link"]]},
  {name:"Agency", message:"We need a white-label developer for a launch.",steps:[
    ["AI","Flags a partner enquiry"],["Projects","Creates a private project brief"],["Team","Routes the brief to the delivery lead"]]},
];

function Particles({dissolve}:{dissolve:RefObject<number>}) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(()=>{
    const canvas=ref.current!;
    const ctx=canvas.getContext("2d");
    if(!ctx) return;
    const reduced=matchMedia("(prefers-reduced-motion: reduce)");
    // Sample the two paths of the Nexlytic symbol in its 40 x 48 viewBox.
    const symbol=new Path2D("M0 42 7 6H18L34 42H23L14 21 10 42Z M29 6H40L34 36 27 20Z");
    const dots: {x:number;y:number;t:number;r:number;z:number}[]=[];
    for(let y=6;y<42;y+=.84) for(let x=0;x<40;x+=.84){
      if(ctx.isPointInPath(symbol,x,y)) dots.push({x:(x-20)/72,y:(y-24)/72,t:Math.random()*6.28,r:Math.random()**.65*.36,z:Math.random()*2-1});
    }
    const pointer={x:0,y:0,power:0};
    let visible=false,frame=0,last=0;
    function follow(e:PointerEvent){
      const b=canvas.getBoundingClientRect();
      pointer.x=(e.clientX-b.left)/b.width-.5;
      pointer.y=(e.clientY-b.top)/b.height-.5;
      pointer.power=1;
    }
    function release(){pointer.power=0}
    let attraction=0;
    const draw=(time:number)=>{
      frame=requestAnimationFrame(draw);
      if(time-last<32)return;
      last=time;
      const size=canvas.width, m=dissolve.current, burst=Math.sin(m*Math.PI);
      attraction+=(pointer.power-attraction)*.13;
      ctx.clearRect(0,0,size,size);
      for(const d of dots){
        const angle=d.t+time*.00024*(1+d.z*.48)+burst*1.1;
        const radius=d.r*(1-m)+burst*.22;
        const x=Math.cos(angle)*radius+d.x*m;
        const y=Math.sin(angle)*radius*(.68+d.z*.27)+d.y*m;
        const dx=pointer.x-x,dy=pointer.y-y;
        const pull=attraction*(1-m)*.55*Math.exp(-20*(dx*dx+dy*dy));
        const w=size*(.0016+.001*(1+d.z)+m*.005);
        ctx.fillStyle=d.x>.09?"#a5e5ff":"#effaff";
        ctx.globalAlpha=.22+.17*Math.sin(angle*5)+.57*m;
        ctx.fillRect((.5+x+dx*pull)*size,(.5+y+dy*pull)*size,w,w);
      }
    };
    const sync=()=>{
      cancelAnimationFrame(frame);
      ctx.clearRect(0,0,canvas.width,canvas.height);
      if(visible&&!reduced.matches&&!document.hidden) frame=requestAnimationFrame(draw);
    };
    const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()});
    observer.observe(canvas);
    reduced.addEventListener("change",sync);
    document.addEventListener("visibilitychange",sync);
    canvas.addEventListener("pointermove",follow);
    canvas.addEventListener("pointerdown",follow);
    canvas.addEventListener("pointerleave",release);
    canvas.addEventListener("pointercancel",release);
    return ()=>{
      cancelAnimationFrame(frame);
      observer.disconnect();
      reduced.removeEventListener("change",sync);
      document.removeEventListener("visibilitychange",sync);
      canvas.removeEventListener("pointermove",follow);
      canvas.removeEventListener("pointerdown",follow);
      canvas.removeEventListener("pointerleave",release);
      canvas.removeEventListener("pointercancel",release);
    };
  },[dissolve]);
  return <canvas width="920" height="920" ref={ref}/>;
}

const germanScenarios = [
  {name:"Website", message:"Können wir über unsere neue Praxiswebsite sprechen?", steps:[
    ["KI","Erkennt die Website-Anfrage"],["CRM","Legt die Praxis als Kontakt an"],["Kalender","Bietet zwei freie Termine an"]]},
  {name:"E-Commerce", message:"Wo ist meine Bestellung Nr. 2048?",steps:[
    ["KI","Erkennt die Lieferanfrage"],["Shop","Prüft den aktuellen Versandstatus"],["E-Mail","Entwirft eine Antwort mit Tracking-Link"]]},
  {name:"Agentur", message:"Wir suchen für den Launch einen White-Label-Entwickler.",steps:[
    ["KI","Erkennt die Partneranfrage"],["Projekte","Legt ein internes Briefing an"],["Team","Leitet es an die Projektleitung weiter"]]},
];

export default function NeuralCore({dissolve,lang="en"}:{dissolve:RefObject<number>;lang?:Lang}){
  const de = lang === "de";
  const scenarios = de ? germanScenarios : englishScenarios;
  const [choice,choose]=useState(0);
  const [run,replay]=useState(0);
  const selected=scenarios[choice];
  return <section id="automation" aria-labelledby="nc-title" className="nc">
    <div className="nc-orb" aria-hidden="true">
      <div className="nc-glass"/>
      <Particles dissolve={dissolve}/>
      <div className="nc-links" key={run}>
        {selected.steps.map(([name])=><span key={name}>{name}</span>)}
      </div>
    </div>
    <div className="nc-copy">
      <p className="nc-label">06 / {de ? "KI & Automatisierung" : "AI & automation"}</p>
      <h2 id="nc-title">{de ? "Intelligenz." : "Intelligence."}<br/><em>{de ? "In Bewegung." : "In motion."}</em></h2>
      <div className="nc-demo">
        <div className="nc-options" role="group" aria-label={de ? "Ablauf auswählen" : "Choose a workflow"}>
          {scenarios.map(({name},i)=><button type="button" key={name} aria-pressed={i===choice}
            onClick={()=>{choose(i);replay(v=>v+1)}}>{name}</button>)}
        </div>
        <div aria-live="polite" aria-atomic="true">
          <div className="nc-run" key={run}>
            <p>“{selected.message}”</p>
            <ol>{selected.steps.map(([tool,action])=><li key={tool}><span>{tool}</span>{action}</li>)}</ol>
          </div>
        </div>
        <div className="nc-bottom">{de ? "Simulation · Beispieldaten" : "Simulation · Sample data"}<button onClick={()=>replay(v=>v+1)}>{de ? "Erneut" : "Replay"}
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M3 11a9 9 0 1 1 2 7M3 4v7h7"/></svg>
        </button></div>
      </div>
    </div>
  </section>;
}
