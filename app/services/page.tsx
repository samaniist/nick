import type { Metadata } from "next";
import ServicesHero from "./services-hero";

import ContactForm from "@/components/contact/contact-form";
import { ArrowUp, ArrowUpRight } from "@/components/icons";
import Link from "next/link";
import s from "./footer.module.css";
import ServiceCatalog from "./service-catalog";

export const metadata: Metadata = {
  title: "Web Design, E-commerce & Digital Marketing in Munich",
  description:
    "Munich-based studio for branding, web development, e-commerce, SEO and paid ads. Work directly with Nexlytic or bring us in as your white-label agency partner.",
  alternates: { canonical: "https://www.nexlytic.de/services" },
  openGraph: {
    title: "Services | Nexlytic",
    description: "Web design, SEO, performance marketing, lead generation, branding and e-commerce.",
    url: "https://www.nexlytic.de/services",
  },
};

export default function ServicesPage() {
  return (
    <main id="top" className="bg-white font-sans">
      <ServicesHero />
      <ServiceCatalog />

      <footer id="contact" className={s.footer}>
        <div className={s.contact}>
          <div className={s.intro}>
            <p>05 / Contact</p>
            <h2>Let’s <span>talk.</span></h2>
            <a href="mailto:hello@nexlytic.de">hello@nexlytic.de <ArrowUpRight /></a>
            <a href="tel:+4917670767725">+49 176 7076 7725</a>
          </div>
          <ContactForm idPrefix="services" />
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
    </main>
  );
}
