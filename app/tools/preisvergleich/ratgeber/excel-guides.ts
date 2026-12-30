import type { Guide } from "./type";

export const excelGuides: Guide[] = [
  {
    slug: "preislisten-vergleichen-excel",
    label: "Preislisten in Excel vergleichen",
    title: "Preislisten in Excel vergleichen mit XVERWEIS",
    description: "Alte und neue Einkaufspreise per Artikelnummer abgleichen. Mit Excel-Formeln für eindeutige Treffer, doppelte Artikel und prozentuale Preisänderungen.",
    heading: "Zwei Preislisten in Excel vergleichen",
    intro: "Ihr Lieferant hat die Artikel neu sortiert und zwei Varianten ergänzt. Ein Vergleich Zeile für Zeile würde jetzt falsche Preissprünge melden. Mit XVERWEIS holen Sie den neuen Preis zur passenden Artikelnummer. Prüfen Sie vorher, ob diese Nummer wirklich nur einmal vorkommt.",
    example: {
      title: "Drei Artikel, nur ein eindeutiger Preis",
      columns: ["Artikel", "EK alt", "Treffer", "EK neu"],
      rows: [
        ["M-010", "12,00 €", "1", "13,80 €"],
        ["M-011", "14,00 €", "0", "Fehlt"],
        ["M-012", "18,00 €", "2", "Prüfen"],
      ],
      takeaway: "M-010 kostet 15 % mehr. Bei M-012 könnten die beiden Zeilen unterschiedliche Preisstaffeln enthalten. Klären Sie die Bestellmenge, bevor Sie einen Preis übernehmen.",
    },
    sections: [
      {
        title: "Zwei Blätter vorbereiten",
        text: "Nennen Sie die Arbeitsblätter Alt und Neu. Spalte A enthält jeweils die Artikelnummer, Spalte B den Netto-Einkaufspreis pro Stück. Die Überschriften stehen in Zeile 1. Das Beispiel reicht bis Zeile 5001. Passen Sie die letzte Zeile in allen Formeln an Ihre Dateien an.",
        steps: [
          "Importieren Sie die Artikelnummern als Text. Überprüfen Sie bei führenden Nullen anhand der Originaldatei, ob die Länge der Nummern noch stimmt.",
          "Entfernen Sie überflüssige Leerzeichen. Prüfen Sie auch die alte Liste auf doppelte Nummern, bevor Sie die Preise zusammenführen.",
        ],
      },
      {
        title: "Treffer in Spalte C zählen",
        text: "Geben Sie die Formel in C2 auf dem Blatt Alt ein. Die Dollarzeichen fixieren den Suchbereich beim Kopieren. ZÄHLENWENN ignoriert die Großschreibung und behandelt Sternchen und Fragezeichen als Platzhalter. Für Kennungen, bei denen diese Zeichen oder die Schreibweise entscheidend sind, können Sie den lokalen Preischeck verwenden.",
        formula: '=WENN(A2="";"Prüfen";ZÄHLENWENN(Neu!$A$2:$A$5001;A2))',
      },
      {
        title: "Den neuen Einkaufspreis in D2 holen",
        text: "XVERWEIS liefert bei mehreren Treffern standardmäßig den ersten. Die Abfrage auf C2 verhindert hier eine willkürliche Auswahl. Die letzte Null verlangt eine exakte Übereinstimmung. Kontrollieren Sie leere Preisfelder im Original, da ein Verweis auf eine leere Zelle null ergeben kann.",
        formula: '=WENN(C2=0;"Fehlt";WENN(C2=1;XVERWEIS(A2;Neu!$A$2:$A$5001;Neu!$B$2:$B$5001;"Fehlt";0);"Prüfen"))',
      },
      {
        title: "Die Abweichung in E2 berechnen",
        text: "Formatieren Sie Spalte E als Prozent und kopieren Sie C2 bis E2 nach unten. Filtern Sie zuerst nach „Prüfen“ und anschließend nach den größten Erhöhungen. Für Artikel, die nur in der neuen Liste stehen, wiederholen Sie die Trefferzählung auf Neu mit Alt als Suchbereich und filtern auf null.",
        formula: '=WENN(UND(ISTZAHL(B2);ISTZAHL(D2);B2>0;D2>0);(D2-B2)/B2;"Prüfen")',
      },
    ],
    question: "Was kann ich mit Excel 2019 machen?",
    answer: "Excel 2019 unterstützt XVERWEIS nicht. Speichern Sie Alt und Neu jeweils als eigene XLSX-Datei. Der Preischeck wertet in jeder Datei das erste Tabellenblatt aus. Das Ergebnis lässt sich als CSV herunterladen. Ihre Originaldateien bleiben unverändert.",
    sources: [
      { label: "Microsoft Support · XVERWEIS", url: "https://support.microsoft.com/de-de/excel/functions/xlookup-function" },
      { label: "Microsoft Support · ZÄHLENWENN", url: "https://support.microsoft.com/de-de/excel/get-started/use-the-countif-function-in-microsoft-excel" },
    ],
  },
  {
    slug: "marge-berechnen-excel",
    label: "Marge und Aufschlag in Excel",
    title: "Marge in Excel berechnen und gewichten",
    description: "Handelsspanne, Aufschlag und gewichtete Marge in Excel berechnen. Zwei Artikel zeigen, wie Sie den tatsächlichen Umsatz im Sortiment berücksichtigen.",
    heading: "Marge in Excel berechnen",
    intro: "Ein Artikel mit 50 % Marge kann im Gesamtgeschäft weniger ausmachen als einer mit 20 %. Entscheidend ist, wie viel Umsatz auf jeden Artikel entfällt. Mit drei Eingabespalten berechnen Sie die Handelsspanne pro Stück und für das gesamte Sortiment.",
    example: {
      title: "Was zehn Verkäufe zusammen einbringen",
      columns: ["Artikel", "EK netto", "VK netto", "Stück"],
      rows: [
        ["Tasche", "15,00 €", "30,00 €", "1"],
        ["Rucksack", "40,00 €", "50,00 €", "9"],
      ],
      takeaway: "Die Tasche bringt 15 € Rohertrag, die neun Rucksäcke zusammen 90 €. Bei 480 € Nettoumsatz ergeben 105 € Rohertrag eine Marge von 21,875 %. Das einfache Mittel der beiden Margen wäre 35 %.",
    },
    sections: [
      {
        title: "Die richtigen Preise eintragen",
        text: "Übernehmen Sie die vier Spalten aus dem Beispiel in A bis D. Beginnen Sie unter den Überschriften in Zeile 2. B und C sind Stückpreise, D ist die verkaufte Menge im selben Zeitraum. Verwenden Sie für C den tatsächlich erzielten Nettoverkaufspreis nach Rabatt.",
        steps: [
          "Wurde ein Artikel zu mehreren Preisen verkauft, legen Sie pro Preis eine eigene Zeile mit der passenden Stückzahl an.",
          "Tragen Sie Geldbeträge als Zahlen ein und wählen Sie dafür das Währungsformat. Prüfen Sie fehlende Preise vor der Auswertung.",
        ],
      },
      {
        title: "Die Handelsspanne pro Stück ermitteln",
        text: "Schreiben Sie die Formel in E2 und kopieren Sie sie nach E3. Der Rohertrag pro Stück entspricht dem Verkaufspreis abzüglich des Einkaufspreises. Für die Marge teilen Sie diesen Betrag durch den Verkaufspreis. Wählen Sie für E das Prozentformat. Excel zeigt den Wert 0,5 dann als 50 % an.",
        formula: '=WENN(UND(ISTZAHL(B2);ISTZAHL(C2);B2>0;C2>0);(C2-B2)/C2;"Prüfen")',
      },
      {
        title: "Den Aufschlag separat ausweisen",
        text: "Beim Aufschlag steht der Einkaufspreis im Nenner. Die Tasche kostet im Einkauf 15 € und bringt weitere 15 € Rohertrag. Das ergibt 100 % Aufschlag bei 50 % Marge. Berechnen Sie den Aufschlag in F2 und formatieren Sie auch diese Spalte als Prozent.",
        formula: '=WENN(ISTZAHL(E2);(C2-B2)/B2;"Prüfen")',
      },
      {
        title: "Die Gesamtmarge gewichten",
        text: "Prüfen Sie zuerst, ob alle Zeilen gültige Preise und Stückzahlen enthalten und der Gesamtumsatz positiv ist. SUMMENPRODUKT gewichtet die Beträge mit den verkauften Stückzahlen. Setzen Sie diese Formel in eine freie Zelle mit Prozentformat. Erweitern Sie alle Bereiche bis zur gleichen letzten Zeile.",
        formula: "=SUMMENPRODUKT((C2:C3-B2:B3);D2:D3)/SUMMENPRODUKT(C2:C3;D2:D3)",
      },
    ],
    question: "Entspricht die Handelsspanne meinem Gewinn?",
    answer: "Die Handelsspanne berücksichtigt hier nur den Wareneinkauf. Zahlungsgebühren, Versand, Retouren und Betriebskosten gehen noch ab. Im Preischeck sehen Sie je Artikel, wie ein geänderter Einkaufspreis die Marge beim bisherigen Verkaufspreis beeinflusst. Die Mengen für die Gesamtmarge berücksichtigen Sie in Excel.",
    sources: [
      { label: "Microsoft Support · Zahlen als Prozentsätze formatieren", url: "https://support.microsoft.com/de-de/excel/format-numbers-as-percentages-in-excel" },
      { label: "Microsoft Support · SUMMENPRODUKT", url: "https://support.microsoft.com/de-de/excel/functions/sumproduct-function" },
    ],
  },
  {
    slug: "verkaufspreise-automatisch-berechnen",
    label: "Verkaufspreise mit Gebühren kalkulieren",
    title: "Verkaufspreise automatisch berechnen mit Excel",
    description: "Nettoverkaufspreise aus Einkauf, Fixbetrag, Gebühr und Zielmarge berechnen. Mit kopierbarer Excel-Formel, Cent-Rundung und Rabattkontrolle.",
    heading: "Verkaufspreise automatisch berechnen",
    intro: "Steigt der Einkaufspreis, ändert sich oft auch die Verkaufsgebühr. Viele Händler zahlen einen Prozentsatz des erzielten Preises. Mit einer Excel-Formel können Sie diese Gebühr für jede Zeile einplanen und den Mindestpreis vor einer Rabattaktion prüfen.",
    example: {
      title: "Ein Mindestpreis für zwei Vertriebskanäle",
      columns: ["Kanal", "Fix je Stück", "Gebühr", "Zielpreis"],
      rows: [
        ["Shop", "3,00 €", "0 %", "50,00 €"],
        ["Marktplatz", "3,00 €", "10 %", "58,34 €"],
      ],
      takeaway: "Die Beispielrechnung setzt 32 € Wareneinkauf und 30 % Zielmarge nach den genannten Kosten an. Die Gebühr bezieht sich hier auf den Nettoverkaufspreis. Beide Sätze sind frei gewählte Rechenbeispiele.",
    },
    sections: [
      {
        title: "Die Kalkulation auf Stückbasis aufbauen",
        text: "Tragen Sie für den Marktplatz in A2 den Netto-Einkaufspreis von 32 € und in B2 den festen Betrag von 3 € ein. C2 enthält die Verkaufsgebühr von 10 %, D2 die Zielmarge von 30 %. Geben Sie die Prozentsätze mit Prozentzeichen ein.",
        steps: [
          "Verteilen Sie Kosten pro Bestellung auf die enthaltenen Stücke. Bei einem Einzelversand fällt der volle Betrag auf den Artikel.",
          "Prüfen Sie, worauf der Anbieter seine Gebühr erhebt. Für Gebühren auf Bruttopreise, Versandkosten oder gestaffelte Umsätze müssen Sie die Berechnung anpassen.",
        ],
      },
      {
        title: "Die Preisuntergrenze in E2 berechnen",
        text: "Von jedem Euro Nettoverkaufspreis gehen im Beispiel 10 Cent an den Marktplatz. Weitere 30 Cent sollen nach Einkauf und den angesetzten Kosten bleiben. Somit müssen 60 % des Verkaufspreises die Stückkosten von 35 € decken. Die Formel markiert fehlende Eingaben und eine Summe aus Gebühr und Zielmarge ab 100 %.",
        formula: '=WENN(ODER(ANZAHL(A2:D2)<>4;A2<=0;MIN(B2:D2)<0;C2+D2>=1);"Prüfen";AUFRUNDEN((A2+B2)/(1-C2-D2);2))',
      },
      {
        title: "Die Rundung kontrollieren",
        text: "Der rechnerische Mindestpreis beträgt 58,333… €. Bei 58,33 € läge die Marge vor einer separaten Gebührenrundung knapp unter 30 %. AUFRUNDEN setzt den Preis auf 58,34 €. Rechnen Sie in F2 mit dem gerundeten Verkaufspreis zurück und vergleichen Sie das Ergebnis mit der tatsächlichen Abrechnung des Kanals.",
        formula: '=WENN(ISTZAHL(E2);(E2-A2-B2-E2*C2)/E2;"Prüfen")',
      },
      {
        title: "Einen geplanten Rabatt einrechnen",
        text: "Tragen Sie in G2 den Rabatt ein, zum Beispiel 5 %. Damit nach dem Rabatt mindestens 58,34 € übrig bleiben, benötigen Sie einen Listenpreis von 61,42 € netto. Kopieren Sie die Formeln erst nach einem Kontrolllauf auf weitere Artikel und prüfen Sie die Rundung im Warenkorb.",
        formula: '=WENN(UND(ISTZAHL(E2);ISTZAHL(G2);G2>=0;G2<1);AUFRUNDEN(E2/(1-G2);2);"Prüfen")',
      },
    ],
    question: "Welchen Preis liefert der Nexlytic Preischeck?",
    answer: "Der Preischeck berechnet den Zielpreis aus dem neuen Einkaufspreis und der gewünschten Handelsspanne vor weiteren Kosten. Nutzen Sie den CSV-Export als Ausgangspunkt für die Gebührenkalkulation. Der Preischeck ändert keine Preise in Ihrem Shop.",
    sources: [
      { label: "Microsoft Support · AUFRUNDEN", url: "https://support.microsoft.com/de-de/excel/functions/roundup-function" },
    ],
  },
];
