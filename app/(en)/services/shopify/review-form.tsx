"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowUpRight, Check } from "@/components/icons";
import { localize, type Lang } from "@/lib/i18n";
import s from "./review-form.module.css";

import { services } from "./inquiry-types";

type Stage = "ready" | "sending" | "sent" | "error";
type Errors = Partial<Record<"name" | "email" | "store" | "message", string>>;

function isStoreUrl(value: string) {
  try {
    const url = new URL(value.includes("://") ? value : "https://" + value);
    return /^https?:$/.test(url.protocol) && !url.username && !url.password &&
      url.hostname.includes(".") && !/\s/.test(value);
  } catch {
    return false;
  }
}

export default function ReviewForm({ lang, initialTopic = "review" }: { lang: Lang; initialTopic?: typeof services[number][0] }) {
  const de = lang === "de";
  const [service, setService] = useState<string>(initialTopic);
  const [stage, setStage] = useState<Stage>("ready");
  const [errors, setErrors] = useState<Errors>({});
  const selector = useRef<HTMLSelectElement>(null);
  const confirmation = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function applyLink() {
      const hash = window.location.hash;
      const choice = services.find(([slug]) => hash === "#contact-" + slug);
      if (!choice && hash !== "#contact") return;
      setService(choice?.[0] ?? initialTopic);
      setErrors({});
      setStage(current => current === "sent" ? "ready" : current);
      if (choice) {
        document.getElementById("contact")?.scrollIntoView({ block: "start" });
        selector.current?.focus({ preventScroll: true });
      }
    }
    // A repeated link has no hashchange, even if the visitor changed the select.
    function revisit(event: MouseEvent) {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button) return;
      const link = event.target instanceof Element && event.target.closest("a");
      if (link && link.hash && link.href === window.location.href) applyLink();
    }
    applyLink();
    window.addEventListener("hashchange", applyLink);
    document.addEventListener("click", revisit);
    return () => {
      window.removeEventListener("hashchange", applyLink);
      document.removeEventListener("click", revisit);
    };
  }, [initialTopic]);

  useEffect(() => {
    if (stage === "sent") confirmation.current?.focus();
  }, [stage]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (stage === "sending") return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const field = (key: string) => String(data.get(key) || "").trim();
    const name = field("name"), email = field("email"), store = field("store");
    const detail = field("message"), budget = field("budget");
    const next: Errors = {};
    if (!name || name.length > 200) next.name = de ? "Bitte geben Sie Ihren Namen ein." : "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 320)
      next.email = de ? "Bitte prüfen Sie Ihre E-Mail-Adresse." : "Please check your email address.";
    if ((service === "review" || store) && !isStoreUrl(store))
      next.store = de ? "Geben Sie eine öffentliche Shop-Adresse ein." : "Enter a public store URL.";
    if (!detail) next.message = de ? "Was möchten Sie ändern?" : "What would you like to change?";
    setErrors(next);
    const first = Object.keys(next)[0];
    if (first) {
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    const topic = `Shopify · ${selector.current?.selectedOptions[0].text} · ${lang.toUpperCase()}`;
    const message = [detail, store && "Shop · " + store, budget && "Budget · " + budget]
      .filter(Boolean).join("\n\n");
    setStage("sending");
    try {
      const result = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, topic, message }),
      });
      if (!result.ok || !(await result.json()).ok) throw new Error("Delivery failed");
      setStage("sent");
    } catch {
      setStage("error");
    }
  }

  if (stage === "sent") {
    return <div ref={confirmation} className={s.success} tabIndex={-1} role="status">
      <Check />
      <h3>{de ? "Vielen Dank für Ihre Anfrage." : "Thanks for your enquiry."}</h3>
      <p>{de ? "Wir melden uns per E-Mail bei Ihnen." : "We’ll follow up by email."}</p>
      <button type="button" onClick={() => {
        setStage("ready");
        requestAnimationFrame(() => selector.current?.focus());
      }}>{de ? "Neue Anfrage stellen" : "Send another enquiry"}</button>
    </div>;
  }

  const sending = stage === "sending";
  function attributes(key: keyof Errors) {
    return {
      name: key, id: "shop-" + key,
      "aria-invalid": !!errors[key],
      "aria-describedby": errors[key] ? "shop-error-" + key : undefined,
    };
  }
  function error(key: keyof Errors) {
    return errors[key] && <small id={"shop-error-" + key} role="alert">{errors[key]}</small>;
  }

  return <form className={s.form} method="post" onSubmit={submit} noValidate aria-busy={sending}
    aria-label={de ? "Shopify-Anfrage" : "Shopify enquiry"}
    onInput={event => {
      const key = (event.target as HTMLInputElement).name as keyof Errors;
      if (errors[key]) setErrors(prev => ({ ...prev, [key]: undefined }));
      if (stage === "error") setStage("ready");
    }}>
    <fieldset disabled={sending}>
      <div className={s.full}>
        <label htmlFor="shop-service">{de ? "Wobei können wir helfen?" : "How can we help?"}</label>
        <div className={s.select}>
          <select ref={selector} id="shop-service" name="service" value={service}
            onChange={event => { setService(event.target.value); setErrors(prev => ({ ...prev, store: undefined })); }}>
            {services.map(([slug, en, german]) => <option key={slug} value={slug}>{de ? german : en}</option>)}
          </select>
        </div>
      </div>
      <div>
        <label htmlFor="shop-name">Name</label>
        <input {...attributes("name")} required autoComplete="name" maxLength={200}
          placeholder={de ? "Ihr Name" : "Your name"} />
        {error("name")}
      </div>
      <div>
        <label htmlFor="shop-email">{de ? "E-Mail" : "Email"}</label>
        <input {...attributes("email")} required type="email" autoComplete="email" maxLength={320}
          placeholder={de ? "name@firma.de" : "name@company.com"} />
        {error("email")}
      </div>
      <div>
        <label htmlFor="shop-store">{de ? "Shop-URL" : "Store URL"} {service !== "review" && <span>(optional)</span>}</label>
        <input {...attributes("store")} required={service === "review"} inputMode="url" autoCapitalize="none" spellCheck={false}
          placeholder={de ? "meinshop.de" : "yourstore.com"} maxLength={700} />
        {error("store")}
      </div>
      <div>
        <label htmlFor="shop-budget">Budget <span>(optional)</span></label>
        <input id="shop-budget" name="budget" maxLength={80}
          placeholder={de ? "Betrag oder Spanne" : "Amount or range"} />
      </div>
      <div className={s.full}>
        <label htmlFor="shop-message">{de ? "Was haben Sie vor?" : "What would you like to change?"}</label>
        <textarea {...attributes("message")} rows={2} maxLength={3500} required
          placeholder={de ? "Beschreiben Sie kurz Ihr Ziel oder das Problem." : "A sentence or two about your goal or the issue."} />
        {error("message")}
      </div>
    </fieldset>
    {stage === "error" && <p className={s.error} role="alert">
      {de ? "Versand nicht bestätigt. Bitte versuchen Sie es erneut oder schreiben Sie uns an " : "We couldn’t confirm delivery. Try again or email "}
      <a href="mailto:hello@nexlytic.de">hello@nexlytic.de</a>.
    </p>}
    <div className={s.actions}>
      <button type="submit" disabled={sending}>
        {sending ? (de ? "Wird gesendet…" : "Sending…") : service === "review"
          ? (de ? "Gratis-Check anfragen" : "Request free review")
          : (de ? "Anfrage senden" : "Send enquiry")}
        <ArrowUpRight />
      </button>
      <p>{de ? "Wir nutzen Ihre Angaben für die Antwort." : "We use your details to reply."}{" "}
        <Link href={localize("/datenschutz#kontakt", lang)} target="_blank" rel="noopener noreferrer">
          {de ? "Datenschutz" : "Privacy policy"}
        </Link>
      </p>
    </div>
  </form>;
}
