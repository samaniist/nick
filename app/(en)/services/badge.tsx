"use client";
import { useState } from "react";
import s from "./catalog.module.css";

export default function Badge(){
  const [name,setName] = useState("");
  return <div className={s.badge}>
    <div className={s.plate} aria-hidden="true">
      <small>STUDIO PARTNER &nbsp; / &nbsp; MUC</small>
      <b style={{fontSize:`${Math.min(11,135/(name.trim().length || 14))}cqw`}}>{name.trim() || "Your brand"}</b>
      <small>DESIGN &nbsp; + &nbsp; DEVELOPMENT</small>
    </div>
    <label>Try your name on the plate
      <input maxLength={24} value={name} placeholder="Agency name" onChange={e=>setName(e.target.value)}/>
    </label>
  </div>
}
