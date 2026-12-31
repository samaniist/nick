"use client";
import {useEffect, useRef, useState} from "react";
import type {Lang} from "@/lib/i18n";
import s from "./store.module.css";
import type {Specialty} from "./specialties/catalog";
import {icons} from "./specialties/silhouettes";
import type {mountScene} from "./scene";

// Keep a vector version in the initial document. It also covers browsers
// without WebGL2 and GPU context loss. All three views work without the GPU.
function Still({view,specialty}:{view:number;specialty?:Specialty}){
  return <svg className={s.still} viewBox="0 0 620 580" aria-hidden="true">
    <defs>
      <linearGradient id="glass" x2=".95" y2=".48">
        <stop stopColor="#0d482c"/><stop offset=".23" stopColor="#7dffc2"/><stop offset=".39" stopColor="#19bb70"/><stop offset=".85" stopColor="#06482c"/><stop offset="1" stopColor="#3ce196"/>
      </linearGradient>
      <linearGradient id="metal" x2=".84" y2=".56"><stop stopColor="white"/><stop offset=".29" stopColor="#52786a"/><stop offset=".5" stopColor="#e9fff7"/><stop offset=".88" stopColor="#486959"/><stop offset="1" stopColor="#d7fcec"/></linearGradient>
      <linearGradient id="plate"><stop stopColor="#001c14"/><stop offset=".4" stopColor="#295747"/><stop offset=".6" stopColor="#0b392c"/><stop offset="1" stopColor="#030a08"/></linearGradient>
    </defs>
    {[74,37,0].map((y,i)=><g key={y} transform={`translate(0 ${y})`} strokeWidth="1.5">
      <path d="M56 406Q45 411 56 422L327 495Q347 498 363 494L563 411Q572 406 564 397L323 337Z" fill="#162621" stroke="#62fca6"/>
      <path d="M56 391L276 327Q295 322 309 326L564 379Q580 386 564 394L358 475Q339 481 320 475L56 405Q41 397 56 391Z" fill="url(#plate)" stroke="url(#metal)"/>
      {i===2&&<ellipse cx="314" cy="396" rx="150" ry="48" stroke="#59ffae" fill="#041d15"/>}</g>)}
    {specialty?<g transform="translate(145 48) rotate(-7 167 167) scale(1.38)" fillRule="evenodd">
      <path d={icons[specialty]} transform="translate(10 5)" fill="url(#metal)" />
      <path d={icons[specialty]} fill="url(#glass)" stroke="#d7ffe9" strokeWidth="2" strokeLinejoin="round"/>
    </g>:view===0?<g transform="rotate(-6 310 235)" strokeLinejoin="round">
      <path d="M241 150Q239 17 316 33Q382 45 379 167" fill="none" stroke="url(#metal)" strokeWidth="15"/>
      <path d="M166 135L383 161L444 135L237 110Z" fill="#081e15" stroke="#bafbd5" strokeWidth="3"/>
      <path d="M383 161L444 135L481 365L392 411Z" fill="url(#plate)" stroke="#77efa7" strokeWidth="3"/>
      <path d="M165 135L383 161L392 411L129 369Z" fill="url(#glass)" stroke="#acf9cd" strokeWidth="4"/>
      <path d="M221 171Q218 30 277 43Q345 57 330 185" fill="none" stroke="url(#metal)" strokeWidth="16"/>
      <path d="M321 216C281 177 205 189 208 245C209 288 282 291 263 313Q249 328 204 294L191 333C238 378 314 363 311 310C310 267 234 260 254 234Q269 226 307 252Z" fill="#effff6" stroke="#b9ecd1" strokeWidth="4"/>
    </g>:view===1?<g transform="rotate(-9 310 258)"><rect x="224" y="156" width="172" height="239" rx="38" fill="url(#glass)"/><rect x="266" y="75" width="88" height="96" rx="9" fill="url(#metal)"/><ellipse cx="310" cy="69" rx="28" ry="38" fill="url(#plate)"/><text x="310" y="316" textAnchor="middle" fill="white" fontSize="129" fontWeight="bold" fontStyle="italic">S</text></g>:<g transform="rotate(-12 312 226)"><rect x="112" y="120" width="395" height="241" rx="26" fill="url(#glass)" stroke="#adfbc7"/><rect x="149" y="188" width="64" height="48" rx="7" fill="url(#metal)"/><circle cx="430" cy="310" r="72" fill="#0c251d" stroke="#52f4ad"/><path d="M391 308L421 335L464 289" fill="none" stroke="#adffc7" strokeWidth="12"/></g>}
  </svg>;
}

export default function ObjectViewer({lang,specialty}:{lang:Lang;specialty?:Specialty}){
  const de=lang==="de";
  const canvas=useRef<HTMLCanvasElement>(null);
  const scene=useRef<ReturnType<typeof mountScene>|null>(null);
  const current=useRef(0);
  const [active,setActive]=useState(0);
  const [ready,setReady]=useState(false);
  const [paused,setPaused]=useState(false);
  const pauseState=useRef(false);
  useEffect(()=>{
    const surface=canvas.current!;
    const reduced=window.matchMedia("(prefers-reduced-motion: reduce)");
    let stopped=false;
    const load=async()=>{
      try{
        const {mountScene}=await import("./scene");
        if(stopped)return;
        scene.current=mountScene(surface,reduced,current.current,()=>setReady(true),specialty);
        scene.current.pause(pauseState.current);
      }catch{if(!stopped)setReady(false);}
    };
    const lost=(e:Event)=>{e.preventDefault();scene.current?.dispose();scene.current=null;setReady(false);};
    surface.addEventListener("webglcontextlost",lost);
    surface.addEventListener("webglcontextrestored",load);
    void load();
    return ()=>{stopped=true;surface.removeEventListener("webglcontextlost",lost);surface.removeEventListener("webglcontextrestored",load);scene.current?.dispose();};
  },[specialty]);
  const labels=specialty
    ?(de?["Schräg","Frontal","Seite"]:["Angle","Front","Side"])
    :(de?["Shop","Produkt","Checkout"]:["Storefront","Product","Checkout"]);
  return <div className={s.visual}>
    <div className={s.stage}>
      {!ready&&<Still view={active} specialty={specialty}/>}
      <canvas ref={canvas} aria-hidden="true" className={s.canvas} data-ready={ready}/>
    </div>
    <div className={s.sceneOptions} style={specialty&&!ready?{visibility:"hidden"}:undefined} role="group" aria-label={de?"3D-Ansicht wechseln":"Choose a 3D view"}>
      {labels.map((label,i)=>
        <button key={i} type="button" aria-pressed={i===active} onClick={()=>{current.current=i;setActive(i);scene.current?.select(i);}}><i/>{label}</button>)}
      {ready&&<button type="button" className={s.pause}
        aria-label={paused?(de?"Animation abspielen":"Play animation"):(de?"Animation anhalten":"Pause animation")}
        onClick={()=>{pauseState.current=!paused;scene.current?.pause(!paused);setPaused(!paused);}}>
        <svg aria-hidden="true" width="13" height="13" viewBox="0 0 16 16" fill="currentColor">
          <path d={paused?"M4 2L14 8L4 14Z":"M3 2H6V14H3ZM10 2H13V14H10Z"}/>
        </svg>
      </button>}
    </div>
  </div>;
}
