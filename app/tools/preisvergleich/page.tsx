import Image from "next/image";
import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "@/components/icons";
import { JsonLd } from "@/app/structured-data";
import { organizationId, pageMetadata, siteUrl, websiteId } from "@/lib/site";
import Related from "../_kit/related";
import Directory from "./ratgeber/directory";
import PriceCheck from "./price-check";
import Contact from "./contact";
import s from "./preis.module.css";

const path = "/tools/preisvergleich";
const url = siteUrl(path);
const description = "Zwei Preislisten aus Excel oder CSV vergleichen, geänderte Einkaufspreise finden und die Marge pro Artikel berechnen. Kostenlos im Browser, ohne Upload.";
const base = pageMetadata(path, "Preislisten vergleichen & Marge berechnen", description, "de_DE");
const preview = siteUrl("/services/preischeck-vorschau.jpg");
export const metadata = {
  ...base,
  openGraph: { ...base.openGraph, images: [{ url: preview, width: 1200, height: 630, alt: "Nexlytic Preischeck für Excel und CSV" }] },
  twitter: { ...base.twitter, images: [preview] },
};

const questions = [
  ["Welche Dateien kann ich vergleichen?",
    "Verwenden Sie zwei CSV- oder XLSX-Dateien mit Spaltenüberschriften, jeweils bis 10 MB, 50.000 Datenzeilen und zwei Millionen Zellen. Bei Excel zählt das erste Tabellenblatt. Speichern Sie Formeln vorab als Werte und Artikelnummern als Text, damit führende Nullen erhalten bleiben. CSV-Dateien können Semikolon, Komma oder Tabulator als Trennzeichen verwenden."],
  ["Wie werden die Artikel zugeordnet?",
    "Wählen Sie in beiden Listen dieselbe Kennung, zum Beispiel die SKU, Artikelnummer oder EAN. Der Preischeck entfernt Leerzeichen am Anfang und Ende und berücksichtigt Groß- und Kleinschreibung. Abweichende Nummern, Mehrfachtreffer und fehlende Preise werden zur Prüfung markiert. Es gibt keine automatische Zuordnung nach Produktnamen."],
  ["Kann ich zwei Lieferantenpreislisten ohne Shop vergleichen?",
    "Ja. Nutzen Sie Liste 1 als Referenz und Liste 2 für die neuen Einkaufspreise. Ohne Verkaufspreis sehen Sie die Preisänderung und den Zielpreis. Für die aktuelle Marge brauchen Sie zusätzlich den Nettoverkaufspreis aus Liste 1."],
  ["Wie unterscheiden sich Marge und Aufschlag?",
    "Bei 60 € Einkauf und 100 € Verkauf bleiben 40 € Rohertrag. Die Marge bezieht diese 40 € auf den Verkaufspreis und beträgt 40 %. Der Aufschlag bezieht sie auf den Einkaufspreis und liegt bei 66,67 %. Versand, Retouren, Gebühren und weitere Kosten sind in dieser Rechnung nicht enthalten."],
  ["Was passiert mit meinen Preisdaten?",
    "Die Berechnung läuft in Ihrem Browser. Die Listen und Ergebnisse bleiben auf Ihrem Gerät. Auch bei einer Kontaktanfrage werden keine Dateien oder Analyseergebnisse angehängt. Mit „Zurücksetzen“ entfernen Sie die Daten aus dem Tool. Bereits heruntergeladene Dateien bleiben auf Ihrem Gerät."],
  ["Ändert das Tool Preise in meinem Shop?",
    "Nein. Sie erhalten eine CSV-Datei zur Kontrolle. Prüfen Sie die Zielpreise, Kosten und Mengen vor jeder Übernahme. Für einen regelmäßigen Abgleich mit JTL, Shopify oder WooCommerce klären wir mit Ihnen, welche Daten und Schnittstellen verfügbar sind."],
];

function Schema() {
  return <JsonLd data={{
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage", "@id": url, url, name: "Preislisten vergleichen und Marge berechnen",
        inLanguage: "de-DE", description, isPartOf: { "@id": websiteId },
        mainEntity: { "@id": url + "#preischeck" }, breadcrumb: { "@id": url + "#pfad" },
      },
      {
        "@type": "WebApplication", "@id": url + "#preischeck", url,
        name: "Nexlytic Preischeck", applicationCategory: "BusinessApplication",
        operatingSystem: "Web", browserRequirements: "JavaScript", inLanguage: "de-DE",
        description, publisher: { "@id": organizationId }, isAccessibleForFree: true,
        offers: { "@type": "Offer", price: 0, priceCurrency: "EUR" },
        featureList: ["Preislisten nach Artikelnummer abgleichen", "Handelsspanne berechnen", "Zielpreise als CSV exportieren"],
      },
      {
        "@type": "BreadcrumbList", "@id": url + "#pfad",
        itemListElement: [["Nexlytic", "/"], ["E-Commerce", "/services/e-commerce"], ["Preischeck", path]]
          .map(([name, href], i) => ({ "@type": "ListItem", position: i + 1, name, item: siteUrl(href) })),
      },
    ],
  }}/>;
}

export default function PricePage() {
  return <div id="top" className={s.page}>
    <a className={s.skip} href="#preischeck">Zum Preischeck</a>
    <header className={s.header}>
      <Link href="/" aria-label="Nexlytic Startseite"><Image src="/nexlytic.svg" alt="Nexlytic" width={148} height={33} priority /></Link>
      <nav aria-label="Hauptnavigation">
        <a href="#preischeck">Preischeck</a>
        <a href="#tools">Tools</a>
        <a href="#faq">FAQ</a>
        <a href="#ratgeber">Ratgeber</a>
        <a className={s.contactLink} href="#kontakt">Kontakt <ArrowUpRight/></a>
      </nav>
    </header>
    <main>
      <PriceCheck/>
      <section id="anleitung" className={s.guide}>
        <div>
          <p className={s.tag}>02 / Anleitung</p>
          <h2>Was bleibt <br/>vom Preis?</h2>
          <p className={s.explain}>Ihr Lieferant erhöht den Einkaufspreis von 60 auf 70 €. Verkaufen Sie weiter für 100 €, fällt Ihre Marge von 40 auf 30 %. Für 40 % Marge brauchen Sie jetzt mindestens 116,67 € netto.</p>
          <a className={s.under} href="#preischeck">Selbst berechnen <ArrowUp className="size-4"/></a>
        </div>
        <ol>
          <li><h3>Listen vorbereiten</h3><p>Exportieren Sie den bisherigen Einkaufspreis und möglichst den Verkaufspreis aus Ihrem Shop. Vergleichen Sie nur positive Nettopreise in Euro mit höchstens zwei Nachkommastellen für dieselbe Menge und Verpackungseinheit.</p></li>
          <li><h3>Spalten zuordnen</h3><p>Wählen Sie die gemeinsame Artikelnummer und die Preisspalten aus. Der Preischeck zeigt, welche Artikel teurer, günstiger oder neu sind und welche in der Lieferantenliste fehlen.</p></li>
          <li><h3>Marge prüfen und exportieren</h3><p>Setzen Sie Ihre Zielmarge. Der vorgeschlagene Nettoverkaufspreis ist der neue Einkaufspreis geteilt durch (1 − Zielmarge als Dezimalzahl), auf volle Cent aufgerundet. Laden Sie das Ergebnis als CSV herunter.</p></li>
        </ol>
      </section>
      <section id="faq" className={s.faq}>
        <div><p className={s.tag}>03 / FAQ</p><h2>Häufige <br/>Fragen.</h2></div>
        <div>{questions.map(([q, a]) => <details key={q}>
          <summary>{q}<span aria-hidden="true"/></summary><p>{a}</p>
        </details>)}</div>
      </section>
      <Directory/>
      <Related current="preischeck"/>
      <section className={s.contact} id="kontakt">
        <div>
          <p className={s.tag}>06 / Nexlytic · München</p>
          <h2>Jede Woche <br/><em>neue Preise?</em></h2>
          <p className={s.explain}>Wir prüfen, wie sich mehrere Lieferanten, abweichende Artikelnummern und regelmäßige Preisupdates in Ihrem Shop zusammenführen lassen. Für die erste Einschätzung reichen Angaben zu Ihrem System und Sortiment.</p>
          <a className={s.under} href="mailto:hello@nexlytic.de">hello@nexlytic.de <ArrowUpRight/></a>
        </div>
        <Contact/>
      </section>
    </main>
    <footer className={s.footer}>
      <Link href="/" aria-label="Nexlytic Startseite"><Image src="/nexlytic.svg" alt="Nexlytic" width={144} height={32}/></Link>
      <nav aria-label="Weitere Seiten">
        <Link href="/services/e-commerce" hrefLang="en">E-Commerce</Link>
        <Link href="/impressum">Impressum</Link>
        <Link href="/datenschutz">Datenschutz</Link>
      </nav>
      <a href="#top" aria-label="Nach oben"><ArrowUp className="size-5"/></a>
    </footer>
    <Schema/>
  </div>;
}
