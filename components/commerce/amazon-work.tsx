"use client";
import {useRef,useState, type TouchEvent} from "react";
import Image from "next/image";
import {localize,type Lang} from "@/lib/i18n";
import {ArrowRight,ArrowUpRight,ArrowLeft} from "@/components/icons";
import type {AmazonKind} from "@/app/(en)/services/amazon/content";
import s from "./amazon-work.module.css";

type Project = "one"|"plus"|"resin"|"coco"|"john";
type Slide = [string,string,string,string?];
const url="/commerce/";
const hpr="B0HKJTQKTB",alpha="B0HKK1QVKG";
const art:Record<Project,{title:string;path:string;slides:Slide[]}> = {
  one:{title:"Onélogy",path:"onelogy-amazon/",slides:[
    ["1","HPR Retinoid · product & texture","HPR Retinoid · Produkt und Textur",hpr],
    ["2","Alpha Arbutin · ingredients","Alpha Arbutin · Inhaltsstoffe",alpha],
    ["3","Discovery Set · range","Discovery Set · Sortiment","B0HN7F5MMM"],
    ["4","Niacinamide · product & application","Niacinamide · Produkt und Anwendung","B0GTKTDF7M"],
    ["5","PAD Azelaic · how to use it","PAD Azelaic · Anwendung","B0HKJTPPG3"],
    ["6","HPR Retinoid · pack comparison","HPR Retinoid · Packungsvergleich",hpr],
    ["7","Alpha Arbutin · product & texture","Alpha Arbutin · Produkt und Textur",alpha],
    ["8","Discovery Set · travel","Discovery Set · unterwegs","B0HN7F5MMM"],
  ]},
  plus:{title:"Onélogy A+",path:"onelogy-amazon/",slides:[
    ["plus3","HPR Retinoid · four-step guide","HPR Retinoid · vier Schritte",hpr],
    ["plus0","Onélogy · brand introduction","Onélogy · Markeneinstieg",hpr],
    ["plus1","Onélogy · formula","Onélogy · Formulierung",hpr],
    ["plus4","HPR Retinoid · routine","HPR Retinoid · Pflegeroutine",hpr],
  ]},
  resin:{title:"Fiberglas Discount",path:"fiberglas-amazon/",slides:[
    ["3","Resinpal 2401 · boat repairs","Resinpal 2401 · Bootsreparaturen","B09L5KSY9N"],
    ["4","Resinpal 2401 · material properties","Resinpal 2401 · Materialeigenschaften","B09L5KSY9N"],
    ["5","Resinpal 2401 · compatible fabrics","Resinpal 2401 · geeignete Gewebe","B09L5KSY9N"],
    ["6","Resinpal 2401 · moulds and bodywork","Resinpal 2401 · Formenbau und Karosserie","B09L5KSY9N"],
    ["2","Resinpal 2401 · product facts","Resinpal 2401 · Produktdaten","B09L5KSY9N"],
    ["1","Resinpal 2401 · resin and hardener","Resinpal 2401 · Harz und Härter","B09L5KSY9N"],
    ["8","Resinpal 2301 · model railways","Resinpal 2301 · Modelleisenbahnen","B0DPCR6R4F"],
    ["7","Resinpal 2301 · kit with glass fibre mat","Resinpal 2301 · Set mit Glasfasermatte","B0DPCR6R4F"],
  ]},
  coco:{title:"Coco Palm",path:"amazon/",slides:[
    ["coco2","XXL · dimensions","XXL · Abmessungen"],
    ["coco3","Material detail","Materialdetail"],
    ["coco7","Technical icons","Technische Symbole"],
    ["coco6","What’s included","Lieferumfang"],
    ["coco8","Storage","Aufbewahrung"],
    ["coco-aplus","A+ header","A+ Titelbild"],
    ["coco1","Pack shot","Verpackung"],
  ]},
  john:{title:"John’s",path:"amazon/",slides:[
    ["john2","Packaging · quantity","Verpackung · Menge"],
    ["john1","Format","Format"],
    ["john3","Scale diagram","Maßzeichnung"],
    ["john4","Product data","Produktdaten"],
    ["john5","Edition","Edition"],
    ["john6","Origin","Herkunft"],
    ["john7","Pack size","Packungsgröße"],
  ]}
};

const copy:Record<Project,[string,string,string,string]>={
  one:["A serum in a tablet.","Ein Serum in Tablettenform.",
    "The pack is small and the format unfamiliar. The gallery puts the tablet next to the finished serum, shows the four steps and lets a shopper compare starter, refill and travel packs.",
    "Die Packung ist klein, das Format ungewohnt. Die Galerie zeigt die Tablette neben dem fertigen Serum, erklärt die Anwendung in vier Schritten und vergleicht Starter-, Nachfüll- und Reisepackung."],
  plus:["Four steps, one glance.","Vier Schritte auf einen Blick.",
    "The A+ sequence on the HPR Retinoid listing shows the product in use. Each action has its own close-up, so shoppers can follow the routine without reading a long description.",
    "Im A+ Bereich des HPR-Retinoid-Listings hat jeder Handgriff seine eigene Nahaufnahme. So lässt sich die Anwendung auch ohne langen Beschreibungstext nachvollziehen."],
  resin:["Which resin fits the job?","Welches Harz passt zum Projekt?",
    "For Fiberglas Discount, our Amazon work connected paid campaigns with product page optimisation. Compare the Resinpal 2401 and 2301 galleries to see how each set is presented to shoppers.",
    "Bei Fiberglas Discount haben wir Werbekampagnen und die Optimierung der Produktseiten verbunden. Die Galerien für Resinpal 2401 und 2301 zeigen, wie Käufer die Sets unterscheiden können."],
  coco:["Scale without guesswork.","Die Größe im Blick.",
    "An annotated cube makes the 28 mm format easy to recognise. The gallery carries the same dimensions into the pack details and uses a separate wide composition for A+.",
    "Die Maßzeichnung macht das 28-mm-Format erkennbar. Die Galerie greift die Maße in den Produktdetails wieder auf. Für A+ entstand ein eigenes Querformat."],
  john:["From pack to product page.","Vom Karton zum Listing.",
    "The original pack photo gives us the colour and typography. In the finished designs the pack weight, dimensions and edition each have a dedicated frame.",
    "Das Verpackungsfoto liefert Farbe und Schriftbild. In den fertigen Motiven erhalten Gewicht, Abmessungen und Edition jeweils ein eigenes Bild."],
};
function Comparison({de}:{de:boolean}) {
  const [cut,setCut]=useState(44);
  return <section className={s.comparison} aria-label={de?"Bildvergleich":"Artwork comparison"}>
    <div>
      <span className={s.kicker}>John’s / {de?"Vom Foto zum Motiv":"From photo to artwork"}</span>
      <h3>{de?"Was aus einem Verpackungsfoto wird.":"What a single pack photo can become."}</h3>
      <p>{de?"Schieben Sie die Trennlinie. Links sehen Sie einen Ausschnitt der Originalaufnahme, rechts die Galeriegestaltung für John’s.":"Move the divider to compare a crop of the original packaging photo on the left with the finished gallery design for John’s on the right."}</p>
      <a href="#contact">{de?"Mein Produkt besprechen":"Discuss my product"} <ArrowUpRight/></a>
    </div>
    <div className={s.wipe}>
      <Image src="/commerce/amazon/john2.webp" fill unoptimized alt={de?"Galeriebild von John’s":"John’s gallery design"}/>
      <Image src="/commerce/amazon/john-source.webp" fill unoptimized alt={de?"Ausgangsfoto":"Source photo"} style={{clipPath:"inset(0 "+(100-cut)+"% 0 0)"}}/>
      <div className={s.rule} style={{left:cut+"%"}}><i><ArrowLeft/><ArrowRight/></i></div>
      <span>{de?"Originalfoto":"Source photo"}</span><span>{de?"Entwurf":"Design"}</span>
      <input type="range" min="0" max="100" value={cut} aria-label={de?"Anteil des Originalfotos":"Amount of source photo shown"} aria-valuetext={cut+"%"} onChange={e=>setCut(Number(e.currentTarget.value))}/>
    </div>
  </section>;
}
const format=(n:number)=>String(n).padStart(2,"0");
export function AmazonWork({kind,lang}:{kind:AmazonKind;lang:Lang}) {
  const de=lang==="de";
  const t=(a:string,b:string)=>de?b:a;
  const [brand,setBrand]=useState<Project>(kind==="aplus-content"?"plus":["ppc","account-management"].includes(kind)?"resin":kind==="catalog-management"?"coco":"one");
  const [pos,setPos]=useState(kind==="listing-optimization"?5:kind==="brand-store"?2:0);
  const viewer=useRef<HTMLDialogElement>(null);
  const start=useRef<[number,number] | null>(null);
  const group=art[brand],slides=group.slides;
  const [file,en,ger,asin]=slides[pos];
  const wide=brand==="plus"||file==="coco-aplus";
  const src=url+group.path+file+".webp";
  const alt=group.title+" · "+t(en,ger);
  const [head,headDe,body,bodyDe]=copy[brand];
  const step=(amount:number)=>setPos(p=>(p+amount+slides.length)%slides.length);
  const touch={
    onTouchStart(e:TouchEvent){const f=e.touches[0];start.current=[f.clientX,f.clientY]},
    onTouchEnd(e:TouchEvent){if(!start.current)return;const f=e.changedTouches[0];const dx=f.clientX-start.current[0],dy=f.clientY-start.current[1];start.current=null;if(Math.abs(dx)>48&&Math.abs(dx)>Math.abs(dy)*1.6)step(dx<0?1:-1)}
  };
  const nav=<div className={s.buttons}>
    <button type="button" aria-label={t("Previous image","Vorheriges Bild")} onClick={()=>step(-1)}><ArrowLeft/></button>
    <span aria-live="polite">{format(pos+1)} / {format(slides.length)}</span>
    <button type="button" aria-label={t("Next image","Nächstes Bild")} onClick={()=>step(1)}><ArrowRight/></button>
  </div>;
  return <section id="work" className={s.section} aria-labelledby="am-work-title">
    <div className={s.inside}>
      <div className={s.head}>
        <div><span className={s.kicker}>Amazon / {t("Selected work","Kundenprojekte")}</span>
          <h2 id="am-work-title">{t("Inside the listings.","Ein Blick ins Listing.")}</h2></div>
        <a href="#pricing">{t("See pricing","Zu den Preisen")} <ArrowUpRight/></a>
      </div>
      <div className={s.filter} role="group" aria-label={t("Choose a project","Kundenprojekt wählen")}>
        {(Object.keys(art) as Project[]).map(k=><button type="button" aria-pressed={brand===k} key={k} onClick={()=>{setBrand(k);setPos(0)}}>{art[k].title}</button>)}
      </div>
      <div className={s.frame} data-wide={wide}>
        <button type="button" className={s.cover} onClick={()=>viewer.current?.showModal()} aria-label={t("Enlarge image","Bild vergrößern")+" · "+alt} {...touch}>
          <Image unoptimized key={src} src={src} alt={alt} fill/>
          <span aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M4 10V4h6M14 4h6v6M20 14v6h-6M10 20H4v-6"/></svg></span>
        </button>
        <div className={s.story}>
          <div className={s.row}><span>{group.title}</span><span>{brand==="one"||brand==="plus"?"US / EN":"DE / DE"}</span></div>
          <h3>{t(head,headDe)}</h3>
          <p>{t(body,bodyDe)}</p>
          <div className={s.thumbs} role="group" aria-label={t("Gallery images","Galeriebilder")}>
            {slides.map(([img,a,b],idx)=><button type="button" key={img} aria-pressed={pos===idx} aria-label={format(idx+1)+" · "+t(a,b)} onClick={()=>setPos(idx)}><Image fill unoptimized alt="" src={url+group.path+img+"-sm.webp"}/></button>)}
          </div>
          <div className={s.desc}>
            <span aria-live="polite">{t(en,ger)}</span>{nav}
          </div>
          <div className={s.out}>
            {asin&&<a href={"https://www.amazon."+(brand==="resin"?"de":"com")+"/dp/"+asin} rel="noreferrer" target="_blank">{t("View on Amazon","Bei Amazon ansehen")} <ArrowUpRight/></a>}
            {brand==="resin"&&<a href={localize("/case-studies#selected-work",lang)}>{t("Case study","Fallstudie")} <ArrowUpRight/></a>}
            {asin&&<a className={s.mobilePrice} href="#pricing">{t("See pricing","Zu den Preisen")} <ArrowUpRight/></a>}
            {!asin&&<a href="#contact">{t("Plan my gallery","Galerie anfragen")} <ArrowUpRight/></a>}
          </div>
        </div>
      </div>
      {["agency","product-images","listing-optimization"].includes(kind)&&<Comparison de={de}/>}
      <dialog className={s.lightbox} ref={viewer} aria-label={alt} onKeyDown={e=>{if(e.key==="ArrowLeft")step(-1);if(e.key==="ArrowRight")step(1)}} onClick={e=>{if(e.target===viewer.current)viewer.current.close()}}>
        <div className={s.full} {...touch}><Image fill unoptimized src={src} alt={alt}/></div>
        <div className={s.controls}>{nav}<button type="button" onClick={()=>viewer.current?.close()}>{t("Close","Schließen")} ×</button></div>
      </dialog>
    </div>
  </section>
}
