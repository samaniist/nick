"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import s from "./studio.module.css";

const items = [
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
const groups=["All","Pricing","Process","Search","Support"];
const normalise=(text:string)=>text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g," ").trim();
const index=items.map(row=>normalise(row.join(" ")));

export default function Questions(){
  const [query,setQuery]=useState("");
  const [group,setGroup]=useState("All");
  const [opened,setOpened]=useState("");
  const search=useRef<HTMLInputElement>(null);
  const terms=normalise(query).split(" ").filter(word=>!["a","the","how","do","i","you","my","can","is","what","does","in","to","for"].includes(word));
  const matches=items.map((row,i)=>(group==="All"||group===row[1])&&terms.every(word=>index[i].includes(word)));
  const count=matches.filter(Boolean).length;
  useEffect(()=>{
    function reveal(){
      const id=window.location.hash.slice(1);
      if(!items.some(row=>row[0]===id))return;
      setQuery("");setGroup("All");setOpened(id);
      requestAnimationFrame(()=>document.getElementById(id)?.scrollIntoView({block:"start"}));
    }
    reveal();
    window.addEventListener("hashchange",reveal);
    return ()=>window.removeEventListener("hashchange",reveal);
  },[]);
  function toggle(id:string){
    const next=opened===id?"":id;
    setOpened(next);
    const url=new URL(location.href);
    url.hash=next;
    history.replaceState(history.state,"",url);
  }
  return <section className={s.faq} id="faq" aria-labelledby="faq-title">
    <h2 id="faq-title">Web design FAQs</h2>
    <div className={s.search}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" width="21" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="M15 15l6 6"/></svg>
      <input ref={search} type="search" aria-label="Search web design questions" placeholder="Search FAQs…" value={query} onChange={e=>setQuery(e.target.value)}/>
      <output aria-live="polite">{count} / {items.length}</output>
    </div>
    <div className={s.filters} role="group" aria-label="Filter by topic">
      {groups.map(name=><button type="button" key={name} aria-pressed={group===name} onClick={()=>setGroup(name)}>{name}</button>)}
    </div>
    {items.map(([id,,question,answer],i)=><article key={id} id={id} hidden={!matches[i]}>
      <h3><button type="button" aria-expanded={opened===id} aria-controls={id+"-answer"} onClick={()=>toggle(id)}>
        <small>{String(i+1).padStart(2,"0")}</small>{question}<i aria-hidden="true"/>
      </button></h3>
      <div className={s.answer} id={id+"-answer"} aria-hidden={opened!==id} inert={opened!==id}>
        <div><p>{answer}</p></div>
      </div>
    </article>)}
    {!count && <div className={s.empty}>No questions match this filter. <button onClick={()=>{setGroup("All");setQuery("");search.current?.focus()}}>Reset search</button></div>}
    <Link href="#contact">Ask another question <span aria-hidden="true">→︎</span></Link>
  </section>;
}
