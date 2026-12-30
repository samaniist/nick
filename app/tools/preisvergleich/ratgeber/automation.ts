import type { Guide } from "./type";

export const automation: Guide = {
  slug: "lieferantenpreislisten-automatisieren",
  label: "Lieferantenpreislisten automatisieren",
  title: "Lieferantenpreislisten sicher automatisieren",
  description: "Vom Eingang der Lieferantendatei bis zur Preisfreigabe. So planen Sie die Zuordnung von Artikeln, Testläufe und den Umgang mit fehlenden Preisen.",
  heading: "Lieferantenpreislisten automatisieren",
  intro: "Jeden Montag kommt eine neue Datei. Bei einem Lieferanten steht der Preis pro Stück, bei einem anderen pro Karton. Bevor Sie den Import planen, legen Sie fest, welche Zeilen überhaupt in die Warenwirtschaft dürfen.",
  example: {
    title: "Welcher Preis darf in den Shop?",
    columns: ["Lieferant", "Nummer", "Einheit", "Netto-EK"],
    rows: [
      ["Nord", "0472", "1 Stück", "3,80 €"],
      ["West", "B-18", "6 Stück", "21,60 €"],
      ["West", "B-18", "12 Stück", "39,60 €"],
    ],
    takeaway: "West bietet zwei Packungen unter derselben Nummer an. Pro Stück kosten sie 3,60 € und 3,30 €. Fehlt in den Bestelldaten die Packungsgröße, müssen beide Zeilen bis zur Klärung warten.",
  },
  sections: [
    {
      title: "Das führende System bestimmen",
      text: "Legen Sie fest, wo Ihr Team den Einkaufspreis pflegt. Wenn die Warenwirtschaft den Shop versorgt, würde ein direkter Eingriff im Shop beim nächsten Abgleich eventuell überschrieben. Zeichnen Sie für jedes Feld den Weg von der Quelle zum Ziel auf.",
      steps: [
        "Halten Sie je Lieferant Dateiformat, Währung, Preisbasis, Gültigkeitsdatum und Lieferintervall fest.",
        "Klären Sie, ob jede Lieferung den gesamten Katalog oder nur die Änderungen enthält.",
        "Vereinbaren Sie, wer bei einer ausgebliebenen Datei entscheidet, wie lange der letzte bestätigte Preis gilt.",
      ],
    },
    {
      title: "Eine Zuordnungstabelle aufbauen",
      text: "Im Beispiel braucht die Tabelle mindestens Lieferant, Lieferantenartikelnummer und Packungsgröße als gemeinsamen Schlüssel. Hinterlegen Sie zu jeder Kombination die interne SKU und den Umrechnungsfaktor. Prüfen Sie beim ersten Lauf jede neue Zuordnung. Wenn Varianten einander nur im Namen ähneln, ist eine automatische Zusammenführung riskant.",
    },
    {
      title: "Ausnahmen vor der Freigabe trennen",
      text: "Verarbeiten Sie zunächst zwei aufeinanderfolgende Dateien, ohne Änderungen zu schreiben. Vergleichen Sie die Ergebnisse mit Ihrem bisherigen Ablauf. Lösen Sie für doppelte Schlüssel, fehlende Einheiten oder unerwartet wenige Artikel einen Prüfhinweis aus.",
      steps: [
        "Lassen Sie unveränderte Positionen aus der Importdatei weg.",
        "Prüfen Sie neue Artikel, fehlende Preise und auffällige Abweichungen separat.",
        "Entscheiden Sie unabhängig vom Einkaufspreis, ob sich auch der Verkaufspreis ändern soll.",
      ],
    },
    {
      title: "Mit einer kleinen Artikelgruppe starten",
      text: "Sichern Sie die bisherigen Werte. Geben Sie einen Testlauf für wenige eindeutig zugeordnete Artikel frei und lesen Sie die gespeicherten Werte zurück. Ein erneuter Lauf mit derselben Datei sollte keine weiteren Änderungen erzeugen. Prüfen Sie auch die Rücknahme einer falschen Änderung, bevor Sie die übrigen Artikel freigeben.",
    },
  ],
  question: "Was braucht Nexlytic für eine erste Einschätzung?",
  answer: "Nennen Sie uns Ihr Shopsystem, die Warenwirtschaft, die Zahl der Lieferanten und Artikel sowie den gewünschten Rhythmus. Beschreiben Sie eine typische Ausnahme. Wir klären dann, ob eine feste Importvorlage ausreicht oder eine individuelle Anbindung sinnvoll ist. Der kostenlose Preischeck vergleicht zwei vorbereitete Listen im Browser und schreibt keine Daten in Ihren Shop.",
};
