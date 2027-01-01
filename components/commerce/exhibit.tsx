"use client";
import {useState,type ReactNode} from "react";
import Image from "next/image";
import {ArrowUpRight} from "@/components/icons";
import type {Focus} from "./offers";
import s from "./exhibit.module.css";

const productViews = {
  "product-images":["2","1","3"],
  "listing-optimization":["4","6","7"],
  "catalog-management":["coco6","coco7","coco2"],
  "aplus-content":["2","7","5"],
  "brand-store":["7","3","4"],
  "ppc":["5","3","8"],
  "account-management":["8","4","5"],
  agency:["3","7","2"]
};
const brandViews = {
  agency:["hpr-apply","hpr-pack","hpr-open"],
  "theme-customization":["alpha-open","alpha-pack","alpha-apply"],
  "conversion-optimization":["hpr-open","hpr-pack","hpr-apply"],
  development:["alpha-apply","alpha-pack","alpha-open"],
  maintenance:["hpr-texture","hpr-pack","hpr-apply"],
  "product-import":["alpha-open","alpha-pack","alpha-water"],
  "speed-optimization":["hpr-apply","hpr-pack","hpr-mix"],
  seo:["alpha-texture","alpha-pack","alpha-apply"],
};

export function Exhibit(props: Focus & {children:ReactNode}) {
  const {slug,lang,brand,children}=props;
  const shop = brand==="shopify";
  const de = lang==="de";
  const images=props.brand==="amazon"?productViews[props.slug]:brandViews[props.slug];
  const [work,setWork]=useState(["agency","product-images","listing-optimization","aplus-content","theme-customization","development","conversion-optimization"].includes(slug));
  const resin=slug==="ppc"||slug==="account-management";
  const project=slug==="catalog-management"?"Coco Palm":resin?"Fiberglas Discount":"Onélogy";
  const folder=shop?"shopify":slug==="catalog-management"?"amazon":resin?"fiberglas-amazon":"onelogy-amazon";
  const aplus=slug==="aplus-content";
  const show=de?"Kundenprojekt":"Client work";
  const render=de?"3D-Ansicht":"3D view";
  return <div className={s.wrap} data-brand={brand}>
    <div className={s.canvas} data-gallery={work}>
      {work?<a href="#work" className={s.art} data-aplus={aplus} aria-label={(de?"Zum Projekt · ":"Explore the work · ")+project}>
        <div className={s.deck}>{images.map((file,i)=><div key={file} className={s.panel}>
          <Image unoptimized fill src={shop && i===1 ? "/media/atelier/onelogy-phone.webp" : "/commerce/"+folder+"/"+file+(!shop&&i!==1?"-sm":"")+".webp"}
            alt="" loading="eager" fetchPriority={i===1?"high":"auto"} draggable={false}/>
        </div>)}
        {aplus&&<div className={s.banner}><Image src="/commerce/onelogy-amazon/plus3.webp" unoptimized fill loading="eager" alt="Onélogy · A+ Content"/></div>}
        </div>
        <span className={s.credit}>{project} <span>/</span> {shop?"Shopify":aplus?"A+ Content":de?"Produktgalerie":"Product gallery"} <ArrowUpRight/></span>
      </a>:children}
    </div>
    <div className={s.views} role="group" aria-label={de?"Darstellung":"Visual preview"}>
      <button type="button" aria-pressed={work} onClick={()=>setWork(true)}>
        <svg width="16" height="16" viewBox="0 0 18 18" fill="none" stroke="currentColor" aria-hidden="true"><rect x="2" y="3" width="14" height="12" rx="2"/><path d="m3 13 4-5 3 3 2-2 4 4"/><circle cx="12" cy="6.5" r="1"/></svg>
        {show}
      </button>
      <button type="button" aria-pressed={!work} onClick={()=>setWork(false)}>
        <svg width="16" height="16" viewBox="0 0 18 18" fill="none" stroke="currentColor" aria-hidden="true"><path d="m9 1 7 4v8l-7 4-7-4V5ZM2 5l7 4 7-4M9 9v8"/></svg>
        {render}
      </button>
    </div>
  </div>;
}
