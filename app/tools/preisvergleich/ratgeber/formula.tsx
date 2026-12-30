"use client";

import { useState } from "react";
import type { Lang } from "@/lib/i18n";
import s from "./guide.module.css";

export default function Formula({ value, lang }: { value: string; lang: Lang }) {
  const en = lang === "en";
  const [label, setLabel] = useState(en ? "Copy formula" : "Formel kopieren");
  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setLabel(en ? "Copied" : "Kopiert");
    } catch { setLabel(en ? "Select and copy the formula" : "Bitte markieren und kopieren"); }
  }
  return <div className={s.formula}>
    <code translate="no">{value}</code>
    {value.startsWith("=") && <button type="button" aria-live="polite" onClick={copy}>{label}</button>}
  </div>;
}
