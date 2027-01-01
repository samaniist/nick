export const slugs = [
  "listing-optimization", "ppc", "product-images", "aplus-content",
  "brand-store", "catalog-management", "account-management",
] as const;

export type AmazonKind = "agency" | typeof slugs[number];

export type AmazonCopy = {
  title: string;
  description: string;
  short: string;
  headline: [string, string];
  intro: string;
  scopeTitle: string;
  scope: [string, string][];
  exampleTitle: string;
  exampleIntro: string;
  example: [string, string][];
  faq: [string, string][];
  related: AmazonKind[];
};

export const copy: Record<AmazonKind, Record<"en" | "de", AmazonCopy>> = {
  agency: {
    en: {
      title: "Amazon Agency in Munich for Amazon.de Sellers",
      description: "Sell on Amazon Germany with support from Munich. Get a single listing reviewed, fix product variations or manage Amazon PPC against your margins.",
      short: "Amazon agency",
      headline: ["Amazon agency", "in Munich."],
      intro: "Show us one product and what it earns per order. We’ll check where customers lose interest, what you can afford to spend on ads and which change to make first on Amazon.de.",
      scopeTitle: "Where does a sale fall through?",
      scope: [
        ["Finding the product", "We compare German search terms with your titles and product attributes. You’ll see which relevant searches the listing overlooks and where the wording needs work."],
        ["Choosing a variant", "We follow the route from the search result to a specific size or pack. We flag missing options, misleading images and differences between your catalogue and the live offer."],
        ["Earning a margin", "We use your product costs, fees and returns to work out how much room each order leaves for advertising. That gives us a basis for bid and budget decisions."],
      ],
      exampleTitle: "Which service fits your ASIN?",
      exampleIntro: "Choose the symptom you recognise. Here’s the first check we’d make before recommending a project.",
      example: [
        ["Few visits", "Compare the words buyers use with the title and category. A German trade name can differ from the literal translation on the packaging."],
        ["Visits without orders", "Select the most popular size on a phone. Do the photos, price, delivery date and pack count still match the selected variant?"],
        ["Sales without profit", "Deduct product and fulfilment costs, fees and expected returns from net sales. Compare the remainder with ad spend per order."],
      ],
      faq: [
        ["Can we start with a single product?", "Yes. Share the marketplace, public product link or ASIN, and the issue you want to solve. We can scope a listing review from the public page. A private advertising review also needs campaign data."],
        ["Can we work in English to launch in Germany?", "Yes. You can brief us in English and supply your original specifications. We research German product terms, draft the Amazon.de copy and flag claims or measurements for your approval."],
        ["What affects the cost of Amazon management?", "The number of active products, variations, marketplaces and campaigns determines the workload. We separate one-off content and catalogue projects from monthly support. Your advertising budget is separate."],
        ["Do you need our Amazon password?", "No. If the agreed work needs access, invite us as a separate user with permissions limited to those tasks. Keep your login and verification codes private."],
      ],
      related: ["listing-optimization", "ppc", "catalog-management"],
    },
    de: {
      title: "Amazon-Agentur München für Listings und PPC",
      description: "Unsere Amazon-Agentur in München prüft Listings, korrigiert Varianten und betreut Amazon Ads. Starten Sie mit einer ASIN und Ihrer Marge pro Bestellung.",
      short: "Amazon-Agentur",
      headline: ["Amazon-Agentur", "in München."],
      intro: "Zeigen Sie uns ein Produkt und Ihre Marge pro Bestellung. Wir prüfen, wo Käufer abspringen, wie viel Werbung sich rechnet und welche Änderung auf Amazon.de zuerst sinnvoll ist.",
      scopeTitle: "Woran scheitert der Kauf?",
      scope: [
        ["Das Produkt finden", "Wir gleichen deutsche Suchbegriffe mit Titel und Produktmerkmalen ab. Sie sehen, welche relevanten Suchanfragen das Listing bislang kaum abdeckt und wo präzisere Begriffe helfen."],
        ["Die Variante wählen", "Wir verfolgen den Weg vom Suchergebnis bis zur passenden Größe oder Packung. Dabei dokumentieren wir fehlende Optionen, irreführende Bilder und Abweichungen von Ihren Stammdaten."],
        ["Die Marge sichern", "Aus Wareneinsatz, Gebühren und Retourenkosten berechnen wir den Spielraum für Werbung pro Bestellung. Auf dieser Grundlage planen wir Gebote und Budgets."],
      ],
      exampleTitle: "Was braucht Ihre ASIN?",
      exampleIntro: "Wählen Sie das Problem, das Sie aus Ihrem Alltag kennen. So würden wir die Ursache eingrenzen.",
      example: [
        ["Wenig Aufrufe", "Passen Titel und Kategorie zu den Suchbegriffen Ihrer Kunden? Gerade bei Fachartikeln weicht die übliche Bezeichnung oft vom Namen auf der Verpackung ab."],
        ["Besucher kaufen selten", "Wählen Sie die gefragteste Größe am Handy aus. Passen Bilder, Preis, Liefertermin und Stückzahl noch zur gewählten Variante?"],
        ["Umsatz ohne Gewinn", "Ziehen Sie Wareneinsatz, Versand, Gebühren und erwartete Retourenkosten vom Nettoerlös ab. Vergleichen Sie den Restbetrag mit den Werbekosten je Bestellung."],
      ],
      faq: [
        ["Können wir mit einem Artikel anfangen?", "Ja. Nennen Sie uns Marktplatz, Produktlink oder ASIN und das konkrete Problem. Für die erste Einschätzung eines Listings reicht die öffentliche Produktseite. Für eine Werbeanalyse brauchen wir zusätzlich Kampagnendaten."],
        ["Können wir mit englischen Produktdaten starten?", "Ja. Wir recherchieren die deutschen Suchbegriffe, schreiben die Texte für Amazon.de und markieren Maße und Produktaussagen, die Sie vor der Veröffentlichung prüfen sollten."],
        ["Wovon hängen die Kosten der Amazon-Betreuung ab?", "Entscheidend sind die Zahl der aktiven Produkte, Varianten, Marktplätze und Kampagnen. Einmalige Arbeiten an Inhalten oder Katalogdaten kalkulieren wir getrennt von der monatlichen Betreuung. Das Werbebudget kommt hinzu."],
        ["Brauchen Sie unser Amazon-Passwort?", "Nein. Falls der Auftrag einen Zugang erfordert, laden Sie uns als separaten Benutzer ein und erteilen nur die nötigen Rechte. Passwort und Bestätigungscodes bleiben bei Ihnen."],
      ],
      related: ["listing-optimization", "ppc", "catalog-management"],
    },
  },

  "listing-optimization": {
    en: {
      title: "Amazon Listing Optimisation & SEO for Germany",
      description: "Improve an Amazon.de listing with German keyword research, product titles, bullet points and backend search terms. Choose a review or a full rewrite.",
      short: "Listing SEO",
      headline: ["Amazon listing", "optimisation"],
      intro: "What would a German buyer type to find your product? We use that language in the listing and answer the questions that decide whether the product fits.",
      scopeTitle: "From search phrase to product copy",
      scope: [
        ["Keyword research", "We group relevant German phrases by product type, intended use and compatibility. Each group has a place in the copy or the search term fields."],
        ["Listing copy", "We write the title, bullet points and description using the facts you approve. We put the most important buying criteria first and identify any gaps in the specifications."],
        ["Field-by-field handover", "You receive the revised text and backend terms in separate fields. We highlight the attributes that should change with the selected size, pack or model."],
      ],
      exampleTitle: "Will this filter fit?",
      exampleIntro: "Consider a replacement filter for a coffee machine. Each part of the listing can answer a different buying question.",
      example: [
        ["Search wording", "Check whether buyers mean a water filter cartridge or a paper coffee filter. Pick the German product term that describes what is in the box."],
        ["Title", "Lead with the filter type, confirmed model range and pack size. Leave out model names that have yet to be verified."],
        ["Bullet points", "Explain where to find the machine’s model number and how to check it against the compatibility list before ordering."],
      ],
      faq: [
        ["How does the audit differ from a rewrite?", "The audit identifies issues on one public product page and puts the fixes in priority order. The optimisation package delivers researched keywords and replacement copy ready for your review."],
        ["What should we send for a rewrite?", "Send a product link or ASIN, the target marketplace, specifications and a list of supported claims. Search term reports are useful if you already run ads."],
        ["Does one listing cover every size and language?", "The base scope covers one product in one language on one marketplace. Send the variation list so we can separate shared text from model-specific changes and quote additional work."],
        ["How do we check whether the changes helped?", "Compare sessions and orders for the same ASIN over similar periods. Note changes to stock, price, campaigns and promotions so the effect of a rewrite is easier to interpret."],
      ],
      related: ["product-images", "aplus-content", "ppc"],
    },
    de: {
      title: "Amazon Listing optimieren lassen mit Amazon SEO",
      description: "Amazon SEO für Ihre ASIN auf Amazon.de. Wir recherchieren Suchbegriffe und überarbeiten Titel, Stichpunkte, Beschreibung und Backend-Keywords.",
      short: "Listing-Optimierung",
      headline: ["Amazon Listing", "optimieren lassen"],
      intro: "Mit welchen Worten suchen Kunden nach Ihrem Produkt? Wir greifen diese Begriffe im Listing auf und beantworten die Fragen, von denen die Kaufentscheidung abhängt.",
      scopeTitle: "Vom Suchbegriff zum Listing",
      scope: [
        ["Keyword-Recherche", "Wir ordnen deutsche Suchbegriffe nach Produktart, Einsatz und Kompatibilität. Für jede Gruppe legen wir fest, wo sie im Text oder in den Suchfeldern sinnvoll ist."],
        ["Produkttexte", "Wir schreiben Titel, Stichpunkte und Beschreibung auf Basis Ihrer freigegebenen Produktdaten. Die wichtigsten Kaufkriterien stehen vorn. Fehlende Angaben kennzeichnen wir zur Klärung."],
        ["Übergabe nach Datenfeld", "Sie erhalten die neuen Texte und Backend-Suchbegriffe getrennt nach Eingabefeld. Wir markieren Angaben, die sich je nach Größe, Packung oder Modell ändern."],
      ],
      exampleTitle: "Passt dieser Filter?",
      exampleIntro: "Am Beispiel eines Ersatzfilters für eine Kaffeemaschine lässt sich zeigen, welche Frage an welche Stelle im Listing gehört.",
      example: [
        ["Suchbegriff", "Suchen Käufer eine Wasserfilterpatrone oder einen Kaffeefilter aus Papier? Wählen Sie die Bezeichnung, die den tatsächlichen Lieferumfang beschreibt."],
        ["Titel", "Nennen Sie Filtertyp, bestätigte Modellreihe und Stückzahl. Nehmen Sie nur Modelle auf, deren Kompatibilität belegt ist."],
        ["Stichpunkte", "Erklären Sie, wo Käufer die Modellnummer ihrer Maschine finden und wie sie diese vor der Bestellung mit der Liste passender Geräte abgleichen."],
      ],
      faq: [
        ["Was unterscheidet den Listing-Check von der Optimierung?", "Beim Check erhalten Sie eine nach Dringlichkeit sortierte Liste der Schwachstellen einer öffentlichen Produktseite. Die Optimierung umfasst eine Keyword-Recherche und fertig formulierte Texte zur Freigabe."],
        ["Welche Unterlagen brauchen Sie?", "Schicken Sie uns Produktlink oder ASIN, Zielmarktplatz, Datenblatt und belegbare Produktaussagen. Wenn Sie bereits Anzeigen schalten, helfen auch Berichte zu Suchbegriffen."],
        ["Gilt der Preis für alle Größen und Sprachen?", "Der Grundumfang gilt für ein Produkt in einer Sprache auf einem Marktplatz. Anhand Ihrer Variantenliste prüfen wir, welche Texte sich übernehmen lassen und welche Anpassungen wir gesondert kalkulieren."],
        ["Woran erkennen wir, ob sich die Überarbeitung lohnt?", "Vergleichen Sie Sitzungen und Bestellungen derselben ASIN in vergleichbaren Zeiträumen. Halten Sie auch Änderungen bei Bestand, Preis, Anzeigen und Aktionen fest, damit Sie den Effekt besser einordnen können."],
      ],
      related: ["product-images", "aplus-content", "ppc"],
    },
  },

  ppc: {
    en: {
      title: "Amazon PPC Management & Advertising Audits",
      description: "Review Amazon Ads search terms, bids and spend by ASIN. Get a PPC audit, set up campaigns or arrange monthly management for Amazon.de.",
      short: "Amazon PPC",
      headline: ["Amazon PPC", "management"],
      intro: "Two products can have the same advertising cost of sales and leave very different margins. We use your costs per ASIN to decide which searches deserve more budget.",
      scopeTitle: "What happens to each advertising euro?",
      scope: [
        ["Search term audit", "We match spend and attributed orders to the searches behind them. You get a prioritised list of irrelevant matches, promising terms and gaps in the data."],
        ["Campaign setup", "We separate brand searches, product queries and discovery campaigns. Each gets a budget, a targeting plan and a condition for reviewing bids."],
        ["Ongoing management", "We review bids, budgets and exclusions against available stock and contribution per order. The change log connects each action to the result we’ll check next."],
      ],
      exampleTitle: "When should a bid change?",
      exampleIntro: "Take a seller advertising insulated bottles. The right next step depends on the search and what happened after the click.",
      example: [
        ["A search for spare lids", "If the seller offers only complete bottles, review the matching terms and consider excluding the specific spare-part query."],
        ["A size that sells", "Check the selected size’s stock and contribution after advertising before raising its bid. A profitable campaign can hide an expensive variant."],
        ["A new search term", "Look at the click count and reporting period before acting on a low order count. Set a spend limit for the test and a point to review it."],
      ],
      faq: [
        ["What does the PPC audit cover?", "We review up to ten campaigns using your search term and campaign reports. The deliverable is an action plan. Creating campaigns or changing live bids requires a separate implementation agreement."],
        ["What is a good ACoS for my account?", "Start with the amount each order contributes before advertising. Allow for overheads and the profit you want to keep. Compare the remaining share with your advertising cost of sales on the same revenue basis."],
        ["Who controls the ad budget?", "You agree the spending limits and who can approve changes. Amazon bills advertising spend separately from our fee. We ask for approval before increasing an agreed limit."],
        ["Can we start without campaign history?", "Yes. We can scope an initial setup from the product list, stock position, margins and budget. A historical PPC audit only makes sense once campaign reports are available."],
      ],
      related: ["account-management", "listing-optimization", "brand-store"],
    },
    de: {
      title: "Amazon PPC Agentur für Kampagnen und Audits",
      description: "Amazon Ads für Händler auf Amazon.de. Wir prüfen Suchbegriffe, Gebote und Kosten je ASIN, richten Kampagnen ein und übernehmen die laufende PPC-Betreuung.",
      short: "Amazon PPC",
      headline: ["Amazon PPC", "Agentur"],
      intro: "Zwei Produkte mit gleichem ACoS können sehr unterschiedliche Gewinne abwerfen. Anhand Ihrer Kosten je ASIN prüfen wir, bei welchen Suchanfragen sich ein höheres Gebot lohnt.",
      scopeTitle: "Wofür zahlen Sie bei Amazon Ads?",
      scope: [
        ["Suchbegriffe prüfen", "Wir ordnen Ausgaben und zugeschriebene Bestellungen den Suchanfragen zu. Sie erhalten eine nach Priorität sortierte Liste mit unpassenden Treffern, aussichtsreichen Begriffen und Datenlücken."],
        ["Kampagnen einrichten", "Wir trennen Markensuchen, gezielte Produktsuchen und Kampagnen zur Erkundung neuer Begriffe. Für jede Kampagne legen wir Budget, Ausrichtung und Kriterien für Gebotsänderungen fest."],
        ["Anzeigen betreuen", "Wir prüfen Gebote, Budgets und Ausschlüsse anhand von Bestand und Deckungsbeitrag je Bestellung. Im Änderungsprotokoll sehen Sie zu jedem Eingriff, was wir anschließend kontrollieren."],
      ],
      exampleTitle: "Wann lohnt sich ein neues Gebot?",
      exampleIntro: "Ein Händler bewirbt isolierte Trinkflaschen. Je nach Suchanfrage und Kaufverhalten ergibt sich eine andere Entscheidung.",
      example: [
        ["Suche nach Ersatzdeckeln", "Verkauft der Händler nur komplette Flaschen, prüfen wir die konkreten Suchanfragen und erwägen, den Begriff für das Ersatzteil auszuschließen."],
        ["Gefragte Größe", "Vor einer Gebotserhöhung prüfen wir Bestand und Deckungsbeitrag nach Werbung für genau diese Größe. Der Kampagnendurchschnitt kann teure Varianten verdecken."],
        ["Neuer Suchbegriff", "Bei wenigen Bestellungen prüfen wir zunächst Klickzahl und Berichtszeitraum. Für den Test vereinbaren wir ein Kostenlimit und einen Zeitpunkt zur Auswertung."],
      ],
      faq: [
        ["Was umfasst das PPC-Audit?", "Wir prüfen bis zu zehn Kampagnen anhand Ihrer Suchbegriffs- und Kampagnenberichte. Sie erhalten einen Maßnahmenplan. Neue Kampagnen und Eingriffe in laufende Gebote vereinbaren wir separat."],
        ["Welcher ACoS passt zu meinem Produkt?", "Ziehen Sie vom Deckungsbeitrag vor Werbung einen Anteil für Fixkosten und Ihren Wunschgewinn ab. Vergleichen Sie den verbleibenden Anteil am Umsatz mit Ihrem ACoS. Achten Sie dabei auf dieselbe Umsatzbasis."],
        ["Wer entscheidet über das Werbebudget?", "Sie legen die Ausgabengrenzen und die Zuständigkeit für Freigaben fest. Amazon rechnet die Werbekosten getrennt von unserem Honorar ab. Bevor wir ein vereinbartes Limit erhöhen, holen wir Ihre Freigabe ein."],
        ["Können wir ohne bisherige Kampagnen starten?", "Ja. Für die Einrichtung genügen zunächst Produktliste, Bestand, Marge und Budget. Eine rückblickende Analyse lohnt sich erst, wenn Kampagnenberichte vorliegen."],
      ],
      related: ["account-management", "listing-optimization", "brand-store"],
    },
  },

  "product-images": {
    en: {
      title: "Amazon Product Images & Listing Infographics",
      description: "Turn existing product photos into a seven-image gallery for Amazon.de. Show size, fit, contents and use with clear mobile layouts and German copy.",
      short: "Product images",
      headline: ["Amazon", "product images"],
      intro: "Give buyers a way to judge size, fit and contents before ordering. We turn your product photos and technical drawings into a gallery built for a phone screen.",
      scopeTitle: "Seven images, each with a job",
      scope: [
        ["Shot list and asset review", "We match the photos you own to the questions shoppers ask. You’ll know which angles can be reused and which details need another shot."],
        ["Main image and gallery", "We prepare a main image and six supporting visuals. Dimensions, use, close-ups and contents each get space where the buyer needs them."],
        ["Mobile review and export", "We check text size, contrast and crops at phone width, then label the files by ASIN and image position so your team can upload them in order."],
      ],
      exampleTitle: "Will it fit in the drawer?",
      exampleIntro: "A drawer organiser can look the right size in a kitchen photo. These three views help a buyer check the fit at home.",
      example: [
        ["Outside dimensions", "Show the widest points from above. Mark the full width and depth, including the lip around the edge."],
        ["Clearance", "Use a side view for the maximum height. Show which part to measure inside the drawer so the buyer can check that it closes."],
        ["What’s included", "Lay out the tray and any supplied dividers on their own. Keep cutlery used to demonstrate the product in a separate lifestyle image."],
      ],
      faq: [
        ["Is photography included?", "The gallery package uses your approved photos and product data. If a necessary view is missing, we identify the shot before design starts. New photography and 3D production require a separate quote."],
        ["What files should we supply?", "Send the highest-resolution originals available, brand guidelines, dimensions and a confirmed packing list. Please confirm that you have permission to use the assets on the target marketplace."],
        ["Can we adapt the gallery to other colours?", "Yes, if the source images accurately show each colour. We identify the reusable layouts and quote additional edits for each variant or language after checking the files."],
      ],
      related: ["listing-optimization", "aplus-content", "brand-store"],
    },
    de: {
      title: "Amazon Produktbilder erstellen lassen",
      description: "Sieben Amazon-Produktbilder aus Ihren Fotos und technischen Zeichnungen. Wir zeigen Maße, Anwendung und Lieferumfang auch auf kleinen Displays gut lesbar.",
      short: "Produktbilder",
      headline: ["Amazon", "Produktbilder"],
      intro: "Wie groß ist der Artikel, passt er und was liegt bei? Wir gestalten aus Ihren Fotos und Zeichnungen eine Bildergalerie, die diese Fragen schon am Handy beantwortet.",
      scopeTitle: "Sieben Bilder für die Kaufentscheidung",
      scope: [
        ["Bildauswahl und Motivplan", "Wir gleichen Ihre Fotos mit typischen Käuferfragen ab. Sie erfahren, welche Aufnahmen sich eignen und für welches Detail noch eine Perspektive fehlt."],
        ["Hauptbild und Galerie", "Wir gestalten ein Hauptbild und sechs weitere Motive. Maße, Anwendung, Details und Lieferumfang zeigen wir jeweils dort, wo sie die Auswahl erleichtern."],
        ["Prüfung und Übergabe", "Wir prüfen Schriftgröße, Kontraste und Bildausschnitte am Handy. Die fertigen Dateien erhalten Sie nach ASIN und Bildposition benannt, damit die Reihenfolge beim Hochladen stimmt."],
      ],
      exampleTitle: "Passt der Einsatz in die Schublade?",
      exampleIntro: "Ein Besteckeinsatz sieht auf einem Küchenfoto schnell passend aus. Mit drei Ansichten können Käufer die Maße zu Hause abgleichen.",
      example: [
        ["Außenmaße", "Zeigen Sie den Einsatz von oben. Markieren Sie Breite und Tiefe jeweils an der weitesten Stelle, einschließlich des überstehenden Randes."],
        ["Höhe", "Kennzeichnen Sie die höchste Stelle in der Seitenansicht. Zeigen Sie, wo Käufer in der Schublade nachmessen müssen, damit sie sich noch schließen lässt."],
        ["Lieferumfang", "Zeigen Sie den Einsatz mit den mitgelieferten Trennstegen. Besteck gehört auf ein separates Anwendungsbild, wenn es nur der Veranschaulichung dient."],
      ],
      faq: [
        ["Ist ein Fotoshooting enthalten?", "Das Galeriepaket basiert auf Ihren freigegebenen Fotos und Produktdaten. Fehlt eine wichtige Ansicht, benennen wir das Motiv vor Beginn der Gestaltung. Neue Fotos und 3D-Produktionen kalkulieren wir gesondert."],
        ["Welche Dateien soll ich liefern?", "Senden Sie uns möglichst hochauflösende Originale, Markenvorgaben, Maße und eine bestätigte Liste des Lieferumfangs. Bitte klären Sie auch die Nutzungsrechte für den vorgesehenen Marktplatz."],
        ["Lässt sich die Galerie für weitere Farben anpassen?", "Ja, wenn die Ausgangsbilder jede Farbe korrekt wiedergeben. Wir prüfen, welche Layouts sich übernehmen lassen, und kalkulieren die Anpassungen je Variante oder Sprache anhand der Dateien."],
      ],
      related: ["listing-optimization", "aplus-content", "brand-store"],
    },
  },

  "aplus-content": {
    en: {
      title: "Amazon A+ Content Design & Copy for Brands",
      description: "Plan and design five Standard A+ modules for one Amazon product. Explain how it works, compare models and preview the page in German or English.",
      short: "A+ Content",
      headline: ["Amazon", "A+ Content"],
      intro: "Use the space below the product details to explain what a gallery can only hint at. We write and design five Standard A+ modules around the questions buyers still have.",
      scopeTitle: "A closer look at your product",
      scope: [
        ["Module plan", "We read the listing and gallery first. You get a sequence of questions to answer, with an image, product fact and proposed module for each one."],
        ["Copy and design", "We combine your approved photographs, specifications and brand elements into five Standard A+ modules. We flag any statement that needs evidence before publication."],
        ["Desktop and mobile preview", "We review the reading order, small text and image crops on both layouts. The handover pairs each exported visual with its copy and placement."],
      ],
      exampleTitle: "Which backpack suits the trip?",
      exampleIntro: "A product gallery shows the bag. Three of the A+ modules could help a commuter decide which model to choose.",
      example: [
        ["Inside the bag", "Show the laptop compartment open. Label its usable dimensions so buyers can check a device with its protective case."],
        ["On the move", "Show how the luggage strap fits over a suitcase handle and where the wearer can reach a travel pass."],
        ["Compare the range", "Line up the brand’s models by capacity, laptop compartment and external dimensions. Use the same units across the range."],
      ],
      faq: [
        ["Can every ASIN use A+ Content?", "We check the brand, marketplace and product’s A+ access with you before accepting the design brief. If access is missing, we can discuss work on the regular listing or gallery first."],
        ["Does the package include Premium A+ or Brand Story?", "The standard scope covers five Standard A+ modules for one product. We quote Brand Story, Premium A+ and video work separately after reviewing your available options and assets."],
        ["Who submits the modules to Amazon?", "We supply the assets, text and placement guide. If you want us to submit the content, we agree the permissions and upload scope first. Amazon reviews the submission and decides whether to publish it."],
      ],
      related: ["product-images", "brand-store", "listing-optimization"],
    },
    de: {
      title: "Amazon A+ Content erstellen lassen",
      description: "Wir gestalten fünf Standard-A+-Module für Ihre Amazon-Produktseite. Mit Text, Bildkonzept, Modellvergleich und Vorschau für Desktop und Smartphone.",
      short: "A+ Content",
      headline: ["Amazon", "A+ Content"],
      intro: "Welche Fragen bleiben nach der Bildergalerie offen? Wir erklären Funktionen und Unterschiede zwischen Modellen in fünf Standard-A+-Modulen mit Text und Bildern.",
      scopeTitle: "Was Käufer genauer wissen wollen",
      scope: [
        ["Aufbau der Module", "Zuerst prüfen wir Listing und Galerie. Sie erhalten einen Ablauf mit den wichtigsten Käuferfragen, dem passenden Motiv und den nötigen Produktangaben für jedes Modul."],
        ["Text und Gestaltung", "Aus Ihren freigegebenen Fotos, Daten und Markenelementen gestalten wir fünf Standard-A+-Module. Aussagen, die vor der Veröffentlichung noch einen Beleg brauchen, markieren wir."],
        ["Vorschau und Übergabe", "Wir prüfen Lesereihenfolge, Schriftgrößen und Bildausschnitte am Rechner und am Handy. Zu jeder fertigen Grafik erhalten Sie den passenden Text und die vorgesehene Position."],
      ],
      exampleTitle: "Welcher Rucksack passt zur Reise?",
      exampleIntro: "Die Galerie zeigt den Rucksack. Drei der A+-Module könnten Pendlern bei der Auswahl des passenden Modells helfen.",
      example: [
        ["Innenaufteilung", "Zeigen Sie das geöffnete Laptopfach mit seinen nutzbaren Innenmaßen. So können Käufer prüfen, ob ihr Gerät samt Schutzhülle hineinpasst."],
        ["Unterwegs", "Zeigen Sie, wie die Schlaufe über den Koffergriff passt und wo die Fahrkarte unterwegs griffbereit bleibt."],
        ["Modellvergleich", "Stellen Sie die eigenen Modelle nach Volumen, Laptopfach und Außenmaßen gegenüber. Verwenden Sie für die ganze Reihe dieselben Einheiten."],
      ],
      faq: [
        ["Ist A+ Content für jede ASIN möglich?", "Wir prüfen vor dem Auftrag gemeinsam, ob Sie für die Marke, den Marktplatz und das Produkt A+ nutzen können. Fehlt der Zugang, können wir zunächst das reguläre Listing oder die Galerie überarbeiten."],
        ["Sind Premium A+ und Brand Story enthalten?", "Das Standardpaket umfasst fünf Standard-A+-Module für ein Produkt. Für Brand Story, Premium A+ und Videos prüfen wir die verfügbaren Funktionen und das Material und erstellen ein separates Angebot."],
        ["Wer reicht die Module bei Amazon ein?", "Sie erhalten Grafiken, Texte und eine Anleitung zur Platzierung. Sollen wir die Inhalte einreichen, vereinbaren wir vorher Umfang und Zugriffsrechte. Amazon prüft die Einreichung und entscheidet über die Veröffentlichung."],
      ],
      related: ["product-images", "brand-store", "listing-optimization"],
    },
  },

  "brand-store": {
    en: {
      title: "Amazon Brand Store Design & Storefront Setup",
      description: "Build an Amazon Brand Store for your product range. Plan category pages, choose campaign destinations and check the route to each ASIN on mobile.",
      short: "Brand Store",
      headline: ["Amazon", "Brand Store"],
      intro: "Give visitors a clear route from a brand search or ad to the right product. We plan and build your Amazon storefront around how buyers choose between ranges.",
      scopeTitle: "A route through your range",
      scope: [
        ["Store structure", "We map your ASINs to shopper needs and collections. You see the proposed homepage, category pages and campaign destinations before design begins."],
        ["Page design and build", "We turn your existing brand assets into banners, navigation tiles and product selections. Each page has a clear next step towards a product detail page."],
        ["Link and layout review", "We check image crops, tap targets and the ASIN behind each product link. You review the storefront before submission and receive a map of the final pages."],
      ],
      exampleTitle: "Where should the ad lead?",
      exampleIntro: "For a kitchenware brand, the most useful landing page depends on what the shopper was looking for.",
      example: [
        ["A brand search", "Use the homepage to present the range. Let visitors choose between cooking, storage and serving in the first few taps."],
        ["A storage campaign", "Send shoppers to the storage collection. Group containers by cupboard, fridge or lunch bag so visitors can start with the intended use."],
        ["A specific replacement lid", "When the exact model is known, consider a direct product link. Show compatibility before asking the customer to choose a size."],
      ],
      faq: [
        ["How many Store pages should we plan?", "Start with the number of buying decisions. A compact range may fit on one page. Distinct audiences, product families or campaign destinations can justify separate pages. We map the ASINs before recommending a package."],
        ["What do you need before building the Store?", "We confirm Store access for the target marketplace and review your ASIN list, brand guidelines, images and campaign goals. You can share a page plan before granting publishing permissions."],
        ["Can you redesign an existing storefront?", "Yes. Share the Store link and the pages used in campaigns. We check the navigation, inventory and destination links, then agree which pages to keep, revise or retire."],
      ],
      related: ["aplus-content", "ppc", "product-images"],
    },
    de: {
      title: "Amazon Brand Store erstellen lassen",
      description: "Wir planen und gestalten Ihren Amazon Brand Store. Von der Sortimentsstruktur über Kategorieseiten bis zur Prüfung der Produktlinks auf dem Smartphone.",
      short: "Brand Store",
      headline: ["Amazon", "Brand Store"],
      intro: "Wie gelangen Besucher von einer Anzeige oder der Markensuche zum passenden Artikel? Wir bauen Ihren Amazon Markenstore entlang der Entscheidungen auf, die Käufer dabei treffen.",
      scopeTitle: "Wege durch Ihr Sortiment",
      scope: [
        ["Seitenstruktur", "Wir ordnen Ihre ASINs nach Kundenbedarf und Produktgruppen. Vor der Gestaltung sehen Sie den Plan für Startseite, Kategorien und Zielseiten Ihrer Kampagnen."],
        ["Gestaltung und Aufbau", "Aus Ihrem Markenmaterial gestalten wir Banner, Navigationskacheln und Produktauswahlen. Auf jeder Seite zeigen wir den nächsten Schritt zum passenden Artikel."],
        ["Links und Darstellung", "Wir prüfen Bildausschnitte, Bedienung am Handy und die ASIN hinter jedem Produktlink. Vor der Einreichung sehen Sie den Store in der Vorschau und erhalten eine Seitenübersicht."],
      ],
      exampleTitle: "Wohin führt die Anzeige?",
      exampleIntro: "Bei einer Marke für Küchenbedarf hängt die passende Zielseite davon ab, wonach jemand gerade sucht.",
      example: [
        ["Suche nach der Marke", "Die Startseite gibt einen Überblick. Besucher können direkt zwischen Kochen, Aufbewahren und Servieren wählen."],
        ["Kampagne für Vorratsdosen", "Verlinken Sie auf die Kategorie Aufbewahrung. Gruppen für Schrank, Kühlschrank und unterwegs erleichtern den Einstieg über den Einsatzzweck."],
        ["Passender Ersatzdeckel", "Steht das Modell bereits fest, kann ein direkter Link zum Produkt sinnvoll sein. Zeigen Sie vor der Größenwahl, zu welchen Behältern der Deckel passt."],
      ],
      faq: [
        ["Wie viele Seiten braucht unser Markenstore?", "Eine kompakte Produktreihe passt oft auf eine Seite. Unterschiedliche Zielgruppen, Produktfamilien und Kampagnen können eigene Seiten rechtfertigen. Wir ordnen zunächst die ASINs zu und empfehlen dann ein Paket."],
        ["Was benötigen Sie vor dem Aufbau?", "Wir klären den Store-Zugang für den Zielmarktplatz und prüfen ASIN-Liste, Markenvorgaben, Bilder und Kampagnenziele. Die Seitenstruktur können wir schon vor der Freigabe von Bearbeitungsrechten abstimmen."],
        ["Können Sie einen bestehenden Store überarbeiten?", "Ja. Schicken Sie uns den Store-Link und die Zielseiten Ihrer Anzeigen. Wir prüfen Navigation, Sortiment und Verlinkung. Gemeinsam entscheiden wir, welche Seiten bleiben, überarbeitet oder entfernt werden sollen."],
      ],
      related: ["aplus-content", "ppc", "product-images"],
    },
  },

  "catalog-management": {
    en: {
      title: "Amazon Catalogue Management & Variation Fixes",
      description: "Resolve Amazon variation issues, trace SKU mismatches and prepare catalogue corrections. Start with one product family or a sample of your ERP export.",
      short: "Catalogue & variants",
      headline: ["Amazon", "catalogue fixes"],
      intro: "Has a colour vanished or a size split into a separate listing? We trace the affected SKUs from your source file to Seller Central and test a correction on one family first.",
      scopeTitle: "Find the break in the product data",
      scope: [
        ["Map the family", "We connect each parent and child SKU to its ASIN, product identifier and variation attributes. You get a table showing gaps, duplicate values and conflicting assignments."],
        ["Trace the source", "We compare the export from your shop or ERP with Seller Central and the live detail page. We identify which system could overwrite a manual change on its next update."],
        ["Test the correction", "After approval, we test an agreed sample, review the processing report and check the live selection. We document unresolved exceptions before proposing a wider update."],
      ],
      exampleTitle: "Why is one size missing?",
      exampleIntro: "A clothing range offers three sizes in two colours. One combination is missing from the selector. These checks narrow down the cause.",
      example: [
        ["Source file", "Confirm the missing combination has its own SKU. Check whether a filter dropped that row from the export or reused the identifier of another size."],
        ["Family structure", "Compare the parent reference, size and colour with a working sibling. Check that the selected variation theme supports those attributes."],
        ["Live offer", "Review the processing result, offer status and stock. Record any remaining mismatch with the affected identifiers for a support case."],
      ],
      faq: [
        ["Can you quote a catalogue with 20,000 SKUs?", "Yes. Send the totals by product family, category and marketplace plus a representative sample of around 20 rows. We use a pilot to distinguish repeatable corrections from manual exceptions before pricing the rollout."],
        ["What should the sample file include?", "Include SKU, parent SKU, ASIN where available, product identifier, variation attributes and the error message. Remove customer information, login details and any fields unrelated to the issue."],
        ["Can you guarantee that Amazon will merge the variants?", "No. We check whether the products belong together and whether the category permits the relationship. We document accepted changes and flag anything that needs a decision from Amazon."],
        ["Can we keep using our existing ERP?", "Yes. We identify the source of each affected field and provide a mapping for your current export. Building or maintaining a live integration is a separate project."],
      ],
      related: ["listing-optimization", "account-management", "product-images"],
    },
    de: {
      title: "Amazon Varianten korrigieren und Katalog pflegen",
      description: "Fehler bei Amazon-Varianten beheben lassen. Wir prüfen Parent- und Child-SKUs, gleichen Ihre Warenwirtschaft mit Seller Central ab und testen die Korrektur.",
      short: "Katalog & Varianten",
      headline: ["Amazon", "Variantenpflege"],
      intro: "Eine Farbe fehlt oder eine Größe erscheint als eigener Artikel? Wir verfolgen die betroffenen SKUs von der Quelldatei bis in Seller Central und testen die Korrektur an einer Produktfamilie.",
      scopeTitle: "Wo weichen die Produktdaten ab?",
      scope: [
        ["Produktfamilie zuordnen", "Wir verknüpfen Parent- und Child-SKUs mit ASIN, Produktkennung und Variantenmerkmalen. In einer Tabelle sehen Sie Lücken, doppelte Werte und widersprüchliche Zuordnungen."],
        ["Datenquelle prüfen", "Wir gleichen den Export aus Shop oder Warenwirtschaft mit Seller Central und der Produktseite ab. Dabei prüfen wir, welches System eine manuelle Korrektur beim nächsten Abgleich überschreiben könnte."],
        ["Korrektur testen", "Nach Ihrer Freigabe testen wir eine vereinbarte Auswahl, prüfen den Verarbeitungsbericht und kontrollieren die Varianten im Shop. Offene Sonderfälle dokumentieren wir vor der weiteren Umsetzung."],
      ],
      exampleTitle: "Warum fehlt eine Größe?",
      exampleIntro: "Ein Kleidungsstück gibt es in drei Größen und zwei Farben. Eine Kombination fehlt in der Auswahl. So lässt sich die Ursache eingrenzen.",
      example: [
        ["Quelldatei", "Hat die fehlende Kombination eine eigene SKU? Prüfen Sie, ob ein Filter die Zeile beim Export entfernt hat oder ob zwei Größen dieselbe Kennung verwenden."],
        ["Variantenstruktur", "Vergleichen Sie Parent-SKU, Größe und Farbe mit einer funktionierenden Variante. Prüfen Sie, ob das gewählte Variantenthema diese Merkmale zulässt."],
        ["Angebot auf Amazon", "Kontrollieren Sie Verarbeitungsbericht, Angebotsstatus und Bestand. Halten Sie verbleibende Abweichungen mit den betroffenen Kennungen für eine Supportanfrage fest."],
      ],
      faq: [
        ["Erstellen Sie ein Angebot für 20.000 SKUs?", "Ja. Schicken Sie uns die Anzahl je Produktfamilie, Kategorie und Marktplatz sowie rund 20 typische Datenzeilen. Ein Pilot zeigt, welche Korrekturen sich wiederholen und welche Einzelfälle Handarbeit erfordern. Danach kalkulieren wir den Gesamtauftrag."],
        ["Was gehört in die Beispieldatei?", "Hilfreich sind SKU, Parent-SKU, vorhandene ASIN, Produktkennung, Variantenmerkmale und die Fehlermeldung. Entfernen Sie Kundendaten, Zugangsdaten und alle für die Prüfung entbehrlichen Felder."],
        ["Können Sie garantieren, dass Amazon die Varianten zusammenführt?", "Nein. Wir prüfen, ob die Artikel zusammengehören und die Kategorie diese Zuordnung erlaubt. Wir dokumentieren die übernommenen Änderungen und benennen offene Punkte, über die Amazon entscheiden muss."],
        ["Können wir unsere Warenwirtschaft weiter nutzen?", "Ja. Wir bestimmen für jedes betroffene Feld die maßgebliche Datenquelle und erstellen eine Zuordnung für Ihren Export. Die Entwicklung oder Betreuung einer laufenden Schnittstelle vereinbaren wir separat."],
      ],
      related: ["listing-optimization", "account-management", "product-images"],
    },
  },

  "account-management": {
    en: {
      title: "Amazon Account Management for Amazon.de Sellers",
      description: "Arrange monthly Amazon seller account support. Set priorities for PPC, listings and inventory by ASIN with a defined workload and a record of changes.",
      short: "Account management",
      headline: ["Amazon account", "management"],
      intro: "When stock, listings and advertising all need attention, which comes first? We agree the products to manage, track decisions by ASIN and report what changed between reviews.",
      scopeTitle: "A working plan for Seller Central",
      scope: [
        ["Choose the active range", "We agree which products, campaigns and marketplaces are in scope. The opening review records availability, sessions, orders, advertising spend and known catalogue issues."],
        ["Prioritise the work", "We rank problems by the orders and margin at stake. Your plan sets the time available for campaign work, listing updates, stock checks and agreed support cases."],
        ["Review the outcome", "The report links each change to its ASIN, date and reason. We highlight decisions that need your approval and carry unresolved items into the next review."],
      ],
      exampleTitle: "Three alerts in the same week",
      exampleIntro: "Suppose the account shows a stock risk, fewer orders and a rise in advertising costs. Each calls for a different check.",
      example: [
        ["Stock running low", "Check sellable units against recent orders and the next confirmed delivery. Agree whether to slow the campaign while stock is limited."],
        ["Fewer orders", "Compare sessions and orders by variant. Look for an unavailable offer, a delivery delay or a changed product detail before commissioning new copy."],
        ["Higher ad costs", "Split the change into click cost, traffic mix and conversion. Identify the campaigns responsible and record a threshold for reviewing the next adjustment."],
      ],
      faq: [
        ["Should we choose PPC management or wider account support?", "Choose PPC if your team already owns the catalogue and stock decisions. Wider plans also reserve time for listing changes, availability checks and agreed Seller Central issues."],
        ["What sets the monthly fee?", "We agree the number of products, the ad spend limit, reporting frequency and monthly hours. If a launch or catalogue incident would exceed that scope, we prioritise the backlog or quote the extra work for approval."],
        ["Who handles inventory and customer orders?", "We can monitor availability and flag replenishment risks within the agreed plan. Purchasing, warehousing, dispatch, customer service and returns handling stay with your team."],
        ["Can we keep our current advertising account?", "Yes. Campaigns stay in your account. We agree access, record the starting position and review the existing structure with you before making changes."],
      ],
      related: ["ppc", "catalog-management", "listing-optimization"],
    },
    de: {
      title: "Amazon Account Management und laufende Betreuung",
      description: "Monatliche Amazon-Betreuung für Händler auf Amazon.de. Wir koordinieren PPC, Listings und Bestandsprüfung mit festem Stundenrahmen und Änderungsprotokoll.",
      short: "Kontobetreuung",
      headline: ["Amazon-Konto", "betreuen lassen"],
      intro: "Bestand, Listings und Werbung brauchen gleichzeitig Aufmerksamkeit. Wir legen mit Ihnen die wichtigsten Artikel fest, dokumentieren Entscheidungen je ASIN und prüfen die Wirkung der Änderungen.",
      scopeTitle: "Ein Arbeitsplan für Seller Central",
      scope: [
        ["Sortiment festlegen", "Wir vereinbaren, welche Produkte, Kampagnen und Marktplätze wir betreuen. Zum Start erfassen wir Verfügbarkeit, Sitzungen, Bestellungen, Werbekosten und bekannte Katalogfehler."],
        ["Aufgaben priorisieren", "Wir bewerten, welche Bestellungen und Margen gefährdet sind. Im Arbeitsplan halten wir fest, wie viel Zeit für Anzeigen, Listing-Änderungen, Bestandsprüfungen und vereinbarte Supportfälle bleibt."],
        ["Ergebnisse prüfen", "Im Bericht finden Sie zu jeder Änderung die betroffene ASIN, das Datum und den Grund. Wir kennzeichnen offene Freigaben und nehmen ungeklärte Punkte in die nächste Besprechung mit."],
      ],
      exampleTitle: "Drei Warnsignale in einer Woche",
      exampleIntro: "Ein Engpass droht, die Bestellungen sinken und die Werbekosten steigen. Welche Prüfung hilft bei welchem Problem?",
      example: [
        ["Bestand wird knapp", "Vergleichen Sie verkaufbare Einheiten mit den letzten Bestellungen und dem bestätigten Liefertermin. Stimmen Sie ab, ob die Kampagne vorübergehend weniger Budget erhalten soll."],
        ["Weniger Bestellungen", "Vergleichen Sie Sitzungen und Käufe je Variante. Prüfen Sie Verfügbarkeit, Lieferzeit und geänderte Produktangaben, bevor Sie neue Texte beauftragen."],
        ["Werbung wird teurer", "Prüfen Sie Klickpreise, Herkunft der Besucher und Kaufquote getrennt. Ermitteln Sie die betroffenen Kampagnen und legen Sie fest, wann Sie die nächste Anpassung bewerten."],
      ],
      faq: [
        ["Wann reicht die reine PPC-Betreuung?", "Wenn Ihr Team Katalog und Bestand selbst steuert, können Sie uns nur die Anzeigen anvertrauen. Die umfassenderen Pakete sehen zusätzlich Zeit für Listing-Änderungen, Verfügbarkeitsprüfungen und vereinbarte Fälle in Seller Central vor."],
        ["Wie berechnen Sie das monatliche Honorar?", "Wir vereinbaren Produktzahl, Werbebudget, Berichtsintervall und Stundenrahmen. Sprengt ein Produktstart oder Katalogproblem den Umfang, priorisieren wir die Aufgaben gemeinsam oder legen Ihnen ein Zusatzangebot zur Freigabe vor."],
        ["Wer kümmert sich um Warenbestand und Bestellungen?", "Im vereinbarten Rahmen prüfen wir die Verfügbarkeit und weisen auf drohende Engpässe hin. Einkauf, Lagerung, Versand, Kundenservice und Retourenabwicklung bleiben bei Ihrem Team."],
        ["Können wir unser Werbekonto behalten?", "Ja. Die Kampagnen bleiben in Ihrem Konto. Wir vereinbaren die Zugriffsrechte, dokumentieren den Ausgangsstand und prüfen mit Ihnen die vorhandene Struktur, bevor wir Änderungen vornehmen."],
      ],
      related: ["ppc", "catalog-management", "listing-optimization"],
    },
  },
};
