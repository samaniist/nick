import { pageMetadata } from "@/lib/site";

import ContactExperience from "@/components/contact/contact-experience";
import Footer from "@/components/footer";

export const metadata = pageMetadata(
  "/contact", "Contact",
  "Start your project with Nexlytic. Tell us about your goals and we'll reply within one business day — web design, SEO and performance marketing from Munich.",
);

export default function ContactPage() {
  return (
    <>
      <ContactExperience />
      <Footer />
    </>
  );
}
