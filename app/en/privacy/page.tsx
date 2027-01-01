import { CookieSettings } from "@/components/analytics-consent";
import { pageMetadata } from "@/lib/site";
import {
  LegalPage,
  LegalSection,
  legalLinkClass,
} from "@/components/legal/legal-page";

export const metadata = pageMetadata(
  "/en/privacy", "Privacy notice",
  "Learn how Nexlytic processes personal data when you visit our website, use our e-commerce tools or contact us, and how to exercise your rights.", "en_GB",
);

const navItems = [
  { href: "#verantwortlicher", label: "Data controller" },
  { href: "#hosting", label: "Hosting and server logs" },
  { href: "#kontakt", label: "Contacting us" },
  { href: "#cookies", label: "Cookies and tracking" },
  { href: "#schriftarten", label: "Fonts" },
  { href: "#externe-links", label: "External links" },
  { href: "#empfaenger", label: "Recipients and transfers" },
  { href: "#speicherdauer", label: "Data retention" },
  { href: "#rechte", label: "Your rights" },
  { href: "#aufsicht", label: "Supervisory authority" },
  { href: "#sicherheit", label: "Security and updates" },
  { href: "#stripe", label: "Payments via Stripe" },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      lang="en"
      eyebrow="Legal information / 02"
      title="Privacy notice"
      intro="This notice explains which personal data we process when you visit our website or contact us."
      updated="1 January 2027"
      navItems={navItems}
      siblingHref="/en/legal-notice"
      siblingLabel="Legal notice"
    >
      <LegalSection id="verantwortlicher" index="01" title="Data controller">
        <p>The following business is the controller under the General Data Protection Regulation (GDPR).</p>
        <address className="not-italic">
          <strong className="font-semibold text-black">Nexlytic</strong>
          <br />
          Sole proprietorship
          <br />
          Owned by Ali Pouryaghma
          <br />
          Munich, Germany
        </address>
        <p>
          Telephone{" "}
          <a className={legalLinkClass} href="tel:+4917670767725">
            +49 176 70767725
          </a>
          <br />
          Email{" "}
          <a className={legalLinkClass} href="mailto:hello@nexlytic.de">
            hello@nexlytic.de
          </a>
        </p>
      </LegalSection>

      <LegalSection id="hosting" index="02" title="Hosting and server logs">
        <p>
          This website uses the infrastructure of{" "}
          <strong className="font-semibold text-black">Vercel Inc.</strong>, 440 N Barranca
          Ave #4133, Covina, CA 91723, USA.
        </p>
        <p>
          When you visit the website, we process the connection data needed to deliver it.
          These data may include your IP address, the date and time of access, the URL you
          request, the referring URL, information about your browser and operating system,
          the HTTP status code and the volume of data transferred.
        </p>
        <p>
          We process these data to deliver the website securely and reliably, prevent abuse
          and investigate technical errors. The legal basis is Article 6(1)(f) GDPR. Our
          legitimate interest lies in operating this website securely, reliably and
          cost-effectively.
        </p>
        <p>
          Vercel may also process data in the United States. For more information about
          processing, subprocessors and safeguards for international transfers, see{" "}
          <a
            className={legalLinkClass}
            href="https://vercel.com/legal/privacy-notice"
            target="_blank"
            rel="noopener noreferrer"
          >
            Vercel’s privacy notice
          </a>
          .
        </p>
      </LegalSection>

      <LegalSection id="kontakt" index="03" title="Contacting us and using the contact form">
        <p>
          When you contact us by form, email or telephone, we process the details you
          provide to handle and respond to your enquiry. The forms require your name
          and email address. Depending on your request, we may also need a message,
          business and billing details, a public shop address or an Amazon product reference.
        </p>
        <p>
          When you contact us to take steps towards entering into a contract or to perform
          a contract, the legal basis is Article 6(1)(b) GDPR. For general enquiries, we rely
          on Article 6(1)(f) GDPR. Our legitimate interest is to handle business correspondence
          appropriately.
        </p>
        <p>
          We send your enquiry to our inbox and store a private record in our customer
          management system (CRM). To handle the enquiry, we include the relevant service
          or tool, the page you used and its language. Access is restricted to authorised
          users. Our email infrastructure
          provider is <strong className="font-semibold text-black">IONOS SE</strong>,
          Elgendorfer Str. 57, 56410 Montabaur. For more information, see{" "}
          <a
            className={legalLinkClass}
            href="https://www.ionos.de/terms-gtc/datenschutzerklaerung/"
            target="_blank"
            rel="noopener noreferrer"
          >
            the IONOS privacy notice
          </a>
          .
        </p>
        <p>
          Without the information marked as required, we cannot respond to enquiries
          through the form. You have no legal obligation to use the contact form.
        </p>
      </LegalSection>

      <LegalSection id="cookies" index="04" title="Cookies and analytics">
        <p>
          You can use this site, send an enquiry and place an order without optional
          analytics. We keep your choice in this browser’s local storage (localStorage) for
          up to 180 days to respect your preference. You can change or withdraw it at any time using the button
          below or “Cookie settings” at the bottom of the page. Select “Necessary only”
          to stop future analytics in this browser.
        </p>
        <CookieSettings lang="en" />
        <h3 className="font-semibold text-black">Optional analytics</h3>
        <p>
          Only with your consent do we load Google Tag Manager and Google Analytics 4
          from Google Ireland Limited. We use them to see which pages and campaigns
          lead to enquiries and orders and to improve our services. The legal basis is
          Article 6(1)(a) GDPR and, for storing and accessing information on your device,
          section 25(1) TDDDG. We do not enable personalised advertising.
        </p>
        <p>
          Google receives connection and device information, including your IP address,
          which it can use to estimate your region. Analytics cookies with names starting
          with <code>_ga</code> distinguish browsers and sessions using pseudonymous identifiers.
          These cookies have a lifetime of 180 days, which can restart with a visit.
          We measure page views, tool actions, interactions with forms, contact clicks
          such as WhatsApp, and checkout activity. We do not send your form entries,
          message contents, uploaded files or card details to Google Analytics.
        </p>
        <p>
          With consent, we keep the source, campaign and landing page in the current
          tab (sessionStorage) until it closes or after 30 minutes of inactivity. We can
          save these details with your enquiry or order in the CRM.
        </p>
        <p>
          When you start a payment with analytics enabled, we send an encrypted reference
          to Stripe. We keep it in localStorage for up to 30 minutes so we can invalidate
          it if you withdraw consent. Withdrawing clears the stored references and
          analytics cookies in this browser. Once Stripe confirms payment, we can send
          the service, net value, tax, currency, a pseudonymous transaction reference and
          browser and session identifiers to Google Analytics to attribute the sale.
        </p>
        <p>
          Google may process data in the United States. Read about{" "}
          <a className={legalLinkClass} href="https://policies.google.com/technologies/partner-sites?hl=en"
            target="_blank" rel="noopener noreferrer">Google’s use of data on partner sites</a>
          {" "}and its{" "}
          <a className={legalLinkClass} href="https://policies.google.com/privacy/frameworks?hl=en"
            target="_blank" rel="noopener noreferrer">international transfer safeguards</a>.
        </p>
        <h3 className="font-semibold text-black">Local calculations and operational counts</h3>
        <p>
          The price comparison tool, margin calculator, selling price calculator and CSV
          duplicate finder process your data locally in your browser. We do not receive
          the files, file names, item numbers, prices or results from these calculations.
        </p>
        <p>
          Independently of optional analytics, we count how often people open examples, first enter information
          in the contact form and successfully submit an enquiry. Depending on the tool,
          we also count price comparisons with matching items, valid calculations using
          your own inputs, successful reads of a list for duplicate checking and CSV
          exports initiated outside the examples. Your browser sends a separate request
          to our own website for each of these actions. The URL path identifies the tool
          and action. These requests contain no form data, cookies or user identifiers.
          They do generate the connection data described under “Hosting and server logs”.
          We use our hosting provider’s operational statistics to count the actions.
          We do not create user profiles or use advertising or tracking cookies for this
          purpose.
        </p>
      </LegalSection>

      <LegalSection id="schriftarten" index="05" title="Locally hosted fonts">
        <p>
          We serve the fonts used on this website locally through our own website
          infrastructure. Loading a page therefore does not establish a connection
          to Google Fonts or any other external font provider.
        </p>
      </LegalSection>

      <LegalSection id="externe-links" index="06" title="External links and Google Maps">
        <p>
          This website links to third-party services such as Google Maps and WhatsApp.
          When you follow an external link, you open the provider’s service. From that point,
          the provider is responsible for its own data processing. Your IP address,
          device information and the time of access in particular may be transmitted.
        </p>
      </LegalSection>

      <LegalSection id="empfaenger" index="07" title="Recipients and transfers to third countries">
        <p>
          Only parties that need your personal data for the purposes described receive
          them. These include Vercel for hosting, IONOS for email,{" "}
          <a className={legalLinkClass} href="https://supabase.com/privacy" target="_blank"
            rel="noopener noreferrer">Supabase</a> for the CRM database, Stripe for payments,
          Google for optional analytics and
          the technical service providers we engage where necessary for operation,
          maintenance or security.
        </p>
        <p>
          These services may involve transfers to countries outside the
          European Economic Area. Where required, these transfers rely on the legal
          mechanisms set out in Article 44 and the following articles of the GDPR.
          We only disclose data beyond this if the law requires it or you consent.
        </p>
        <p>We do not make automated decisions that have legal or similarly significant effects on you.</p>
      </LegalSection>

      <LegalSection id="speicherdauer" index="08" title="Data retention">
        <p>
          We keep personal data only for as long as needed for each purpose. We delete
          server logs once we no longer need them for operations or security, unless
          a security incident requires longer retention.
        </p>
        <p>
          We delete enquiry data once the correspondence ends, unless statutory retention
          obligations or legal claims prevent deletion. If an enquiry leads to a contract,
          retention periods under commercial and tax law may apply.
        </p>
        <p>
          Google Analytics uses its standard two-month retention setting for individual
          events. User identifiers can be retained for up to 14 months, with the period
          restarting on new activity. These settings do not affect aggregated reports.
          See{" "}
          <a className={legalLinkClass} href="https://support.google.com/analytics/answer/7667196?hl=en"
            target="_blank" rel="noopener noreferrer">Google’s data retention guidance</a>.
        </p>
      </LegalSection>

      <LegalSection id="rechte" index="09" title="Your data protection rights">
        <p>The following rights apply subject to the relevant legal requirements.</p>
        <ul className="list-disc space-y-2 pl-5 marker:text-[#65733e]">
          <li>Access the personal data we process about you.</li>
          <li>Have inaccurate data corrected or incomplete data completed.</li>
          <li>Request erasure of data or restriction of processing.</li>
          <li>Object to processing based on legitimate interests.</li>
          <li>Exercise your right to data portability.</li>
          <li>Withdraw consent at any time with effect for the future.</li>
        </ul>
        <p>
          To exercise your rights, send a message to{" "}
          <a className={legalLinkClass} href="mailto:hello@nexlytic.de">
            hello@nexlytic.de
          </a>
          . Withdrawing consent does not affect the lawfulness of processing that took place
          before you withdrew it.
        </p>
      </LegalSection>

      <LegalSection id="aufsicht" index="10" title="Right to lodge a complaint with a supervisory authority">
        <p>
          You have the right to lodge a complaint with a data protection supervisory
          authority. In Bavaria, the following authority is responsible in particular for
          private-sector organisations.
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

      <LegalSection id="sicherheit" index="11" title="Data security and updates">
        <p>
          This website uses an encrypted HTTPS connection. We use appropriate technical
          and organisational measures to protect personal data against loss, tampering
          and unauthorised access.
        </p>
        <p>
          We update this privacy notice when features, service providers or legal
          requirements change. The version published on this page applies.
        </p>
      </LegalSection>

      <LegalSection id="stripe" index="12" title="Payments via Stripe">
        <p>
          Payment links for Shopify audits and Amazon services open a checkout page
          hosted by Stripe. Stripe may process your IP address and device information
          to prevent fraud. To process your payment, Stripe collects details such as
          your name, email address, billing address and payment method. We also ask
          for your business name and location. To identify the store or product, we ask
          for your public Shopify URL or the Amazon product identifier (ASIN) or a
          public Amazon URL.
        </p>
        <p>
          Once Stripe confirms payment, we record the service, business details,
          email address, product or store reference, payment amount, date and status
          in a private order record in our customer management system (CRM). We also
          send an internal email notification with those details. We use them to
          match the payment to your order and provide the service. We do not store
          your card number in the CRM or the notification. For details of
          how Stripe handles your data, including international transfers, see{" "}
          <a
            className={legalLinkClass}
            href="https://stripe.com/en-de/privacy"
            target="_blank"
            rel="noopener noreferrer"
          >
            Stripe’s privacy policy
          </a>
          .
        </p>
      </LegalSection>
    </LegalPage>
  );
}
