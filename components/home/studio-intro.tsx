"use client";

import Link from "next/link";
import { useState } from "react";
import ReactiveTitle from "../reactive-title";
import { ArrowUpRight } from "../icons";
import s from "./studio-intro.module.css";

const studio = ["We design.", "We engineer.", "We grow."];
const partner = ["Your brand.", "Our studio.", "One team."];

export default function StudioIntro() {
  const [agency, setAgency] = useState(false);
  return (
    <div className={s.intro} data-agency={agency}>
      <p className={s.location}>Munich <i /> Worldwide</p>
      <div aria-live="polite" aria-atomic="true">
        <ReactiveTitle
          key={String(agency)}
          className={s.title}
          lines={(agency ? partner : studio).map((text, i) => ({text, accent: i === 2}))}
        />
        <p className={s.description} key={agency ? "agency" : "studio"}>
          {agency
            ? "White-label design, development and campaigns. You lead the client relationship."
            : "A Munich web design studio for interactive websites, branding and digital growth."}
        </p>
      </div>
      <div className={s.actions}>
        <Link href={agency ? "/services/white-label" : "/contact"}>
          {agency ? "Explore white-label" : "Start a project"} <ArrowUpRight />
        </Link>
        <button type="button" onClick={() => setAgency(!agency)}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <path d="M3 7h17l-5-5M21 17H4l5 5"/>
          </svg>
          {agency ? "For brands" : "I’m an agency"}
        </button>
      </div>
    </div>
  );
}
