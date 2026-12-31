import { pageMetadata } from "@/lib/site";
import GrowthSimulator from "@/components/home/growth-simulator";
import Hero from "@/components/hero";
import ScrollCue from "@/components/scroll-cue";
import StoryFooter from "@/components/story-footer";
import LiveBuild from "@/components/home/live-build";

export const metadata = pageMetadata(
  "/de", "Nexlytic – Webdesign & Digitalagentur in München",
  "Nexlytic ist Ihre Digitalagentur in München für Webdesign, SEO, Google Ads, Onlineshops und Amazon. Sehen Sie unsere Referenzen und besprechen Sie Ihr Projekt.", "de_DE",
);

export default function Home() {
  return <div id="top" tabIndex={-1} className="bg-black outline-none">
    <ScrollCue lang="de" />
    <main>
      <Hero lang="de" showClients={false}/>
      <LiveBuild lang="de" />
      <GrowthSimulator lang="de" />
    </main>
    <StoryFooter lang="de" />
  </div>;
}
