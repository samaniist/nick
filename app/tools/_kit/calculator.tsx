"use client";

import { calculationCounter, measure } from "../preisvergleich/measure";
import { useRef, useState } from "react";
import { calculate, empty, sample, type Field, type Mode } from "./math";
import s from "../preisvergleich/preis.module.css";
import c from "./calculator.module.css";

const eur = new Intl.NumberFormat("de-DE", {style:"currency",currency:"EUR"});
const decimal = new Intl.NumberFormat("de-DE", {maximumFractionDigits:2, minimumFractionDigits:2});
const money = (cents: number) => eur.format(cents / 100);
const pct = (n: number) => decimal.format(n) + " %";
const names = {cost:"Einkaufspreis netto", price:"Verkaufspreis netto", target:"Zielmarge", fee:"Verkaufsgebühr", fixed:"Weitere Stückkosten", discount:"Geplanter Rabatt", vat:"MwSt. auf Listenpreis"};

export default function Calculator({mode, demo}:{mode:Mode; demo:boolean}) {
  const counter = useRef(calculationCounter());
  const sales = mode === "verkaufspreis";
  const [values,set] = useState(() => demo ? sample(mode) : empty);
  const [example,mark] = useState(demo);
  const {result:r, errors} = calculate(mode,values);
  function field(name:Field) {
    const percent = ["target","fee","discount","vat"].includes(name);
    const required = ["cost","target","price"].includes(name);
    return <label className={c.field}>
      {names[name]}
      <span>
        <input type="text" inputMode="decimal" autoComplete="off" maxLength={18}
          value={values[name]} placeholder={required || name === "vat" ? "–" : "0,00"}
          aria-required={required} aria-label={names[name] + (percent ? " in Prozent" : " in Euro")}
          aria-invalid={!!errors[name]} aria-describedby={errors[name] ? "error-" + name : undefined}
          onChange={e => {
            const next = {...values,[name]:e.target.value};
            if (counter.current(name,!!calculate(mode,next).result)) measure(mode,"berechnung");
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
      <h2>{sales ? "Ihr Zielpreis." : "Ihre Marge."}</h2>
      <button className={s.under} type="button" onClick={()=>{counter.current=calculationCounter();set(empty);mark(false);}}>Zurücksetzen</button>
    </div>
    <p className={s.help}>Alle Beträge pro Stück in Euro. {sales ? "Die Zielmarge gilt nach Stückkosten und Gebühren." : "Verwenden Sie den tatsächlichen Verkaufspreis nach Rabatt."}</p>
    <div className={c.grid}>
      <div className={c.entry}>
        <div className={c.row}>
          <h3>{sales ? "Kalkulation" : "Nettopreise"}</h3>
          {example ? <span className={s.tag}>Beispieldaten</span> : <button type="button" className={s.under} onClick={()=>{measure(mode,"beispiel");counter.current=calculationCounter();set(sample(mode));mark(true);}}>Beispiel laden</button>}
        </div>
        <div className={c.inputs}>{field("cost")}{field(sales ? "target" : "price")}</div>
        <div className={c.row}><h3>Zusatzkosten</h3><span className={s.tag}>Optional</span></div>
        <div className={c.inputs}>
          {field("fixed")}{field("fee")}
          {sales && <>{field("discount")}{field("vat")}</>}
        </div>
        <p>Stückkosten sind z. B. Verpackung und Versand. Die Gebühr bezieht sich auf den Nettoverkaufspreis nach Rabatt.{sales && " Das MwSt.-Feld dient nur zur Anzeige des Bruttolistenpreises."}</p>
      </div>
      <div className={c.panel} aria-live="polite" aria-atomic="true">
        <p className={s.tag}>{sales ? "Mindestpreis netto nach Rabatt" : "Handelsmarge vor Zusatzkosten"}</p>
        <p className={c.total} data-size={main.length>12 ? "xl" : main.length>8 ? "long" : "short"} data-loss={!!r && !sales && r.margin<0}>{main}</p>
        {!r ? <div className={c.hint}>
          <span/>
          <p>{Object.keys(errors).length ? "Bitte korrigieren Sie die markierten Felder." : sales ? "Geben Sie Einkaufspreis und Zielmarge ein. Der Mindestpreis wird automatisch auf volle Cent aufgerundet." : "Geben Sie beide Nettopreise ein. Hier sehen Sie sofort, wie sich jeder Euro Umsatz aufteilt."}</p>
        </div> : <>
          {r.rate >= 0 ? <div className={c.split}>
            <div className={c.bar} aria-hidden="true">
              <i style={{width:r.cost/r.price*100+"%"}}/><i style={{width:(r.fixed/r.price*100 + r.fee/100)+"%"}}/>
            </div>
            <div className={c.legend}><span>Einkauf</span><span>Zusatzkosten</span><span>Deckungsbeitrag</span></div>
          </div> : <p className={c.warning}>Unter der Kostengrenze. Der Nettoverkaufspreis müsste um {money(r.breakEven-r.price)} steigen, um die erfassten Kosten zu decken.</p>}
          <dl>
            {sales ? <>
              <div><dt>Listenpreis netto</dt><dd>{money(r.list)}</dd></div>
              {r.gross !== null && <div><dt>Listenpreis brutto</dt><dd>{money(r.gross)}</dd></div>}
              {r.discount>0 && <div><dt>Rabatt auf den Listenpreis</dt><dd>{pct(r.discount/100)}</dd></div>}
            </> : <>
              <div><dt>Rohertrag</dt><dd>{money(r.revenue)}</dd></div>
              <div><dt>Aufschlag auf den Einkauf</dt><dd>{r.markup===null ? "Nicht definiert" : pct(r.markup)}</dd></div>
            </>}
            <div><dt>Verkaufsgebühr</dt><dd>{money(r.commission)}</dd></div>
            <div><dt>Kostengrenze netto</dt><dd>{money(r.breakEven)}</dd></div>
            <div><dt>Deckungsbeitrag</dt><dd>{money(r.contribution)}</dd></div>
            <div><dt>Marge nach Kosten</dt><dd>{pct(r.rate)}</dd></div>
          </dl>
          <p className={c.note}>{sales ? "Die Kalkulation bezieht sich auf den Mindestpreis. " : ""}Beträge auf Cent gerundet. Nicht erfasste Kosten sind nicht berücksichtigt.</p>
        </>}
      </div>
    </div>
  </>;
}
