import { localize, type Lang } from "@/lib/i18n";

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

const englishTools: typeof tools = {
  preischeck: { path: localize(tools.preischeck.path, "en"), name: "Price comparison", line: "Match two price lists by SKU and see what changed." },
  marge: { path: localize(tools.marge.path, "en"), name: "Margin calculator", line: "Check gross margin, markup and contribution per unit." },
  verkaufspreis: { path: localize(tools.verkaufspreis.path, "en"), name: "Selling price calculator", line: "Find the price that covers your costs and target margin." },
  duplikate: { path: localize(tools.duplikate.path, "en"), name: "CSV duplicate finder", line: "Review duplicate rows and download a clean list." },
};
export const getTools = (lang: Lang) => lang === "en" ? englishTools : tools;

export const englishCopy: typeof copy = {
  marge: {
    title: "Profit margin and markup calculator",
    description: "Calculate gross margin, markup and profit per item. Include selling fees and unit costs to find your break-even price. Free to use in your browser.",
    hero: ["Margin", "calculator."],
    intro: "How much do you keep from each sale? Compare your gross margin with the amount left after selling fees and delivery.",
    button: "Calculate margin",
    heading: ["40% margin,", "66.67%", "markup."],
    story: "You buy a lamp for €60 and sell it for €100 before VAT. Both percentages describe the same €40 gross profit. What changes is the number you divide it by.",
    steps: [
      ["Calculate the margin", "Subtract the purchase cost from the net selling price. Divide the gross profit by the net selling price and multiply by 100. For the lamp, €40 divided by €100 gives a 40% margin."],
      ["Check the markup", "Divide the €40 gross profit by the €60 purchase cost. That gives a 66.67% markup. If you add just 40% to the €60 cost, the price comes to €84 and the margin falls to 28.57%."],
      ["Deduct other costs", "With €5 for delivery and a 10% selling fee on the €100 net price, each lamp contributes €25 towards fixed costs such as rent and salaries."],
    ],
    faq: [
      ["How do I calculate gross margin as a percentage?", "Gross margin (%) = (selling price − purchase cost) ÷ selling price × 100. Use amounts excluding VAT for the same unit. The margin is undefined when the selling price is zero."],
      ["Does a high gross margin guarantee a profit?", "Delivery, commissions and returns can absorb a high gross margin. Include the variable costs you expect per unit sold, then compare the total contribution from sales with your fixed costs."],
      ["What is the break-even price?", "It is the lowest net price that covers the purchase cost, additional unit costs and the percentage fee. With €65 in costs and a 10% fee, divide €65 by 0.90 and round up to €72.23."],
      ["How do I account for a discount?", "Enter the actual amount your customer pays after the discount, excluding VAT. A 10% discount on €100 reduces net revenue to €90. At a purchase cost of €60, the margin falls to 33.33%."],
    ],
    contact: ["Margins", "shrinking?"],
    pitch: "We can calculate the contribution of each item in your catalogue using purchase costs, shipping and fees. Tell us what data you can export from your shop.",
  },
  verkaufspreis: {
    title: "Selling price calculator for target margins and discounts",
    description: "Calculate a selling price from unit cost and target margin. Include fees, shipping and discounts to find the list price before or after VAT.",
    hero: ["Selling price", "calculator."],
    intro: "What price protects your target margin? Work from purchase cost to list price, including fees and any discount you plan to offer.",
    button: "Calculate price",
    heading: ["What does", "5% off cost?"],
    story: "A backpack costs you €32. Packing and shipping add another €3. The marketplace takes 10% of the net selling price. You want to keep 30% of net revenue after those costs.",
    steps: [
      ["Add your unit costs", "The total comes to €35. From each euro of net revenue, set aside 10 cents for the fee and 30 cents for your contribution margin. That leaves 60 cents to cover the backpack, packaging and shipping."],
      ["Find the minimum price", "Divide €35 by 0.60 and round up to the next cent. You need at least €58.34 before VAT. The formula is total unit cost ÷ (1 − fee rate − target margin). Enter percentages as decimals in this formula."],
      ["Allow for a discount", "After a 5% discount, you receive 95% of the list price. Divide €58.34 by 0.95 and round up again. A net list price of €61.42 covers the minimum price after the discount."],
    ],
    faq: [
      ["Why does a 30% markup give less than a 30% margin?", "Adding 30% to a €70 purchase cost sets the price at €91. The €21 gross profit is only 23.08% of that price. For a 30% margin with no other costs, divide €70 by 0.70 to get €100."],
      ["Can I use the fee rate from my marketplace?", "Use it if the marketplace charges a percentage of the discounted selling price before VAT. Check the statement separately for minimum charges, tiered fees or a different fee basis. Enter fixed fees per item under ‘Other unit costs’."],
      ["What does the VAT field do?", "It lets you see the list price including VAT before the discount. The calculator multiplies the net list price by one plus the VAT rate expressed as a decimal. VAT does not affect the minimum net price or target margin."],
      ["Why round prices up?", "Rounding down can put you below your target margin. The calculator rounds the minimum price up to a full cent, then does the same for the list price. Check how your shop rounds taxes, discounts and fees before publishing the new prices."],
    ],
    contact: ["Updating", "shop prices?"],
    pitch: "We can apply your pricing rules across product groups and sales channels. Tell us which platform you use and describe one rule you currently apply by hand.",
  },
  duplikate: {
    title: "Find and remove duplicate rows in CSV and Excel files",
    description: "Find duplicates in CSV and XLSX files using one or more columns. Review matching rows and download a clean CSV. Free and local to your browser.",
    hero: ["Find CSV", "duplicates."],
    intro: "Check a CSV or Excel file for duplicate rows. Choose which columns must match, review the results and download a clean list.",
    button: "Check a file",
    heading: ["Duplicate", "or variant?"],
    story: "SKU NX-120 appears three times in the example file. Two bowls are sand-coloured and one is grey. Checking only the SKU could remove a distinct colour variant.",
    steps: [
      ["Prepare the file", "Put your column names in the first row. Save item numbers as text to preserve leading zeros. In Excel, use the first worksheet and replace formulas with their values."],
      ["Choose matching columns", "In the example, select Colour as well as SKU. The two sand-coloured bowls now appear together, while the grey bowl stays separate."],
      ["Review each group", "The two sand-coloured bowls have different purchase costs. Check the order of the rows before keeping the first or last row in each group. Your original file stays unchanged."],
    ],
    faq: [
      ["Can I remove only rows that match in every column?", "Use ‘Select all’. Every selected field must contain a value and match. The tool ignores spaces at the beginning and end of values. Matching is case-sensitive by default."],
      ["What happens to blank item numbers?", "If a selected field is empty, the tool skips that row during comparison and keeps it in the cleaned list. Completely blank rows are ignored when the file is read."],
      ["Which file sizes and formats can I use?", "Use CSV or TSV with a comma, semicolon or tab as the separator, or the first worksheet of an XLSX file with at least two columns. Use CSV for single-column lists. Limits are 10 MB, 50,000 data rows, 1,000 columns and two million cells."],
      ["Can I export matches before removing any rows?", "Yes. The matches file includes every row in each duplicate group. The cleaned CSV keeps one selected row per group and all other records. CSV exports exclude formatting and additional Excel sheets."],
      ["Who can see my file?", "The check runs in your browser and your file stays on your device. Sending an enquiry does not attach your files or results."],
    ],
    contact: ["Clean up", "your data."],
    pitch: "For regular imports, we can check which combination of item number, variant and supplier uniquely identifies a product. Tell us where duplicates appear in your process.",
  },
};
