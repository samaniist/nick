import { localize, type Lang } from "@/lib/i18n";
import { Header, Footer } from "../_kit/navigation";
import { getTools } from "../_kit/catalog";
import { ArrowUp, ArrowUpRight } from "@/components/icons";
import { JsonLd } from "@/app/structured-data";
import { organizationId, pageMetadata, siteUrl, websiteId } from "@/lib/site";
import Related from "../_kit/related";
import Directory from "./ratgeber/directory";
import PriceCheck from "./price-check";
import Contact from "./contact";
import s from "./preis.module.css";

const deDescription = "Zwei Preislisten aus Excel oder CSV vergleichen, geänderte Einkaufspreise finden und die Marge pro Artikel berechnen. Kostenlos im Browser, ohne Upload.";
const enDescription = "Compare supplier price lists in Excel and CSV. Match items by SKU, see changes in purchase costs and calculate your target selling prices in your browser.";

export function priceMetadata(lang:Lang) {
  const en = lang==="en";
  const path = getTools(lang).preischeck.path;
  const title = en ? "Compare price lists in Excel and CSV by SKU" : "Preislisten vergleichen & Marge berechnen";
  const base = pageMetadata(path, title, en ? enDescription : deDescription, en ? "en_GB" : "de_DE");
  const preview = siteUrl(en ? "/nexlytic-studio.jpg" : "/services/preischeck-vorschau.jpg");
  return {
    ...base,
    openGraph: { ...base.openGraph, images: [{ url: preview, width: 1200, height: 630, alt: en ? "Nexlytic price comparison for Excel and CSV" : "Nexlytic Preischeck für Excel und CSV" }] },
    twitter: { ...base.twitter, images: [preview] },
  };
}

const englishQuestions = [
  ["Which files can I compare?",
    "Use two CSV or XLSX files with column headings. Each file can contain up to 10 MB, 50,000 data rows and two million cells. For Excel files, use the first worksheet. Replace formulas with values and save item numbers as text to preserve leading zeros. CSV files can use commas, semicolons or tabs."],
  ["How does the tool match items?",
    "Choose the same identifier in both lists, for example a SKU, item number or EAN. The tool trims leading and trailing spaces and matches uppercase and lowercase letters exactly. It flags unmatched codes, duplicate identifiers and missing prices. It does not match by product name."],
  ["Can I compare two suppliers without a shop export?",
    "Yes. Use the first list as your reference and the second for the new purchase costs. You’ll see cost changes and target prices. To see the margin at your current selling price, include that price excluding VAT in the first list."],
  ["What is the difference between margin and markup?",
    "If you buy an item for €60 and sell it for €100, your gross profit is €40. Divide €40 by the selling price and the margin is 40%. Divide by the purchase cost and the markup is 66.67%. This calculation excludes shipping, returns, fees and other expenses."],
  ["Where does my pricing data go?",
    "Your browser runs the comparison. The lists and results stay on your device, even when you send us an enquiry. Choose Reset to clear data from the tool. Any files you have already downloaded stay on your device."],
  ["Will the tool change the prices in my shop?",
    "No. Download a CSV to review suggested prices, costs and quantities before any import. For regular updates in JTL, Shopify or WooCommerce, we can help you identify the data and integrations you need."],
];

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

function Schema({lang}:{lang:Lang}) {
  const en = lang==="en";
  const {name,path} = getTools(lang).preischeck;
  const url = siteUrl(path);
  const description = en ? enDescription : deDescription;
  const inLanguage = en ? "en-GB" : "de-DE";
  return <JsonLd data={{
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage", "@id": url, url, name: en ? "Compare price lists in Excel and CSV by SKU" : "Preislisten vergleichen und Marge berechnen",
        inLanguage, description, isPartOf: { "@id": websiteId },
        mainEntity: { "@id": url + "#preischeck" }, breadcrumb: { "@id": url + "#pfad" },
      },
      {
        "@type": "WebApplication", "@id": url + "#preischeck", url,
        name: "Nexlytic " + name, applicationCategory: "BusinessApplication",
        operatingSystem: "Web", browserRequirements: "JavaScript", inLanguage,
        description, publisher: { "@id": organizationId }, isAccessibleForFree: true,
        offers: { "@type": "Offer", price: 0, priceCurrency: "EUR" },
        featureList: en ? ["Match price lists by SKU", "Calculate gross margin", "Export target prices to CSV"] : ["Preislisten nach Artikelnummer abgleichen", "Handelsspanne berechnen", "Zielpreise als CSV exportieren"],
      },
      {
        "@type": "BreadcrumbList", "@id": url + "#pfad",
        itemListElement: [["Nexlytic", "/"], ["E-Commerce", "/services/e-commerce"], [name, path]]
          .map(([name, href], i) => ({ "@type": "ListItem", position: i + 1, name, item: siteUrl(localize(href,lang)) })),
      },
    ],
  }}/>;
}

export default function PricePage({lang}:{lang:Lang}) {
  const en = lang==="en";
  return <div id="top" className={s.page}>
    <Header lang={lang} tool="preischeck"/>
    <main>
      <PriceCheck lang={lang}/>
      <section id="anleitung" className={s.guide}>
        <div>
          <p className={s.tag}>02 / {en ? "How it works" : "Anleitung"}</p>
          <h2>{en ? <>What’s left <br/>per sale?</> : <>Was bleibt <br/>vom Preis?</>}</h2>
          <p className={s.explain}>{en ? "Your supplier raises the cost of an item from €60 to €70. At a selling price of €100, your margin falls from 40% to 30%. To get back to 40%, you now need to charge at least €116.67 before VAT." : "Ihr Lieferant erhöht den Einkaufspreis von 60 auf 70 €. Verkaufen Sie weiter für 100 €, fällt Ihre Marge von 40 auf 30 %. Für 40 % Marge brauchen Sie jetzt mindestens 116,67 € netto."}</p>
          <a className={s.under} href="#preischeck">{en ? "Try the calculation" : "Selbst berechnen"} <ArrowUp className="size-4"/></a>
        </div>
        {en ? <ol>
          <li><h3>Prepare your lists</h3><p>Export current purchase costs and, if available, your selling prices. Use positive prices in euros excluding VAT with up to two decimal places. Check that the quantities and pack sizes match.</p></li>
          <li><h3>Match the columns</h3><p>Choose the shared item identifier and the price columns. See which products now cost more or less, which are new and which no longer appear in the supplier’s list.</p></li>
          <li><h3>Check margins and export</h3><p>Enter your target margin. The tool divides the new cost by one minus the target margin as a decimal, then rounds the price up to the nearest cent. Download the results as a CSV.</p></li>
        </ol> : <ol>
          <li><h3>Listen vorbereiten</h3><p>Exportieren Sie den bisherigen Einkaufspreis und möglichst den Verkaufspreis aus Ihrem Shop. Vergleichen Sie nur positive Nettopreise in Euro mit höchstens zwei Nachkommastellen für dieselbe Menge und Verpackungseinheit.</p></li>
          <li><h3>Spalten zuordnen</h3><p>Wählen Sie die gemeinsame Artikelnummer und die Preisspalten aus. Der Preischeck zeigt, welche Artikel teurer, günstiger oder neu sind und welche in der Lieferantenliste fehlen.</p></li>
          <li><h3>Marge prüfen und exportieren</h3><p>Setzen Sie Ihre Zielmarge. Der vorgeschlagene Nettoverkaufspreis ist der neue Einkaufspreis geteilt durch (1 − Zielmarge als Dezimalzahl), auf volle Cent aufgerundet. Laden Sie das Ergebnis als CSV herunter.</p></li>
        </ol>}
      </section>
      <section id="faq" className={s.faq}>
        <div><p className={s.tag}>03 / FAQ</p><h2>{en ? <>Common <br/>questions.</> : <>Häufige <br/>Fragen.</>}</h2></div>
        <div>{(en ? englishQuestions : questions).map(([q, a]) => <details key={q}>
          <summary>{q}<span aria-hidden="true"/></summary><p>{a}</p>
        </details>)}</div>
      </section>
      <Directory lang={lang}/>
      <Related current="preischeck" lang={lang}/>
      <section className={s.contact} id="kontakt">
        <div>
          <p className={s.tag}>06 / Nexlytic · {en ? "Munich" : "München"}</p>
          <h2>{en ? "20 rows." : "20 Zeilen."} <br/><em>{en ? "For free." : "Kostenlos."}</em></h2>
          <p className={s.explain}>{en ? "Do your suppliers use different codes for the same product? We’ll check a sample of your data and show you which items match and which need a closer look before import." : "Zwei Händler verwenden unterschiedliche Artikelnummern für dasselbe Produkt? Wir zeigen Ihnen an einer Stichprobe, welche Positionen sich eindeutig zuordnen lassen und wo Sie vor dem Import nachprüfen sollten."}</p>
          <a className={s.under} href="mailto:hello@nexlytic.de">hello@nexlytic.de <ArrowUpRight/></a>
        </div>
        <Contact lang={lang}/>
      </section>
    </main>
    <Footer lang={lang}/>
    <Schema lang={lang}/>
  </div>;
}
