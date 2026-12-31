import { pageMetadata } from "@/lib/site";
import GrowthSimulator from "@/components/home/growth-simulator";
import Hero from "@/components/hero";
import ScrollCue from "@/components/scroll-cue";
import StoryFooter from "@/components/story-footer";
import LiveBuild from "@/components/home/live-build";

export const metadata = pageMetadata(
  "/", "Nexlytic — Web Design & Digital Agency in Munich",
  "Nexlytic is a Munich digital agency for web design, SEO, Google Ads, online shops and Amazon. See client projects or discuss your brief in English or German.",
);

export default function Home() {
  return <div id="top" tabIndex={-1} className="bg-black outline-none">
    <ScrollCue />
    <main>
      <Hero showClients={false}/>
      <LiveBuild/>
      <GrowthSimulator/>
    </main>
    <StoryFooter/>
  </div>;
}
