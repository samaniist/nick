import type { Lang } from "@/lib/i18n";

export type Specialty = "seo" | "amazon";
export type Brief = {
  title: string;
  description: string;
  heading: string;
  city: string;
  intro: string;
  cta: string;
  example: string;
  scope: string;
  tasks: [string, string, string][];
  questions: [string,string][];
  links: [string,string][];
};

const search: Record<Lang, Brief> = {
  en: {
    title: "SEO Agency in Munich – Technical & Local SEO",
    description: "Find out why your site is missing from search or losing enquiries. Nexlytic audits technical SEO, local visibility and content, then implements the fixes.",
    heading: "SEO agency",
    city: "in Munich.",
    intro: "Which searches bring customers to your site? We check what Google can find, what the visitor sees and where a booking or order falls through.",
    cta: "Discuss an SEO audit",
    example: "See a search report",
    scope: "Where we start depends on what you see.",
    tasks: [
      ["Your pages are missing", "Technical SEO audit", "We compare the URLs in your sitemap with the pages Google has indexed. We check redirects, canonical links and the HTML delivered to mobile visitors. You get a list of affected URLs, the reason for each issue and a test to confirm the fix."],
      ["People nearby find someone else", "Local search in Munich", "We compare the services and locations on your site with your Google Business Profile. A patient looking for a treatment needs to see where you offer it, who provides it and how to book. We build that path for the locations you actually serve."],
      ["Two pages compete for a query", "Page and content planning", "We group searches by the decision a visitor needs to make. A buyer comparing two products and a buyer who wants to order need different information. We map each group to a page, then revise the copy, titles and links or consolidate overlapping pages."],
      ["Traffic rises but enquiries stay flat", "From search to enquiry", "We test the journey from landing page to confirmation on mobile. We check for duplicate events and distinguish clicks on a phone number from completed enquiries. Together we agree which confirmed bookings or sales to review against organic traffic."],
    ],
    questions: [
      ["What do you need to get started?", "Send your website address, the service or product you want to grow and an example of a valuable enquiry. For a detailed audit we can use read-only Search Console access. Keep passwords and customer details out of the form."],
      ["Can you implement the audit findings?", "Yes. We can work directly on your site or give your developer a prioritised backlog. Each item lists the page, the proposed change and how to verify it. We agree on the implementation scope before making changes."],
      ["How do you price an SEO project?", "We scope a focused audit separately from implementation or ongoing support. The number of templates, languages and locations matters more than a raw page count. A single template fix can affect an entire catalogue."],
      ["Can you help with a relaunch or a bilingual site?", "Before launch we record the current landing pages and their search traffic. We match old URLs to new destinations, check links between languages and retest redirects, indexing and conversions after launch."],
      ["When can we judge the results?", "We can test a technical fix on release. To judge search performance we first check whether Google has revisited the page, then compare relevant queries, clicks and qualified enquiries over comparable periods. We do not promise a ranking or a fixed date."],
    ],
    links: [["/services/web-design","Plan a website relaunch"],["/services/marketing-growth","Digital marketing strategy"],["/services/e-commerce","Online shop development"]],
  },
  de: {
    title: "SEO-Agentur München für technische und lokale SEO",
    description: "Warum fehlen Ihre Seiten bei Google? Nexlytic prüft Technik, Inhalte und lokale Sichtbarkeit, setzt Änderungen um und misst Anfragen und Verkäufe.",
    heading: "SEO-Agentur",
    city: "in München.",
    intro: "Über welche Suchanfragen gewinnen Sie Kunden? Wir prüfen, welche Seiten Google findet, was Besucher dort sehen und wo sie eine Buchung oder Bestellung abbrechen.",
    cta: "SEO-Audit besprechen",
    example: "Suchbericht ansehen",
    scope: "Wo verliert Ihre Website Kunden?",
    tasks: [
      ["Seiten fehlen bei Google", "Technisches SEO-Audit", "Wir gleichen die URLs Ihrer Sitemap mit den indexierten Seiten ab und prüfen Weiterleitungen, Canonicals und den HTML-Inhalt auf Mobilgeräten. Sie erhalten eine Liste der betroffenen URLs mit Ursache, empfohlener Änderung und einem Test für die Umsetzung."],
      ["Kunden vor Ort finden die Konkurrenz", "Lokale SEO in München", "Wir vergleichen Leistungen und Standorte auf Ihrer Website mit Ihrem Google-Unternehmensprofil. Wer eine Behandlung sucht, sollte auf der Seite erkennen, wer sie wo anbietet und wie sich ein Termin buchen lässt. Wir gestalten diesen Weg für Ihre tatsächlichen Standorte."],
      ["Zwei Seiten konkurrieren miteinander", "Suchbegriffe und Inhalte", "Wer zwei Produkte vergleicht, hat andere Fragen als jemand, der bereits bestellen möchte. Wir ordnen jede Suchabsicht einer passenden Seite zu, überarbeiten Texte, Titel und interne Links und führen bei Bedarf ähnliche Seiten zusammen."],
      ["Mehr Besucher, gleich viele Anfragen", "Von der Suche zur Anfrage", "Wir testen den Weg von der Einstiegsseite bis zur Bestätigung auf dem Smartphone. Dabei prüfen wir, ob Ereignisse doppelt zählen, und trennen Klicks auf die Telefonnummer von tatsächlichen Anfragen. Gemeinsam legen wir fest, welche Buchungen oder Verkäufe wir auswerten."],
    ],
    questions: [
      ["Was brauchen Sie für den Einstieg?", "Schicken Sie uns die Webadresse, Ihre wichtigste Leistung oder Produktgruppe und ein Beispiel für eine passende Anfrage. Für die genaue Analyse genügt zunächst ein Lesezugriff auf die Search Console. Bitte senden Sie keine Passwörter oder Kundendaten über das Formular."],
      ["Setzen Sie die Empfehlungen selbst um?", "Ja. Wir können direkt an Ihrer Website arbeiten oder Ihrem Entwicklungsteam eine priorisierte Aufgabenliste übergeben. Zu jeder Aufgabe gehören die betroffene Seite, die empfohlene Änderung und ein Prüfschritt. Den Umfang stimmen wir vorher mit Ihnen ab."],
      ["Was kostet die Suchmaschinenoptimierung?", "Ein einmaliges Audit, die technische Umsetzung und die laufende Betreuung kalkulieren wir getrennt. Entscheidend sind vor allem die verschiedenen Seitentypen, Sprachen und Standorte. Eine Änderung an einer Vorlage kann einen ganzen Produktkatalog betreffen."],
      ["Begleiten Sie auch einen mehrsprachigen Relaunch?", "Vor dem Start erfassen wir die bisherigen Einstiegsseiten und ihre Suchzugriffe. Wir ordnen alte URLs den neuen Zielen zu und prüfen die Sprachverknüpfungen. Nach dem Start kontrollieren wir Weiterleitungen, Indexierung und Anfragen."],
      ["Wann lässt sich der Erfolg beurteilen?", "Technische Änderungen können wir direkt nach der Veröffentlichung testen. Für die Bewertung der Sichtbarkeit prüfen wir zuerst, ob Google die Seite erneut abgerufen hat. Danach vergleichen wir Suchanfragen, Klicks und qualifizierte Kontakte für ähnliche Zeiträume. Einen festen Termin oder eine Platzierung können wir nicht garantieren."],
    ],
    links: [["/services/web-design","Website-Relaunch planen"],["/services/marketing-growth","Strategie fürs Online-Marketing"],["/services/e-commerce","Onlineshop entwickeln lassen"]],
  },
};

const marketplace: Record<Lang, Brief> = {
  en: {
    title: "Amazon Agency in Munich – Listings & PPC",
    description: "Get help with Amazon.de listings, product variations and PPC. Nexlytic reviews your catalogue and ad spend against the margin on each product.",
    heading: "Amazon agency",
    city: "in Munich.",
    intro: "Before increasing ad spend, we check the listing, the product variations and what each order earns after fees. Start with one ASIN or a whole product family.",
    cta: "Discuss an ASIN",
    example: "Calculate break-even ACoS",
    scope: "Which part of your Amazon account needs work?",
    tasks: [
      ["Seller Central", "Catalogue and variations", "We start with a parent ASIN and its child SKUs. We compare sizes, colours, pack quantities and product identifiers with the source file, check the available variation theme and flag conflicts before changing the catalogue. You receive a mapping and an exceptions list."],
      ["Amazon SEO", "Listings for Amazon.de", "We match German search terms to the product’s actual use. We draft the title, bullet points and image brief around the questions shoppers ask, such as what is included and which models fit. Where eligible, we can also plan A+ content and a Brand Store."],
      ["Amazon PPC", "Search terms and bids", "We separate brand queries, product searches and discovery campaigns. We review spend and orders by search term, flag irrelevant matches and propose bid changes against the margin for each ASIN. The budget and approval process are agreed before campaigns run."],
      ["Account management", "Weekly priorities by product", "An out-of-stock variation and a poorly converting listing need different responses. We review stock, offer availability, sessions, orders and advertising costs together. Each action goes into a change log with a reason and a date to review the outcome."],
    ],
    questions: [
      ["Can we start with a single product?", "Yes. Send the marketplace, a public ASIN or listing URL and the issue you are seeing. A launch, a broken variation family and a PPC review have different scopes. We will outline the work before asking for account access."],
      ["How do you handle a large catalogue?", "We group products by family, category, marketplace and the type of correction. We test a representative batch first, check the results in Seller Central and identify exceptions before proposing the next batch."],
      ["How much does Amazon management cost?", "A listing rewrite, a variation repair and ongoing PPC management are priced separately. For a quote, tell us the number of parent products, sellable variations, marketplaces and languages. Media spend is separate from the work on the account."],
      ["Can you work with our online shop or ERP?", "We compare your shop or ERP export with Amazon’s SKUs and identify which system owns price, stock and product content. We test the mapping on a small sample before proposing a recurring update."],
      ["Do you need my Amazon password?", "No. A public listing is enough for the first conversation. If the agreed work needs Seller Central, use a separate user invitation limited to the required permissions."],
    ],
    links: [["/services/e-commerce","Shop and catalogue services"],["/tools/preisvergleich","Compare supplier prices"],["/services/performance-marketing","Google and Meta campaigns"]],
  },
  de: {
    title: "Amazon-Agentur München für Listings und PPC",
    description: "Nexlytic betreut Amazon.de von der Variantenpflege bis zur PPC-Kampagne. Wir prüfen Listings, Werbekosten und Marge für jede ASIN.",
    heading: "Amazon-Agentur",
    city: "in München.",
    intro: "Bevor Sie mehr Geld in Werbung investieren, prüfen wir Ihr Listing, die Varianten und den Ertrag pro Bestellung nach Gebühren. Wir beginnen mit einer ASIN oder einer ganzen Produktfamilie.",
    cta: "ASIN besprechen",
    example: "Break-even-ACoS berechnen",
    scope: "Was braucht Ihr Amazon-Konto?",
    tasks: [
      ["Seller Central", "Katalog und Varianten", "Wir gleichen die übergeordnete ASIN und die zugehörigen Varianten mit Ihren Stammdaten ab. Dabei prüfen wir Größen, Farben, Packungsmengen, Kennungen und zulässige Variantenthemen. Vor der Änderung erhalten Sie eine Zuordnung der Artikel und eine Liste der Konflikte."],
      ["Amazon SEO", "Listings für Amazon.de", "Welche Begriffe verwenden Kunden für Ihr Produkt? Daraus entwickeln wir Titel, Stichpunkte und ein Bildkonzept. Wir beantworten konkrete Fragen zum Lieferumfang oder zur Kompatibilität. Bei entsprechender Freischaltung planen wir auch A+ Inhalte und einen Brand Store."],
      ["Amazon PPC", "Suchbegriffe und Gebote", "Wir trennen Markensuchen, konkrete Produktsuchen und Kampagnen für neue Suchbegriffe. Pro Suchbegriff prüfen wir Kosten und Bestellungen, markieren unpassende Treffer und schlagen Gebote anhand der Marge pro ASIN vor. Budget und Freigabe klären wir vor dem Start."],
      ["Laufende Betreuung", "Prioritäten je Produkt", "Eine ausverkaufte Variante braucht eine andere Lösung als ein Listing mit vielen Besuchern und wenigen Käufen. Wir prüfen Bestand, Verfügbarkeit, Sitzungen, Bestellungen und Werbekosten gemeinsam. Zu jeder Änderung halten wir den Grund und den nächsten Prüftermin fest."],
    ],
    questions: [
      ["Kann ich mit einem einzelnen Artikel starten?", "Ja. Nennen Sie uns Marktplatz, ASIN oder öffentlichen Produktlink und das konkrete Problem. Ob Produkteinführung, defekte Varianten oder PPC-Analyse, wir grenzen den Auftrag ein, bevor ein Kontozugriff nötig wird."],
      ["Wie gehen Sie bei großen Katalogen vor?", "Wir gruppieren die Artikel nach Produktfamilie, Kategorie, Marktplatz und Korrekturbedarf. Zunächst testen wir eine repräsentative Auswahl in Seller Central. Anhand der Ergebnisse klären wir Sonderfälle und planen die nächsten Schritte."],
      ["Was kostet die Amazon-Betreuung?", "Die Überarbeitung eines Listings, eine Variantenkorrektur und die laufende PPC-Betreuung kalkulieren wir getrennt. Für ein Angebot brauchen wir die Anzahl der Hauptprodukte, verkaufbaren Varianten, Marktplätze und Sprachen. Das Werbebudget ist ein eigener Posten."],
      ["Können Sie unseren Onlineshop oder das ERP einbeziehen?", "Wir vergleichen den Export aus Shop oder Warenwirtschaft mit den Amazon-SKUs und klären, welches System für Preise, Bestände und Inhalte maßgeblich ist. Vor regelmäßigen Aktualisierungen testen wir die Zuordnung an einer kleinen Auswahl."],
      ["Brauchen Sie mein Amazon-Passwort?", "Nein. Für das erste Gespräch reicht das öffentliche Listing. Falls für den Auftrag ein Zugang zu Seller Central nötig ist, laden Sie uns separat ein und beschränken die Rechte auf die vereinbarten Aufgaben."],
    ],
    links: [["/services/e-commerce","Onlineshops und Produktdaten"],["/tools/preisvergleich","Lieferantenpreise vergleichen"],["/services/performance-marketing","Google Ads und Meta Ads"]],
  },
};

export function getBrief(kind: Specialty, lang: Lang) {
  return (kind === "seo" ? search : marketplace)[lang];
}
