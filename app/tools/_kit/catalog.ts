export const tools = {
  preischeck: { path:"/tools/preisvergleich", name:"Preischeck", line:"Zwei Preislisten nach Artikelnummer abgleichen." },
  marge: { path:"/tools/margenrechner", name:"Margenrechner", line:"Marge, Aufschlag und Deckungsbeitrag prüfen." },
  verkaufspreis: { path:"/tools/verkaufspreisrechner", name:"Verkaufspreisrechner", line:"Den passenden Preis für Ihre Zielmarge finden." },
  duplikate: { path:"/tools/csv-duplikate-finden", name:"CSV-Duplikat-Finder", line:"Doppelte Einträge finden und die Liste bereinigen." },
};
export type Tool = keyof typeof tools;
export type Kind = Exclude<Tool,"preischeck">;
export const keys = Object.keys(tools) as Tool[];

export const guidesFor: Record<Kind,string[]> = {
  marge:["marge-berechnen-excel","einkaufspreise-vergleichen","preisaenderungen-automatisch-erkennen"],
  verkaufspreis:["verkaufspreise-automatisch-berechnen","shopify-preise-automatisch-aktualisieren","woocommerce-preise-aktualisieren"],
  duplikate:["preislisten-vergleichen-excel","jtl-einkaufspreise-aktualisieren","lieferantenpreislisten-automatisieren","lieferantenpreise-vergleichen"],
};

export const copy = {
  marge:{
    title:"Margenrechner – Marge und Aufschlag berechnen",
    description:"Marge, Rohertrag und Aufschlag aus Einkauf und Verkauf berechnen. Mit Gebühren, Stückkosten und Deckungsbeitrag. Kostenlos im Browser, ohne Anmeldung.",
    hero:["Marge","berechnen."],
    intro:"Wie viel bleibt pro Verkauf? Berechnen Sie Ihre Handelsspanne und sehen Sie, was nach Gebühren und Versand übrig bleibt.",
    button:"Marge berechnen",
    heading:["40 % Marge,","66,67 %","Aufschlag."],
    story:"Sie kaufen eine Lampe für 60 € ein und verkaufen sie für 100 € netto. Beide Prozentsätze beschreiben dieselben 40 € Rohertrag. Der Unterschied liegt im Bezugspreis.",
    steps:[
      ["Marge berechnen","Ziehen Sie den Einkaufspreis vom Nettoverkaufspreis ab. Teilen Sie den Rohertrag durch den Nettoverkaufspreis und multiplizieren Sie mit 100. Bei der Lampe sind das 40 € geteilt durch 100 € – also 40 % Marge."],
      ["Aufschlag prüfen","Für den Kalkulationsaufschlag teilen Sie die 40 € durch 60 € Einkaufspreis. Das ergibt 66,67 %. Wer stattdessen 40 % auf 60 € aufschlägt, verkauft für 84 € und erreicht nur 28,57 % Marge."],
      ["Kosten abziehen","Bei 5 € Versand und 10 % Verkaufsgebühr auf 100 € netto bleiben 25 € Deckungsbeitrag pro Lampe. Daraus müssen Sie zum Beispiel noch Miete und Personal finanzieren."],
    ],
    faq:[
      ["Wie lautet die Formel für die Marge in Prozent?","Marge in % = (Verkaufspreis − Einkaufspreis) ÷ Verkaufspreis × 100. Verwenden Sie für beide Beträge Nettowerte für dieselbe Einheit. Bei einem Verkaufspreis von null ist die Marge nicht definiert."],
      ["Ist eine hohe Handelsspanne immer profitabel?","Auch ein Artikel mit hoher Handelsspanne kann nach Versand, Provision und Retouren Geld kosten. Tragen Sie die erwarteten variablen Kosten pro verkauftem Stück ein und vergleichen Sie den Deckungsbeitrag mit Ihren Fixkosten."],
      ["Was bedeutet die Kostengrenze?","Sie ist der kleinste Nettoverkaufspreis, der Einkauf, weitere Stückkosten und die prozentuale Gebühr deckt. Bei 65 € Kosten und 10 % Gebühr ergibt sich 65 € ÷ 0,90, aufgerundet auf 72,23 €."],
      ["Wie gehe ich mit einem Rabatt um?","Geben Sie den Preis ein, den der Kunde nach Rabatt tatsächlich zahlt, ohne Umsatzsteuer. Ein Rabatt von 10 % auf 100 € senkt den Nettoerlös auf 90 €. Bei 60 € Einkauf fällt die Handelsspanne damit auf 33,33 %."],
    ],
    contact:["Wo sinkt","Ihre Marge?"],
    pitch:"Für ein ganzes Sortiment lässt sich der Deckungsbeitrag pro Artikel aus Einkaufsdaten, Versandkosten und Gebühren berechnen. Schreiben Sie uns, welche Daten Ihr Shop bereits liefert.",
  },
  verkaufspreis:{
    title:"Verkaufspreisrechner für Zielmarge und Rabatt",
    description:"Verkaufspreis aus Einkaufspreis und Zielmarge berechnen. Gebühren, Versand und Rabatt einplanen und den Netto- oder Bruttolistenpreis pro Stück ermitteln.",
    hero:["Verkaufspreis","berechnen."],
    intro:"Welcher Preis sichert Ihre Zielmarge? Kalkulieren Sie vom Einkauf bis zum Listenpreis, inklusive Gebühren und geplantem Rabatt.",
    button:"Preis berechnen",
    heading:["Was kosten","5 % Rabatt?"],
    story:"Ein Rucksack kostet im Einkauf 32 €. Für Verpackung und Versand kommen 3 € dazu. Die Plattform erhält 10 % vom Nettoverkaufspreis. Sie möchten nach diesen Kosten noch 30 % vom Umsatz behalten.",
    steps:[
      ["Kosten pro Stück addieren","Zusammen sind das 35 €. Von jedem Euro Nettoerlös reservieren Sie 10 Cent für die Gebühr und 30 Cent für den Deckungsbeitrag. Für den Einkauf und die Versandkosten bleiben 60 Cent."],
      ["Mindestpreis bestimmen","Teilen Sie die 35 € durch 0,60. Auf volle Cent aufgerundet brauchen Sie 58,34 € netto. Die Formel lautet: Stückkosten inklusive Einkauf ÷ (1 − Gebührensatz − Zielmarge). Setzen Sie Prozentsätze als Dezimalzahlen ein."],
      ["Spielraum für Rabatt schaffen","Bei 5 % Rabatt bleiben 95 % des Listenpreises. Rechnen Sie 58,34 € ÷ 0,95 und runden Sie erneut auf. Mit einem Nettolistenpreis von 61,42 € bleibt Ihr Mindestpreis gedeckt."],
    ],
    faq:[
      ["Warum reicht ein Aufschlag von 30 % nicht für 30 % Marge?","Bei 70 € Einkauf ergibt ein Aufschlag von 30 % einen Preis von 91 €. Bezogen auf diesen Verkaufspreis sind 21 € Rohertrag nur 23,08 %. Für 30 % Marge ohne weitere Kosten brauchen Sie 70 € ÷ 0,70 = 100 €."],
      ["Kann ich die Gebühr meines Marktplatzes direkt eingeben?","Nur wenn die Gebühr vom rabattierten Nettoverkaufspreis abhängt. Bei einer anderen Basis, Mindestgebühren oder gestaffelten Provisionen prüfen Sie die Abrechnung separat. Erfassen Sie feste Gebühren pro Stück unter „Weitere Stückkosten“."],
      ["Wofür ist das Feld MwSt. gedacht?","Es zeigt auf Wunsch den Bruttolistenpreis vor Rabatt. Der Rechner multipliziert den Nettolistenpreis mit 1 plus Ihrem Steuersatz als Dezimalzahl. Der eingegebene Satz ändert weder Zielmarge noch Mindestpreis."],
      ["Warum wird der Preis aufgerundet?","Ein Abrunden kann die gewünschte Marge unterschreiten. Der Rechner rundet zuerst den Mindestpreis und danach den Listenpreis auf volle Cent auf. Prüfen Sie beim Übertragen, wie Ihr Shop Steuern, Rabatte und Gebühren rundet."],
    ],
    contact:["Neue Preise","für den Shop?"],
    pitch:"Wir übertragen Ihre Kalkulation auf Warengruppen und Verkaufskanäle. Nennen Sie uns Ihr Shopsystem und eine Preisregel, die Sie bisher von Hand anwenden.",
  },
  duplikate:{
    title:"CSV-Duplikate finden und entfernen – auch XLSX",
    description:"Doppelte Zeilen in CSV und Excel anhand einer oder mehrerer Spalten erkennen. Treffer prüfen und bereinigte CSV herunterladen. Kostenlos und ohne Upload.",
    hero:["CSV-Duplikate","finden."],
    intro:"Prüfen Sie CSV- und Excel-Dateien auf doppelte Zeilen. Wählen Sie die passenden Spalten und laden Sie die bereinigte Liste herunter.",
    button:"Datei prüfen",
    heading:["Doppelt oder","eine Variante?"],
    story:"In der Beispieldatei steht die SKU NX-120 dreimal. Zwei Schalen sind sandfarben, eine ist grau. Wenn Sie nur nach SKU suchen, würden Sie auch eine eigenständige Farbvariante entfernen.",
    steps:[
      ["Datei vorbereiten","Die erste Zeile enthält die Spaltennamen. Speichern Sie Artikelnummern mit führenden Nullen als Text. Nutzen Sie bei Excel das erste Tabellenblatt und ersetzen Sie Formeln durch ihre Werte."],
      ["Vergleichsspalten wählen","Wählen Sie im Beispiel zusätzlich zur SKU die Spalte Farbe aus. Jetzt werden die beiden sandfarbenen Schalen zusammengefasst. Die graue Schale bleibt eigenständig."],
      ["Treffer kontrollieren","Die beiden sandfarbenen Schalen haben unterschiedliche Einkaufspreise. Prüfen Sie die Reihenfolge der Daten, bevor Sie je Gruppe die erste oder letzte Zeile behalten. Das Original bleibt unverändert."],
    ],
    faq:[
      ["Kann ich nur vollständig identische Zeilen entfernen?","Wählen Sie „Alle auswählen“. Alle gewählten Felder müssen übereinstimmen und gefüllt sein. Leerzeichen am Rand werden beim Vergleich ignoriert. Groß- und Kleinschreibung wird standardmäßig berücksichtigt."],
      ["Was passiert mit leeren Artikelnummern?","Sobald ein ausgewähltes Feld leer ist, überspringt das Tool die Zeile beim Vergleich. Diese Zeile bleibt in der bereinigten Liste erhalten. Vollständig leere Zeilen werden beim Einlesen übersprungen."],
      ["Welche Dateigrößen und Formate sind möglich?","CSV und TSV mit Komma, Semikolon oder Tabulator sowie die erste Tabelle einer XLSX-Datei mit mindestens zwei Spalten. Für einspaltige Listen verwenden Sie CSV. Die Grenzen liegen bei 10 MB, 50.000 Datenzeilen, 1.000 Spalten und zwei Millionen Zellen."],
      ["Kann ich vor dem Löschen nur die Treffer exportieren?","Ja. Die Trefferdatei enthält alle Zeilen aus den Duplikatgruppen. Die bereinigte CSV enthält je Gruppe nur die ausgewählte Zeile sowie alle übrigen Datensätze. Formatierungen und weitere Excel-Blätter sind im CSV-Export nicht enthalten."],
      ["Wer sieht meine Datei?","Die Prüfung läuft lokal in Ihrem Browser. Die Datei wird nicht hochgeladen. Auch bei einer Kontaktanfrage werden weder Dateien noch Ergebnisse automatisch mitgesendet."],
    ],
    contact:["Saubere","Produktdaten."],
    pitch:"Bei wiederkehrenden Importen prüfen wir, welche Kombination aus Artikelnummer, Variante und Lieferant eindeutig ist. Beschreiben Sie kurz, wo beim Import Duplikate entstehen.",
  },
};
