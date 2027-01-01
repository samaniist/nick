import { CookieSettings } from "@/components/analytics-consent";
import { pageMetadata } from "@/lib/site";

import {
  LegalPage,
  LegalSection,
  legalLinkClass,
} from "@/components/legal/legal-page";

export const metadata = pageMetadata(
  "/datenschutz", "Datenschutzerklärung",
  "Datenschutzerklärung von Nexlytic mit Informationen zu Hosting, Server-Logs und Kontaktaufnahme.", "de_DE",
);

const navItems = [
  { href: "#verantwortlicher", label: "Verantwortlicher" },
  { href: "#hosting", label: "Hosting & Server-Logs" },
  { href: "#kontakt", label: "Kontaktaufnahme" },
  { href: "#cookies", label: "Cookies & Tracking" },
  { href: "#schriftarten", label: "Schriftarten" },
  { href: "#externe-links", label: "Externe Links" },
  { href: "#empfaenger", label: "Empfänger & Drittland" },
  { href: "#speicherdauer", label: "Speicherdauer" },
  { href: "#rechte", label: "Ihre Rechte" },
  { href: "#aufsicht", label: "Aufsichtsbehörde" },
  { href: "#sicherheit", label: "Sicherheit & Aktualisierung" },
  { href: "#stripe", label: "Zahlungen über Stripe" },
];

export default function DatenschutzPage() {
  return (
    <LegalPage
      eyebrow="Rechtliche Angaben / 02"
      title="Datenschutz"
      intro="Transparent erklärt: welche personenbezogenen Daten beim Besuch dieser Website und bei einer Kontaktaufnahme verarbeitet werden."
      updated="1. Januar 2027"
      navItems={navItems}
      siblingHref="/impressum"
      siblingLabel="Impressum"
    >
      <LegalSection id="verantwortlicher" index="01" title="Verantwortlicher">
        <p>Verantwortlicher im Sinne der Datenschutz-Grundverordnung (DSGVO) ist:</p>
        <address className="not-italic">
          <strong className="font-semibold text-black">Nexlytic</strong>
          <br />
          Einzelunternehmen
          <br />
          Inhaber: Ali Pouryaghma
          <br />
          München, Deutschland
        </address>
        <p>
          Telefon:{" "}
          <a className={legalLinkClass} href="tel:+4917670767725">
            +49 176 70767725
          </a>
          <br />
          E-Mail:{" "}
          <a className={legalLinkClass} href="mailto:hello@nexlytic.de">
            hello@nexlytic.de
          </a>
        </p>
      </LegalSection>

      <LegalSection id="hosting" index="02" title="Hosting und Server-Logfiles">
        <p>
          Diese Website wird über die Infrastruktur von{" "}
          <strong className="font-semibold text-black">Vercel Inc.</strong>, 440 N Barranca
          Ave #4133, Covina, CA 91723, USA, bereitgestellt.
        </p>
        <p>
          Beim Aufruf der Website werden technisch notwendige Verbindungsdaten verarbeitet.
          Dazu können insbesondere IP-Adresse, Datum und Uhrzeit des Zugriffs, aufgerufene
          URL, Referrer-URL, Browser- und Betriebssysteminformationen, HTTP-Statuscode und
          übertragene Datenmenge gehören.
        </p>
        <p>
          Die Verarbeitung erfolgt, um die Website sicher und stabil auszuliefern,
          Missbrauch abzuwehren und technische Fehler zu analysieren. Rechtsgrundlage ist
          Art. 6 Abs. 1 lit. f DSGVO. Unser berechtigtes Interesse liegt im sicheren,
          zuverlässigen und wirtschaftlichen Betrieb dieser Website.
        </p>
        <p>
          Vercel kann Daten auch in den USA verarbeiten. Weitere Informationen zu
          Verarbeitung, Unterauftragnehmern und Garantien für internationale Übermittlungen
          finden Sie in der{" "}
          <a
            className={legalLinkClass}
            href="https://vercel.com/legal/privacy-notice"
            target="_blank"
            rel="noopener noreferrer"
          >
            Datenschutzerklärung von Vercel
          </a>
          .
        </p>
      </LegalSection>

      <LegalSection id="kontakt" index="03" title="Kontaktaufnahme und Kontaktformular">
        <p>
          Wenn Sie uns per Kontaktformular, E-Mail oder Telefon kontaktieren, verarbeiten
          wir Ihre Angaben zur Bearbeitung und Beantwortung Ihrer Anfrage. Beim Formular
          sind Name und E-Mail-Adresse erforderlich. Je nach Anfrage benötigen wir außerdem
          eine Nachricht, Unternehmens- und Rechnungsdaten, eine öffentliche Shop-Adresse
          oder eine Amazon-Produktreferenz.
        </p>
        <p>
          Erfolgt die Kontaktaufnahme zur Anbahnung oder Durchführung eines Vertrags, ist
          Art. 6 Abs. 1 lit. b DSGVO die Rechtsgrundlage. Bei allgemeinen Anfragen beruht die
          Verarbeitung auf Art. 6 Abs. 1 lit. f DSGVO. Unser berechtigtes Interesse ist die
          sachgerechte Bearbeitung geschäftlicher Kommunikation.
        </p>
        <p>
          Wir senden Ihre Anfrage an unser E-Mail-Postfach und speichern sie als privaten
          Eintrag in unserem Kundenverwaltungssystem (CRM). Zur Bearbeitung erfassen wir
          auch die Leistung oder das Tool, die Formularseite und deren Sprache. Nur befugte
          Personen erhalten Zugriff. Für die E-Mail-Infrastruktur setzen wir{" "}
          <strong className="font-semibold text-black">IONOS SE</strong>, Elgendorfer Str.
          57, 56410 Montabaur, ein. Weitere Informationen finden Sie in der{" "}
          <a
            className={legalLinkClass}
            href="https://www.ionos.de/terms-gtc/datenschutzerklaerung/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Datenschutzerklärung von IONOS
          </a>
          .
        </p>
        <p>
          Ohne die als erforderlich gekennzeichneten Angaben können wir Ihre Anfrage über
          das Formular nicht beantworten. Eine gesetzliche Pflicht zur Nutzung des
          Kontaktformulars besteht nicht.
        </p>
      </LegalSection>

      <LegalSection id="cookies" index="04" title="Cookies und Statistik">
        <p>
          Sie können die Website nutzen, Anfragen stellen und Leistungen bestellen, auch
          wenn Sie keine Statistik erlauben. Um Ihre Auswahl zu berücksichtigen, speichern
          wir sie bis zu 180 Tage im lokalen Speicher (localStorage) dieses Browsers.
          Sie können Ihre Einwilligung jederzeit
          über die Schaltfläche unten oder die „Cookie-Einstellungen“ am Seitenende ändern
          oder widerrufen. Mit „Nur notwendige“ schalten Sie die Statistik in diesem Browser
          für die Zukunft aus.
        </p>
        <CookieSettings lang="de" />
        <h3 className="font-semibold text-black">Freiwillige Webanalyse</h3>
        <p>
          Nur mit Ihrer Einwilligung laden wir Google Tag Manager und Google Analytics 4
          von Google Ireland Limited. Wir untersuchen, über welche Seiten und Kampagnen
          Anfragen und Bestellungen eingehen, um unser Angebot zu verbessern. Rechtsgrundlage
          ist Art. 6 Abs. 1 lit. a DSGVO und für die Speicherung von Informationen auf Ihrem
          Endgerät und den Zugriff darauf § 25 Abs. 1 TDDDG. Personalisierte Werbung
          aktivieren wir nicht.
        </p>
        <p>
          Google erhält Verbindungs- und Gerätedaten einschließlich Ihrer IP-Adresse,
          aus der sich die ungefähre Region ableiten lässt. Statistik-Cookies mit dem Präfix{" "}
          <code>_ga</code> unterscheiden Browser und Sitzungen anhand pseudonymer Kennungen.
          Ihre Laufzeit von 180 Tagen kann bei einem weiteren Besuch neu beginnen.
          Wir messen Seitenaufrufe, Aktionen in den Tools, die Nutzung der Formulare,
          Klicks auf Kontaktmöglichkeiten wie WhatsApp und den Bezahlvorgang. Wir senden
          keine Formulareingaben, Nachrichteninhalte, hochgeladenen Dateien oder
          Kartendaten an Google Analytics.
        </p>
        <p>
          Mit Ihrer Einwilligung speichern wir Quelle, Kampagne und Einstiegsseite im
          aktuellen Tab (sessionStorage), bis Sie ihn schließen oder 30 Minuten inaktiv
          sind. Wir können diese Angaben Ihrer Anfrage oder Bestellung im CRM zuordnen.
        </p>
        <p>
          Starten Sie eine Zahlung mit aktiver Statistik, übergeben wir eine verschlüsselte
          Referenz an Stripe. Wir speichern sie bis zu 30 Minuten im localStorage, damit wir
          sie bei einem Widerruf sperren können. Beim Widerruf löschen wir die gespeicherten
          Referenzen und Statistik-Cookies in diesem Browser. Nach Zahlungsbestätigung durch
          Stripe können wir die Leistung, den Nettobetrag, die Steuer, die Währung, eine
          pseudonyme Transaktionsreferenz sowie Browser- und Sitzungskennungen an Google
          Analytics senden, um den Kauf zuzuordnen.
        </p>
        <p>
          Google kann Daten in den USA verarbeiten. Lesen Sie dazu die Hinweise zur{" "}
          <a className={legalLinkClass} href="https://policies.google.com/technologies/partner-sites?hl=de"
            target="_blank" rel="noopener noreferrer">Datennutzung auf Partnerseiten</a>
          {" "}und zu den{" "}
          <a className={legalLinkClass} href="https://policies.google.com/privacy/frameworks?hl=de"
            target="_blank" rel="noopener noreferrer">Garantien für internationale Datenübermittlungen</a>.
        </p>
        <h3 className="font-semibold text-black">Lokale Berechnungen und betriebliche Zählungen</h3>
        <p>
          Preischeck, Margenrechner, Verkaufspreisrechner und CSV-Duplikat-Finder verarbeiten Ihre Daten lokal im Browser. Weder die Dateien noch
          ihre Namen, Artikelnummern, Preise oder Ergebnisse werden an uns übermittelt.
        </p>
        <p>
          Unabhängig von der freiwilligen Webanalyse zählen wir Aufrufe der Beispiele, die erste Eingabe im Kontaktformular
          und erfolgreich übermittelte Anfragen. Je nach Tool zählen wir auch Preisvergleiche mit
          Treffern, gültige Berechnungen mit eigenen Eingaben, das erfolgreiche Einlesen einer
          Liste zur Duplikatprüfung und ausgelöste CSV-Exporte außerhalb der Beispiele.
          Dazu sendet der Browser separate Anfragen an unsere eigene Website. Der Pfad bezeichnet das Tool und die Aktion.
          Diese Zählanfragen enthalten weder Formulardaten noch Cookies oder Nutzerkennungen.
          Dabei fallen die unter „Hosting und Server-Logfiles“ beschriebenen Verbindungsdaten an.
          Wir werten die Anzahl der Aktionen in den Betriebsstatistiken unseres Hosters aus.
          Wir erstellen keine Nutzerprofile und setzen dafür keine Werbe- oder Tracking-Cookies ein.
        </p>
      </LegalSection>

      <LegalSection id="schriftarten" index="05" title="Lokale Bereitstellung von Schriftarten">
        <p>
          Die auf dieser Website verwendeten Schriftarten werden lokal über unsere eigene
          Website-Infrastruktur ausgeliefert. Beim Seitenaufruf wird deshalb keine
          Verbindung zu Google Fonts oder einem anderen externen Schriftanbieter
          hergestellt.
        </p>
      </LegalSection>

      <LegalSection id="externe-links" index="06" title="Externe Links und Google Maps">
        <p>
          Die Website enthält Links zu externen Angeboten wie Google Maps und WhatsApp.
          Wenn Sie einen externen Link öffnen, verarbeitet der jeweilige Anbieter Daten in
          eigener Verantwortung. Dabei können insbesondere IP-Adresse, Geräteinformationen
          und der Zeitpunkt des Aufrufs übermittelt werden.
        </p>
      </LegalSection>

      <LegalSection id="empfaenger" index="07" title="Empfänger und Übermittlungen in Drittländer">
        <p>
          Personenbezogene Daten erhalten nur Stellen, die sie für die beschriebenen Zwecke
          benötigen. Dazu gehören insbesondere unser Hosting-Anbieter Vercel, unser
          E-Mail-Dienstleister IONOS,{" "}
          <a className={legalLinkClass} href="https://supabase.com/privacy" target="_blank"
            rel="noopener noreferrer">Supabase</a> für die CRM-Datenbank, Stripe bei Zahlungen,
          Google bei freiwilliger Statistik sowie weitere technische Dienstleister,
          soweit dies für Betrieb, Wartung oder Sicherheit erforderlich ist.
        </p>
        <p>
          Eine Übermittlung in Staaten außerhalb des Europäischen Wirtschaftsraums kann im
          Rahmen dieser Dienste stattfinden. Soweit erforderlich, erfolgt eine
          solche Übermittlung auf Grundlage der gesetzlichen Mechanismen der Art. 44 ff.
          DSGVO. Eine darüber hinausgehende Weitergabe erfolgt nur bei gesetzlicher
          Verpflichtung oder mit Ihrer Einwilligung.
        </p>
        <p>Wir treffen keine automatisierten Entscheidungen mit rechtlicher oder ähnlich erheblicher Wirkung für Sie.</p>
      </LegalSection>

      <LegalSection id="speicherdauer" index="08" title="Speicherdauer">
        <p>
          Wir speichern personenbezogene Daten nur so lange, wie dies für den jeweiligen
          Zweck erforderlich ist. Server-Logdaten werden gelöscht, sobald sie für Betrieb
          und Sicherheit nicht mehr benötigt werden, sofern ein sicherheitsrelevantes
          Ereignis keine längere Aufbewahrung erfordert.
        </p>
        <p>
          Daten aus Anfragen werden gelöscht, wenn die Kommunikation abgeschlossen ist und
          keine gesetzlichen Aufbewahrungspflichten oder Rechtsansprüche entgegenstehen.
          Wird aus einer Anfrage ein Vertragsverhältnis, können handels- und
          steuerrechtliche Aufbewahrungsfristen gelten.
        </p>
        <p>
          Für einzelne Ereignisse gilt in Google Analytics die Standardfrist von zwei
          Monaten. Nutzerkennungen können bis zu 14 Monate gespeichert werden. Bei erneuter
          Aktivität kann die Frist neu beginnen. Diese Einstellungen betreffen keine
          zusammengefassten Berichte. Weitere Informationen finden Sie in{" "}
          <a className={legalLinkClass} href="https://support.google.com/analytics/answer/7667196?hl=de"
            target="_blank" rel="noopener noreferrer">Googles Hinweisen zur Datenaufbewahrung</a>.
        </p>
      </LegalSection>

      <LegalSection id="rechte" index="09" title="Ihre Datenschutzrechte">
        <p>Im Rahmen der gesetzlichen Voraussetzungen haben Sie insbesondere das Recht auf:</p>
        <ul className="list-disc space-y-2 pl-5 marker:text-[#65733e]">
          <li>Auskunft über die von uns verarbeiteten personenbezogenen Daten,</li>
          <li>Berichtigung unrichtiger oder Vervollständigung unvollständiger Daten,</li>
          <li>Löschung oder Einschränkung der Verarbeitung,</li>
          <li>Widerspruch gegen eine Verarbeitung auf Grundlage berechtigter Interessen,</li>
          <li>Datenübertragbarkeit sowie</li>
          <li>Widerruf einer erteilten Einwilligung mit Wirkung für die Zukunft.</li>
        </ul>
        <p>
          Zur Ausübung Ihrer Rechte genügt eine Nachricht an{" "}
          <a className={legalLinkClass} href="mailto:hello@nexlytic.de">
            hello@nexlytic.de
          </a>
          . Die Rechtmäßigkeit der bis zum Widerruf erfolgten Verarbeitung bleibt
          unberührt.
        </p>
      </LegalSection>

      <LegalSection id="aufsicht" index="10" title="Beschwerderecht bei einer Aufsichtsbehörde">
        <p>
          Sie haben das Recht, sich bei einer Datenschutzaufsichtsbehörde zu beschweren. Für
          nichtöffentliche Stellen in Bayern ist insbesondere folgende Behörde zuständig:
        </p>
        <p>
          Bayerisches Landesamt für Datenschutzaufsicht (BayLDA)
          <br />
          Promenade 18
          <br />
          91522 Ansbach
          <br />
          <a
            className={legalLinkClass}
            href="https://www.lda.bayern.de/"
            target="_blank"
            rel="noopener noreferrer"
          >
            www.lda.bayern.de
          </a>
        </p>
      </LegalSection>

      <LegalSection id="sicherheit" index="11" title="Datensicherheit und Aktualisierung">
        <p>
          Diese Website nutzt eine verschlüsselte HTTPS-Verbindung. Wir setzen angemessene
          technische und organisatorische Maßnahmen ein, um personenbezogene Daten vor
          Verlust, Manipulation und unbefugtem Zugriff zu schützen.
        </p>
        <p>
          Wir passen diese Datenschutzerklärung an, wenn sich Funktionen, eingesetzte
          Dienstleister oder gesetzliche Anforderungen ändern. Es gilt die jeweils auf
          dieser Seite veröffentlichte Fassung.
        </p>
      </LegalSection>

      <LegalSection id="stripe" index="12" title="Zahlungen über Stripe">
        <p>
          Zahlungslinks für Shopify-Audits und Amazon-Leistungen führen zu
          einer von Stripe bereitgestellten Zahlungsseite. Zur Betrugsprävention kann
          Stripe Ihre IP-Adresse und Geräteinformationen verarbeiten. Zur Abwicklung
          der Zahlung erhebt Stripe Angaben wie Ihren Namen, Ihre E-Mail-Adresse,
          Ihre Rechnungsanschrift und Angaben zur Zahlungsart. Zudem fragen wir auf
          der Zahlungsseite nach dem Firmennamen und dem Firmensitz. Zur Zuordnung
          des Shops oder Produkts benötigen wir die öffentliche Shopify-Adresse
          oder die Amazon-Produktnummer (ASIN) bzw. einen öffentlichen Amazon-Link.
        </p>
        <p>
          Sobald Stripe die Zahlung bestätigt, speichern wir die gebuchte Leistung,
          die Unternehmensdaten, die E-Mail-Adresse, die Produkt- oder Shopangabe
          sowie Betrag, Datum und Zahlungsstatus in einem privaten Auftrag in
          unserem Kundenverwaltungssystem (CRM). Diese Angaben erhalten wir
          auch als interne E-Mail-Benachrichtigung. Wir nutzen sie, um die Zahlung
          zuzuordnen und Ihren Auftrag auszuführen. Ihre Kartennummer speichern
          wir weder im CRM noch in der Benachrichtigung. Wie Stripe Ihre Daten verarbeitet und in andere Länder
          übermittelt, erfahren Sie in der{" "}
          <a
            className={legalLinkClass}
            href="https://stripe.com/de/privacy"
            target="_blank"
            rel="noopener noreferrer"
          >
            Datenschutzerklärung von Stripe
          </a>
          .
        </p>
      </LegalSection>
    </LegalPage>
  );
}
