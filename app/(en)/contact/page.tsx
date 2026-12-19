import { pageMetadata } from "@/lib/site";

import ContactExperience from "@/components/contact/contact-experience";
import Footer from "@/components/footer";

export const metadata = pageMetadata(
  "/contact", "Contact Our Munich Digital Agency",
  "Talk to Nexlytic in Munich about a website, marketing campaign or white-label partnership. Send a project brief and get a reply within one business day.",
);

export default function ContactPage() {
  return (
    <>
      <ContactExperience />
      <Footer />
    </>
  );
}
