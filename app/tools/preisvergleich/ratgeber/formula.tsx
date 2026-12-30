"use client";

import { useState } from "react";
import s from "./guide.module.css";

export default function Formula({ value }: { value: string }) {
  const [label, setLabel] = useState("Formel kopieren");
  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setLabel("Kopiert");
    } catch { setLabel("Bitte markieren und kopieren"); }
  }
  return <div className={s.formula}>
    <code translate="no">{value}</code>
    {value.startsWith("=") && <button type="button" aria-live="polite" onClick={copy}>{label}</button>}
  </div>;
}
