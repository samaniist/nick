import { pageMetadata } from "@/lib/site";
import ContactExperience from "@/components/contact/contact-experience";
import Footer from "@/components/footer";

export const metadata = pageMetadata(
  "/de/contact", "Kontakt zur Digitalagentur in München",
  "Fragen Sie Ihr Webdesign-, SEO- oder E-Commerce-Projekt bei Nexlytic an. Unser Münchner Team antwortet innerhalb eines Werktags.", "de_DE",
);

export default function ContactPage() {
  return <><ContactExperience lang="de" /><Footer lang="de" /></>;
}
