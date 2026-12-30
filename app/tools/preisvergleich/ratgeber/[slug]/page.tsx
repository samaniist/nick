import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, ArrowLeft, ArrowDown, ArrowUp } from "@/components/icons";
import { JsonLd } from "@/app/structured-data";
import { organizationId, pageMetadata, siteUrl, websiteId } from "@/lib/site";
import { tools, guidesFor, type Kind } from "../../../_kit/catalog";
import Formula from "../formula";
import { groups, guides, number, guidePath, toolPath } from "../catalog";
import s from "../guide.module.css";

export const dynamicParams = false;
export function generateStaticParams() {
  return guides.map(({slug}) => ({slug}));
}
type Props = {params: Promise<{slug:string}>};
async function guideFor({params}: Props) {
  const {slug} = await params;
  return guides.find(g => g.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const guide = await guideFor(props);
  const base = pageMetadata(guidePath(guide.slug), guide.title, guide.description, "de_DE");
  const image = siteUrl("/services/preischeck-vorschau.jpg");
  return {
    ...base,
    openGraph: { ...base.openGraph, type: "article", images: [{ url: image, width: 1200, height: 630, alt: "Nexlytic Preischeck" }] },
    twitter: { ...base.twitter, images: [image] },
  };
}

export default async function GuidePage(props: Props) {
  const guide = await guideFor(props);
  const index = guides.indexOf(guide);
  const match = (Object.keys(guidesFor) as Kind[]).find(k => guidesFor[k].includes(guide.slug));
  const url = siteUrl(guidePath(guide.slug));
  const group = groups.find(g => g.entries.includes(guide))!;
  const related = group.entries.filter(g => g !== guide);
  const { example } = guide;
  const trial = toolPath + "#preischeck";
  const contact = toolPath + "#kontakt";
  const directory = toolPath + "#ratgeber";
  const trail = [["Nexlytic","/"],["Preischeck",toolPath],[guide.label, guidePath(guide.slug)]];
  return <div className={s.page} id="top">
    <header className={s.header}>
      <Link href="/" aria-label="Nexlytic Startseite"><Image src="/nexlytic.svg" alt="Nexlytic" width={142} height={32} priority/></Link>
      <nav aria-label="Hauptnavigation">
        <Link href={directory}>Alle Anleitungen</Link>
        <Link href={contact}>Kontakt</Link>
        <Link className={s.action} href={trial}>Zum Preischeck <ArrowUpRight/></Link>
      </nav>
    </header>
    <main>
      <article>
        <div className={s.hero}>
          <div className={s.lead}>
            <Link href={directory} className={s.eyebrow}><ArrowLeft/> Ratgeber {number(index)} / {group.title}</Link>
            <h1 className={guide.heading.split(" ").some(word => word.length > 19) ? s.longTitle : undefined}>{guide.heading}</h1>
            <p>{guide.intro}</p>
            <a className={s.jump} href="#anleitung">Zur Anleitung <ArrowDown/></a>
          </div>
          <figure className={s.example}>
            <figcaption><span className={s.eyebrow}>Rechenbeispiel</span>{example.title}</figcaption>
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
            <nav aria-label="Inhalt">
              <p className={s.eyebrow}>In dieser Anleitung</p>
              {guide.sections.map((part,i) => <a href={"#teil-" + (i+1)} key={part.title}><span>{number(i)}</span>{part.title}</a>)}
            </nav>
            <Link href={trial} className={s.action}>Preislisten vergleichen <ArrowUpRight/></Link>
          </aside>
          <div>
            {guide.sections.map((part,i) => <section id={"teil-"+(i+1)} className={s.step} key={part.title}>
              <p className={s.eyebrow}>Schritt {number(i)}</p>
              <h2>{part.title}</h2>
              <p>{part.text}</p>
              {part.steps && <ul>{part.steps.map(item => <li key={item}>{item}</li>)}</ul>}
              {part.formula && <Formula value={part.formula}/>}
            </section>)}
            <section className={s.answer}>
              <h2>{guide.question}</h2><p>{guide.answer}</p>
              {match && <Link className={s.action} href={tools[match].path} prefetch={false}>{tools[match].name} öffnen <ArrowUpRight/></Link>}
            </section>
            {guide.sources && <div className={s.sources}>
              <h2 className={s.eyebrow}>Offizielle Dokumentation</h2>
              {guide.sources.map(source => <a key={source.url} href={source.url} target="_blank" rel="noopener noreferrer">{source.label} <ArrowUpRight/></a>)}
            </div>}
          </div>
        </div>
      </article>
      <section className={s.banner}>
        <div><p className={s.eyebrow}>Nexlytic Preischeck</p><h2>Ihre Zahlen im Vergleich.</h2>
          <p>Prüfen Sie zwei Excel- oder CSV-Listen direkt im Browser. Ihre Dateien bleiben auf Ihrem Gerät.</p>
        </div>
        <div><Link href={trial} className={s.action}>Kostenlos vergleichen <ArrowUpRight/></Link>
          <Link className={s.jump} href={contact}>20 Zeilen kostenlos prüfen lassen <ArrowUpRight/></Link>
        </div>
      </section>
      <nav aria-label="Weiterlesen" className={s.related}>
        <p className={s.eyebrow}>Weiterlesen</p>
        {related.map(item => <Link href={guidePath(item.slug)} prefetch={false} key={item.slug}>{item.label} <ArrowUpRight/></Link>)}
      </nav>
    </main>
    <footer className={s.footer}>
      <Link href={directory}><ArrowLeft/> Alle Anleitungen</Link>
      <Link href="/impressum">Impressum</Link>
      <Link href="/datenschutz">Datenschutz</Link>
      <a href="#top" aria-label="Nach oben"><ArrowUp/></a>
    </footer>
    <JsonLd data={{
      "@context":"https://schema.org",
      "@graph":[
        {
          "@type":"Article", "@id":url+"#artikel", url, mainEntityOfPage:url, headline:guide.heading,
          description:guide.description, inLanguage:"de-DE", articleSection:group.title, datePublished:"2026-12-30",
          author:{"@id":organizationId}, publisher:{"@id":organizationId},
          image:siteUrl("/services/preischeck-vorschau.jpg"), isPartOf:{"@id":websiteId},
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
