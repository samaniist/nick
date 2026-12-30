"use client";

import type { Lang } from "@/lib/i18n";
import { calculationCounter, measure } from "../preisvergleich/measure";
import { useRef, useState } from "react";
import { calculate, empty, sample, type Field, type Mode } from "./math";
import s from "../preisvergleich/preis.module.css";
import c from "./calculator.module.css";

const fields = {
  en: {cost:"Net purchase cost", price:"Net selling price", target:"Target margin", fee:"Selling fee", fixed:"Other unit costs", discount:"Planned discount", vat:"VAT on list price"},
  de: {cost:"Einkaufspreis netto", price:"Verkaufspreis netto", target:"Zielmarge", fee:"Verkaufsgebühr", fixed:"Weitere Stückkosten", discount:"Geplanter Rabatt", vat:"MwSt. auf Listenpreis"},
};
function formatting(locale:string) {
  const eur = new Intl.NumberFormat(locale, {style:"currency",currency:"EUR"});
  const decimal = new Intl.NumberFormat(locale, {maximumFractionDigits:2, minimumFractionDigits:2});
  const money = (cents: number) => eur.format(cents / 100);
  const pct = (n: number) => decimal.format(n) + (locale==="en-GB" ? "%" : " %");
  return {money,pct};
}
const formats = {en:formatting("en-GB"),de:formatting("de-DE")};

export default function Calculator({lang,mode,demo}:{lang:Lang; mode:Mode; demo:boolean}) {
  const en = lang==="en";
  const names = fields[lang];
  const {money,pct} = formats[lang];
  const counter = useRef(calculationCounter());
  const sales = mode === "verkaufspreis";
  const [values,set] = useState(() => demo ? sample(mode) : empty);
  const [example,mark] = useState(demo);
  const {result:r, errors} = calculate(mode,values,lang);
  function field(name:Field) {
    const percent = ["target","fee","discount","vat"].includes(name);
    const required = ["cost","target","price"].includes(name);
    return <label className={c.field}>
      {names[name]}
      <span>
        <input type="text" inputMode="decimal" autoComplete="off" maxLength={18}
          value={values[name]} placeholder={required || name === "vat" ? "–" : en ? "0.00" : "0,00"}
          aria-required={required} aria-label={names[name] + (en ? (percent ? " in percent" : " in euros") : (percent ? " in Prozent" : " in Euro"))}
          aria-invalid={!!errors[name]} aria-describedby={errors[name] ? "error-" + name : undefined}
          onChange={e => {
            const next = {...values,[name]:e.target.value};
            if (counter.current(name,!!calculate(mode,next,lang).result)) measure(mode,"berechnung");
            set(next);
            mark(false);
          }}/>
        <span aria-hidden="true">{percent ? "%" : "€"}</span>
      </span>
      {errors[name] && <small id={"error-"+name}>{errors[name]}</small>}
    </label>;
  }
  const main = r ? sales ? money(r.price) : pct(r.margin) : "—";
  return <>
    <div className={s.toolHead}>
      <h2>{sales ? (en ? "Your target price." : "Ihr Zielpreis.") : (en ? "Your margin." : "Ihre Marge.")}</h2>
      <button className={s.under} type="button" onClick={()=>{counter.current=calculationCounter();set(empty);mark(false);}}>{en ? "Reset" : "Zurücksetzen"}</button>
    </div>
    <p className={s.help}>{en ? "All amounts are in euros per unit. " : "Alle Beträge pro Stück in Euro. "}{sales ? (en ? "The target margin applies after unit costs and selling fees." : "Die Zielmarge gilt nach Stückkosten und Gebühren.") : (en ? "Use the actual selling price after discounts." : "Verwenden Sie den tatsächlichen Verkaufspreis nach Rabatt.")}</p>
    <div className={c.grid}>
      <div className={c.entry}>
        <div className={c.row}>
          <h3>{sales ? (en ? "Pricing" : "Kalkulation") : (en ? "Net prices" : "Nettopreise")}</h3>
          {example ? <span className={s.tag}>{en ? "Sample data" : "Beispieldaten"}</span> : <button type="button" className={s.under} onClick={()=>{measure(mode,"beispiel");counter.current=calculationCounter();set(sample(mode));mark(true);}}>{en ? "Load example" : "Beispiel laden"}</button>}
        </div>
        <div className={c.inputs}>{field("cost")}{field(sales ? "target" : "price")}</div>
        <div className={c.row}><h3>{en ? "Other costs" : "Zusatzkosten"}</h3><span className={s.tag}>Optional</span></div>
        <div className={c.inputs}>
          {field("fixed")}{field("fee")}
          {sales && <>{field("discount")}{field("vat")}</>}
        </div>
        <p>{en ? "Other unit costs include packaging and shipping. The fee applies to the net selling price after discounts." : "Stückkosten sind z. B. Verpackung und Versand. Die Gebühr bezieht sich auf den Nettoverkaufspreis nach Rabatt."}{sales && (en ? " VAT is used only to show the gross list price." : " Das MwSt.-Feld dient nur zur Anzeige des Bruttolistenpreises.")}</p>
      </div>
      <div className={c.panel} aria-live="polite" aria-atomic="true">
        <p className={s.tag}>{sales ? (en ? "Minimum net price after discount" : "Mindestpreis netto nach Rabatt") : (en ? "Gross margin before other costs" : "Handelsmarge vor Zusatzkosten")}</p>
        <p className={c.total} data-size={main.length>12 ? "xl" : main.length>8 ? "long" : "short"} data-loss={!!r && !sales && r.margin<0}>{main}</p>
        {!r ? <div className={c.hint}>
          <span/>
          <p>{Object.keys(errors).length ? (en ? "Please correct the highlighted fields." : "Bitte korrigieren Sie die markierten Felder.") : sales ? (en ? "Enter your purchase cost and target margin. The minimum selling price rounds up to the next cent." : "Geben Sie Einkaufspreis und Zielmarge ein. Der Mindestpreis wird automatisch auf volle Cent aufgerundet.") : (en ? "Enter both prices excluding VAT to see where each euro of revenue goes." : "Geben Sie beide Nettopreise ein. Hier sehen Sie sofort, wie sich jeder Euro Umsatz aufteilt.")}</p>
        </div> : <>
          {r.rate >= 0 ? <div className={c.split}>
            <div className={c.bar} aria-hidden="true">
              <i style={{width:r.cost/r.price*100+"%"}}/><i style={{width:(r.fixed/r.price*100 + r.fee/100)+"%"}}/>
            </div>
            <div className={c.legend}><span>{en ? "Purchase" : "Einkauf"}</span><span>{en ? "Other costs" : "Zusatzkosten"}</span><span>{en ? "Contribution" : "Deckungsbeitrag"}</span></div>
          </div> : <p className={c.warning}>{en ? "Below break-even. Raise the net selling price by " : "Unter der Kostengrenze. Der Nettoverkaufspreis müsste um "}{money(r.breakEven-r.price)}{en ? " to cover these costs." : " steigen, um die erfassten Kosten zu decken."}</p>}
          <dl>
            {sales ? <>
              <div><dt>{en ? "Net list price" : "Listenpreis netto"}</dt><dd>{money(r.list)}</dd></div>
              {r.gross !== null && <div><dt>{en ? "List price incl. VAT" : "Listenpreis brutto"}</dt><dd>{money(r.gross)}</dd></div>}
              {r.discount>0 && <div><dt>{en ? "List price discount" : "Rabatt auf den Listenpreis"}</dt><dd>{pct(r.discount/100)}</dd></div>}
            </> : <>
              <div><dt>{en ? "Gross profit" : "Rohertrag"}</dt><dd>{money(r.revenue)}</dd></div>
              <div><dt>{en ? "Markup on cost" : "Aufschlag auf den Einkauf"}</dt><dd>{r.markup===null ? (en ? "Undefined" : "Nicht definiert") : pct(r.markup)}</dd></div>
            </>}
            <div><dt>{en ? "Selling fee" : "Verkaufsgebühr"}</dt><dd>{money(r.commission)}</dd></div>
            <div><dt>{en ? "Break-even price excl. VAT" : "Kostengrenze netto"}</dt><dd>{money(r.breakEven)}</dd></div>
            <div><dt>{en ? "Contribution" : "Deckungsbeitrag"}</dt><dd>{money(r.contribution)}</dd></div>
            <div><dt>{en ? "Margin after costs" : "Marge nach Kosten"}</dt><dd>{pct(r.rate)}</dd></div>
          </dl>
          <p className={c.note}>{sales ? (en ? "Calculations use the minimum selling price. " : "Die Kalkulation bezieht sich auf den Mindestpreis. ") : ""}{en ? "Figures are rounded to the nearest cent and include only the costs you entered." : "Beträge auf Cent gerundet. Nicht erfasste Kosten sind nicht berücksichtigt."}</p>
        </>}
      </div>
    </div>
  </>;
}
