"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { AmazonKind } from "@/app/(en)/services/amazon/content";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "@/components/icons";
import { localize, type Lang } from "@/lib/i18n";
import s from "./amazon-demo.module.css";

type T = (english: string, german: string) => string;
type Props = { kind: AmazonKind; lang: Lang };
type Render = "parts" | "mark" | "detail" | "front" | "side" | "slant" | "flat" | "opened";
type Slide = [string, string, string, Render];
type Study = { title: string; caption: string; slides: Slide[] };
const index = (i: number) => String(i + 1).padStart(2, "0");

// This is our N/01 design exercise, rendered from the same model as the hero.
// The concept dimensions and planning inputs below never describe a client.
function study(kind: AmazonKind, t: T): Study {
  const caption = t("N/01 · Design study by Nexlytic", "N/01 · Designstudie von Nexlytic");
  switch (kind) {
    case "agency":
      return {
        title: t("Where are you losing buyers?", "Wo verlieren Sie Käufer?"),
        caption: t("Service finder", "Passende Leistung finden"),
        slides: [
          [t("Few visits", "Wenig Aufrufe"),t("Check the search result.","Suchergebnis prüfen."),
            t("Search for the exact product on a phone. If the title hides the size or product type, start with a review of one listing.","Suchen Sie das Produkt am Smartphone. Sind Größe oder Produktart im Titel kaum zu erkennen, lohnt sich zuerst die Prüfung eines Listings."),"front"],
          [t("Few orders","Wenig Käufe"),t("Answer the missing question.","Kaufhürden sichtbar machen."),
            t("If customers keep asking about fit, show the measurements in the gallery. Look at one product’s questions and return reasons before planning the shots.","Fragen Kunden oft nach der Passform, gehören die Maße in die Galerie. Fragen und Retourengründe zu einem Artikel helfen bei der Motivwahl."),"flat"],
          [t("High ad costs","Hohe Werbekosten"),t("Check the search terms you paid for.","Bezahlte Suchbegriffe prüfen."),
            t("Compare ad spend per order with the margin left after fulfilment, fees and returns. A PPC audit can flag searches that absorb the entire margin.","Vergleichen Sie die Werbekosten je Bestellung mit der Marge nach Versand, Gebühren und Retouren. Ein PPC-Audit zeigt, welche Suchbegriffe diese Marge aufzehren."),"opened"],
        ],
      };
    case "product-images":
      return {
        title: t("One product. Seven views.","Ein Produkt. Sieben Ansichten."),
        caption,
        slides: [
          [t("Main image","Hauptbild"),t("Recognisable at thumbnail size.","Schon im Kleinformat erkennbar."),
            t("A clean silhouette and a three-quarter view show the front, lid and depth in a single frame.","Die Dreiviertelansicht zeigt Vorderseite, Deckel und Tiefe. Die klare Silhouette bleibt auch als kleines Vorschaubild erkennbar."),"front"],
          [t("Inside","Aufbau"),t("What’s under the lid?","Was steckt unter dem Deckel?"),
            t("Separating the parts reveals both inserts. Buyers can see how the case is put together without reading a description.","Die auseinandergezogenen Ebenen zeigen beide Einsätze. Käufer sehen den Aufbau bereits beim Durchblättern."),"parts"],
          [t("Size","Maße"),t("Will it fit on my shelf?","Passt das ins Regal?"),
            t("A view from above keeps width and depth easy to compare. For client work we use the seller’s verified dimensions.","Die Draufsicht macht Breite und Tiefe vergleichbar. Bei Kundenprojekten nutzen wir die bestätigten Maße des Händlers."),"flat"],
          [t("Detail","Detail"),t("Give the eye a place to land.","Ein Detail im Fokus."),
            t("The close-up shows the grooves on the side tab. A specific detail tells the buyer more than the word ‘premium’.","Die Nahaufnahme zeigt die Rillen der seitlichen Lasche. So können Käufer die Verarbeitung selbst beurteilen."),"detail"],
          [t("Contents","Lieferumfang"),t("Which parts are included?","Was wird mitgeliefert?"),
            t("The front view labels the lid, two inserts and base individually, so buyers can check the contents at a glance.","In der Vorderansicht sind Deckel, zwei Einsätze und Boden einzeln beschriftet. Der Lieferumfang lässt sich direkt ablesen."),"side"],
          [t("Finishes","Farben"),t("See the finishes side by side.","Farben direkt vergleichen."),
            t("One angle, one crop, two finishes. Keeping the viewpoint fixed makes the colour change easy to judge.","Gleicher Winkel, gleicher Ausschnitt, zwei Farbtöne. So fällt der Unterschied sofort auf."),"slant"],
          [t("Signature","Prägung"),t("Close on the signature.","Die Prägung zum Schluss."),
            t("Light across the raised mark reveals its depth. The last image leaves a recognisable detail from the brand.","Seitliches Licht macht die Höhe des Emblems sichtbar. Das letzte Motiv zeigt ein Detail, an dem Käufer die Marke wiedererkennen."),"mark"],
        ],
      };
    case "aplus-content":
      return {
        caption, title:t("Inside an A+ page.","Eine A+ Seite im Detail."),
        slides:[
          [t("Opening","Einstieg"),t("Introduce the collection.","Die Kollektion vorstellen."),
            t("An opening image gives the range a recognisable look. A short line explains what makes the object different.","Ein Leitmotiv gibt der Serie einen eigenen Look. Eine kurze Zeile macht die Besonderheit des Produkts deutlich."),"slant"],
          [t("Function","Funktion"),t("Show the parts in order.","Den Aufbau zeigen."),
            t("The open view connects the two removable inserts to the case they belong to.","Die offene Ansicht zeigt, wie die beiden herausnehmbaren Einsätze in die Box gehören."),"parts"],
          [t("Detail","Detail"),t("Focus on the touchpoint.","Die Griffstelle erklären."),
            t("One enlarged detail shows the part a buyer will handle every time they open the case.","Die Vergrößerung zeigt das Detail, das Käufer bei jedem Öffnen berühren."),"detail"],
          [t("Size","Maße"),t("Help buyers check the fit.","Die Größe einordnen."),
            t("A plan view with two dimensions answers a practical question before the customer orders.","Die Draufsicht mit zwei Maßangaben beantwortet eine konkrete Frage vor dem Kauf."),"flat"],
          [t("Compare","Vergleich"),t("Make the choice clear.","Die Auswahl erleichtern."),
            t("A comparison shows the finishes in the same light. For your page, we choose the differences buyers actually ask about.","Der Vergleich zeigt beide Farben im gleichen Licht. Für Ihre Seite wählen wir die Unterschiede aus, nach denen Kunden tatsächlich fragen."),"front"],
        ],
      };
    case "brand-store":
      return {
        caption, title:t("Try the storefront.","Den Markenshop erkunden."),
        slides:[
          [t("Home","Startseite"),t("A first visit to the brand.","Der erste Markenbesuch."),
            t("A broad brand search leads to the collection. Select a finish to see the landing page for a more specific search.","Eine allgemeine Markensuche führt zur Kollektion. Wählen Sie eine Farbe, um die Zielseite für eine genauere Suche zu sehen."),"opened"],
          ["Amber",t("Arrive at the right colour.","Direkt zur gewünschten Farbe."),
            t("An ad for the amber model leads to the amber edition. The customer sees the exact finish from the ad.","Die Anzeige für das Modell in Bernstein führt zur passenden Edition. Käufer erkennen genau die gezeigte Variante wieder."),"slant"],
          ["Glacier",t("Keep the edition in view.","Die Edition im Blick behalten."),
            t("On the cool edition page, the product and its image change together. A shopper can return to the collection in one step.","Auf der Seite der kühlen Edition wechseln Produkt und Motiv gemeinsam. Ein Schritt führt zurück zur Kollektion."),"slant"],
        ],
      };
    case "listing-optimization":
      return {
        caption, title:t("Read the rewrite.","Ein Listing im Vergleich."),
        slides:[
          [t("Rewritten","Überarbeitet"),t("Put the buying criteria first.","Kaufkriterien nach vorn."),
            t("Product type, number of inserts and finish appear together. The first bullet explains what the buyer can remove.","Produktart, Anzahl der Einsätze und Farbe stehen zusammen. Der erste Stichpunkt erklärt, was der Käufer herausnehmen kann."),"front"],
          [t("First draft","Erster Entwurf"),t("What’s missing here?","Was fehlt hier?"),
            t("The original draft praises quality but gives no indication of the contents or colour. Compare the revised title and first bullet.","Der erste Entwurf lobt die Qualität. Welche Teile dabei sind und welche Farbe geliefert wird, bleibt offen. Vergleichen Sie Titel und ersten Stichpunkt."),"front"],
        ],
      };
    case "catalog-management":
      return {
        caption, title:t("Follow the selected variant.","Die Variante nachverfolgen."),
        slides:[
          [t("Mismatch","Falsches Bild"),t("The SKU and image disagree.","SKU und Bild passen nicht zusammen."),
            t("The selected Glacier variant pulls in the Amber image. Compare the seller’s source file with the published child ASIN.","Die ausgewählte Glacier-Variante zeigt das Bild von Amber. Prüfen Sie die Quelldatei des Händlers gegen die veröffentlichte Child-ASIN."),"front"],
          [t("Correction","Korrektur"),t("Match the image to the child SKU.","Bild der richtigen SKU zuordnen."),
            t("The Glacier row now points to its own asset. After a real upload we would check the processing report and the live selector.","Die Glacier-Zeile verweist jetzt auf die richtige Datei. Nach einem echten Upload prüfen wir Verarbeitungsbericht und Live-Auswahl."),"front"],
        ],
      };
    case "ppc":
      return {
        caption:t("Illustrative numbers · PPC review","Beispielwerte · PPC-Prüfung"),
        title:t("When does a click pay off?","Wann lohnt sich ein Klick?"),
        slides:[
          [t("Product term","Produktbegriff"),t("Review the cost per order.","Kosten je Bestellung prüfen."),
            t("A specific term brings 8 orders from 100 clicks in this example. Move the cost per click to see how much of the margin remains.","Ein konkreter Begriff bringt im Beispiel 8 Bestellungen aus 100 Klicks. Ändern Sie den Klickpreis und beobachten Sie die verbleibende Marge."),"opened"],
          [t("Broad term","Breiter Begriff"),t("Test the same bid on a broader search.","Dasselbe Gebot für eine breite Suche."),
            t("With 2 orders from 100 clicks, the same click price can exceed the available margin. Check search relevance before raising the bid.","Bei 2 Käufen aus 100 Klicks kann derselbe Klickpreis die Marge aufzehren. Prüfen Sie die Relevanz der Suchanfrage vor einer Gebotserhöhung."),"opened"],
        ],
      };
    case "account-management":
      return {
        caption:t("Illustrative numbers · Weekly plan","Beispielwerte · Wochenplan"),
        title:t("Can stock cover the campaign?","Reicht der Bestand für die Kampagne?"),
        slides:[
          [t("Current pace","Aktueller Absatz"),t("Check the refill date.","Liefertermin prüfen."),
            t("At six units a day, 120 units last 20 days. Move the delivery date to see when you would need to act.","Bei sechs Stück pro Tag reicht der Bestand von 120 Stück für 20 Tage. Verschieben Sie den Liefertermin, um den Handlungsbedarf zu sehen."),"opened"],
          [t("Promotion","Aktion"),t("Review the promotion before launch.","Aktion vor dem Start prüfen."),
            t("If demand doubles to twelve units a day, check with the supplier before increasing ad spend. Confirm arrival and receiving time.","Bei zwölf Stück pro Tag klären wir vor einer Budgeterhöhung, wann der Nachschub eintrifft und ab wann die Ware tatsächlich verkaufsbereit ist."),"opened"],
        ],
      };
  }
}

function Asset({ file, small = false, alt = "" }: {file: Render; small?: boolean; alt?: string}) {
  const size = small ? 144 : 1152;
  return <Image src={"/commerce/demo/" + file + (small ? "-sm" : "") + ".webp"}
    width={size} height={size} alt={alt} draggable={false} unoptimized />;
}

function Artwork({ kind, step, t, file }: Pick<Props, "kind"> & {step:number; t:T; file:Render}) {
  const listing = kind === "listing-optimization", catalogue = kind === "catalog-management";
  const alt = {
    front:t("N/01 presentation case in black and amber seen from the front and above","N/01 Präsentationsbox in Schwarz und Bernstein, schräg von oben gesehen"),
    parts:t("The lid and two separate inserts suspended above the case","Deckel und zwei separate Einsätze über der Box"),
    detail:t("Close-up of the grooved pull tab on the side","Nahaufnahme der geriffelten Lasche an der Seite"),
    flat:t("N/01 from above, showing the footprint of the lid","N/01 von oben mit den Außenmaßen des Deckels"),
    mark:t("Close-up of the raised N on the lid","Nahaufnahme des erhabenen N auf dem Deckel"),
    opened:t("Angled view of the open N/01 case","Schrägansicht der offenen N/01 Box"),
    slant:t("N/01 seen from one corner, with two inserts visible","N/01 über Eck mit zwei sichtbaren Einsätzen"),
    side:t("The case viewed from the front with its four layers separated","Frontalansicht der Box mit ihren vier getrennten Ebenen"),
  }[file];
  if (listing || catalogue) return <div className={s.listing}>
    <div className={s.product} data-cool={catalogue && step === 1}><Asset file={file} alt={catalogue && step ? t("N/01 presentation case in Glacier","N/01 Präsentationsbox in Glacier") : alt}/></div>
    <div>
      <span className={s.micro}>N/01 &nbsp; / &nbsp; {catalogue ? "SKU N01-GL" : t("Title","Titel")}</span>
      <strong>{catalogue ? "N/01 · Glacier" : step === 0
        ? t("N/01 presentation case with two removable inserts, black and amber","N/01 Präsentationsbox mit zwei herausnehmbaren Einsätzen, Schwarz und Bernstein")
        : t("N/01 Premium Box","N/01 Premium Box")}</strong>
      <div className={s.bullet}>
        <span className={s.micro}>{catalogue ? t("Image file","Bilddatei") : t("First bullet","Erster Stichpunkt")}</span>
        <p>{catalogue ? (step ? "n01-glacier.webp" : "n01-amber.webp") : step === 0
          ? t("Lift out both inserts individually to reach the lower compartment.","Beide Einsätze lassen sich einzeln entnehmen. So kommen Sie an das untere Fach.")
          : t("Exceptional quality for every occasion.","Besondere Qualität für jeden Anlass.")}</p>
      </div>
    </div>
  </div>;
  if (kind === "brand-store") return <div className={s.shop} data-cool={step===2} data-collection={step===0}>
    <span className={s.micro}>N/01 &nbsp; / &nbsp; {t("Collection","Kollektion")}</span>
    <strong>{[t("Two tones.","Zwei Farben."),"Amber.","Glacier."][step]}</strong>
    <Asset file={file} alt={alt}/>
    {step===0 && <Asset file="front" alt="N/01 in Glacier"/>}
    <span className={s.shopFoot}>{step ? "N/01 — " + (step===1 ? "AM" : "GL") : "Amber  /  Glacier"}</span>
  </div>;
  const pair = (kind === "aplus-content" && step === 4) || (kind === "product-images" && step === 5);
  if (pair) return <div className={s.pair}>
    {["Amber","Glacier"].map(name=><div key={name}><Asset file={file} alt={"N/01 · "+name}/><strong>{name}</strong></div>)}
  </div>;
  if (file==="flat") return <div className={s.plan}>
    <div>
      <Asset file={file} alt={alt}/>
      <span>166 mm</span><span>154 mm</span>
    </div>
    <small className={s.micro}>{t("Concept dimensions","Konzeptmaße")}</small>
  </div>;
  if (file==="side") return <div className={s.parts}>
    <Asset file={file} alt={alt}/>
    <div>{[t("Lid","Deckel"),t("Inserts × 2","Einsätze × 2"),t("Base","Boden")].map(label=><strong key={label}>{label}</strong>)}</div>
  </div>;
  return <div className={s.poster} data-file={file}>
    <Asset file={file} alt={alt}/>
    {file!=="front" && <div>
      <span className={s.micro}>N/01 &nbsp; / &nbsp; Edition 01</span>
      <strong>{file==="parts" ? t("Layer by layer.","Schicht für Schicht.")
        : file==="detail" ? t("In your grip.","Im Griff.")
        : file==="slant" ? t("Two inserts. One case.","Zwei Einsätze. Eine Box.")
        : file==="opened" ? t("Look inside.","Ein Blick hinein.") : t("The mark.","Die Prägung.")}</strong>
    </div>}
  </div>;
}

function Planner({stock, step, t, lang}: {stock:boolean;step:number;t:T;lang:Lang}) {
  const [value,setValue] = useState(stock ? 14 : 64);
  const money = (cents:number) => new Intl.NumberFormat(lang==="de" ? "de-DE":"en-IE",
    {style:"currency",currency:"EUR",minimumFractionDigits:cents % 100 ? 2 : 0}).format(cents/100);
  const orders = step ? 2 : 8;
  const days = step ? 10 : 20;
  const delta = stock ? days-value : orders*10-value; // 100 clicks × CPC in cents = spend in euros
  const gap = Math.abs(delta);
  const daysLabel = (n:number) => n + (n===1 ? t(" day"," Tag") : t(" days"," Tage"));
  const label = stock
    ? delta < 0 ? t("Forecast stockout","Erwartete Bestandslücke") : t("Stock buffer","Bestandspuffer")
    : t("After advertising","Nach Werbekosten");
  const result = stock ? daysLabel(gap) : money(100*delta);
  const entries = stock ? [
    [t("Stock","Bestand"),t("120 units","120 Stück")],
    [t("Daily sales","Pro Tag"),step ? "12" : "6"],
    [t("Coverage","Reichweite"),daysLabel(days)],
  ] : [
    [t("Clicks","Klicks"),"100"],
    [t("Orders","Käufe"),String(orders)],
    [t("Ad spend","Werbekosten"),money(value*100)],
  ];
  return <div className={s.planner}>
    <dl>{entries.map(([key,n])=><div key={key}><dt>{key}</dt><dd>{n}</dd></div>)}</dl>
    <div className={s.outcome} data-loss={delta<0}>
      <span>{label}</span>
      <output aria-label={label}>{result}</output>
      <small>{stock ? t("Assumes steady demand until restocking.","Gleichbleibender Absatz bis zur Auffüllung.")
       : t("€10 contribution per order before ads and fixed costs.","10 € Deckungsbeitrag je Kauf vor Werbung und Fixkosten.")}</small>
    </div>
    <label>
      <span>{stock ? t("Time to restock","Zeit bis zum Nachschub") : t("Cost per click","Klickpreis")}</span>
      <b>{stock ? daysLabel(value) : money(value)}</b>
      <input type="range" min={1} max={stock ? 30 : 120} value={value}
        aria-valuetext={stock ? daysLabel(value) : money(value)}
        onChange={event=>setValue(Number(event.currentTarget.value))}/>
    </label>
  </div>;
}

export function AmazonDemo(props:Props) {
  return <Experience key={props.kind} {...props}/>;
}

function Experience({kind,lang}:Props) {
  const t:T = (en,de)=>lang==="de" ? de : en;
  const data = study(kind,t);
  const gallery = kind==="product-images", hub = kind==="agency";
  const planner = kind==="ppc" || kind==="account-management";
  const [step, setStep] = useState(0);
  const start = useRef<[number,number] | null>(null);
  const [label, heading, body, file] = data.slides[step];
  const total = data.slides.length;
  const advance = (by:number) => setStep(i=>(i+by+total)%total);
  const caption = hub ? t("N/01 · In-house design study","N/01 · Eigene Designstudie") : data.caption;
  const button = hub ? [t("Review a listing","Listing prüfen lassen"),t("Explore image design","Bildgestaltung ansehen"),t("Explore PPC audits","PPC-Audit ansehen")][step] :
    kind==="ppc" ? t("See the PPC audit","PPC-Audit ansehen") :
    kind==="account-management" ? t("Compare monthly plans","Monatspakete vergleichen") :
    t("See scope and prices","Umfang und Preise ansehen");
  const destination = hub ? localize("/services/amazon/"+["listing-optimization","product-images","ppc"][step],lang) : kind==="ppc" ? "#audits" : "#pricing";
  return (
    <section id="studio" className={s.studio} aria-label={data.title}>
      <div id={hub || kind==="ppc" ? undefined : "example"} className={s.inside}>
        <div className={s.top}>
          <div className={s.cap}>{data.caption}</div>
          <h2>{data.title}</h2>
        </div>
        <div className={s.preview}>
          <div className={s.art} data-planner={planner}
            onTouchStart={event=>{
              start.current = !planner && event.touches.length===1 ? [event.touches[0].clientX,event.touches[0].clientY] : null;
            }}
            onTouchCancel={()=>{start.current=null;}}
            onTouchEnd={event=>{
              if (!start.current || !event.changedTouches.length) return;
              const dx = event.changedTouches[0].clientX-start.current[0];
              const dy = event.changedTouches[0].clientY-start.current[1];
              if (Math.abs(dx)>50 && Math.abs(dx)>Math.abs(dy)*1.5) advance(dx<0 ? 1 : -1);
              start.current=null;
            }}>
            {planner ? <Planner stock={kind==="account-management"} step={step} lang={lang} t={t}/> :
              <div className={s.canvas} key={step}><Artwork file={file} kind={kind} step={step} t={t}/></div>}
          </div>
          {hub && <small className={s.imageCredit}>{caption}</small>}
        </div>
        <div className={s.tools}>
          <div className={gallery ? s.thumbnails : s.options} role="group" aria-label={data.title}>
            {data.slides.map(([text,,,render],i)=><button key={text} type="button" aria-pressed={i===step}
              aria-label={gallery ? index(i)+" · "+text : text} onClick={()=>setStep(i)}>
              {gallery ? <Asset file={render} small/> : text}
            </button>)}
          </div>
          <div className={s.info} aria-live="polite" aria-atomic="true">
            <div className={s.meta}>{index(step)} / {index(total)} <span/>{label}</div>
            <h3>{heading}</h3>
            <p>{body}</p>
          </div>
          <div className={s.actions}>
            <a href={destination}>{button} <ArrowUpRight/></a>
            {total>3 && <div>
              <button type="button" aria-label={t("Previous view","Vorherige Ansicht")} onClick={()=>advance(-1)}><ArrowLeft/></button>
              <button type="button" aria-label={t("Next view","Nächste Ansicht")} onClick={()=>advance(1)}><ArrowRight/></button>
            </div>}
          </div>
        </div>
      </div>
    </section>
  );
}
