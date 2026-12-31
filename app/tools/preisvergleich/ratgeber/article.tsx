import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, ArrowLeft, ArrowDown, ArrowUp } from "@/components/icons";
import LanguageSwitch from "@/components/language-switch";
import { JsonLd } from "@/app/structured-data";
import { organizationId, pageMetadata, siteUrl, websiteId } from "@/lib/site";
import { guideSlugs, localize, type Lang } from "@/lib/i18n";
import { getTools, guidesFor, type Kind } from "../../_kit/catalog";
import Formula from "./formula";
import { getGroups, getGuides, number, guidePath } from "./catalog";
import s from "./guide.module.css";

export type GuideProps = { params: Promise<{ slug: string }> };
const publicSlug = (key: string, lang: Lang) => lang === "en" ? guideSlugs[key] : key;

export function guideParams(lang: Lang) {
  return getGuides(lang).map(({slug}) => ({slug: publicSlug(slug, lang)}));
}

function guideFor(slug: string, lang: Lang) {
  return getGuides(lang).find(g => publicSlug(g.slug, lang) === slug) ?? notFound();
}

const preview = (lang: Lang) => siteUrl(lang === "en" ? "/nexlytic-studio.jpg" : "/services/preischeck-vorschau.jpg");

export function guideMetadata(slug: string, lang: Lang) {
  const guide = guideFor(slug, lang);
  const base = pageMetadata(guidePath(guide.slug, lang), guide.title, guide.description, lang === "en" ? "en_GB" : "de_DE");
  const image = preview(lang);
  return {
    ...base,
    openGraph: {
      ...base.openGraph, type: "article",
      images: [{ url: image, width: 1200, height: 630, alt: lang === "en" ? "Nexlytic" : "Nexlytic Preischeck" }],
    },
    twitter: { ...base.twitter, images: [image] },
  };
}

export function GuideArticle({ slug, lang }: { slug: string; lang: Lang }) {
  const guide = guideFor(slug, lang);
  const en = lang === "en";
  const index = getGuides(lang).indexOf(guide);
  const tools = getTools(lang);
  const match = (Object.keys(guidesFor) as Kind[]).find(k => guidesFor[k].includes(guide.slug));
  const path = guidePath(guide.slug, lang);
  const url = siteUrl(path);
  const group = getGroups(lang).find(g => g.entries.includes(guide))!;
  const related = group.entries.filter(g => g !== guide);
  const { example } = guide;
  const toolPath = tools.preischeck.path;
  const trial = toolPath + "#preischeck";
  const contact = toolPath + "#kontakt";
  const directory = toolPath + "#ratgeber";
  const home = localize("/", lang);
  const trail = [["Nexlytic",home],[tools.preischeck.name,toolPath],[guide.label,path]];
  const allGuides = en ? "All guides" : "Alle Anleitungen";
  const readNext = en ? "Related guides" : "Weiterlesen";
  return <div className={s.page} id="top">
    <header className={s.header}>
      <Link href={home} aria-label={en ? "Nexlytic home" : "Nexlytic Startseite"}><Image src="/nexlytic.svg" alt="Nexlytic" width={142} height={32} priority/></Link>
      <nav aria-label={en ? "Main navigation" : "Hauptnavigation"}>
        <Link href={directory}>{allGuides}</Link>
        <Link href={contact}>{en ? "Contact" : "Kontakt"}</Link>
        <Link className={s.action} href={trial}>{en ? "Compare prices" : "Zum Preischeck"} <ArrowUpRight/></Link>
      </nav>
      <LanguageSwitch/>
    </header>
    <main>
      <article>
        <div className={s.hero}>
          <div className={s.lead}>
            <Link href={directory} className={s.eyebrow}><ArrowLeft/> {en ? "Guide" : "Ratgeber"} {number(index)} / {group.title}</Link>
            <h1 className={guide.heading.split(" ").some(word => word.length > 19) ? s.longTitle : undefined}>{guide.heading}</h1>
            <p>{guide.intro}</p>
            <a className={s.jump} href="#anleitung">{en ? "Go to the steps" : "Zur Anleitung"} <ArrowDown/></a>
          </div>
          <figure className={s.example}>
            <figcaption><span className={s.eyebrow}>{en ? "Worked example" : "Rechenbeispiel"}</span>{example.title}</figcaption>
            <table aria-label={example.title}>
              <thead><tr>{example.columns.map(column => <th key={column} scope="col">{column}</th>)}</tr></thead>
              <tbody>{example.rows.map((row,i) => <tr key={i}>
                <th scope="row">{row[0]}</th>{row.slice(1).map((cell,j) => <td key={j}>{cell}</td>)}
              </tr>)}</tbody>
            </table>
            <p>{example.takeaway}</p>
          </figure>
        </div>
        <div className={s.body} id="anleitung">
          <aside>
            <nav aria-label={en ? "Contents" : "Inhalt"}>
              <p className={s.eyebrow}>{en ? "In this guide" : "In dieser Anleitung"}</p>
              {guide.sections.map((part,i) => <a href={"#teil-" + (i+1)} key={part.title}><span>{number(i)}</span>{part.title}</a>)}
            </nav>
            <Link href={trial} className={s.action}>{en ? "Compare price lists" : "Preislisten vergleichen"} <ArrowUpRight/></Link>
          </aside>
          <div>
            {guide.sections.map((part,i) => <section id={"teil-"+(i+1)} className={s.step} key={part.title}>
              <p className={s.eyebrow}>{en ? "Step" : "Schritt"} {number(i)}</p>
              <h2>{part.title}</h2>
              <p>{part.text}</p>
              {part.steps && <ul>{part.steps.map(item => <li key={item}>{item}</li>)}</ul>}
              {part.formula && <Formula value={part.formula} lang={lang}/>}
            </section>)}
            <section className={s.answer}>
              <h2>{guide.question}</h2><p>{guide.answer}</p>
              {match && <Link className={s.action} href={tools[match].path} prefetch={false}>
                {en ? tools[match].name : tools[match].name + " öffnen"} <ArrowUpRight/>
              </Link>}
            </section>
            {guide.slug === "verkaufspreise-automatisch-berechnen" && <div className={s.sources}>
              <h2 className={s.eyebrow}>{en ? "Selling on Amazon" : "Verkauf auf Amazon"}</h2>
              <p>{en ? "How much of your margin is left for advertising after product costs, returns and marketplace fees?" : "Wie viel Spielraum bleibt nach Wareneinsatz, Retouren und Verkaufsgebühren für Werbung?"}</p>
              <Link href={localize("/services/amazon#example",lang)}>{en ? "Calculate your break-even ACoS" : "Break-even-ACoS für Amazon berechnen"} <ArrowUpRight/></Link>
            </div>}
            {guide.slug === "shopify-preise-automatisch-aktualisieren" && <div className={s.sources}>
              <h2 className={s.eyebrow}>{en ? "Shopify product data" : "Shopify-Produktdaten"}</h2>
              <p>{en ? "Need help matching supplier SKUs to Shopify variants before an import?" : "Brauchen Sie beim Zuordnen Ihrer Lieferantendaten zu Shopify-Varianten Unterstützung?"}</p>
              <Link href={localize("/services/shopify/product-import",lang)}>{en ? "Shopify product import and CSV cleanup" : "Shopify-Produktimport und CSV-Bereinigung"} <ArrowUpRight/></Link>
            </div>}
            {guide.sources && <div className={s.sources}>
              <h2 className={s.eyebrow}>{en ? "Official documentation" : "Offizielle Dokumentation"}</h2>
              {guide.sources.map(source => <a key={source.url} href={source.url} target="_blank" rel="noopener noreferrer">{source.label} <ArrowUpRight/></a>)}
            </div>}
          </div>
        </div>
      </article>
      <section className={s.banner}>
        <div><p className={s.eyebrow}>{en ? "Nexlytic price comparison" : "Nexlytic Preischeck"}</p>
          <h2>{en ? "Compare your own figures." : "Ihre Zahlen im Vergleich."}</h2>
          <p>{en ? "Check two Excel or CSV price lists in your browser. Both files stay on your device." : "Prüfen Sie zwei Excel- oder CSV-Listen direkt im Browser. Ihre Dateien bleiben auf Ihrem Gerät."}</p>
        </div>
        <div><Link href={trial} className={s.action}>{en ? "Compare for free" : "Kostenlos vergleichen"} <ArrowUpRight/></Link>
          <Link className={s.jump} href={contact}>{en ? "Get a free review of 20 rows" : "20 Zeilen kostenlos prüfen lassen"} <ArrowUpRight/></Link>
        </div>
      </section>
      <nav aria-label={readNext} className={s.related}>
        <p className={s.eyebrow}>{readNext}</p>
        {related.map(item => <Link href={guidePath(item.slug,lang)} prefetch={false} key={item.slug}>{item.label} <ArrowUpRight/></Link>)}
      </nav>
    </main>
    <footer className={s.footer}>
      <Link href={directory}><ArrowLeft/> {allGuides}</Link>
      <Link href={localize("/services/e-commerce", lang)}>{en ? "E-commerce services" : "E-Commerce"}</Link>
      <Link href={localize("/impressum", lang)}>{en ? "Legal notice" : "Impressum"}</Link>
      <Link href={localize("/datenschutz", lang)}>{en ? "Privacy" : "Datenschutz"}</Link>
      <a href="#top" aria-label={en ? "Back to top" : "Nach oben"}><ArrowUp/></a>
    </footer>
    <JsonLd data={{
      "@context":"https://schema.org",
      "@graph":[
        {
          "@type":"Article", "@id":url+"#artikel", url, mainEntityOfPage:url, headline:guide.heading,
          description:guide.description, inLanguage:en ? "en-GB" : "de-DE", articleSection:group.title, datePublished:"2026-12-30",
          author:{"@id":organizationId}, publisher:{"@id":organizationId},
          image:preview(lang), isPartOf:{"@id":websiteId},
          citation:guide.sources?.map(source => source.url),
        },
        {
          "@type":"BreadcrumbList", itemListElement:trail.map(([name,href],i) =>
            ({"@type":"ListItem",position:i+1,name,item:siteUrl(href)})),
        },
      ],
    }}/>
  </div>;
}
