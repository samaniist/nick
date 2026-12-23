"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { ArrowUpRight } from "@/components/icons";
import s from "./gallery.module.css";

const work = [
  ["onelogy", "Onelogy", "Skincare", "A tablet-to-serum ritual, explained through product photography and motion.", "#bfcfdf"],
  ["mag", "MAG Rénovation", "Renovation · Concept", "A Bordeaux renovation concept that lets visitors explore the same room before and after.", "#f5ac68"],
  ["ali", "Fahrschule Ali", "Driving school", "A scroll-controlled Lexus drive introduces a Munich driving school in German and Persian.", "#8fcfff"],
  ["samaniist", "Samaniist", "Personal brand", "A portrait of Saman Pouryaghma told through a sequence of photographs and first-person stories.", "#d4d7e1"],
  ["niksupports", "Nik Supports", "Disability support", "A calm introduction to support services, with a clear path to a first conversation.", "#82c8be"],
];

export const projectCount = work.length;

export default function Gallery({current,still=false}:{current:number;still?:boolean}) {
  const [selection,setSelection] = useState<{index:number;at:number}|null>(null);
  const live = current >= 0;
  const active = selection?.at === current ? selection.index : Math.max(0,current);
  const [id,name,category,copy,color] = work[active];
  function select(index:number) { setSelection({index,at:current}); }
  return <section className={s.gallery} aria-label="Selected work" inert={!live}
    data-still={still} data-active={live} style={{"--tint":color} as React.CSSProperties}
    onPointerMove={e=>{
      if(still || e.pointerType !== "mouse") return;
      e.currentTarget.style.setProperty("--tilt", (e.clientX / innerWidth - .5)*7 + "deg");
    }}>
    <div className={s.intro}>
      <h2><i/>04 / Selected work</h2>
      <p>Designed with intent.<br/><em>Built to be remembered.</em></p>
    </div>
    <div className={s.list} onPointerLeave={e=>{if(e.pointerType==="mouse") setSelection(null)}}>
      {work.map(([slug,title],i)=><button type="button" key={slug} aria-pressed={i===active}
        onPointerEnter={e=>{if(e.pointerType==="mouse") select(i)}}
        onClick={()=>select(i)} onFocus={()=>select(i)}>
        <small>0{i+1}</small>{title}
      </button>)}
    </div>
    <div className={s.showcase} data-hover={selection?.at===current}>
      <div className={s.stack} key={id}>
        <div className={s.monitor}>
          <div className={s.scroll}>
            <Image src={"/media/atelier/"+id+".webp"} alt={name+" desktop homepage"} width={1440} height={900} unoptimized/>
            <Image src={"/media/atelier/"+id+"-next.webp"} alt="" width={1440} height={900} unoptimized/>
          </div>
        </div>
        <div className={s.phone}><Image src={"/media/atelier/"+id+"-phone.webp"} width={450} height={974} alt={name+" mobile homepage"} unoptimized/></div>
      </div>
    </div>
    <div className={s.legend}>
      <small>0{active+1} / {String(projectCount).padStart(2,"0")} &nbsp; — &nbsp; {category}</small>
      <p>{copy}</p>
    </div>
    <Link prefetch={false} href="/case-studies" className={s.all}>View all work <ArrowUpRight/></Link>
  </section>
}
