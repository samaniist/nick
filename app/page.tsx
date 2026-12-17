import GrowthSimulator from "@/components/home/growth-simulator";
import Hero from "@/components/hero";
import ScrollCue from "@/components/scroll-cue";
import StoryFooter from "@/components/story-footer";
import LiveBuild from "@/components/home/live-build";

export default function Home() {
  return <div id="top" tabIndex={-1} className="bg-black outline-none">
    <ScrollCue />
    <Hero showClients={false}/>
    <LiveBuild/>
    <GrowthSimulator/>
    <StoryFooter/>
  </div>;
}
