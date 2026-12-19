import { ServiceData } from "@/app/structured-data";
import { pageMetadata } from "@/lib/site";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "@/components/icons";
import Badge from "../badge";
import { categories } from "../categories";
import { Chapter } from "../service-catalog";
import ServicesFooter from "../services-footer";
import s from "../catalog.module.css";

type Props = { params: Promise<{ category: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return categories.map(({slug}) => ({category: slug}));
}

async function resolveCategory(params: Props["params"]) {
  const {category} = await params;
  const entry = categories.find(item => item.slug === category);
  if (!entry) notFound();
  return entry;
}

export async function generateMetadata({params}: Props): Promise<Metadata> {
  const {slug, searchTitle, description} = await resolveCategory(params);
  return pageMetadata(`/services/${slug}`, searchTitle, description);
}

export default async function CategoryPage({params}: Props) {
  const category = await resolveCategory(params);
  const index = categories.indexOf(category);
  const [name, file, href, caption] = category.example;
  const next = categories[(index+1)%categories.length];
  return <main id="top"><div className={s.catalog}>
    <div className={s.detail}>
      <header>
        <Link href={`/services#${category.slug}`}>All services</Link>
        <a href="#contact">Start a project <ArrowUpRight/></a>
      </header>
      <p className={s.tag}>0{index+1} / Nexlytic · Munich</p>
      <h1>{category.heading}</h1>
    </div>
    <Chapter index={index} full/>
    <section className={s.feature}>
      <div>
        <p className={s.tag}>{file ? "Selected work" : "Illustrative scenario"}</p>
        <h2>{name}</h2>
        <p className={s.body}>{caption}</p>
        {href && <a className={s.cta} href={href}>{category.slug === "development" ? "View concept" : "View project"} <ArrowUpRight/></a>}
      </div>
      {file ? <Image width={1440} height={900} src={`/case-studies/${file}-home.png`} alt={category.imageAlt}/> :
        category.slug === "white-label" ? <Badge/> :
        <ol className="space-y-4 text-2xl tracking-tight">
          {["Capture the enquiry","Match the CRM record","Assign a follow-up","Confirm the appointment"].map((step,i)=>
            <li className="border-t border-black/30 pt-4" key={step}>0{i+1} / {step}</li>)}
        </ol>}
    </section>
    <nav aria-label="Next service">
      <Link href={`/services/${next.slug}`}>Next · {next.title} <ArrowUpRight/></Link>
    </nav>
    </div><ServicesFooter topic={category.title}/>
    <ServiceData path={`/services/${category.slug}`} name={category.heading} description={category.overview} />
  </main>;
}
