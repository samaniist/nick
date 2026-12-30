"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowUpRight } from "@/components/icons";
import { measure } from "./measure";
import s from "./preis.module.css";

export default function Contact({topic = "Preischeck"}:{topic?: string}) {
  const [status, set] = useState<"idle" | "sending" | "sent" | "error">("idle");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (status === "sending") return;
    const fields = new FormData(form);
    const get = (key: string) => String(fields.get(key) ?? "").trim();
    if (!get("name") || !get("message")) { set("error"); return; }
    set("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: get("name"), email: get("email"), message: get("message"), topic: topic + " · DE" }),
        signal: AbortSignal.timeout(20000),
      });
      if (!response.ok || !(await response.json()).ok) throw new Error();
      if (topic === "Preischeck") measure("anfrage");
      form.reset();
      set("sent");
    } catch { set("error"); }
  }

  return <form className={s.form} onSubmit={submit}>
    {status === "sent" ? <p role="status">Vielen Dank für Ihre Anfrage. Wir melden uns per E-Mail bei Ihnen.</p> : <>
      <label>Name<input name="name" autoComplete="name" required maxLength={200} pattern=".*\S.*"/></label>
      <label>E-Mail<input type="email" name="email" autoComplete="email" required maxLength={320} pattern=".+@.+\..+"/></label>
      <label>Was möchten Sie automatisieren?<textarea placeholder="Shopsystem, Artikelanzahl, Lieferanten …" name="message" rows={3} maxLength={5000} required/></label>
      <p>Wir verwenden Ihre Angaben zur Bearbeitung Ihrer Anfrage. Das Tool sendet keine Dateien oder Ergebnisse mit. <Link href="/datenschutz">Datenschutz</Link></p>
      {status === "error" && <p role="alert">Anfrage nicht gesendet. Bitte prüfen Sie Ihre Angaben oder schreiben Sie uns an <a href="mailto:hello@nexlytic.de">hello@nexlytic.de</a>.</p>}
      <button className={s.primary} type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Wird gesendet …" : "Unverbindlich anfragen"} <ArrowUpRight/>
      </button>
    </>}
  </form>;
}
