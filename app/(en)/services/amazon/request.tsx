"use client";

import { createEnquiry } from "@/lib/enquiry";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowUpRight, Check } from "@/components/icons";
import { localize, type Lang } from "@/lib/i18n";
import type { AmazonKind } from "./content";
import s from "./request.module.css";

const services = [
  ["Amazon", "General Amazon enquiry", "Allgemeine Amazon-Anfrage"],
  ["ppc", "Amazon PPC", "Amazon PPC"],
  ["product-images", "Product images", "Produktbilder"],
  ["aplus-content", "A+ Content", "A+ Content"],
  ["brand-store", "Brand Store", "Brand Store"],
  ["catalog-management", "Catalogue & variants", "Katalog & Varianten"],
  ["account-management", "Account management", "Kontobetreuung"],
] as const;
const paid = [
  ["listing-audit", "Listing audit", "Listing-Audit"],
  ["listing-optimization", "Listing optimisation", "Listing-Optimierung"],
  ["ppc-audit", "PPC audit", "PPC-Audit"],
] as const;
const plans = [
  ["essential", "Essential · Product", "Essential · Produkt"],
  ["growth", "Growth · Product", "Growth · Produkt"],
  ["premium", "Premium · Product", "Premium · Produkt"],
  ["store-launch", "Launch · Brand Store", "Launch · Brand Store"],
  ["store-signature", "Signature · Brand Store", "Signature · Brand Store"],
  ["store-premium", "Premium · Brand Store", "Premium · Brand Store"],
  ["monthly-ppc", "PPC · Monthly", "PPC · Monatlich"],
  ["monthly-growth", "Growth · Monthly", "Growth · Monatlich"],
  ["monthly-full", "Full Management · Monthly", "Full Management · Monatlich"],
] as const;

const offers = [...paid, ...plans];
const choices = [...services, ...offers];
type Choice = typeof choices[number][0];
type Stage = "ready" | "sending" | "sent" | "error";
type Field = "name" | "email" | "company" | "billingCountry" | "product" | "message";
type Errors = Partial<Record<Field, string>>;
const canInvoice = (value: Choice) => paid.some(([key]) => value === key);

// Keep only a public product or store path. Never fetch the URL or pass
// tracking data, private Seller Central links or query parameters to email.
function productReference(value: string) {
  if (/^[A-Z0-9]{10}$/i.test(value)) return value.toUpperCase();
  if (!value || value.length > 700 || /[\s\p{Cc}\p{Cf}<>\\]/u.test(value)) return "";
  try {
    const url = new URL(value.includes("://") ? value : "https://" + value);
    if (!/^https?:$/.test(url.protocol) || url.username || url.password || url.port ||
        !/^(?:www\.)?amazon\.(?:de|com|co\.uk|fr|es|it|nl|se|pl|com\.be|ie|ca|com\.au|co\.jp|com\.mx|com\.br|ae|sa|in|sg|com\.tr|eg|co\.za)$/.test(url.hostname)) return "";
    const product = url.pathname.match(/\/(?:dp|gp\/product|gp\/aw\/d)\/([A-Z0-9]{10})(?:\/|$)/i);
    if (product) return "https://" + url.hostname + "/dp/" + product[1].toUpperCase();
    if (/^\/stores\/[A-Za-z0-9._%/-]+$/i.test(url.pathname))
      return "https://" + url.hostname + url.pathname;
  } catch {
    return "";
  }
  return "";
}

export function AmazonRequest({ kind, lang }: { kind: AmazonKind; lang: Lang }) {
  const de = lang === "de";
  const t = (en: string, german: string) => de ? german : en;
  const initial: Choice = kind === "agency" ? "Amazon" : kind;
  const [service, setService] = useState<Choice>(initial);
  const [invoice, setInvoice] = useState(false);
  const [enquiry] = useState(() => createEnquiry("amazon"));
  const [stage, setStage] = useState<Stage>("ready");
  const [errors, setErrors] = useState<Errors>({});
  const selector = useRef<HTMLSelectElement>(null);
  const confirmation = useRef<HTMLDivElement>(null);
  const busy = useRef(false);

  useEffect(() => {
    let frame = 0;
    function applyLink() {
      if (busy.current) return;
      const hash = window.location.hash;
      const entry = choices.find(([key]) => hash === "#contact-" + key);
      if (!entry && hash !== "#contact") return;
      setService(entry?.[0] ?? initial);
      setInvoice(!!entry && canInvoice(entry[0]));
      setErrors({});
      setStage("ready");
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const target = entry ? selector.current : document.getElementById("contact");
        target?.scrollIntoView({ block: "start" });
        selector.current?.focus({ preventScroll: true });
      });
    }
    function repeat(event: MouseEvent) {
      if (event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      const link = event.target instanceof Element && event.target.closest("a");
      if (link && link.hash && link.href === window.location.href) applyLink();
    }
    applyLink();
    window.addEventListener("hashchange", applyLink);
    document.addEventListener("click", repeat);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", applyLink);
      document.removeEventListener("click", repeat);
    };
  }, [initial]);

  useEffect(() => {
    if (stage === "sent") confirmation.current?.focus();
  }, [stage]);

  function select(next: Choice, withInvoice: boolean) {
    setService(next);
    setInvoice(withInvoice);
    setErrors({});
    setStage("ready");
    const hash = next === initial && !withInvoice ? "#contact" : "#contact-" + next;
    window.history.replaceState(window.history.state, "", hash);
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy.current) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const field = (key: Field) => String(data.get(key) ?? "").trim();
    const name = field("name"), email = field("email");
    const company = field("company"), country = field("billingCountry");
    const detail = field("message"), raw = field("product");
    const product = productReference(raw);
    const next: Errors = {};
    if (!name || name.length > 200) next.name = t("Please enter your name.", "Bitte geben Sie Ihren Namen ein.");
    if (!/^[^\s<>@]+@[^\s<>@]+\.[^\s<>@]+$/.test(email) || email.length > 320)
      next.email = t("Check your email address.", "Bitte prüfen Sie Ihre E-Mail-Adresse.");
    if (invoice && !company) next.company = t("Enter your company name.", "Bitte geben Sie den Firmennamen ein.");
    if (invoice && !country) next.billingCountry = t("Enter your billing country.", "Bitte geben Sie das Rechnungsland ein.");
    if ((invoice || raw) && (!product || (invoice && service !== "ppc-audit" && product.includes("/stores/"))))
      next.product = t("Enter a 10-character ASIN or a public Amazon product URL.", "Geben Sie eine 10-stellige ASIN oder einen öffentlichen Amazon-Produktlink ein.");
    if (!invoice && !detail) next.message = t("Add a short message.", "Bitte schreiben Sie uns eine kurze Nachricht.");
    setErrors(next);
    const first = Object.keys(next)[0];
    if (first) {
      enquiry.invalid();
      form.querySelector<HTMLElement>('[name="' + first + '"]')?.focus();
      return;
    }
    const selected = choices.find(([key]) => key === service);
    const purpose = invoice ? t("Invoice request", "Rechnungsanfrage") : t("Enquiry", "Anfrage");
    const topic = ["Amazon", selected?.[de ? 2 : 1], purpose, lang.toUpperCase()].join(" · ");
    const message = [
      invoice && t("Company · ", "Firma · ") + company,
      invoice && t("Billing country · ", "Rechnungsland · ") + country,
      product && "ASIN / Amazon URL · " + product,
      detail,
    ].filter(Boolean).join("\n\n");
    busy.current = true;
    setStage("sending");
    try {
      const serviceId = selected && selected[0] !== "Amazon" ? "amazon-" + selected[0] : "amazon";
      await enquiry.send({ name, email, topic, message }, serviceId, invoice ? "invoice" : "enquiry");
      setStage("sent");
    } catch {
      setStage("error");
    } finally {
      busy.current = false;
    }
  }

  const sending = stage === "sending";
  function attributes(key: Field) {
    return {
      name: key, id: "amazon-" + key,
      "aria-invalid": !!errors[key],
      "aria-describedby": errors[key] ? "amazon-error-" + key : undefined,
    };
  }
  function error(key: Field) {
    return errors[key] && <small id={"amazon-error-" + key} role="alert">{errors[key]}</small>;
  }

  return <div className={s.root}>
    {offers.map(([key]) => <span key={key} className={s.anchor} id={"contact-" + key} aria-hidden="true" />)}
    {stage === "sent" ? <div ref={confirmation} className={s.success} tabIndex={-1} role="status">
      <Check />
      <strong>{t("Thanks for your enquiry.", "Vielen Dank für Ihre Anfrage.")}</strong>
      <p>{invoice
        ? t("We’ll check VAT and reply by email. No payment has been taken.", "Wir prüfen die Umsatzsteuer und antworten per E-Mail. Es wurde keine Zahlung ausgelöst.")
        : t("We’ll follow up by email.", "Wir melden uns per E-Mail bei Ihnen.")}</p>
      <button type="button" onClick={() => {
        select(initial, false);
        requestAnimationFrame(() => selector.current?.focus());
      }}>{t("Send another enquiry", "Neue Anfrage stellen")}</button>
    </div> : <form className={s.form} method="post" onSubmit={submit} noValidate aria-busy={sending}
      aria-label={t("Amazon enquiry", "Amazon-Anfrage")}
      onInput={event => {
        enquiry.start();
        const key = (event.target as HTMLInputElement).name as Field;
        if (errors[key]) setErrors(prev => ({ ...prev, [key]: undefined }));
        if (stage === "error") setStage("ready");
      }}>
      <fieldset disabled={sending}>
        <div className={s.full}>
          <label htmlFor="amazon-service">{t("How can we help?", "Wobei können wir helfen?")}</label>
          <div className={s.select}>
            <select ref={selector} id="amazon-service" name="service" value={service}
              onChange={event => {
                const entry = choices.find(([key]) => key === event.target.value);
                if (entry) select(entry[0], canInvoice(entry[0]));
              }}>
              {choices.map(([key, en, german]) => <option key={key} value={key}>{t(en, german)}</option>)}
            </select>
          </div>
        </div>
        {canInvoice(service) && <div className={s.full}>
          <label htmlFor="amazon-intent">{t("Your request", "Ihr Anliegen")}</label>
          <div className={s.select}>
            <select id="amazon-intent" name="intent" value={invoice ? "invoice" : "question"}
              onChange={event => select(service, event.target.value === "invoice")}>
              <option value="invoice">{t("Request an invoice", "Rechnung anfragen")}</option>
              <option value="question">{t("Ask a question", "Eine Frage stellen")}</option>
            </select>
          </div>
          {invoice && <p className={s.hint} role="status">{t(
            "We’ll check the VAT treatment and reply by email. This form takes no payment.",
            "Wir prüfen die Umsatzsteuer und antworten per E-Mail. Über dieses Formular erfolgt keine Zahlung.",
          )}</p>}
        </div>}
        <div>
          <label htmlFor="amazon-name">Name</label>
          <input {...attributes("name")} required autoComplete="name" maxLength={200} placeholder={t("Your name", "Ihr Name")} />
          {error("name")}
        </div>
        <div>
          <label htmlFor="amazon-email">{t("Email", "E-Mail")}</label>
          <input {...attributes("email")} required type="email" autoComplete="email" maxLength={320} placeholder={t("name@company.com", "name@firma.de")} />
          {error("email")}
        </div>
        {invoice && <>
          <div>
            <label htmlFor="amazon-company">{t("Company name", "Firmenname")}</label>
            <input {...attributes("company")} required autoComplete="organization" maxLength={200} placeholder={t("Name for the invoice", "Firma laut Rechnung")} />
            {error("company")}
          </div>
          <div>
            <label htmlFor="amazon-billingCountry">{t("Billing country", "Rechnungsland")}</label>
            <input {...attributes("billingCountry")} required autoComplete="billing country-name" maxLength={100} placeholder={t("e.g. United Kingdom", "z. B. Österreich")} />
            {error("billingCountry")}
          </div>
        </>}
        <div className={s.full}>
          <label htmlFor="amazon-product">{t("ASIN or public Amazon URL", "ASIN oder öffentlicher Amazon-Link")} {!invoice && <span>(optional)</span>}</label>
          <input {...attributes("product")} required={invoice} autoCapitalize="none" spellCheck={false} autoComplete="off"
            maxLength={700} placeholder={t("10-character ASIN or product link", "10-stellige ASIN oder Produktlink")} />
          {error("product")}
        </div>
        <div className={s.full}>
          <label htmlFor="amazon-message">{t("Your message", "Ihre Nachricht")} {invoice && <span>(optional)</span>}</label>
          <textarea {...attributes("message")} rows={3} maxLength={3500} required={!invoice}
            placeholder={invoice ? t("Marketplace and notes for the project", "Marktplatz und Hinweise zum Auftrag")
              : t("Which marketplace, how many products and what needs to change?", "Welcher Marktplatz, wie viele Produkte und was möchten Sie ändern?")} />
          {error("message")}
          <p className={s.hint}>{t("Please leave out passwords and payment details.", "Bitte keine Passwörter oder Zahlungsdaten angeben.")}</p>
        </div>
      </fieldset>
      {stage === "error" && <p className={s.error} role="alert">
        {t("Delivery unconfirmed. Try again or email ", "Versand nicht bestätigt. Bitte erneut versuchen oder per E-Mail an ")}
        <a href="mailto:hello@nexlytic.de">hello@nexlytic.de</a>.
      </p>}
      <div className={s.actions}>
        <button type="submit" disabled={sending}>
          {sending ? t("Sending…", "Wird gesendet…") : invoice ? t("Request an invoice", "Rechnung anfragen") : t("Send enquiry", "Anfrage senden")}
          <ArrowUpRight />
        </button>
        <p>{t("We use your details to respond.", "Wir nutzen Ihre Angaben für die Antwort.")}{" "}
          <a href={localize("/datenschutz#kontakt", lang)} target="_blank" rel="noopener noreferrer">{t("Privacy policy", "Datenschutz")}</a>
        </p>
      </div>
    </form>}
  </div>;
}
