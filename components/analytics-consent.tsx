"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { installMeasurement, isPublicPage, measurePage, readConsent, setConsent } from "@/lib/measurement";
import type { Lang } from "@/lib/i18n";
import s from "./analytics-consent.module.css";

const openEvent = "nx-open-consent";

function subscribe(refresh: () => void) {
  window.addEventListener("nx-consent-change", refresh);
  window.addEventListener("storage", refresh);
  window.addEventListener("pageshow", refresh);
  return () => {
    window.removeEventListener("nx-consent-change", refresh);
    window.removeEventListener("storage", refresh);
    window.removeEventListener("pageshow", refresh);
  };
}

function SettingsIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor"
      strokeWidth="1.45" strokeLinecap="round" width="18" height="18">
      <path d="M2 6h3m5 0h8M2 14h8m5 0h3" />
      <circle cx="7.5" cy="6" r="2.5" /><circle cx="12.5" cy="14" r="2.5" />
    </svg>
  );
}

export function CookieSettings({ lang }: { lang: Lang }) {
  return <button type="button" className={s.settings} aria-haspopup="dialog"
    onClick={event => window.dispatchEvent(new CustomEvent(openEvent, { detail: event.currentTarget }))}>
    <SettingsIcon />{lang === "de" ? "Cookie-Einstellungen" : "Cookie settings"}
  </button>;
}

export default function AnalyticsConsent({ lang }: { lang: Lang }) {
  const path = usePathname();
  const privacy = lang === "de" ? "/datenschutz" : "/en/privacy";
  const legal = path === privacy || path === "/impressum" || path === "/en/legal-notice";
  const enabled = isPublicPage(path);

  useEffect(() => {
    if (enabled) return installMeasurement();
  }, [enabled]);

  useEffect(() => {
    if (enabled) measurePage();
  }, [enabled, path]);

  // Keep the privacy controls available even when measurement excludes legal pages.
  if (!enabled && !legal) return null;
  return <ConsentPanel lang={lang} privacy={privacy} prompt={!legal} />;
}

function ConsentPanel({ lang, privacy, prompt }: { lang: Lang; privacy: string; prompt: boolean }) {
  const de = lang === "de";
  const consent = useSyncExternalStore(subscribe, readConsent, () => undefined);
  const title = useRef<HTMLHeadingElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const [editing, setEditing] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const show = editing || (prompt && consent === null && !dismissed);

  useEffect(() => {
    function open(event: Event) {
      const button = (event as CustomEvent).detail;
      if (!(button instanceof HTMLButtonElement)) return;
      opener.current = button;
      setEditing(true);
      title.current?.focus({ preventScroll: true });
    }
    window.addEventListener(openEvent, open);
    return () => window.removeEventListener(openEvent, open);
  }, []);

  useEffect(() => {
    if (editing) title.current?.focus({ preventScroll: true });
  }, [editing]);

  function close() {
    setEditing(false);
    setDismissed(true);
    opener.current?.focus({ preventScroll: true });
    opener.current = null;
  }

  function choose(choice: "granted" | "denied") {
    setConsent(choice);
    close();
  }

  return <>
    <div className={s.end}><CookieSettings lang={lang} /></div>
    {show && (
      <dialog open className={s.panel} aria-labelledby="nx-consent-title" aria-describedby="nx-consent-info"
        onKeyDown={event => { if (event.key === "Escape") close(); }}>
        <div className={s.top}>
          <h2 id="nx-consent-title" ref={title} tabIndex={-1}>
            {de ? "Cookies auf Nexlytic" : "Cookies on Nexlytic"}
          </h2>
          <button type="button" className={s.close} onClick={close}
            aria-label={de ? "Ohne Änderung schließen" : "Close without changes"}>
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
              <path d="m4 4 10 10M4 14 14 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
            </svg>
          </button>
        </div>
        <p id="nx-consent-info">
          {de
            ? "Mit Ihrer Zustimmung nutzen wir Google Analytics, Tag Manager und Cookies. So sehen wir, welche Seiten und Kampagnen zu Anfragen und Käufen führen. Die Herkunft speichern wir dann auch im CRM. Sie können Ihre Wahl am Seitenende ändern."
            : "With your permission, we use Google Analytics, Tag Manager and cookies to see which pages and campaigns lead to enquiries and sales. We also record the source in our CRM. Change your choice at the bottom of any page."}
          {" "}<a href={privacy + "#cookies"} onClick={close}>{de ? "Datenschutz" : "Privacy notice"}</a>
        </p>
        {consent && <p className={s.current}>
          {consent === "granted" ? (de ? "Statistik aktiv" : "Analytics on") : (de ? "Statistik aus" : "Analytics off")}
        </p>}
        <div className={s.actions}>
          <button type="button" onClick={() => choose("denied")}>
            {de ? "Nur notwendige" : "Necessary only"}
          </button>
          <button type="button" onClick={() => choose("granted")}>
            {de ? "Statistik erlauben" : "Allow analytics"}
          </button>
        </div>
      </dialog>
    )}
  </>;
}
