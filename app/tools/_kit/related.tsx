import type { Lang } from "@/lib/i18n";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "@/components/icons";
import { guidePath, getGuides } from "../preisvergleich/ratgeber/catalog";
import { guidesFor, getTools, keys, type Tool } from "./catalog";
import s from "../preisvergleich/preis.module.css";
import k from "./tools.module.css";

export default function Related({current,lang="de"}:{current:Tool;lang?:Lang}) {
  const en = lang==="en";
  const tools = getTools(lang);
  const guides = getGuides(lang);
  const root = current === "preischeck";
  const articles = root ? [] : guidesFor[current].slice(0,2);
  return <section id="tools" className={k.related} aria-labelledby="weitere">
    <p className={s.tag}>{root ? "05" : "04"} / {en ? "Free in your browser" : "Kostenlos im Browser"}</p>
    <h2 id="weitere">{en ? "More tools." : "Weitere Tools."}</h2>
    <nav className={k.cards} aria-label={en ? "More free tools" : "Weitere kostenlose Tools"}>
      {keys.filter(key => key!==current).map(key => <Link key={key} href={tools[key].path} prefetch={false}>
        <Image alt="" width={220} height={220} src={"/services/"+key+".webp"} sizes="(max-width: 760px) 25vw, 13vw"/>
        <ArrowUpRight/>
        <div><h3>{tools[key].name}</h3><p>{tools[key].line}</p></div>
      </Link>)}
    </nav>
    {!root && <nav aria-label={en ? "Related guides" : "Passende Anleitungen"} className={k.read}>
      <p className={s.tag}>{en ? "Guides" : "Ratgeber"}</p>
      {articles.map(slug=><Link key={slug} href={guidePath(slug,lang)} prefetch={false}>{guides.find(g=>g.slug===slug)?.label} <ArrowUpRight/></Link>)}
    </nav>}
  </section>;
}
