import { pageMetadata } from "@/lib/site";
import {
  LegalPage,
  LegalSection,
  legalLinkClass,
} from "@/components/legal/legal-page";

export const metadata = pageMetadata(
  "/en/legal-notice", "Legal notice",
  "Business details and contact information for Nexlytic, a sole proprietorship owned by Ali Pouryaghma in Munich, Germany.", "en_GB",
);

const navItems = [
  { href: "#anbieter", label: "Service provider" },
  { href: "#kontakt", label: "Contact" },
  { href: "#register", label: "Commercial register" },
  { href: "#redaktion", label: "Editorial responsibility" },
];

export default function LegalNoticePage() {
  return (
    <LegalPage
      lang="en"
      eyebrow="Legal information / 01"
      title="Legal notice"
      intro="Service provider details and mandatory disclosures for Nexlytic’s online services."
      updated="22 September 2026"
      navItems={navItems}
      siblingHref="/en/privacy"
      siblingLabel="Privacy"
    >
      <LegalSection id="anbieter" index="01" title="Information under section 5 of the German Digital Services Act (DDG)">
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
          Website <span className="font-medium text-black">nexlytic.de</span>
        </p>
      </LegalSection>

      <LegalSection id="kontakt" index="02" title="Contact">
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

      <LegalSection id="register" index="03" title="Commercial register">
        <p>The sole proprietorship is not listed in the commercial register.</p>
      </LegalSection>

      <LegalSection id="redaktion" index="04" title="Editorial responsibility">
        <p>Editorial responsibility under section 18(2) of the German Interstate Media Treaty (MStV)</p>
        <address className="not-italic">
          Ali Pouryaghma
          <br />
          Munich, Germany
        </address>
      </LegalSection>
    </LegalPage>
  );
}
