"use client";

import { usePathname } from "next/navigation";
import { localize } from "@/lib/i18n";
import s from "./language-switch.module.css";

const languages = { en: "English", de: "Deutsch" };

export default function LanguageSwitch({light=false}: {light?: boolean}) {
  const path = usePathname();
  const en = localize(path, "en");
  const de = localize(path, "de");
  if (en === de) return null;
  const active = path === de ? "de" : "en";
  return (
    <span className={s.switch} data-light={light} role="group"
      aria-label={active === "en" ? "Language" : "Sprache"}>
      {(["en", "de"] as const).map(lang => lang === active
        ? <span key={lang} lang={lang} aria-current="true" aria-label={languages[lang]}>{lang.toUpperCase()}</span>
        : <a key={lang} href={lang === "en" ? en : de} hrefLang={lang} lang={lang}
            title={languages[lang]} aria-label={languages[lang]}
            onClick={event => {
              // Keep a configured service brief and the current section. The
              // plain HTML link also works before JavaScript is available.
              event.currentTarget.href = (lang === "en" ? en : de) + location.search + location.hash;
            }}>{lang.toUpperCase()}</a>)}
    </span>
  );
}
