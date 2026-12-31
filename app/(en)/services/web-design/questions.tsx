"use client";

import { localize, type Lang } from "@/lib/i18n";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import s from "./studio.module.css";

const itemsEn = [
  ["web-design-cost","Pricing","How much does web design cost in Munich?","We quote each website individually. The number of pages, languages, custom interactions and integrations shape the cost. Choose a starting point in the configurator above and send us your brief for a tailored estimate.","budget price investment fee rates"],
  ["package-scope","Pricing","What’s included in a web design package?","Our web design process covers planning, page layouts, responsive development and pre-launch checks. We agree on the exact pages, content responsibilities and integrations in your proposal. Essential, Signature and Bespoke are starting points you can adjust.","scope deliverables"],
  ["ongoing-costs","Pricing","What will I pay for after launch?","Plan for domain renewal and hosting. Depending on your setup, you may also need licences, a CMS subscription or ongoing maintenance. Ask us to separate recurring costs from the one-time build in your quote.","fees monthly support"],
  ["website-timeline","Process","How long does a website take to build?","We set a timeline after reviewing the scope and your content. A single landing page has fewer review stages than a multilingual shop with payments. If you have a launch date, include it in your brief so we can check feasibility.","deadline weeks delivery timing"],
  ["website-redesign","Process","Can you redesign my existing site without losing SEO?","We can plan a redesign around your existing search traffic. We review important pages, map changed URLs to redirects and check indexing after launch. Rankings can still fluctuate during a migration.","migration change google"],
  ["project-brief","Process","What do you need from me to get started?","Send us your goals, audience, current site and a description of what visitors should do. Brand guidelines, photos and draft copy help us identify what’s ready and what still needs to be created.","content start assets"],
  ["technical-seo","Search","Is SEO included in web design?","We address technical SEO during the build, including crawlable links, descriptive page titles, heading structure and mobile layouts. We can scope ongoing keyword research and content production separately.","google rankings"],
  ["ai-search","Search","How do you prepare my site for Google and AI search?","We write direct answers to customer questions, make important content available as text and connect related pages with descriptive links. Where appropriate, we add structured data that matches the visible content. No agency can guarantee an AI citation or a specific ranking.","aeo geo chatgpt visibility seo"],
  ["core-web-vitals","Search","How do you improve Core Web Vitals?","We check how quickly the main content appears, how promptly the page responds and whether layouts shift. We then optimise media, scripts and reserved space, and review real visitor data when available.","speed performance mobile lcp inp cls"],
  ["website-cms","Support","Can I edit my website myself?","Yes, if we include a content management system in the project. Tell us which pages, images or articles your team needs to update so we can plan the editing tools and handover.","cms update training"],
  ["multilingual-websites","Support","Can you build a website in German and English?","Yes. We can plan separate URLs for German and English pages, language navigation and hreflang annotations. We’ll agree on who supplies and approves each translation before development.","munich münchen deutsch international seo languages"],
  ["maintenance","Support","Can you help after the website goes live?","We can scope post-launch support around your needs, from software updates and performance reviews to new landing pages. Your proposal should specify the tasks, timing and costs covered.","maintenance hosting service"],
];
const itemsDe = [
  ["web-design-cost","Preise","Was kostet Webdesign in München?","Wir kalkulieren jede Website individuell. Entscheidend sind der Seitenumfang, die Zahl der Sprachen, die gewünschten Interaktionen und die Schnittstellen. Wählen Sie oben im Konfigurator ein Paket aus und senden Sie uns Ihre Angaben für eine persönliche Kostenschätzung.","budget preis kosten investition angebot"],
  ["package-scope","Preise","Was gehört zu einem Webdesign-Paket?","Wir planen die Website, gestalten die Seiten, entwickeln sie für verschiedene Bildschirmgrößen und testen sie vor der Veröffentlichung. Welche Seiten und Schnittstellen dazugehören und wer die Inhalte liefert, halten wir im Angebot fest. Die Pakete Essential, Signature und Bespoke können Sie anpassen.","umfang leistungen inhalte"],
  ["ongoing-costs","Preise","Welche Kosten fallen nach dem Start an?","Planen Sie die Verlängerung der Domain und das Hosting ein. Je nach System kommen Lizenzen, ein CMS-Abo oder Wartung hinzu. Auf Wunsch weisen wir im Angebot die laufenden Kosten getrennt von den einmaligen Entwicklungskosten aus.","gebühren monatlich folgekosten"],
  ["website-timeline","Ablauf","Wie lange dauert die Erstellung einer Website?","Sobald wir den Umfang und Ihre Inhalte kennen, erstellen wir einen Zeitplan. Eine einzelne Landingpage braucht weniger Abstimmung als ein mehrsprachiger Shop mit Zahlungssystem. Nennen Sie uns Ihren Wunschtermin, damit wir die Machbarkeit prüfen können.","dauer wochen lieferzeit fertigstellung"],
  ["website-redesign","Ablauf","Wie schützen Sie meine Sichtbarkeit bei einem Relaunch?","Wir prüfen, welche Seiten Suchzugriffe erhalten, planen Weiterleitungen für geänderte URLs und kontrollieren nach dem Start die Indexierung. Während der Umstellung können sich Platzierungen trotzdem verändern.","redesign migration google seo ranking"],
  ["project-brief","Ablauf","Was benötigen Sie zum Projektstart?","Schicken Sie uns Ihre Ziele, die Zielgruppe, den Link zur aktuellen Website und eine kurze Beschreibung der gewünschten Besucheraktion. Markenrichtlinien, Fotos und Textentwürfe helfen uns einzuschätzen, was noch fehlt.","inhalte start material briefing"],
  ["technical-seo","Suche","Ist SEO beim Webdesign enthalten?","Bei der Entwicklung kümmern wir uns um die technischen Grundlagen. Dazu gehören für Suchmaschinen zugängliche Links, aussagekräftige Seitentitel, eine logische Überschriftenstruktur und mobile Layouts. Laufende Keyword-Recherche und die Erstellung von Inhalten können wir separat anbieten.","google ranking suchmaschinenoptimierung"],
  ["ai-search","Suche","Wie bereiten Sie meine Website auf Google und die KI-Suche vor?","Wir beantworten Kundenfragen direkt, stellen wichtige Informationen als Text bereit und verknüpfen passende Seiten mit beschreibenden Links. Wo sinnvoll, ergänzen wir strukturierte Daten zum sichtbaren Inhalt. Niemand kann eine bestimmte Platzierung oder eine Erwähnung in KI-Antworten garantieren.","aeo geo chatgpt sichtbarkeit seo"],
  ["core-web-vitals","Suche","Wie verbessern Sie die Core Web Vitals?","Wir messen, wann die Hauptinhalte erscheinen, wie schnell die Seite reagiert und ob Elemente beim Laden springen. Dann optimieren wir Medien und Skripte und reservieren Platz für nachladende Inhalte. Wenn Messwerte echter Besucher vorliegen, beziehen wir sie ein.","geschwindigkeit performance mobil ladezeit lcp inp cls"],
  ["website-cms","Betreuung","Kann ich meine Website selbst bearbeiten?","Ja, wenn wir ein Content-Management-System einplanen. Sagen Sie uns, welche Seiten, Bilder oder Beiträge Ihr Team pflegen wird. Darauf stimmen wir den Editor und die Übergabe ab.","cms pflege schulung aktualisieren"],
  ["multilingual-websites","Betreuung","Können Sie eine Website auf Deutsch und Englisch entwickeln?","Ja. Wir planen eigene URLs für die deutschen und englischen Seiten, eine Sprachauswahl und hreflang-Verweise. Vor der Entwicklung klären wir, wer die Übersetzungen liefert und freigibt.","münchen international seo sprachen zweisprachig mehrsprachig"],
  ["maintenance","Betreuung","Unterstützen Sie uns nach der Veröffentlichung?","Wir stimmen die Betreuung auf Ihren Bedarf ab, von Software-Updates und Leistungstests bis zu neuen Landingpages. Im Angebot halten wir fest, welche Aufgaben, Zeiträume und Kosten dazugehören.","wartung hosting service support"],
];
const groupsEn=["All","Pricing","Process","Search","Support"];
const groupsDe=["Alle","Preise","Ablauf","Suche","Betreuung"];
const normalise=(text:string)=>text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g," ").trim();
const makeIndex=(rows:string[][])=>rows.map(row=>normalise(row.join(" ")));
const indexEn=makeIndex(itemsEn);
const indexDe=makeIndex(itemsDe);

export default function Questions({lang}: {lang: Lang}){
  const de = lang === "de";
  const items = de ? itemsDe : itemsEn;
  const groups = de ? groupsDe : groupsEn;
  const index = de ? indexDe : indexEn;
  const [query,setQuery]=useState("");
  const [group,setGroup]=useState(groups[0]);
  const [opened,setOpened]=useState("");
  const search=useRef<HTMLInputElement>(null);
  const stopWords = de ? ["der","die","das","und","fur","ich","wie","was","ist","in","bei","kann","sie","meine","ein","eine"] : ["a","the","how","do","i","you","my","can","is","what","does","in","to","for"];
  const terms=normalise(query).split(" ").filter(word=>!stopWords.includes(word));
  const matches=items.map((row,i)=>(group===groups[0]||group===row[1])&&terms.every(word=>index[i].includes(word)));
  const count=matches.filter(Boolean).length;
  useEffect(()=>{
    function reveal(){
      const id=window.location.hash.slice(1);
      if(!items.some(row=>row[0]===id))return;
      setQuery("");setGroup(groups[0]);setOpened(id);
      requestAnimationFrame(()=>document.getElementById(id)?.scrollIntoView({block:"start"}));
    }
    reveal();
    window.addEventListener("hashchange",reveal);
    return ()=>window.removeEventListener("hashchange",reveal);
  },[items, groups]);
  function toggle(id:string){
    const next=opened===id?"":id;
    setOpened(next);
    const url=new URL(location.href);
    url.hash=next;
    history.replaceState(history.state,"",url);
  }
  return <section className={s.faq} id="faq" aria-labelledby="faq-title">
    <div className={s.example}>
      <p className={s.label}>{de ? "Webdesign in München" : "Web design in Munich"}</p>
      <h2>{de ? "Eine Fahrschule, zwei Sprachen." : "One driving school, two languages."}</h2>
      <p>{de
        ? "Bei der Fahrschule Ali Qaderi in München fährt ein Lexus beim Scrollen durch die Stadt. Wer schon weiß, welchen Führerschein er machen möchte, kann Preise und Fahrzeuge auf Deutsch oder Persisch vergleichen."
        : "On the website we built for Ali Qaderi’s driving school in Munich, a Lexus moves through the city as you scroll. Learners can compare licence options, explore the cars and check prices in German or Persian."}</p>
      <Link href={localize("/case-studies#ali",lang)}>{de ? "Website der Fahrschule ansehen" : "View the driving school project"} <span aria-hidden="true">→</span></Link>
    </div>
    <h2 id="faq-title">{de ? "Fragen zum Webdesign" : "Web design FAQs"}</h2>
    <div className={s.search}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" width="21" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="M15 15l6 6"/></svg>
      <input ref={search} type="search" aria-label={de ? "Fragen zum Webdesign durchsuchen" : "Search web design questions"} placeholder={de ? "Fragen durchsuchen…" : "Search FAQs…"} value={query} onChange={e=>setQuery(e.target.value)}/>
      <output aria-live="polite">{count} / {items.length}</output>
    </div>
    <div className={s.filters} role="group" aria-label={de ? "Nach Thema filtern" : "Filter by topic"}>
      {groups.map(name=><button type="button" key={name} aria-pressed={group===name} onClick={()=>setGroup(name)}>{name}</button>)}
    </div>
    {items.map(([id,,question,answer],i)=><article key={id} id={id} hidden={!matches[i]}>
      <h3><button type="button" aria-expanded={opened===id} aria-controls={id+"-answer"} onClick={()=>toggle(id)}>
        <small>{String(i+1).padStart(2,"0")}</small>{question}<i aria-hidden="true"/>
      </button></h3>
      <div className={s.answer} id={id+"-answer"} aria-hidden={opened!==id} inert={opened!==id}>
        <div><p>{answer}
          {id === "technical-seo" && <>{" "}<Link href={localize("/services/seo",lang)}>{de ? "Unsere SEO-Leistungen" : "Explore our SEO services"}</Link></>}
          {id === "maintenance" && <>{" "}<Link href={localize("/services/marketing-growth",lang)}>{de ? "Online-Marketing nach dem Relaunch" : "Digital marketing after launch"}</Link></>}
          {id === "package-scope" && <>{" "}<a href="#investment">{de ? "Pakete vergleichen" : "Compare website packages"}</a></>}
        </p></div>
      </div>
    </article>)}
    {!count && <div className={s.empty}>{de ? "Keine Fragen zu dieser Auswahl." : "No questions match this filter."} <button onClick={()=>{setGroup(groups[0]);setQuery("");search.current?.focus()}}>{de ? "Suche zurücksetzen" : "Reset search"}</button></div>}
    <Link href="#contact">{de ? "Weitere Frage stellen" : "Ask another question"} <span aria-hidden="true">→︎</span></Link>
  </section>;
}
