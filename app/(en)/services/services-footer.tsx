import ContactForm from "@/components/contact/contact-form";
import { ArrowUp, ArrowUpRight } from "@/components/icons";
import { localize, type Lang } from "@/lib/i18n";
import Link from "next/link";
import s from "./footer.module.css";
import { getCategories } from "./categories";

export default function ServicesFooter({topic,lang}: {topic?: string;lang: Lang}) {
  const de = lang === "de";
  const choices = [...getCategories(lang).map(c=>c.title), "SEO", "Amazon", de ? "Sonstiges" : "Something else"];
  return (
      <footer id="contact" className={s.footer}>
        <div className={s.contact}>
          <div className={s.intro}>
            <p>Nexlytic / {de ? "Kontakt" : "Contact"}</p>
            <h2>{de ? <>Reden <span>wir.</span></> : <>Let’s <span>talk.</span></>}</h2>
            <a href="mailto:hello@nexlytic.de">hello@nexlytic.de <ArrowUpRight /></a>
            <a href="tel:+4917670767725">+49 176 7076 7725</a>
          </div>
          <ContactForm lang={lang} idPrefix="services" topics={choices} initialTopic={topic} />
        </div>
        <div className={s.rail}>
          <Link href={localize("/",lang)}>© 2026 Nexlytic</Link>
          <a href="https://maps.google.com/?q=M%C3%BCnchen%2C+Deutschland">{de ? "München, Deutschland" : "Munich, Germany"}</a>
          <nav aria-label={de ? "Rechtliches" : "Legal"}>
            <Link href={localize("/impressum",lang)}>{de ? "Impressum" : "Legal notice"}</Link>
            <Link href={localize("/datenschutz",lang)}>{de ? "Datenschutz" : "Privacy"}</Link>
          </nav>
          <a href="#top" aria-label={de ? "Nach oben" : "Back to top"}><ArrowUp /></a>
        </div>
      </footer>
  );
}
