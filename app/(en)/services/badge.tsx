"use client";
import { useState } from "react";
import type { Lang } from "@/lib/i18n";
import s from "./catalog.module.css";

export default function Badge({lang}: {lang: Lang}) {
  const de = lang === "de";
  const [name,setName] = useState("");
  return <div className={s.badge}>
    <div className={s.plate} aria-hidden="true">
      <small>{de ? "STUDIOPARTNER" : "STUDIO PARTNER"} &nbsp; / &nbsp; MUC</small>
      <b style={{fontSize:`${Math.min(11,135/(name.trim().length || 14))}cqw`}}>{name.trim() || (de ? "Ihre Marke" : "Your brand")}</b>
      <small>DESIGN &nbsp; + &nbsp; {de ? "ENTWICKLUNG" : "DEVELOPMENT"}</small>
    </div>
    <label>{de ? "Wie wirkt Ihr Name auf dem Schild?" : "Try your name on the plate"}
      <input maxLength={24} value={name} placeholder={de ? "Name Ihrer Agentur" : "Agency name"} onChange={e=>setName(e.target.value)}/>
    </label>
  </div>
}
