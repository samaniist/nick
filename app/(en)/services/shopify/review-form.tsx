"use client";

import { createEnquiry } from "@/lib/enquiry";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowUpRight, Check } from "@/components/icons";
import { localize, type Lang } from "@/lib/i18n";
import s from "./review-form.module.css";

import { services } from "./inquiry-types";

type Stage = "ready" | "sending" | "sent" | "error";
type Errors = Partial<Record<"name" | "email" | "company" | "billingCountry" | "store" | "message", string>>;

function isAudit(service: string) {
  return service === "audit" || service === "speed-audit" || service === "cro-audit";
}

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
  const [intent, setIntent] = useState<"invoice" | "question">("invoice");
  const audit = isAudit(service);
  const invoice = audit && intent === "invoice";
  const storeRequired = invoice || service === "review";
  const build = service === "build" || service === "launch" || service === "signature" || service === "custom";
  const [enquiry] = useState(() => createEnquiry("shopify"));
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
      setIntent("invoice");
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
    const company = field("company"), billingCountry = field("billingCountry");
    const next: Errors = {};
    if (!name || name.length > 200) next.name = de ? "Bitte geben Sie Ihren Namen ein." : "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 320)
      next.email = de ? "Bitte prüfen Sie Ihre E-Mail-Adresse." : "Please check your email address.";
    if (invoice && !company) next.company = de ? "Bitte geben Sie den Firmennamen ein." : "Enter your company name.";
    if (invoice && !billingCountry) next.billingCountry = de ? "Bitte geben Sie das Rechnungsland ein." : "Enter your billing country.";
    if ((storeRequired || store) && !isStoreUrl(store))
      next.store = de ? "Geben Sie eine öffentliche Shop-Adresse ein." : "Enter a public store URL.";
    if (!invoice && !detail) next.message = de ? "Bitte schreiben Sie uns eine kurze Nachricht." : "Please enter a short message.";
    setErrors(next);
    const first = Object.keys(next)[0];
    if (first) {
      enquiry.invalid();
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    const purpose = invoice ? (de ? "Rechnungsanfrage" : "Invoice request") : (de ? "Frage" : "Question");
    const selected = services.find(([key]) => key === service);
    const subject = (selected?.[de ? 2 : 1] ?? "") + (audit ? " · " + purpose : "");
    const topic = `Shopify · ${subject} · ${lang.toUpperCase()}`;
    const message = [
      invoice && (de ? "Firma · " : "Company · ") + company,
      invoice && (de ? "Rechnungsland · " : "Billing country · ") + billingCountry,
      detail, store && "Shop · " + store, budget && "Budget · " + budget,
    ]
      .filter(Boolean).join("\n\n");
    setStage("sending");
    try {
      const serviceId = selected ? "shopify-" + selected[0] : "shopify";
      await enquiry.send({ name, email, topic, message }, serviceId,
        invoice ? "invoice" : service === "review" ? "review" : "enquiry");
      setStage("sent");
    } catch {
      setStage("error");
    }
  }

  if (stage === "sent") {
    return <div ref={confirmation} className={s.success} tabIndex={-1} role="status">
      <Check />
      <h3>{de ? "Vielen Dank für Ihre Anfrage." : "Thanks for your enquiry."}</h3>
      <p>{invoice
        ? (de ? "Wir prüfen die Umsatzsteuer und melden uns per E-Mail. Es wurde keine Zahlung ausgelöst." : "We’ll check the VAT treatment and reply by email. No payment has been taken.")
        : (de ? "Wir melden uns per E-Mail bei Ihnen." : "We’ll follow up by email.")}</p>
      <button type="button" onClick={() => {
        setStage("ready");
        setIntent("invoice");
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
      enquiry.start();
      const key = (event.target as HTMLInputElement).name as keyof Errors;
      if (errors[key]) setErrors(prev => ({ ...prev, [key]: undefined }));
      if (stage === "error") setStage("ready");
    }}>
    <fieldset disabled={sending}>
      <div className={s.full}>
        <label htmlFor="shop-service">{de ? "Wobei können wir helfen?" : "How can we help?"}</label>
        <div className={s.select}>
          <select ref={selector} id="shop-service" name="service" value={service}
            onChange={event => {
              const next = event.target.value;
              setService(next);
              if (!isAudit(next)) setIntent("invoice");
              setErrors(prev => ({ name: prev.name, email: prev.email }));
              // Keep a manually chosen package when switching languages or sharing this URL.
              window.history.replaceState(null, "", "#contact-" + next);
            }}>
            {services.map(([slug, en, german]) => <option key={slug} value={slug}>
              {de ? german : en}
            </option>)}
          </select>
        </div>
      </div>
      {audit && <div className={s.full}>
        <label htmlFor="shop-intent">{de ? "Ihr Anliegen" : "How would you like to proceed?"}</label>
        <div className={s.select}>
          <select id="shop-intent" name="intent" value={intent} aria-describedby="shop-intent-note"
            onChange={event => {
              setIntent(event.target.value === "question" ? "question" : "invoice");
              setErrors(prev => ({ name: prev.name, email: prev.email }));
            }}>
            <option value="invoice">{de ? "Rechnung anfragen" : "Request an invoice"}</option>
            <option value="question">{de ? "Frage zum Audit stellen" : "Ask about the audit"}</option>
          </select>
        </div>
        <p id="shop-intent-note" aria-live="polite" style={{ fontSize: 14, lineHeight: 1.5, marginTop: 10, color: "#b7bfba" }}>
          {invoice && (de
            ? "Unternehmen außerhalb Deutschlands können hier eine Rechnung anfragen. Wir prüfen die Umsatzsteuer und antworten per E-Mail. "
            : "If your business is outside Germany, request an invoice here. We’ll check the VAT treatment and reply by email. ")}
          {de ? "Hier erfolgt keine Zahlung. Bitte geben Sie keine Zahlungsdaten ein." : "This form takes no payment. Please leave out payment details."}
        </p>
      </div>}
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
      {invoice && <>
        <div>
          <label htmlFor="shop-company">{de ? "Firmenname" : "Company name"}</label>
          <input {...attributes("company")} required autoComplete="organization" maxLength={200}
            placeholder={de ? "Firma laut Rechnung" : "Name for the invoice"} />
          {error("company")}
        </div>
        <div>
          <label htmlFor="shop-billingCountry">{de ? "Rechnungsland" : "Billing country"}</label>
          <input {...attributes("billingCountry")} required autoComplete="billing country-name" maxLength={100}
            placeholder={de ? "z. B. Österreich" : "e.g. United Kingdom"} />
          {error("billingCountry")}
        </div>
      </>}
      <div className={audit ? s.full : undefined}>
        <label htmlFor="shop-store">{audit ? (de ? "Öffentliche Shop-URL" : "Public store URL") : (de ? "Shop-URL" : "Store URL")} {!storeRequired && <span>(optional)</span>}</label>
        <input {...attributes("store")} required={storeRequired} inputMode="url" autoCapitalize="none" spellCheck={false}
          placeholder={de ? "meinshop.de" : "yourstore.com"} maxLength={700} />
        {error("store")}
      </div>
      <div hidden={audit}>
        <label htmlFor="shop-budget">Budget <span>(optional)</span></label>
        <input id="shop-budget" name="budget" maxLength={80} disabled={audit}
          placeholder={de ? "Betrag oder Spanne" : "Amount or range"} />
      </div>
      <div className={s.full}>
        <label htmlFor="shop-message">{invoice
          ? <>{de ? "Hinweise zum Audit" : "Notes for the audit"} <span>(optional)</span></>
          : audit ? (de ? "Ihre Frage zum Audit" : "Your question about the audit")
          : (de ? "Was haben Sie vor?" : "What do you have in mind?")}</label>
        <textarea {...attributes("message")} rows={2} maxLength={3500} required={!invoice}
          placeholder={invoice
            ? (de ? "Welche Seite sollen wir besonders beachten?" : "Is there a page you’d like us to focus on?")
            : audit
            ? (de ? "Was möchten Sie vor der Buchung wissen?" : "What would you like to know before booking?")
            : build
              ? (de ? "Wie viele Produkte, Varianten und Sprachen planen Sie?" : "How many products, variants and languages do you have in mind?")
              : (de ? "Beschreiben Sie kurz Ihr Ziel oder das Problem." : "A sentence or two about your goal or the issue.")} />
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
          : invoice ? (de ? "Rechnung anfragen" : "Request an invoice")
          : audit ? (de ? "Frage senden" : "Send question")
          : build ? (de ? "Angebot anfragen" : "Request a quote")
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
