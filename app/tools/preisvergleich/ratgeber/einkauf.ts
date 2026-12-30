import type { Guide } from "./type";

export const einkauf: Guide[] = [
  {
    slug: "lieferantenpreise-vergleichen",
    label: "Lieferantenpreise vergleichen",
    title: "Lieferantenpreise mit Mengenstaffeln vergleichen",
    description: "Welcher Lieferant ist bei Ihrer Bestellmenge günstiger? Rechnen Sie Mindestabnahme, Staffelpreise und Fracht für zwei Angebote durch.",
    heading: "Lieferantenpreise vergleichen",
    intro: "Sie brauchen 80 Versandkartons. Ein Anbieter verlangt 2,40 € pro Stück, der andere 2,50 €. Trotzdem kostet die Bestellung zum höheren Stückpreis 64 € weniger. Entscheidend ist, wie viele Kartons Sie abnehmen müssen und was die ganze Lieferung kostet.",
    example: {
      title: "Zwei Angebote für denselben Karton",
      columns: ["Bedarf", "Anbieter A", "Anbieter B", "Günstiger"],
      rows: [
        ["80 Stück", "264 €", "200 €", "B um 64 €"],
        ["120 Stück", "312 €", "300 €", "B um 12 €"],
        ["150 Stück", "384 €", "337,50 €", "B um 46,50 €"],
        ["200 Stück", "414 €", "450 €", "A um 36 €"],
      ],
      takeaway: "Alle Beträge sind netto inklusive Fracht. Bei 80 benötigten Kartons liefert A mindestens 100. Ab 200 Stück dreht sich der Vergleich durch die zweite Preisstufe von A.",
    },
    sections: [
      {
        title: "Welche Preisstufe gilt für Ihre Bestellung?",
        text: "In dieser Beispielrechnung gilt der jeweilige Staffelpreis für die gesamte Bestellmenge. Prüfen Sie im Angebot, ob der Lieferant stattdessen nur die zusätzlichen Stücke günstiger abrechnet.",
        steps: [
          "Anbieter A liefert ab 100 Stück zu je 2,40 €. Ab 200 Stück sinkt der Preis auf 1,95 €. Die Fracht beträgt 24 € je Lieferung.",
          "Anbieter B liefert ab 50 Stück zu je 2,50 €. Ab 150 Stück berechnet er 2,25 €. Die Lieferung ist frachtfrei.",
        ],
      },
      {
        title: "Bestellmenge vor Stückpreis berechnen",
        text: "Setzen Sie mindestens die vereinbarte Abnahmemenge an. Liefert der Anbieter nur volle Bündel, runden Sie anschließend auf das nächste volle Bündel auf. Bei einem Bedarf von 80 Kartons ergibt das für A im Beispiel 100 × 2,40 € plus 24 € Fracht. Die übrigen 20 Kartons liegen zunächst auf Lager.",
        formula: "Bestellkosten = Bestellmenge × gültiger Stückpreis + Fracht",
      },
      {
        title: "So vergleichen Sie die Angebote im Preischeck",
        text: "Legen Sie in jeder Datei pro Artikel eine Zeile für die tatsächlich erreichbare Preisstufe an. Teilen Sie die Bestellkosten durch die gelieferte Stückzahl. Das ergibt bei 80 Stück Bedarf für A 2,64 € und für B 2,50 € je geliefertem Karton. Vergleichen Sie beide Werte unter derselben Artikelnummer. Den zusätzlichen Bestand und die Bestellsumme halten Sie separat fest.",
      },
    ],
    question: "Lohnt sich eine größere Bestellung für die nächste Preisstufe?",
    answer: "Bei A kosten 190 Stück inklusive Fracht 480 €, aber 200 Stück nur 414 €. Wenn Sie die zusätzlichen Kartons lagern können, sparen Sie in diesem Fall bereits beim Einkauf 66 €. Prüfen Sie diesen Sprung jeweils knapp unter und an der Staffelgrenze.",
  },
  {
    slug: "einkaufspreise-vergleichen",
    label: "Einkaufspreise je Einheit",
    title: "Einkaufspreise pro Stück oder Kilo vergleichen",
    description: "Ist die neue Packung wirklich günstiger? Vergleichen Sie alte und neue Einkaufspreise je Kilo oder Stück mit Rabatt und anteiligen Bezugskosten.",
    heading: "Einkaufspreise je Einheit vergleichen",
    intro: "Der Karton Kaffee kostet jetzt 36 € statt 48 €. Gleichzeitig ändern sich die Zahl der Beutel, das Füllgewicht und Ihr Rabatt. Wie entwickelt sich Ihr Einkaufspreis für ein Kilo Kaffee?",
    example: {
      title: "Kleinere Beutel, weniger Rabatt",
      columns: ["Je Karton", "Bisher", "Neu"],
      rows: [
        ["Inhalt", "12 × 500 g", "10 × 450 g"],
        ["Gesamtgewicht", "6 kg", "4,5 kg"],
        ["Listenpreis netto", "48,00 €", "36,00 €"],
        ["Rabatt", "10 %", "5 %"],
        ["Nach Rabatt", "43,20 €", "34,20 €"],
        ["Frachtanteil", "1,80 €", "1,80 €"],
        ["Kosten je kg", "7,50 €", "8,00 €"],
      ],
      takeaway: "Der Listenpreis pro Karton fällt um 25 %. Der Bezugspreis pro Kilo steigt um 6,67 %. Für 18 kg zahlen Sie jetzt 144 € für vier Kartons. Bisher waren es 135 € für drei Kartons.",
    },
    sections: [
      {
        title: "Eine gemeinsame Einheit festlegen",
        text: "Verwenden Sie für beide Zeitpunkte dieselbe Bezugsgröße. Bei Kaffee bietet sich ein Kilogramm an, bei Reinigungsmitteln ein Liter und bei Schrauben zum Beispiel 100 Stück. Prüfen Sie vorher, ob Qualität, Sorte und Ausführung gleich geblieben sind. Ein Produktwechsel gehört als eigene Position in den Vergleich.",
        steps: [
          "Multiplizieren Sie die Beutelzahl mit dem Füllgewicht in Gramm.",
          "Teilen Sie das Ergebnis durch 1.000, um den Kartoninhalt in Kilogramm zu erhalten.",
        ],
      },
      {
        title: "Vom Listenpreis zum Bezugspreis",
        text: "Rechnen Sie für beide Zeitpunkte ohne Umsatzsteuer. Ziehen Sie den tatsächlich vereinbarten Rabatt vom Listenpreis ab. Falls der Rechnungsbetrag bereits rabattiert ist, entfällt dieser Schritt. Verteilen Sie gemeinsame Frachtkosten nach einem einheitlichen Schlüssel, etwa nach Gewicht. Im Beispiel beträgt der zugeordnete Anteil jeweils 1,80 €.",
        formula: "Kosten je kg = (Kartonpreis nach Rabatt + Frachtanteil) ÷ Gewicht in kg",
      },
      {
        title: "Die Preisentwicklung im Sortiment prüfen",
        text: "Erstellen Sie je Stichtag eine Liste mit Ihrer internen Artikelnummer und den umgerechneten Kosten. Ordnen Sie geänderte Verpackungscodes vorab derselben Referenz zu, sobald Sie die Produkte geprüft haben. Verwenden Sie im Preischeck die ältere Liste als Ausgangspunkt. Für eine Marge je Kilo muss auch der Verkaufspreis je Kilo angegeben sein.",
      },
    ],
    question: "Was mache ich mit Stückpreisen unter einem Cent?",
    answer: "Rechnen Sie beide Listen auf eine größere Einheit um. Bei 0,0035 € pro Schraube ergeben 1.000 Stück genau 3,50 €. So können Sie den Wert mit zwei Nachkommastellen vergleichen. Halten Sie die Einheit im Spaltennamen fest und runden Sie erst nach der Umrechnung.",
  },
  {
    slug: "preisaenderungen-automatisch-erkennen",
    label: "Preisänderungen erkennen",
    title: "Preisänderungen automatisch erkennen",
    description: "Vergleichen Sie wöchentliche Preislisten per SKU und priorisieren Sie Änderungen nach Bestellmenge, Mehrkosten in Euro und gefährdeter Marge.",
    heading: "Preisänderungen automatisch erkennen",
    intro: "Ein Artikel wird 12 % teurer, ein anderer nur 1,5 %. Bei welchem rufen Sie zuerst den Lieferanten an? Ein wöchentlicher Listenvergleich zeigt die Preisänderung. Mit der geplanten Einkaufsmenge sehen Sie, welche Änderung Ihr Budget am stärksten trifft.",
    example: {
      title: "Auswirkung auf die nächste Wochenbestellung",
      columns: ["Artikel", "Änderung", "Stück", "Mehrkosten"],
      rows: [
        ["Karton", "+1,5 %", "6.000", "+180 €"],
        ["Rollenhalter", "+12 %", "20", "+24 €"],
        ["Klebeband", "−5 %", "100", "−30 €"],
      ],
      takeaway: "Der Karton steigt von 2,00 € auf 2,03 €, der Rollenhalter von 10,00 € auf 11,20 €. Beim Klebeband sinkt der Preis von 6,00 € auf 5,70 €. Zusammen kostet die Bestellung 174 € netto mehr.",
    },
    sections: [
      {
        title: "Jede Woche mit derselben Referenz arbeiten",
        text: "Vergleichen Sie die letzte freigegebene Liste mit der neuen Lieferantendatei. Halten Sie Stichtag und Gültigkeitsbeginn fest. Ordnen Sie in beiden Dateien die SKU und den Netto-Einkaufspreis zu. Wenn die erste Liste den aktuellen Netto-Verkaufspreis enthält, zeigt der Preischeck auch die Marge nach der Änderung.",
      },
      {
        title: "Fehlende und doppelte Artikel klären",
        text: "Prüfen Sie vor der Kalkulation die markierten Ausnahmen. Ein fehlender Preis könnte aus einem unvollständigen Export stammen.",
        steps: [
          "Bei „Fehlt in Liste 2“ prüfen Sie den Exportumfang, führende Nullen und mögliche Artikelnummernwechsel. Lassen Sie den bisherigen Preis bis zur Klärung stehen.",
          "Bei „Nummer doppelt“ prüfen Sie Mengenstaffeln, Varianten und Gültigkeitsdaten. Wählen Sie die passende Zeile je SKU aus und starten Sie den Vergleich erneut.",
        ],
      },
      {
        title: "Nach Euro und Marge priorisieren",
        text: "Exportieren Sie alle Ergebnisse als CSV und ergänzen Sie in Ihrer Tabelle die geplante Einkaufsmenge jeder SKU. Sortieren Sie nach Mehrkosten. Eine mögliche Prüfliste umfasst alle Positionen mit mindestens 100 € Mehrkosten pro Woche oder mindestens 10 % Preisanstieg. Prüfen Sie zusätzlich jeden Artikel, dessen neuer Einkaufspreis über dem Verkaufspreis liegt.",
        formula: "Mehrkosten = (neuer EK − bisheriger EK) × geplante Bestellmenge",
      },
    ],
    question: "Kann der Preischeck die Listen jede Woche selbst abrufen?",
    answer: "Der Abgleich läuft, sobald Sie beide Dateien im Browser auswählen und den Vergleich starten. Für einen festen Zeitplan brauchen Sie eine Anbindung an die Datenquelle. Legen Sie dafür fest, wann die Datei vollständig ist, wer Abweichungen prüft und wer Preisänderungen freigibt.",
  },
];
