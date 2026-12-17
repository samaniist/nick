import ContactForm from "@/components/contact/contact-form";
import { ArrowUp, ArrowUpRight } from "@/components/icons";
import Link from "next/link";
import s from "./footer.module.css";
import { categories } from "./categories";

export default function ServicesFooter({topic}: {topic?: string}) {
  return (
      <footer id="contact" className={s.footer}>
        <div className={s.contact}>
          <div className={s.intro}>
            <p>Nexlytic / Contact</p>
            <h2>Let’s <span>talk.</span></h2>
            <a href="mailto:hello@nexlytic.de">hello@nexlytic.de <ArrowUpRight /></a>
            <a href="tel:+4917670767725">+49 176 7076 7725</a>
          </div>
          <ContactForm idPrefix="services" topics={[...categories.map(c=>c.title), "Something else"]} initialTopic={topic} />
        </div>
        <div className={s.rail}>
          <Link href="/">© 2026 Nexlytic</Link>
          <a href="https://maps.google.com/?q=M%C3%BCnchen%2C+Deutschland">Munich, Germany</a>
          <nav aria-label="Legal">
            <Link href="/impressum">Impressum</Link>
            <Link href="/datenschutz">Datenschutz</Link>
          </nav>
          <a href="#top" aria-label="Back to top"><ArrowUp /></a>
        </div>
      </footer>
  );
}
