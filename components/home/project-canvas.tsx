"use client";

import { localize, type Lang } from "@/lib/i18n";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState, type PointerEvent } from "react";
import { webProjects, germanTag } from "../case-studies/case-study-data";
import { ArrowRight, ArrowUpRight } from "../icons";
import "./project-canvas.css";
import type { ReactNode, CSSProperties } from "react";

const projects = [...webProjects.slice(1), webProjects[0]];
const indexOfTile = (x: number, y: number) =>
  ((x + 3 * y) % projects.length + projects.length) % projects.length;
const offsets = [-2, -1, 0, 1, 2];

const route = [[0,0],[1,0],[1,1],[0,1]];
const hues = ["#dabb72","#8fcfff","#b77aff","#68b5ff","#ff8b4b","#6af8ca","#63d1e8","#ffb483","#d3ff83","#8eaefa"];
const longShots = new Set(["atlantis","veenendaal","haveneiland","onelogy","sepehr"]);

export default function ProjectCanvas({layers,stop=0,lang="en"}: {layers?: ReactNode; stop?:number;lang?:Lang} = {}) {
  const de = lang === "de";
  const [offset,setOffset] = useState({x:0, y:0});
  if (stop < 0 && (offset.x || offset.y)) setOffset({x:0,y:0});
  const [colStart,rowStart] = route[Math.max(0,stop)];
  const center = {x:offset.x+colStart,y:offset.y+rowStart};
  const active = indexOfTile(center.x, center.y);
  const project = projects[active];
  const plane = useRef<HTMLDivElement>(null);
  const drag = useRef<{id:number; x:number; y:number; dx:number; dy:number; width:number; height:number; vx:number; vy:number; time:number} | null>(null);
  const move = (x:number,y:number) => setOffset(c=>({x:c.x+x,y:c.y+y}));

  function start(e:PointerEvent<HTMLDivElement>) {
    if (!e.isPrimary || e.button !== 0 || !plane.current) return;
    const rect = plane.current.getBoundingClientRect();
    drag.current = {id:e.pointerId,x:e.clientX,y:e.clientY,dx:0,dy:0,width:rect.width,height:rect.height,vx:0,vy:0,time:e.timeStamp};
    e.currentTarget.setPointerCapture(e.pointerId);
    e.currentTarget.dataset.dragging="true";
  }

  function pan(e:PointerEvent<HTMLDivElement>) {
    const d = drag.current;
    if (!d) {
      if(e.pointerType==="mouse"){
        const rect=e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--px",String((e.clientX-rect.left)/rect.width-.5));
        e.currentTarget.style.setProperty("--py",String((e.clientY-rect.top)/rect.height-.5));
      }
      return;
    }
    if (d.id !== e.pointerId || !plane.current) return;
    const dx = (e.clientX-d.x)/d.width;
    const dy = e.pointerType==="touch" ? 0 : (e.clientY-d.y)/d.height;
    const dt=Math.max(8,e.timeStamp-d.time);
    d.vx=.45*d.vx+.55*(dx-d.dx)/dt;
    d.vy=.45*d.vy+.55*(dy-d.dy)/dt;
    d.time=e.timeStamp;
    d.dx=dx; d.dy=dy;
    plane.current.style.translate = `${Math.tanh(dx)*100}% ${Math.tanh(dy)*100}%`;
  }

  function end(e:PointerEvent<HTMLDivElement>) {
    const d = drag.current;
    if (!d || d.id !== e.pointerId || !plane.current) return;
    drag.current=null;
    delete e.currentTarget.dataset.dragging;
    plane.current.style.translate="0 0";
    if (e.type !== "pointerup" || Math.hypot(d.dx*d.width,d.dy*d.height)<8) return;
    const coast = e.timeStamp-d.time < 80 ? 125 : 0;
    const snap = (value:number,v:number) => Math.abs(value)>.06 && Math.abs(value+v*coast)>.19 ? -Math.sign(value) : 0;
    move(snap(d.dx,d.vx),snap(d.dy,d.vy));
  }

  return <section id="selected-work" className="canvas-stage"><div className="project-canvas" style={{"--tint":hues[active]} as CSSProperties} tabIndex={0} role="region" aria-labelledby="selected-work-title"
    onKeyDown={e=>{
      const delta:Record<string,[number,number]>={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]};
      if (delta[e.key]) {e.preventDefault();move(...delta[e.key]);}
    }}>
    <div className="pc-field" onPointerDown={start} onPointerMove={pan} onPointerUp={end}
      onPointerLeave={e=>{
        e.currentTarget.style.removeProperty("--px");
        e.currentTarget.style.removeProperty("--py");
      }} onLostPointerCapture={end} onPointerCancel={end}>
      <div className="pc-light"/>
      <div className="pc-name" aria-hidden="true"><span key={active} style={{fontSize:Math.min(16,144/project.name.length)+"vw"}}>{project.name}</span></div>
      <div className="pc-plane" ref={plane}>
        {layers}
        {offsets.flatMap(y=>offsets.map(x=>{
          const col=center.x+x, row=center.y+y;
          const item=projects[indexOfTile(col,row)];
          const selected=!x && !y;
          const file=item.preview==="corridor"?"corridor-selected-scroll":item.preview+"-home";
          return <div key={col+":"+row} data-tile="" data-x={x} data-y={y} data-current={selected}
            className="pc-tile" style={{"--end":item.preview==="haveneiland"?"50%":item.preview==="onelogy"?"62%":"100%","--depth":Math.min(2,Math.abs(x)+Math.abs(y)),transform:`translate(${x*100}%,${y*100}%)`} as CSSProperties}>
            <div className="pc-shot">
            <Image src={item.preview==="ali"?"/media/atelier/ali.webp":`/case-studies/${file}.png`} alt="" width={900} height={540}
              sizes="(max-width:767px) 85vw, 46vw" draggable={false}/>
            {longShots.has(item.preview) && <Image className="pc-long" src={`/case-studies/${item.preview}-scroll.png`} alt="" width={900} height={1800} sizes="(max-width:767px) 85vw, 46vw" draggable={false}/>}
            </div>
          </div>
        }))}
      </div>
    </div>
    <header>
      <div><p>{de ? "05 / Referenzen" : "05 / Selected work"}</p><h2 id="selected-work-title">{de ? "Unsere Arbeit" : "Infinite canvas"}<span>.</span></h2></div>
      <Link href={localize("/case-studies",lang)}>{de ? "Alle Projekte" : "View all work"} <ArrowUpRight/></Link>
    </header>
    <div className="pc-info">
      <div aria-live="polite">
        <p>{String(active+1).padStart(2,"0")} / {String(projects.length).padStart(2,"0")} &nbsp; · &nbsp; {de ? germanTag(project.services.at(-1) ?? "") : project.services.at(-1)}</p>
        <h3 key={active}>{project.name}</h3>
      </div>
      <div className="pc-controls">
        <span>{de ? "Zum Erkunden ziehen" : "Drag to explore"}</span>
        <button aria-label={de ? "Vorheriges Projekt" : "Previous project"} onClick={()=>move(-1,0)}><ArrowRight/></button>
        <button aria-label={de ? "Nächstes Projekt" : "Next project"} onClick={()=>move(1,0)}><ArrowRight/></button>
      </div>
    </div>
  </div></section>;
}
