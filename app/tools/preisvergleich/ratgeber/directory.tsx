import Link from "next/link";
import { ArrowUpRight } from "@/components/icons";
import { guidePath, groups, guides, number } from "./catalog";
import s from "./guide.module.css";

export default function Directory() {
  return <section id="ratgeber" aria-labelledby="wissen" className={s.directory}>
    <div>
      <p className={s.eyebrow}>04 / Ratgeber</p>
      <h2 id="wissen">Vom Einkauf<br/>zum Verkauf.</h2>
      <p>Wie viel kostet eine Einheit wirklich? Welche Marge bleibt nach Gebühren? Unsere Anleitungen zeigen die Rechnung und den Weg in Ihr Shopsystem.</p>
    </div>
    <div>
      {groups.map(group => <nav key={group.title} aria-label={group.title}>
        <h3 className={s.eyebrow}>{group.title}</h3>
        {group.entries.map(guide => <Link key={guide.slug} href={guidePath(guide.slug)} prefetch={false}>
          <span>{number(guides.indexOf(guide))}</span>{guide.label}<ArrowUpRight/>
        </Link>)}
      </nav>)}
    </div>
  </section>;
}
