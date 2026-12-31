import { ServiceData } from "@/app/structured-data";
import LanguageSwitch from "@/components/language-switch";
import { localize, type Lang } from "@/lib/i18n";
import { pageMetadata } from "@/lib/site";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "@/components/icons";
import Badge from "./badge";
import { categories, getCategories } from "./categories";
import { Chapter } from "./service-catalog";
import ServicesFooter from "./services-footer";
import s from "./catalog.module.css";

export type CategoryProps = { params: Promise<{ category: string }> };
export const categoryPaths = () => categories.map(({slug}) => ({category: slug}));

function resolveCategory(slug: string, lang: Lang) {
  const list = getCategories(lang);
  const index = list.findIndex(item => item.slug === slug);
  if (index < 0) notFound();
  return { category: list[index], index, next: list[(index+1)%list.length] };
}

export function categoryMetadata(slug: string, lang: Lang) {
  const {category} = resolveCategory(slug, lang);
  return pageMetadata(localize(`/services/${slug}`, lang), category.searchTitle,
    category.description, lang === "de" ? "de_DE" : "en_GB");
}

export default function Category({slug,lang}: {slug:string;lang:Lang}) {
  const de = lang === "de";
  const {category, index, next} = resolveCategory(slug, lang);
  const [name, file, href, caption] = category.example;
  const {question, steps: decisions} = category.buyingGuide;
  const steps = de
    ? ["Anfrage erfassen", "Kontakt im CRM abgleichen", "Rückmeldung zuweisen", "Termin bestätigen"]
    : ["Capture the enquiry","Match the CRM record","Assign a follow-up","Confirm the appointment"];
  return <main id="top"><div className={s.catalog}>
    <div className={s.detail}>
      <header>
        <Link href={localize(`/services#${slug}`,lang)}>{de ? "Alle Leistungen" : "All services"}</Link>
        <LanguageSwitch/>
        <a href="#contact">{de ? "Projekt anfragen" : "Start a project"} <ArrowUpRight/></a>
      </header>
      <p className={s.tag}>0{index+1} / Nexlytic · {de ? "München" : "Munich"}</p>
      <h1>{category.heading}</h1>
    </div>
    <Chapter lang={lang} index={index} full/>
    <section className={s.planning} aria-labelledby="planning">
      <p className={s.tag}>{de ? "Projektplanung" : "Planning your project"}</p>
      <h2 id="planning">{question}</h2>
      <ol>
        {decisions.map(([label, explanation]) =>
          <li key={label}>
            <h3>{label}</h3>
            <p>{explanation}</p>
          </li>)}
      </ol>
      <a href="#contact" className={s.cta}>
        {de ? "Projektumfang klären" : "Discuss project scope"} <ArrowUpRight/>
      </a>
    </section>
    <section className={s.feature}>
      <div>
        <p className={s.tag}>{file ? (de ? "Referenz" : "Selected work") : (de ? "Beispiel" : "Illustrative scenario")}</p>
        <h2>{name}</h2>
        <p className={s.body}>{caption}</p>
        {href && <a className={s.cta} href={href}>{category.slug === "development"
          ? (de ? "Konzept ansehen" : "View concept")
          : (de ? "Projekt ansehen" : "View project")} <ArrowUpRight/></a>}
      </div>
      {file ? <Image width={1440} height={900} src={`/case-studies/${file}-home.png`} alt={category.imageAlt}/> :
        category.slug === "white-label" ? <Badge lang={lang}/> :
        <ol className="space-y-4 text-2xl tracking-tight">
          {steps.map((step,i)=>
            <li className="border-t border-black/30 pt-4" key={step}>0{i+1} / {step}</li>)}
        </ol>}
    </section>
    <nav className={s.nextService} aria-label={de ? "Nächste Leistung" : "Next service"}>
      <Link href={localize(`/services/${next.slug}`,lang)}>{de ? "Weiter" : "Next"} · {next.title} <ArrowUpRight/></Link>
    </nav>
    </div><ServicesFooter lang={lang} topic={category.title}/>
    <ServiceData path={localize(`/services/${slug}`,lang)} name={category.heading} description={category.overview} />
  </main>;
}
