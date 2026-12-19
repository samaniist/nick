import { pageMetadata } from "@/lib/site";
import GrowthSimulator from "@/components/home/growth-simulator";
import Hero from "@/components/hero";
import ScrollCue from "@/components/scroll-cue";
import StoryFooter from "@/components/story-footer";
import LiveBuild from "@/components/home/live-build";

export const metadata = pageMetadata(
  "/", "Nexlytic — Web Design & Digital Agency in Munich",
  "Work with a Munich studio on interactive web design, custom development, SEO and AI automation. Explore our projects or partner with us under your own brand.",
);

export default function Home() {
  return <div id="top" tabIndex={-1} className="bg-black outline-none">
    <ScrollCue />
    <Hero showClients={false}/>
    <LiveBuild/>
    <GrowthSimulator/>
    <StoryFooter/>
  </div>;
}
