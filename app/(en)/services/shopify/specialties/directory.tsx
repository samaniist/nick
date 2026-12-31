import Link from "next/link";
import {ArrowUpRight, ArrowDown, ArrowLeft} from "@/components/icons";
import {localize, type Lang} from "@/lib/i18n";
import {slugs, hub, specialties, specialtyPath, type Specialty} from "./catalog";
import {icons} from "./silhouettes";
import s from "../store.module.css";
import d from "./detail.module.css";

export default function Directory({lang, current}:{lang:Lang; current?:Specialty}){
  const de=lang==="de";
  const label=de?(current?"Weitere Shopify-Leistungen":"Shopify-Leistungen"):(current?"More Shopify services":"Shopify services");
  return <nav id="specialties" className={d.directory} data-detail={!!current} aria-label={label}>
    <div className={d.directoryHeading}>
      <h2 className={s.eyebrow}>{label}</h2>
      {current&&<Link className={s.lineLink} href={localize(hub,lang)}><ArrowLeft/>{de?"Zur Shopify-Übersicht":"Shopify overview"}</Link>}
    </div>
    <div className={d.cards}>
      {slugs.filter(key=>key!==current).map(key=>
        <Link key={key} href={localize(specialtyPath(key),lang)} prefetch={false}>
          <svg viewBox="0 0 240 240" aria-hidden="true"><path fillRule="evenodd" fill="currentColor" d={icons[key]}/></svg>
          <span>{specialties[key][lang]}</span>
          <ArrowUpRight/>
        </Link>)}
      {!current&&<a href="#services"><span>{de?"Passende Leistung finden":"Help me choose"}</span><ArrowDown/></a>}
    </div>
  </nav>;
}
