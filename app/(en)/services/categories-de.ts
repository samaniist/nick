import type { Category } from "./categories";

type Translation = Omit<Category,"slug" | "example" | "items"> & {
  example: [title: string, caption: string];
  items: [name: string, description: string][];
};

// Media, destinations and project availability are shared between the two languages.
export const germanCopy: Record<string,Translation> = {
  "creative-design": {
    short: "Design", title: "Kreation & Design",
    searchTitle: "Branding und Corporate Design in München",
    heading: "Branding & Corporate Design",
    sectionTitle: "Vom Logo zum Designsystem",
    description: "Planen Sie mit unserem Münchner Studio Ihren Markenauftritt. Erfahren Sie, wann ein neues Logo sinnvoll ist und welche Gestaltungsdateien Sie brauchen.",
    overview: "Ein Logo muss am Ladeneingang ebenso funktionieren wie oben auf der mobilen Website und im kleinen Profilbild. Wir prüfen die Wirkung in diesen Formaten, bevor wir Schriften, Farben und Bildsprache festlegen.",
    imageAlt: "Persönliche Website von Samaniist mit markanter Typografie",
    intro: "Wir entwickeln einen Markenauftritt, den Ihre Kunden auf der Website, in Kampagnen und auf Drucksachen wiedererkennen.",
    buyingGuide: {
      question: "Wie viel Veränderung braucht Ihre Marke?",
      steps: [
        ["Vertrautes bewahren", "Zeigen Sie uns Ihre Logodateien, eine aktuelle Kampagne und eine Seite, die aus der Reihe fällt. Wir vergleichen Schriften, Farben und Abstände und machen Brüche im Auftritt sichtbar."],
        ["Entwürfe vergleichen", "Oft reichen eine neue Schrifthierarchie und ein einheitlicher Bildstil. Wenn Sie eine neue Zielgruppe ansprechen, können Sie verschiedene Gestaltungsrichtungen auf derselben Produktseite vergleichen."],
        ["Übergabe festlegen", "Für eine Überarbeitung können Vektordateien des Logos, Farbwerte, Angaben zu Schriftlizenzen und ein Musterlayout ausreichen. Für mehrere Redaktionsteams bieten sich zusätzlich wiederverwendbare Elemente und Gestaltungsregeln an."],
      ],
    },
    example: ["Samaniist", "Persönliche Marke und interaktive Erzählung"],
    items: [
      ["Markenstrategie & Identität", "Wen wollen Sie erreichen und was macht Ihr Angebot aus? Gemeinsam bestimmen wir Positionierung und Tonalität. Sie erhalten Logo-Varianten, Farben, Schriften und Gestaltungsregeln für Web und Print."],
      ["UI- & UX-Design", "Wir planen den Weg vom ersten Besuch bis zur Anfrage. Die wichtigsten Ansichten können Sie im Prototyp ausprobieren. Für die Umsetzung liefern wir responsive Layouts mit wiederverwendbaren Elementen."],
      ["Art Direction", "Für Ihren Produktstart legen wir Licht, Bildausschnitt, Schrift und Bildbearbeitung fest. So finden Interessenten auf der Landingpage die Bildsprache der Anzeige wieder."],
      ["Motion Design & Animation", "Wir gestalten Seitenübergänge, Scrollsequenzen und die Rückmeldung auf einzelne Klicks. Wer auf dem eigenen Gerät weniger Bewegung eingestellt hat, sieht eine ruhigere Variante."],
      ["KI-Bilder & Videos", "Mit einem Produktbild und Ihrem Briefing können wir ein Storyboard und eine Testaufnahme erarbeiten. Vor der Produktion klären wir Formate, Umfang und Nutzungsrechte."],
      ["Interaktive Produktgeschichten", "Beim Scrollen, Wischen oder Bewegen der Maus entdecken Besucher Ihr Produkt Szene für Szene. Jede Szene zeigt eine Funktion oder beantwortet eine konkrete Frage."],
    ],
  },
  development: {
    short: "Entwicklung", title: "Webentwicklung & Technik",
    searchTitle: "Next.js- und WordPress-Entwicklung in München",
    heading: "Webentwicklung",
    sectionTitle: "Websites nach Maß und passende Schnittstellen",
    description: "Nexlytic entwickelt in München Websites mit Next.js und WordPress, Webanwendungen und CRM-Schnittstellen. Wir begleiten Ihren Relaunch vom Prototyp bis zum Start.",
    overview: "WordPress eignet sich für Teams, die ihre Inhalte in einem vertrauten Redaktionssystem pflegen möchten. Für eine individuelle Oberfläche setzen wir Next.js ein und binden Ihr CMS, Buchungssystem oder CRM an.",
    imageAlt: "Entwurf einer Landingpage für den Renovierungsbetrieb MAG Rénovation in Bordeaux",
    intro: "Wir entwickeln schnelle, zugängliche Websites. Dazu gehören interaktive Landingpages, individuelle Next.js-Projekte und der Relaunch bestehender WordPress-Seiten.",
    buyingGuide: {
      question: "Was muss beim Relaunch erhalten bleiben?",
      steps: [
        ["Wichtige Adressen erfassen", "Schicken Sie uns die bisherige Website und eine Übersicht Ihrer Schnittstellen und Redaktionsabläufe. Wir ordnen Seiten, Downloads und Links aus laufenden Kampagnen den neuen Zieladressen zu."],
        ["Die Redaktion einbeziehen", "Lassen Sie einen Redakteur in der Vorschau eine Leistung ändern, ein Foto ersetzen und die Seite veröffentlichen. So lässt sich beurteilen, ob eine WordPress-Vorlage oder eine individuelle Next.js-Lösung besser zum Alltag passt."],
        ["Die Übergabe testen", "Wir verfolgen eine Testanfrage vom Smartphone bis zum richtigen Postfach oder CRM-Eintrag. Gemeinsam prüfen wir die Weiterleitungen und offenen Punkte und entscheiden, wann die neue Website online gehen kann."],
      ],
    },
    example: ["MAG Rénovation", "Webentwicklung und Scrollanimation für ein Renovierungskonzept"],
    items: [
      ["Kreative Webentwicklung", "Wir lassen Videos, Schrift und 3D-Elemente auf die Eingaben Ihrer Besucher reagieren. Wir testen die Touchbedienung und entwickeln schlankere Varianten für kleinere Geräte."],
      ["Next.js & individuelle Websites", "Wir bauen Firmenwebsites und Landingpages mit wiederverwendbaren Komponenten. Eine klare Seitenstruktur erleichtert Suchmaschinen die Arbeit und Ihrem Team die Pflege der Inhalte."],
      ["Web-Apps & SaaS", "Wir starten mit einer zentralen Aufgabe, etwa der Aufnahme eines Neukunden oder der Verwaltung einer Buchung. Vor dem Angebot für die gesamte Anwendung können wir Prototyp, Zugriffsrechte und Datenmodell festlegen."],
      ["WordPress-Entwicklung", "Wir gestalten bearbeitbare Vorlagen, übernehmen Ihre Inhalte und leiten alte Adressen auf die passenden neuen Seiten weiter. So funktionieren wichtige Links auch nach dem Relaunch."],
      ["APIs & Systemintegration", "Wir verbinden Formulare, CRM und externe Dienste. Für jedes Datenfeld legen wir fest, welches System den Wert vorgibt und wie sich fehlgeschlagene Übertragungen nachholen lassen."],
      ["Wartung & Pflege", "Wir prüfen Updates, beheben Fehler in wichtigen Abläufen und messen die Ladezeiten nach Änderungen. Wartungsfenster stimmen wir auf Ihre Geschäftszeiten und saisonale Spitzen ab."],
    ],
  },
  "ai-automation": {
    short: "KI & Prozesse", title: "KI & Automatisierung",
    searchTitle: "KI-Agenten und Prozessautomatisierung in München",
    heading: "KI für Ihre Abläufe",
    sectionTitle: "KI-Agenten und CRM-Abläufe",
    description: "Anfragen zuordnen, Termine buchen und Kontakte nachfassen. Unser Münchner Team verbindet KI-Agenten mit Ihrem CRM und plant die Prüfung durch Ihre Mitarbeiter.",
    overview: "Bei einer Terminbuchung kann das System nach einem bestehenden Kontakt suchen und eine Aufgabe zum Nachfassen anlegen. Ein KI-Agent erstellt aus freigegebenen Unterlagen einen Antwortentwurf. Unsichere Fälle gibt er an Ihr Team weiter.",
    imageAlt: "",
    intro: "Wir verbinden Anfragen mit Ihrem CRM und planen die nächsten Schritte. Gemeinsam klären wir, welche Aufgaben sich wiederholen und wo eine persönliche Entscheidung nötig ist.",
    buyingGuide: {
      question: "Welche Aufgaben eignen sich für einen KI-Agenten?",
      steps: [
        ["Eine Entscheidung auswählen", "Zeigen Sie uns anonymisierte Anfragen und die bisherigen Antworten Ihres Teams. Für die Weiterleitung nach einer ausgewählten Leistung genügt eine feste Regel. Bei Freitext kann KI das Anliegen einordnen oder eine Antwort entwerfen."],
        ["Ausnahmen klären", "Wer übernimmt, wenn Kontaktdaten fehlen, eine Anfrage unklar ist oder der Kalender ausfällt? Wir können dafür eine Prüfliste einrichten, die den ursprünglichen Vorgang und den nächsten Schritt zeigt."],
        ["Den Ablauf erproben", "Spielen Sie bekannte Fälle durch. Welche Datensätze ändern sich? Wo greifen Mitarbeiter ein? Entsteht ein doppelter Eintrag, wenn ein Schritt wiederholt wird? Danach entscheiden Sie, welche Abläufe Sie freigeben."],
      ],
    },
    example: ["Von der Anfrage zum Termin", "Ein Formular gleicht den Kontakt mit dem CRM ab, legt eine Aufgabe an und bietet einen Buchungslink an. Unklare Anfragen gehen zur Prüfung an Ihr Team."],
    items: [
      ["KI-Agenten & Chatbots", "Wir können einen Assistenten auf Basis Ihrer freigegebenen Dokumente planen, mit echten Kundenfragen testen und festlegen, wann er an Ihr Team übergibt."],
      ["Prozesse automatisieren", "Wir erfassen wiederkehrende Aufgaben und legen fest, was sie auslöst. Daraus entstehen Abläufe für Benachrichtigungen, Freigaben und die Übergabe zwischen Teams."],
      ["CRM & Schnittstellen", "Wir ordnen die Felder Ihrer Formulare den passenden CRM-Feldern zu, prüfen bestehende Kontakte und leiten neue Anfragen an die zuständige Person weiter."],
      ["Anfragen & Buchungen", "Wir verbinden Kampagnenseiten, Download-Angebote und Terminkalender. Passende Folgemails helfen Interessenten beim nächsten Schritt."],
      ["KI im Kundenservice", "In einem Pilotprojekt kann die KI Anfragen sortieren und aus Ihrer Wissensdatenbank Antworten entwerfen. Ihr Team prüft die Entwürfe und übernimmt sensible Fälle selbst."],
    ],
  },
  "marketing-growth": {
    short: "Marketing", title: "Marketing & Wachstum",
    searchTitle: "Online-Marketing-Agentur in München",
    heading: "Online-Marketing",
    sectionTitle: "Vom ersten Besuch zum Abschluss",
    description: "Nexlytic plant Ihr Online-Marketing in München. Wir vergleichen Kanäle, prüfen das Tracking und optimieren den Weg zur qualifizierten Anfrage oder Bestellung.",
    overview: "Eine Zahnarztpraxis kann viele Formularanfragen erhalten und trotzdem freie Termine haben. Wir prüfen den Weg vom ersten Besuch bis zur Buchung. So sehen Sie, ob sich die nächste Investition eher für die Suche, Anzeigen, die Website oder die Rückmeldung an Patienten lohnt.",
    imageAlt: "Startseite der Zahnarztpraxis Mondzorgpraktijk Veenendaal",
    intro: "Wir vergleichen SEO, Anzeigen und Verbesserungen an der Website anhand der Anfragen und Bestellungen, die für Sie zählen.",
    buyingGuide: {
      question: "Wo lohnt sich der nächste Euro im Marketing?",
      steps: [
        ["Gemeinsames Ziel festlegen", "Was zählt als passende Anfrage, gebuchter Termin oder abgeschlossene Bestellung? Wir gleichen eine Stichprobe der gemessenen Conversions mit den tatsächlich eingegangenen Anfragen oder Verkäufen ab."],
        ["Abbrüche untersuchen", "Bei wenigen passenden Besuchern lohnt sich ein Blick auf Suchbegriffe und Kampagnen. Steigen viele erst im Buchungsformular aus, prüfen wir zuerst die Eingabefelder auf dem Smartphone, verfügbare Termine und Fehlermeldungen."],
        ["Einen Test planen", "Wir halten fest, wer was ändert und woran Sie die Wirkung erkennen. Bei einem Formulartest vergleichen wir Buchungen und Qualität der Anfragen pro Kanal in vergleichbaren Zeiträumen, bevor Sie das Budget neu verteilen."],
      ],
    },
    example: ["Mondzorgpraktijk Veenendaal", "Lokale Sichtbarkeit und Online-Terminweg für eine Zahnarztpraxis"],
    items: [
      ["SEO & lokale Suche", "Wir prüfen Indexierung und Ladezeiten, recherchieren lokale Suchbegriffe und gleichen die Angaben Ihrer Leistungsseiten mit Ihrem Google-Unternehmensprofil ab."],
      ["Sichtbarkeit in der KI-Suche", "Wir strukturieren Antworten auf Kundenfragen, gleichen Ihre Leistungen mit öffentlichen Profilen ab und belegen Aussagen mit Quellen. Ob ein KI-System Ihre Website zitiert, entscheidet der jeweilige Anbieter."],
      ["Google & Meta Ads", "Wir planen Suchanzeigen und Kampagnen für soziale Netzwerke. Wir testen Motive und vergleichen die Kosten pro qualifizierter Anfrage oder Verkauf, bevor wir Budget verschieben."],
      ["Conversion-Optimierung", "Wo brechen Besucher ein Formular, den Bestellvorgang oder den Besuch einer Landingpage ab? Wir testen, wie Änderungen an Text, Layout und Schaltflächen diese Abbrüche beeinflussen."],
      ["Analyse & Tracking", "Wir legen fest, welche Aktionen als Conversion zählen, und prüfen, ob jede nur einmal erfasst wird. So lassen sich Werbekosten mit Anfragen, Terminen und Bestellungen vergleichen."],
      ["E-Mail-Marketing", "Wir können Willkommensmails, Kundengruppen und Kampagnen zur Rückgewinnung planen. Dabei berücksichtigen wir Ihre dokumentierten Einwilligungen und den typischen Kaufzyklus."],
    ],
  },
  "e-commerce": {
    short: "E-Commerce", title: "E-Commerce",
    searchTitle: "E-Commerce-Agentur für Onlineshops in München",
    heading: "Onlineshops",
    sectionTitle: "Shopify, WooCommerce oder Shopware?",
    description: "Unser Münchner Team entwickelt und migriert Onlineshops. Vergleichen Sie Shopify, WooCommerce und Shopware für Ihr Sortiment, Ihre Warenwirtschaft und den Checkout.",
    overview: "Wir beginnen mit dem Artikel, der die meisten Fragen aufwirft. Ein Produkt mit Varianten, mehreren Lagerorten und eigenen Versandregeln verrät mehr über das passende Shopsystem als die reine Artikelzahl.",
    imageAlt: "Onlineshop und Produktpräsentation der Hautpflegemarke Onelogy",
    intro: "Wir bauen Ihren Onlineshop, binden die Warenwirtschaft an und betreuen Ihre Angebote auf Amazon.",
    buyingGuide: {
      question: "Was bestimmt den Aufwand für einen Shopwechsel?",
      steps: [
        ["Artikeldaten prüfen", "Nehmen Sie einen Artikel mit Varianten, ein Auslaufmodell und eine Preisänderung in die Beispieldatei auf. Wir ordnen Artikelnummern, Bilder und Bestandsfelder zu und klären, welches System die Werte aktualisiert."],
        ["Shopsystem auswählen", "Für einen Standardkatalog prüfen wir ein Shopify-Theme, für bestehende WordPress-Redaktionen WooCommerce und für getrennte Verkaufskanäle Shopware. Entscheidend sind Ihre Schnittstellen und die tägliche Arbeit am Sortiment."],
        ["Bestellung durchspielen", "Mit einer Testbestellung prüfen wir Rabatt, Versand, Zahlungsstatus und die Bestandsänderung in der Warenwirtschaft. Ein anschließendes Storno zeigt, ob Lagerbestand und Auftragsdaten wieder zusammenpassen."],
      ],
    },
    example: ["Onelogy", "Produktpräsentation und Webdesign für eine Hautpflegemarke"],
    items: [
      ["Shopify", "Wir gestalten Ihren Shop, richten Zahlungsarten und Versand ein und testen den mobilen Checkout. Bei bestehenden Shops schauen wir zuerst, an welchen Stellen Käufer abspringen."],
      ["Amazon", "Wir betreuen Amazon-Listings, Produkteinführungen und PPC-Kampagnen. Dafür prüfen wir Suchbegriffe, Produktbilder, A+-Inhalte und Ihren Brand Store."],
      ["WooCommerce", "Wir richten Produktvarianten, Steuerregeln und Versandoptionen ein. Außerdem beheben wir Konflikte zwischen Plugins, die Produktsuche oder Bestellung ausbremsen."],
      ["Shopware", "Wir entwickeln Shops für umfangreiche Sortimente, binden Ihre Warenwirtschaft an und konfigurieren länderspezifische Verkaufskanäle."],
      ["Marktplatzbetreuung", "Wir prüfen die Qualität der Produktdaten, die Aktualisierung der Bestände und Ihren Aktionskalender. Für weitere Marktplätze klären wir zunächst Zugänge und Anforderungen an die Datenfeeds."],
    ],
  },
  "white-label": {
    short: "White Label", title: "White-Label-Partnerschaften",
    searchTitle: "White-Label-Webdesign und Entwicklung für Agenturen",
    heading: "White Label",
    sectionTitle: "So arbeiten wir mit Agenturen",
    description: "Unser Münchner Team unterstützt Agenturen bei Webdesign, Entwicklung und Kampagnen. Sie betreuen Ihre Kunden und präsentieren die Ergebnisse unter Ihrem Namen.",
    overview: "Schicken Sie uns Ihr Briefing oder einen freigegebenen Entwurf. Wir vereinbaren Lieferumfang und Abnahmetermine, stellen Ihrem Team eine Vorschau bereit und übergeben die Quelldateien für Ihre Präsentation.",
    imageAlt: "",
    intro: "Sie führen das Kundengespräch. Unser Münchner Team übernimmt im Hintergrund Gestaltung, Entwicklung und Kampagnen unter Ihrem Namen.",
    buyingGuide: {
      question: "Wie läuft die Übergabe im White Label ab?",
      steps: [
        ["Verantwortung abgrenzen", "Schicken Sie uns ein anonymisiertes Briefing, die gewünschten Ergebnisse und Ihre Prüftermine. Wir vereinbaren, wer mit dem Kunden spricht, wer die Arbeit abnimmt und ob wir Design, Entwicklung oder beides übernehmen."],
        ["Im eigenen Namen prüfen", "Ihre Projektleitung sammelt Rückmeldungen zur Vorschau vor dem Kundentermin. In einer gemeinsamen Änderungsliste halten wir fest, welche Korrekturen zum Auftrag gehören und welche Wünsche eine neue Kalkulation erfordern."],
        ["Übergabe vorbereiten", "Klären Sie bei einer Website vorab Quelldateien, Zuständigkeit für das Hosting, Fremdlizenzen und die Dauer der Betreuung. Wir können die Änderungen für die Kundenpräsentation und spätere Pflege dokumentieren."],
      ],
    },
    example: ["Ein Projekt unter Ihrer Marke", "Sie liefern das freigegebene Briefing. Wir entwerfen die Landingpage, setzen sie in einer Testumgebung um und übergeben Ihnen die geprüfte Seite für Ihre Kundenpräsentation."],
    items: [
      ["Designpartner", "Senden Sie uns das Briefing und Ihre Markendateien. Wir liefern Konzepte, responsive Entwürfe und geordnete Quelldateien für die Präsentation durch Ihr Team."],
      ["Entwicklungspartner", "Wir setzen freigegebene Designs als funktionierende Websites um. Sie erhalten eine Vorschau zur Abnahme, den Quellcode und Hinweise zur Veröffentlichung."],
      ["Eigenes Kreativteam", "Für größere Projekte können wir ein Team passend zu Ihrem Zeitplan zusammenstellen. Gemeinsam klären wir Rollen, Abstimmungstermine und verfügbare Kapazität."],
      ["Laufende Betreuung", "Wir vereinbaren ein monatliches Stundenkontingent, eine feste Ansprechperson und einen Freigabeprozess für Design, Entwicklung und Kampagnen."],
    ],
  },
};
