"use client";

import type { Lang } from "@/lib/i18n";

import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight } from "@/components/icons";
import GrowthEngine from "./growth-simulator-engine";
import { ChoiceIcon } from "./growth-simulator-icons";
import {
  BUSINESSES, businessesDE, goalsDE, stagesDE, servicesDE,
  DEFAULT_INPUT,
  GOALS,
  SERVICES,
  STAGES,
  buildPlan,
  type Choice,
  type Input,
} from "./growth-simulator-data";
import "./growth-simulator.css";

function sendToContact(topic: string, summary: string, budget: string) {
  const range = document.getElementById("home-budget") as HTMLSelectElement | null;
  if (range) range.value = budget === budgets[0] ? "" : budget;
  const select = document.getElementById("home-topic") as HTMLSelectElement | null;
  if (select && Array.from(select.options).some((o) => o.value === topic)) {
    select.value = topic;
    select.dispatchEvent(new Event("change", { bubbles: true }));
  }
  const message = document.getElementById("home-message") as HTMLTextAreaElement | null;
  if (message && (!message.value.trim() || message.value === message.dataset.generated)) {
    message.dataset.generated = summary;
    message.value = summary;
    message.dispatchEvent(new Event("input", { bubbles: true }));
  }

  const name = document.getElementById("home-name") as HTMLInputElement | null;
  const target = (name?.closest(".footer-form") as HTMLElement | null) ?? document.getElementById("contact");
  if (!target) {
    window.location.hash = "contact";
    return;
  }
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const top = target.getBoundingClientRect().top + window.scrollY - Math.min(96, window.innerHeight * 0.08);
  const focus = () => name?.focus({ preventScroll: true });
  if (reduced) {
    window.scrollTo({ top, behavior: "auto" });
    focus();
    return;
  }
  let done = false;
  const finish = () => {
    if (done) return;
    done = true;
    window.removeEventListener("scrollend", finish);
    focus();
  };
  window.addEventListener("scrollend", finish, { once: true });
  window.setTimeout(finish, 1600);
  window.scrollTo({ top, behavior: "smooth" });
}

const budgets = ["Open for discussion","Under €5k","€5k–€15k","Over €15k"];
const questionsEN = ["Business type","Main goal","Current state","Project budget"];

export default function GrowthSimulator({ lang="en" }: {lang?: Lang}) {
  const de = lang === "de";
  const questions = de ? ["Unternehmen","Hauptziel","Aktuelle Situation","Projektbudget"] : questionsEN;
  const [input,setInput]=useState<Input>(DEFAULT_INPUT);
  const [budget,setBudget]=useState(budgets[0]);
  const [step,setStep]=useState(0);
  const [engineReady,setEngineReady]=useState(false);
  const plan=useMemo(()=>buildPlan(input,lang),[input,lang]);
  const focus=plan.services.slice(0,budget===budgets[1]?1:budget===budgets[2]?2:3);
  const options:Choice<string>[][]=[
    de ? businessesDE : BUSINESSES, de ? goalsDE : GOALS, de ? stagesDE : STAGES,
    budgets.map((value,i)=>({value,label:de ? ["Noch offen","Unter 5.000 €","5.000–15.000 €","Über 15.000 €"][i] : value})),
  ];
  const values=[input.business,input.goal,input.stage,budget];
  const answers=values.map((value,i)=>options[i].find(o=>o.value===value)!.label);
  const panel=useRef<HTMLDivElement>(null);
  const paper=useRef<HTMLElement>(null);
  const moved=useRef(false);
  const result=step===4;
  const services=focus.map(s=>(de ? servicesDE : SERVICES)[s].name).join(" + ");
  const summary=[plan.summary,(de ? "Erste Phase: " : "First phase: ")+services].filter(Boolean).join("\n");

  useEffect(()=>{
    const observer = new IntersectionObserver(([entry])=>{
      if (!entry.isIntersecting) return;
      setEngineReady(true);
      observer.disconnect();
    }, {rootMargin:"1200px 0px"});
    observer.observe(panel.current!);
    return ()=>observer.disconnect();
  },[]);

  useEffect(()=>{
    if(!moved.current)return;
    const target=result?paper.current:panel.current;
    if(!target)return;
    target.focus({preventScroll:true});
    const rect=target.getBoundingClientRect();
    if(result||rect.top<0||rect.bottom>window.innerHeight)target.scrollIntoView({
      block:"start",behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"
    });
  },[step,result]);
  function go(next:number){moved.current=true;setStep(next)}
  function select(value:string){
    if(step===3)setBudget(value);
    else setInput(prev=>({...prev,[["business","goal","stage"][step]]:value}));
  }

  return <section id="plan" className="gs" aria-labelledby="gs-title">
    <div className="gs-stage" ref={panel} tabIndex={-1}>
      <header>
        <p className="gs-mono">{de ? "07 / Wachstumsplaner" : "07 / Growth simulator"}</p>
        <h2 id="gs-title">{de ? <>Wie kann Ihr<br/>Betrieb <em>wachsen?</em></> : <>What could your<br/>business <em>become?</em></>}</h2>
      </header>
      <GrowthEngine de={de} ready={engineReady} step={step} focus={focus} signal={plan.key+budget+step}/>
      {!result && <form className="gs-setup" onSubmit={e=>{e.preventDefault();go(step+1)}}>
        <div className="gs-progress" aria-hidden="true">{questions.map((q,i)=><i key={q} data-on={step>=i}/>)}</div>
        <fieldset key={step}>
          <legend aria-live="polite"><small>0{step+1} / 04</small>{questions[step]}</legend>
          <div className="gs-picks">
            {options[step].map(o=><label key={o.value}>
              <input type="radio" name={"step-"+step} value={o.value} checked={values[step]===o.value} onChange={()=>select(o.value)}/>
              {step<3 && <ChoiceIcon value={o.value}/>}
              <span>{o.label}{o.hint && <small>{o.hint}</small>}</span>
            </label>)}
          </div>
        </fieldset>
        <div className="gs-actions">
          {step>0?<button type="button" onClick={()=>go(step-1)}>{de ? "Zurück" : "Back"}</button>:<span/>}
          <button type="submit" className="gs-primary">{step===3?(de ? "Plan erstellen" : "Build my plan"):(de ? "Weiter" : "Next")}<ArrowUpRight/></button>
        </div>
      </form>}
      {result && <div className="gs-setup gs-review">
        <p>{answers.join(" · ")}</p>
        <button onClick={()=>go(0)}>{de ? "Antworten ändern" : "Edit answers"}</button>
      </div>}
    </div>
    {result && <article className="gs-paper" ref={paper} tabIndex={-1} aria-labelledby="gs-plan-title">
      <header>
        <p className="gs-mono">{de ? "Erstellt von Nexlytic" : "Prepared by Nexlytic"}</p>
        <h3 id="gs-plan-title">{de ? "Ihr Wachstumsplan" : "Your growth plan"}<span>.</span></h3>
        <p>{answers.join(" · ")}</p>
      </header>
      <div className="gs-road">
        <small className="gs-mono">{de ? "Prioritäten zum Start" : "First phase priorities"}</small>
        <h4>{services}</h4>
        <p>{budget===budgets[0]?plan.why:(de ? "Beginnen Sie mit diesen Maßnahmen und ergänzen Sie weitere, sobald Ihr Budget es zulässt." : "Start with these priorities and phase in the rest as your budget allows.")}</p>
        <ol>{plan.phases.map((phase,i)=><li key={phase.when}>
          <small className="gs-mono">0{i+1} / {phase.when}</small>
          <strong>{phase.title}</strong><p>{phase.text}</p>
        </li>)}</ol>
        <p><b>{de ? "Wichtige Kennzahlen" : "What to track"}</b> · {plan.metric}</p>
        <p>{plan.outlook}. {de ? `Erste Anzeichen sind nach ${plan.signals} möglich. Dieser Zeitraum ist eine grobe Schätzung.` : `First signals may take ${plan.signals}. This is an illustrative estimate.`}</p>
        <div className="gs-actions">
          <button onClick={()=>go(0)}>{de ? "Antworten ändern" : "Edit answers"}</button>
          <button onClick={()=>window.print()}>{de ? "Drucken / PDF speichern" : "Print / Save PDF"}</button>
          <button className="gs-primary" onClick={()=>sendToContact(plan.topic,summary,budget)}>{de ? "Plan besprechen" : "Let’s build it together"} <ArrowUpRight/></button>
        </div>
      </div>
    </article>}
  </section>;
}
