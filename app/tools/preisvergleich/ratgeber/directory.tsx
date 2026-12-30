import Link from "next/link";
import { ArrowUpRight } from "@/components/icons";
import type { Lang } from "@/lib/i18n";
import { guidePath, getGroups, getGuides, number } from "./catalog";
import s from "./guide.module.css";

export default function Directory({ lang = "de" }: { lang?: Lang }) {
  const groups = getGroups(lang);
  const guides = getGuides(lang);
  const en = lang === "en";
  return <section id="ratgeber" aria-labelledby="wissen" className={s.directory}>
    <div>
      <p className={s.eyebrow}>04 / {en ? "Guides" : "Ratgeber"}</p>
      <h2 id="wissen">{en ? <>From cost<br/>to price.</> : <>Vom Einkauf<br/>zum Verkauf.</>}</h2>
      <p>{en
        ? "What does one unit really cost? How much margin is left after fees? Work through the numbers and learn how to update the prices in your shop."
        : "Wie viel kostet eine Einheit wirklich? Welche Marge bleibt nach Gebühren? Unsere Anleitungen zeigen die Rechnung und den Weg in Ihr Shopsystem."}</p>
    </div>
    <div>
      {groups.map(group => <nav key={group.title} aria-label={group.title}>
        <h3 className={s.eyebrow}>{group.title}</h3>
        {group.entries.map(guide => <Link key={guide.slug} href={guidePath(guide.slug,lang)} prefetch={false}>
          <span>{number(guides.indexOf(guide))}</span>{guide.label}<ArrowUpRight/>
        </Link>)}
      </nav>)}
    </div>
  </section>;
}
