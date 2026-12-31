"use client";

import { localize, type Lang } from "@/lib/i18n";

import Link from "next/link";
import { useState } from "react";
import ReactiveTitle from "../reactive-title";
import { ArrowUpRight } from "../icons";
import s from "./studio-intro.module.css";

const studio = ["We design.", "We engineer.", "We grow."];
const partner = ["Your brand.", "Our studio.", "One team."];

export default function StudioIntro({ lang="en" }: {lang?: Lang}) {
  const de = lang === "de";
  const [agency, setAgency] = useState(false);
  const lines = de
    ? agency ? ["Ihre Marke.", "Unser Studio.", "Ein Team."] : ["Wir gestalten.", "Wir entwickeln.", "Wir wachsen."]
    : agency ? partner : studio;
  return (
    <div className={s.intro} data-agency={agency}>
      <p className={s.location}>{de ? "München" : "Munich"} <i /> {de ? "Weltweit" : "Worldwide"}</p>
      <div aria-live="polite" aria-atomic="true">
        <ReactiveTitle
          key={String(agency)}
          className={s.title}
          lines={lines.map((text, i) => ({text, accent: i === 2}))}
        />
        <p className={s.description} key={agency ? "agency" : "studio"}>
          {de ? (agency
            ? "Wir gestalten, entwickeln und betreuen Kampagnen unter Ihrem Namen. Sie bleiben Ansprechpartner für Ihre Kunden."
            : <>Digitalagentur in München für <Link href="/de/services/web-design" prefetch={false}>Webdesign</Link>, <Link href="/de/services/seo" prefetch={false}>SEO</Link> und <Link href="/de/services/marketing-growth" prefetch={false}>Online-Marketing</Link>. Wir betreuen <Link href="/de/services/e-commerce" prefetch={false}>Onlineshops</Link>, <Link href="/de/services/shopify" prefetch={false}>Shopify-Shops</Link> und <Link href="/de/services/amazon" prefetch={false}>Amazon-Händler</Link>.</>)
            : agency
            ? "White-label design, development and campaigns. You lead the client relationship."
            : <>A digital agency in Munich for <Link href="/services/web-design" prefetch={false}>web design</Link>, <Link href="/services/seo" prefetch={false}>SEO</Link> and <Link href="/services/marketing-growth" prefetch={false}>online marketing</Link>. We help brands sell through <Link href="/services/e-commerce" prefetch={false}>online shops</Link>, <Link href="/services/shopify" prefetch={false}>Shopify</Link> and <Link href="/services/amazon" prefetch={false}>Amazon</Link>.</>}
        </p>
      </div>
      <div className={s.actions}>
        <Link href={localize(agency ? "/services/white-label" : "/contact",lang)}>
          {de ? (agency ? "White Label" : "Projekt starten") : agency ? "Explore white-label" : "Start a project"} <ArrowUpRight />
        </Link>
        <button type="button" onClick={() => setAgency(!agency)}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <path d="M3 7h17l-5-5M21 17H4l5 5"/>
          </svg>
          {de ? (agency ? "Für Marken" : "Für Agenturen") : agency ? "For brands" : "I’m an agency"}
        </button>
      </div>
    </div>
  );
}
