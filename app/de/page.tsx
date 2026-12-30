import { pageMetadata } from "@/lib/site";
import GrowthSimulator from "@/components/home/growth-simulator";
import Hero from "@/components/hero";
import ScrollCue from "@/components/scroll-cue";
import StoryFooter from "@/components/story-footer";
import LiveBuild from "@/components/home/live-build";

export const metadata = pageMetadata(
  "/de", "Nexlytic – Webdesign & Digitalagentur in München",
  "Webdesign, Onlineshops, SEO und Automatisierung aus München. Entdecken Sie unsere Projekte und planen Sie Ihre Website oder Kampagne mit Nexlytic.", "de_DE",
);

export default function Home() {
  return <div id="top" tabIndex={-1} className="bg-black outline-none">
    <ScrollCue lang="de" />
    <Hero lang="de" showClients={false}/>
    <LiveBuild lang="de" />
    <GrowthSimulator lang="de" />
    <StoryFooter lang="de" />
  </div>;
}
