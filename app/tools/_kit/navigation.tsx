import LanguageSwitch from "@/components/language-switch";
import Image from "next/image";
import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "@/components/icons";
import { localize, type Lang } from "@/lib/i18n";
import type { Tool } from "./catalog";
import s from "../preisvergleich/preis.module.css";

function Brand({lang, priority=false}:{lang:Lang;priority?:boolean}) {
  return <Link href={localize("/",lang)} aria-label={lang==="en" ? "Nexlytic home" : "Nexlytic Startseite"}>
    <Image src="/nexlytic.svg" alt="Nexlytic" width={priority ? 148 : 144} height={priority ? 33 : 32} priority={priority}/>
  </Link>;
}

export function Header({lang,tool}:{lang:Lang;tool:Tool}) {
  const en = lang==="en";
  const price = tool==="preischeck";
  const label = tool==="duplikate" ? (en ? "Find duplicates" : "Duplikate prüfen") : (en ? "Calculator" : "Rechner");
  const anchor = price ? "#preischeck" : "#rechner";
  return <>
    <a className={s.skip} href={anchor}>{en ? "Skip to tool" : price ? "Zum Preischeck" : "Direkt zum Tool"}</a>
    <header className={s.header}>
      <Brand lang={lang} priority/>
      <nav className={s.toolNav} aria-label={en ? "Main navigation" : "Hauptnavigation"}>
        <a href={anchor}>{price ? (en ? "Compare prices" : "Preischeck") : label}</a>
        {price ? <a href="#tools">Tools</a> : <a href="#anleitung">{en ? "How it works" : "So geht’s"}</a>}
        <a href="#faq">FAQ</a>
        {price ? <a href="#ratgeber">{en ? "Guides" : "Ratgeber"}</a> : <a href="#tools">Tools</a>}
        <a className={s.contactLink} href="#kontakt">{en ? "Contact" : "Kontakt"} <ArrowUpRight/></a>
      </nav>
      <LanguageSwitch/>
    </header>
  </>;
}

export function Footer({lang}:{lang:Lang}) {
  const en = lang==="en";
  return <footer className={s.footer}>
    <Brand lang={lang}/>
    <nav aria-label={en ? "More pages" : "Weitere Seiten"}>
      <Link href={localize("/services/e-commerce",lang)}>E-Commerce</Link>
      <Link href={localize("/impressum",lang)}>{en ? "Legal notice" : "Impressum"}</Link>
      <Link href={localize("/datenschutz",lang)}>{en ? "Privacy" : "Datenschutz"}</Link>
    </nav>
    <a href="#top" aria-label={en ? "Back to top" : "Nach oben"}><ArrowUp className="size-5"/></a>
  </footer>;
}
