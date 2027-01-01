"use client";
import {useEffect,useRef,useState} from "react";
import {ArrowUpRight} from "@/components/icons";
import {describe,type Focus} from "./offers";
import s from "./journey.module.css";

export function DecisionBar(props:Focus) {
  const {item,label,jump,de,isShop}=describe(props);
  const [shown,setShown]=useState(false);
  const bar=useRef<HTMLElement>(null);
  useEffect(()=>{
    const gallery=document.getElementById("work");
    const contact=document.getElementById("contact");
    const fees=document.getElementById("pricing");
    if(!gallery||!contact||!fees)return;
    let frame=0;
    function evaluate(){
      frame=0;
      const price=fees!.getBoundingClientRect();
      const pane=window.innerHeight;
      const nearPrice=price.top < pane-24 && price.bottom>0;
      const nearEnd=contact!.getBoundingClientRect().top<pane+10;
      const pastGallery=gallery!.getBoundingClientRect().bottom<pane-112;
      const focused=document.activeElement;
      const obscuresFocus=focused && focused!==document.body && !bar.current?.contains(focused) &&
        focused.matches("input,textarea,select,button,:focus-visible") &&
        focused.getBoundingClientRect().bottom>pane-96;
      setShown(pastGallery&&!nearEnd&&!nearPrice&&!obscuresFocus);
    }
    function check(){if(!frame)frame=requestAnimationFrame(evaluate)}
    check();
    window.addEventListener("scroll",check,{passive:true});
    window.addEventListener("resize",check);
    document.addEventListener("focusin",check);
    document.addEventListener("focusout",check);
    return ()=>{
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll",check);
      window.removeEventListener("resize",check);
      document.removeEventListener("focusin",check);
      document.removeEventListener("focusout",check);
    }
  },[props.slug,props.brand]);
  return <nav ref={bar} className={s.dock} data-brand={props.brand} data-shown={shown} inert={!shown}
    aria-label={de?"Preise und Kontakt":"Pricing and contact"}>
    <a className={s.dockOffer} href={"#"+item.target}>
      <span>{item[props.lang]}</span>
      <b>{label} <small>{de?"netto":"net"}</small></b>
    </a>
    <a href={jump==="#"+item.target?"#contact":jump} className={s.dockAction}>
      {jump==="#"+item.target ? (de?"Saman fragen":"Ask Saman") : (isShop&&props.slug==="agency" ? (de?"Shop-Check":"Free review") : (de?"Anfragen":"Get a quote"))}
      <ArrowUpRight/>
    </a>
  </nav>;
}
