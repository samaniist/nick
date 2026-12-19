import { pageMetadata } from "@/lib/site";
import MagExperience from "./mag-experience";

export const metadata = {
  ...pageMetadata("/mag", "MAG Rénovation — L’art de tout réinventer",
    "Rénovation intérieure et extérieure à Bordeaux. Découvrez une nouvelle vision de votre espace avec MAG Rénovation.", "fr_FR"),
  robots: { index: false, follow: false },
};

export default function MagPage() {
  return <MagExperience />;
}
