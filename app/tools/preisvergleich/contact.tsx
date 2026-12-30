"use client";

import { localize, type Lang } from "@/lib/i18n";
import { getTools, type Tool } from "../_kit/catalog";
import { useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowUpRight } from "@/components/icons";
import { measure } from "./measure";
import s from "./preis.module.css";

export default function Contact({tool = "preischeck",lang="de"}:{tool?: Tool;lang?: Lang}) {
  const en = lang==="en";
  const started = useRef(false);
  const sending = useRef(false);
  const topic = getTools(lang)[tool].name;
  const [status, set] = useState<"idle" | "sending" | "sent" | "error">("idle");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (sending.current) return;
    const fields = new FormData(form);
    const get = (key: string) => String(fields.get(key) ?? "").trim();
    if (!get("name") || !get("message")) { set("error"); return; }
    sending.current = true;
    set("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: get("name"), email: get("email"), message: get("message"), topic: topic + (en ? " · 20-row review · EN" : " · 20-Zeilen-Check · DE") }),
        signal: AbortSignal.timeout(20000),
      });
      if (!response.ok || !(await response.json()).ok) throw new Error();
      measure(tool, "anfrage");
      form.reset();
      set("sent");
    } catch { set("error"); } finally { sending.current = false; }
  }

  return <form className={s.form} onSubmit={submit} onInput={() => {
    if (!started.current) {
      started.current = true;
      measure(tool, "kontakt");
    }
  }}>
    {status === "sent" ? <p role="status">{en
      ? "Thank you. We’ll email you to confirm which columns we need for your free review. Please wait for our reply before sending a file."
      : "Vielen Dank! Wir melden uns per E-Mail und klären, welche Spalten wir für Ihre kostenlose Prüfung benötigen. Bitte senden Sie noch keine Datei."}</p> : <>
      <div className={s.offer}><strong>{en ? "Free 20-row review" : "Kostenloser 20-Zeilen-Check"}</strong>
        <p>{en
          ? "We’ll review up to 20 anonymised product rows once for free and email you a specific recommendation. For now, just describe the issue. We’ll explain how to share your sample securely when we reply."
          : "Wir prüfen einmalig bis zu 20 anonymisierte Produktzeilen und geben Ihnen per E-Mail eine konkrete Empfehlung. Senden Sie jetzt nur Ihre Anfrage. Wie Sie die Stichprobe sicher bereitstellen, klären wir im Anschluss."}</p></div>
      <label>Name<input name="name" autoComplete="name" required maxLength={200} pattern=".*\S.*"/></label>
      <label>{en ? "Email" : "E-Mail"}<input type="email" name="email" autoComplete="email" required maxLength={320} pattern=".+@.+\..+"/></label>
      <label>{en ? "What should we check?" : "Was sollen wir prüfen?"}<textarea placeholder={en ? "For example, JTL, 2,000 items, weekly price updates …" : "Z. B. JTL, 2.000 Artikel, wöchentliche Preisänderungen …"} name="message" rows={3} maxLength={5000} required/></label>
      <p>{en
        ? "Please keep customer data and login details out of your message. This form does not send files or results. We use your details to respond to your enquiry."
        : "Bitte keine Kunden- oder Zugangsdaten eintragen. Das Formular sendet keine Dateien oder Ergebnisse mit. Ihre Angaben verwenden wir zur Bearbeitung der Anfrage."} <Link href={localize("/datenschutz",lang)}>{en ? "Privacy policy" : "Datenschutz"}</Link></p>
      {status === "error" && <p role="alert">{en ? "We couldn’t send your request. Check the form or email us at" : "Anfrage nicht gesendet. Bitte prüfen Sie Ihre Angaben oder schreiben Sie uns an"} <a href="mailto:hello@nexlytic.de">hello@nexlytic.de</a>.</p>}
      <button className={s.primary} type="submit" disabled={status === "sending"}>
        {status === "sending" ? (en ? "Sending …" : "Wird gesendet …") : (en ? "Request a free review" : "Kostenlosen Check anfragen")} <ArrowUpRight/>
      </button>
    </>}
  </form>;
}
