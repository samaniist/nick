import Image from "next/image";
import { ArrowUpRight } from "@/components/icons";
import Badge from "./badge";
import s from "./catalog.module.css";

const digital = [
  ["Web design & development", "We map the questions your customers ask before they buy, then design the pages that answer them. We build landing pages, custom websites and WordPress sites, and handle relaunches and maintenance."],
  ["Brand strategy & identity", "We define who you’re speaking to and what sets you apart. You get a logo system, typography, colour palette and practical guidelines your team can use across web and print."],
  ["Search engine optimisation", "We audit indexing and page speed, research what people search for and improve the pages most likely to bring enquiries. For local businesses, we also work on location pages and Google Business Profiles."],
  ["Performance marketing", "We set up conversion tracking, run Google and Meta campaigns and test ads against landing pages. We use cost per qualified lead or sale to decide where the next euro goes."],
  ["Lead generation", "We build a path from the first click to a booked conversation. We connect lead magnets and forms to your CRM, automate follow-ups and help your sales team prioritise enquiries."],
];
const commerce = [
  ["Shopify", "We design storefronts, configure payments and shipping, and test the mobile checkout. For existing shops, we look for where customers drop out and improve those steps first."],
  ["Amazon", "We manage your seller account from product launch to ongoing PPC. We improve listing keywords, product imagery, A+ content and your Brand Store around how shoppers compare products."],
  ["WooCommerce", "We turn your WordPress site into a shop, configure product variations, tax and delivery rules, and resolve plugin conflicts that slow down browsing or checkout."],
  ["Shopware", "We build Shopware storefronts for complex catalogues, connect inventory systems and configure sales channels so your team can manage products across markets."],
];

function Chapter({shop = false}) {
  return <section id={shop ? "e-commerce" : "it-digital"} className={s.chapter}>
    <div className={s.sticky}>
      <p className={s.tag}>{shop ? "02 / Online retail" : "01 / Studio services"}</p>
      <h2>{shop ? "E-commerce" : <>Brand, web<br />& growth</>}</h2>
      <svg className={s.orbit} viewBox="-180 -105 360 210" aria-hidden="true">
        {Array.from({length:36}, (_,i)=><ellipse key={i} rx={shop ? 55 : 82} ry={shop ? 86 : 42}
          transform={`translate(${(i-17.5)*5} 0) rotate(${i*5})`} />)}
      </svg>
    </div>
    <div>{(shop ? commerce : digital).map(([name, copy],i)=>
      <details key={name} open={i===0}>
        <summary><small>0{i+(shop?6:1)}</small>{name}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12h20M12 2v20"/></svg></summary>
        <p>{copy}</p>
        <a href={name==="Performance marketing"?"/services/performance-marketing":"#contact"}>
          {name==="Performance marketing"?"Explore paid media":"Discuss a project"} <ArrowUpRight />
        </a>
      </details>)}</div>
  </section>
}

export default function ServiceCatalog(){
  return <div id="what-we-do" className={s.catalog}>
    <nav aria-label="Services"><a href="#it-digital">Digital</a><a href="#e-commerce">E-commerce</a><a href="#white-label">White-label</a><a href="#projects">Work</a></nav>
    <Chapter/><Chapter shop/>
    <section className={s.partner} id="white-label">
      <div>
        <p className={s.tag}>03 / White-label for agencies</p>
        <h2>Your name.<br/>Our team.</h2>
        <p className={s.body}>Keep the client relationship. Our Munich studio works behind the scenes on design, development and campaigns for agencies worldwide.</p>
        <ol>
          <li>Share the brief and your brand guidelines.</li>
          <li>Agree on a single project or ongoing capacity.</li>
          <li>Review the work and deliver it under your name.</li>
        </ol>
        <a className={s.cta} href="mailto:hello@nexlytic.de?subject=White-label%20partnership">Talk partnerships <ArrowUpRight/></a>
      </div>
      <Badge/>
    </section>
    <section id="projects" className={s.work}>
      <p className={s.tag}>04 / Selected projects</p>
      <h2>In practice.</h2>
      <div className={s.grid}>
        {[["MAG","mag","/mag","Renovation · Concept"],["Onelogy","onelogy","https://onelogy.com","Skincare · E-commerce"]].map(([title,file,url,category])=>
          <a key={file} href={url}>
            <div><Image src={`/case-studies/${file}-home.png`} alt={title+" website"} fill sizes="(max-width: 760px) 90vw, 44vw"/></div>
            <strong>{title} <ArrowUpRight/></strong>{category}
          </a>)}
      </div>
      <a className={s.cta} href="/case-studies">View all work <ArrowUpRight/></a>
    </section>
  </div>
}
