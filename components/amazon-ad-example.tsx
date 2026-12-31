"use client";

import { useId, useState } from "react";
import { parseNumber } from "@/app/tools/_kit/math";
import type { Lang } from "@/lib/i18n";
import s from "./amazon-ad-example.module.css";

const example = { sales: "40", costs: "32" };
const copy = {
  en: {
    title: "ACoS calculator", sample: "Example", reset: "Reset example",
    basis: "One order, excluding VAT. Use sales after discounts. Include all variable costs except advertising, such as goods, Amazon fees, delivery and expected returns.",
    sales: "Net sales", costs: "Variable costs", unit: " in euros",
    invalid: "Enter €0 to €99,999,999.99 with up to two decimal places.",
    zero: "Net sales must be greater than zero.",
    spend: "Ad spend per order", ratio: "Break-even ACoS",
    hint: "Check both amounts to see the result.",
    loss: "Costs already exceed sales before advertising. The shortfall per order is ",
    note: "At this limit, nothing remains for fixed costs or profit. ACoS is ad spend divided by net sales, rounded down here. Use the same sales basis when comparing reports.",
    offline: "Enable JavaScript to change the example.",
  },
  de: {
    title: "ACoS-Rechner", sample: "Beispiel", reset: "Beispiel laden",
    basis: "Alle Beträge netto pro Bestellung. Geben Sie den Umsatz nach Rabatten ein und alle variablen Kosten außer Werbung, etwa Wareneinsatz, Amazon-Gebühren, Versand und erwartete Retourenkosten.",
    sales: "Nettoumsatz", costs: "Variable Kosten", unit: " in Euro",
    invalid: "Geben Sie 0 bis 99.999.999,99 € mit höchstens zwei Nachkommastellen ein.",
    zero: "Der Nettoumsatz muss größer als null sein.",
    spend: "Werbekosten je Bestellung", ratio: "Break-even-ACoS",
    hint: "Prüfen Sie beide Beträge, um das Ergebnis zu sehen.",
    loss: "Schon vor der Werbung fehlen pro Bestellung ",
    note: "An dieser Grenze bleibt nichts für Fixkosten oder Gewinn. Der ACoS ergibt sich aus Werbekosten geteilt durch Nettoumsatz und ist hier abgerundet. Vergleichen Sie nur Berichte mit derselben Umsatzbasis.",
    offline: "Aktivieren Sie JavaScript, um das Beispiel zu ändern.",
  },
};

export default function AmazonAdExample({ lang }: { lang: Lang }) {
  const id = useId();
  const t = copy[lang];
  const [values, setValues] = useState(example);
  const sales = parseNumber(values.sales, lang);
  const costs = parseNumber(values.costs, lang);
  const errors = {
    sales: sales === null ? t.invalid : sales === 0 ? t.zero : "",
    costs: costs === null ? t.invalid : "",
  };

  // Keep the cash threshold in integer cents even for a fractional ACoS.
  const limit = sales && costs !== null ? sales - costs : null;
  const locale = lang === "de" ? "de-DE" : "en-GB";
  const euro = new Intl.NumberFormat(locale, { style: "currency", currency: "EUR" });
  const percent = new Intl.NumberFormat(locale, { style: "percent", maximumFractionDigits: 2 });
  // Round the displayed ceiling down to avoid suggesting overspend.
  const basisPoints = limit !== null && sales ? Math.floor(limit * 10000 / sales) : 0;
  const ratio = limit && basisPoints === 0 ? "< " + percent.format(0.0001) : percent.format(basisPoints / 10000);
  const isExample = values === example;

  return (
    <div className={s.card} role="group" aria-labelledby={id}>
      <div className={s.top}>
        <strong id={id}>{t.title}</strong>
        <button type="button" disabled={isExample} onClick={() => setValues(example)}>
          {isExample ? t.sample : t.reset}
        </button>
      </div>
      <p className={s.note} id={id + "-basis"}>{t.basis}</p>
      <noscript>{t.offline}</noscript>
      <div className={s.fields}>
        {(["sales", "costs"] as const).map(key => (
          <label key={key}>
            {t[key]}
            <span className={s.entry}>
              <input type="text" inputMode="decimal" autoComplete="off" required
                aria-label={t[key] + t.unit} value={values[key]}
                aria-invalid={!!errors[key]}
                aria-describedby={errors[key] ? id + "-" + key : id + "-basis"}
                onChange={event => setValues({ ...values, [key]: event.target.value })} />
              <span aria-hidden="true">€</span>
            </span>
            {errors[key] && <small id={id + "-" + key}>{errors[key]}</small>}
          </label>
        ))}
      </div>
      <div className={s.result} role="status" aria-atomic="true">
        {limit === null ? t.hint : limit < 0 ?
          <span className={s.loss}>{t.loss}{euro.format(-limit / 100)}.</span> :
          <>
            <dl>
              <div><dt>{t.spend}</dt><dd>{euro.format(limit / 100)}</dd></div>
              <div><dt>{t.ratio}</dt><dd>{ratio}</dd></div>
            </dl>
            <div className={s.track} aria-hidden="true"><span style={{ width: basisPoints / 100 + "%" }} /></div>
          </>}
      </div>
      {limit !== null && limit >= 0 && <p className={s.note}>{t.note}</p>}
    </div>
  );
}
