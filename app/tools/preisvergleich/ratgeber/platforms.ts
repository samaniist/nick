import type { Guide } from "./type";

export const platforms: Guide[] = [
  {
    slug: "jtl-einkaufspreise-aktualisieren",
    label: "Einkaufspreise in JTL-Wawi",
    title: "JTL-Einkaufspreise mit JTL-Ameise aktualisieren",
    description: "Lieferantenpreise in JTL-Wawi per CSV ändern. So prüfen Sie Artikelnummern, ordnen den Netto-EK zu und testen den Import mit JTL-Ameise.",
    heading: "Einkaufspreise in JTL-Wawi aktualisieren",
    intro: "Ein Artikel kann in JTL-Wawi mehrere Lieferanten und damit mehrere Einkaufspreise haben. Wenn nur ein Händler seine Konditionen ändert, muss der neue Netto-EK genau bei diesem Lieferanten ankommen. Entscheidend ist die Zuordnung vor dem Import.",
    example: {
      title: "Zwei Lieferanten für dieselbe SKU",
      columns: ["SKU", "Lieferant", "Artikel-Nr.", "Netto-EK"],
      rows: [
        ["K-42", "Nord", "0071", "8,00 €"],
        ["K-42", "Süd", "R-19", "8,30 €"],
        ["K-42", "Nord, neu", "0071", "8,80 €"],
      ],
      takeaway: "Nord erhöht um 10 %. Die 8,30 € bei Süd bleiben bestehen. Vor einem Wechsel lohnt der Blick auf Mindestmenge, Versand und Lieferzeit.",
    },
    sections: [
      {
        title: "Eine Liste pro Lieferant vorbereiten",
        text: "Öffnen Sie in JTL-Wawi einen betroffenen Artikel und sehen Sie im Reiter „Lieferanten“ nach, welche Nummer, Währung und welcher Einkaufspreis für diesen Anbieter hinterlegt sind. Exportieren Sie die bisherigen Werte zusammen mit Ihrer internen SKU. Behalten Sie eine unveränderte Kopie.",
        steps: [
          "Filtern Sie den Export auf den Anbieter, dessen neue Liste Sie erhalten haben.",
          "Speichern Sie Lieferantenartikelnummern als Text. Im Beispiel muss die Kennung 0071 vierstellig bleiben.",
          "Vergleichen Sie beide Dateien im Preischeck über die Lieferantenartikelnummer. Rechnen Sie Packungen und Fremdwährungen vorher auf dieselbe Einheit in Euro um.",
        ],
      },
      {
        title: "Die richtigen Felder in JTL-Ameise wählen",
        text: "Der Preischeck erstellt einen lokalen Prüfbericht. Für JTL bereiten Sie eine eigene CSV mit den freigegebenen Änderungen vor. Sichern Sie vor jedem Import die Datenbank und halten Sie den JTL-Worker für den Import an.",
        steps: [
          "Öffnen Sie in JTL-Ameise den Import unter „Artikel“ und „Artikeldaten“. Prüfen Sie Trennzeichen und Kopfzeile in der Vorschau.",
          "Ordnen Sie den Lieferanten ausdrücklich zu. Verwenden Sie die dazugehörige Lieferantenartikelnummer zur Identifizierung oder eine eindeutig zugeordnete interne SKU.",
          "Weisen Sie den neuen Betrag dem Netto-EK des Lieferanten zu. Lassen Sie Verkaufspreise und Bestandsfelder unberührt.",
          "Wählen Sie „Nur vorhandene aktualisieren“ ohne Zusatzoptionen. Schließen Sie das Löschen vorhandener Lieferantenzuordnungen aus.",
        ],
      },
      {
        title: "Den Trockenlauf auswerten",
        text: "Beginnen Sie mit wenigen Zeilen, darunter einem Artikel mit zwei Lieferanten. Vergleichen Sie die Zahl der erwarteten Änderungen mit dem Bericht. Bei mehreren Treffern für eine Kennung stoppen Sie den Import. Prüfen Sie nach dem Testimport beide Lieferantenpreise direkt am Artikel. Erst wenn die Werte stimmen, verarbeiten Sie die übrigen Positionen und starten den Worker wieder.",
      },
    ],
    question: "Was mache ich mit Artikeln, die in der neuen Liste fehlen?",
    answer: "Fragen Sie beim Lieferanten nach, ob Sie eine vollständige Liste oder nur Änderungen erhalten haben. Bei einer Teilliste sagt eine fehlende Zeile nichts über die Lieferbarkeit aus. Lassen Sie Bestand und Zuordnung deshalb unverändert.",
    sources: [
      { label: "JTL-Guide · Artikeldaten importieren", url: "https://guide.jtl-software.com/jtl-wawi/jtl-ameise/artikeldaten-importieren/" },
      { label: "JTL-Guide · Lieferanten im Artikelstamm", url: "https://guide.jtl-software.com/jtl-wawi/artikel/artikelstammdaten-lieferanten/" },
    ],
  },
  {
    slug: "shopify-preise-automatisch-aktualisieren",
    label: "Preise in Shopify automatisieren",
    title: "Shopify-Preise automatisch aktualisieren",
    description: "Shopify-Preise je Variante automatisch anpassen. Mit Beispiel zur Zielmarge, Freigaberegeln und einem Testlauf vor der ersten Änderung per API.",
    heading: "Shopify-Preise automatisch aktualisieren",
    intro: "Zwei Größen desselben Produkts können unterschiedlich teuer im Einkauf sein. Eine pauschale Preiserhöhung trifft dann auch die Variante, deren Marge längst ausreicht. Legen Sie für jede SKU fest, wann sich der Preis ändern darf.",
    example: {
      title: "Eine Jacke, drei Größen, 40 % Zielmarge",
      columns: ["SKU", "EK neu", "VK bisher", "Ziel-VK"],
      rows: [
        ["J-S", "42,00 €", "75,00 €", "70,00 €"],
        ["J-M", "48,00 €", "75,00 €", "80,00 €"],
        ["J-L", "57,00 €", "75,00 €", "95,00 €"],
      ],
      takeaway: "Alle Beträge sind netto. Soll der Preis nur bei zu niedriger Marge steigen, bleibt S bei 75 €. M braucht 80 €. Für L würde der Preis um 26,67 % steigen.",
    },
    sections: [
      {
        title: "Eine Regel für Ausnahmen formulieren",
        text: "Nehmen wir an, Ihr Team erlaubt automatische Erhöhungen bis einschließlich 10 %. Alles darüber braucht eine Freigabe. Dann darf die Automatik M um 6,67 % anheben. L bleibt bis zur Entscheidung auf der Prüfliste. Die Grenze ist eine Beispielregel, die Sie für Ihr Sortiment festlegen.",
      },
      {
        title: "Varianten vor dem ersten Lauf zuordnen",
        text: "Exportieren Sie die Produkte aus Shopify und sichern Sie die Datei mit Datum. Kontrollieren Sie, ob die Stückkosten dem bisherigen Einkaufspreis entsprechen. Vergleichen Sie auf derselben Nettobasis. Der Nexlytic Preischeck verarbeitet die Listen im Browser und hat keinen Schreibzugriff auf Shopify.",
        steps: [
          "Ordnen Sie jede Lieferantenposition genau einer Varianten-SKU zu. Halten Sie fehlende und doppelte Kennungen zurück.",
          "Hinterlegen Sie für die Anbindung je SKU die passende Shopify-Produkt-ID und Varianten-ID. Prüfen Sie die Zuordnung anhand von Größe und Farbe.",
          "Klären Sie vor der Übernahme, ob der Shop Preise inklusive Steuern erwartet und ob für einzelne Märkte eigene Preise gelten.",
        ],
      },
      {
        title: "Den automatischen Lauf begrenzen",
        text: "Für wiederkehrende Änderungen brauchen Sie eine angebundene App oder eine eigene Integration. Über die GraphQL Admin API kann eine berechtigte App mit productVariantsBulkUpdate mehrere Varianten eines Produkts ändern. Bündeln Sie die freigegebenen Varianten deshalb nach Produkt-ID. Setzen Sie das Feld price gezielt und behandeln Sie Vergleichspreise separat.",
      },
      {
        title: "Änderungen nachvollziehbar machen",
        text: "Lassen Sie den ersten Durchlauf nur Vorschläge ausgeben. Testen Sie anschließend ein Produkt in einem Testshop. Protokollieren Sie je Varianten-ID den alten und neuen Wert sowie gemeldete Fehler. Lesen Sie die Preise nach dem Schreiben erneut aus und kontrollieren Sie jede Größe im Shop. Verwenden Sie für eine Korrektur nur die zuvor gesicherten Werte der betroffenen Varianten.",
      },
    ],
    question: "Kann ich stattdessen eine CSV mit SKU und Preis hochladen?",
    answer: "Diese beiden Spalten allein reichen beim Shopify-Produktimport nicht aus. Arbeiten Sie mit einem aktuellen Shopify-Export. Behalten Sie URL-Handle, Titel und die zur Variante gehörenden Optionsspalten bei. Fehlende Optionsdaten können bestehende Varianten gefährden.",
    sources: [
      { label: "Shopify · CSV-Dateien für Produkte", url: "https://help.shopify.com/de/manual/products/import-export/using-csv" },
      { label: "Shopify Dev · Varianten aktualisieren", url: "https://shopify.dev/docs/api/admin-graphql/latest/mutations/productVariantsBulkUpdate" },
      { label: "Shopify Dev · Preisfelder der Varianten", url: "https://shopify.dev/docs/api/admin-graphql/latest/input-objects/ProductVariantsBulkInput" },
    ],
  },
  {
    slug: "woocommerce-preise-aktualisieren",
    label: "WooCommerce-Preise per CSV",
    title: "WooCommerce-Preise per CSV aktualisieren",
    description: "Reguläre Preise und Angebote in WooCommerce per CSV aktualisieren. So prüfen Sie Varianten, Steuerbasis und Aktionsmargen vor dem Import.",
    heading: "WooCommerce-Preise per CSV aktualisieren",
    intro: "Ein neuer regulärer Preis kann die gewünschte Marge sichern, während ein laufendes Angebot denselben Artikel unter Einkaufspreis verkauft. Prüfen Sie deshalb vor dem CSV-Import, welcher Preis für welche Variante tatsächlich gilt.",
    example: {
      title: "Was ein laufendes Angebot kostet",
      columns: ["SKU", "EK neu", "VK netto", "Marge"],
      rows: [
        ["T-01 regulär", "18,00 €", "30,00 €", "40 %"],
        ["T-01 Aktion", "18,00 €", "24,00 €", "25 %"],
        ["T-02 Aktion", "21,00 €", "20,00 €", "−5 %"],
      ],
      takeaway: "Bei T-02 fehlt schon vor Versand und Gebühren ein Euro pro Stück. Die beiden Zeilen zu T-01 zeigen zwei Szenarien für dieselbe SKU. Prüfen Sie sie in getrennten Durchläufen.",
    },
    sections: [
      {
        title: "Produktdaten mit Varianten sichern",
        text: "Erstellen Sie ein Backup des Shops und exportieren Sie die betroffenen Produkte mitsamt den Varianten. Bewahren Sie den Originalexport separat auf. Übernehmen Sie ID, SKU, regulären Preis, Angebotspreis und Aktionszeitraum in Ihre Arbeitsdatei. Prüfen Sie bei variablen Produkten jede verkäufliche Variante anhand ihrer eigenen Kennung.",
      },
      {
        title: "Die tatsächliche Marge ermitteln",
        text: "Sehen Sie in den Steuereinstellungen von WooCommerce nach, ob Sie die Produktpreise inklusive oder exklusive Steuer eingeben. Die Anzeige im Shop kann davon abweichen. Bringen Sie vor dem Vergleich die Einkaufs- und Verkaufspreise auf dieselbe Nettobasis in Euro.",
        steps: [
          "Ergänzen Sie die bisherigen Einkaufspreise aus Ihrer Warenwirtschaft über die SKU.",
          "Vergleichen Sie diese Datei im Preischeck mit der neuen Lieferantenliste. Wählen Sie zuerst den regulären Nettoverkaufspreis.",
          "Wiederholen Sie den Vergleich für Aktionsartikel mit dem Nettoangebotspreis als Verkaufspreis. Prüfen Sie auch geplante Aktionen.",
        ],
      },
      {
        title: "Nur freigegebene Preise übernehmen",
        text: "Der lokale Preischeck liefert eine Auswertung. Nutzen Sie für die Importdatei die Spalten aus dem WooCommerce-Export und rechnen Sie die freigegebenen Zielpreise auf die Eingabebasis des Shops zurück. Wenn Sie nur den regulären Preis ändern, lassen Sie die Spalten für Aktionen beim Import aus.",
        steps: [
          "Testen Sie auf einer Shopkopie zunächst ein einfaches Produkt und eine Variante mit laufendem Angebot.",
          "Öffnen Sie unter „Produkte“ den CSV-Import und aktivieren Sie die Aktualisierung bestehender Produkte. Verwenden Sie für die Zuordnung eine eindeutige ID oder SKU.",
          "Prüfen Sie die Feldzuordnung für den regulären Preis und gegebenenfalls den Angebotspreis. Überspringen Sie alle übrigen Datenfelder außer der Kennung.",
          "Vergleichen Sie nach dem Import die Preise im Produkteditor, auf der Produktseite und im Warenkorb. Prüfen Sie auch eine unveränderte Nachbarvariante.",
        ],
      },
    ],
    question: "Was tun, wenn der falsche Preis im Warenkorb erscheint?",
    answer: "Stoppen Sie weitere Importe. Kontrollieren Sie zuerst die ausgewählte Variante und die Laufzeit des Angebots. Prüfen Sie anschließend Gutscheine, Rabattregeln und die Steueranzeige. Steht bereits im Produkteditor der falsche Betrag, korrigieren Sie die betroffenen Positionen anhand des gesicherten Exports.",
    sources: [
      { label: "WooCommerce · Produktimport und Export per CSV", url: "https://woocommerce.com/document/product-csv-importer-exporter/" },
      { label: "WooCommerce · Steuereinstellungen für Produktpreise", url: "https://woocommerce.com/document/setting-up-taxes-in-woocommerce/" },
    ],
  },
];
