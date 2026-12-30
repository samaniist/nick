import type { ProjectPreview as ProjectPreviewName } from "@/components/case-studies/case-study-data";
import LiveSiteImage from "@/components/case-studies/live-site-image";

const screenshots: Record<
  ProjectPreviewName,
  { src: string; alt: string; domain: string; width: number; height?: number }
> = {
  ali: {
    src: "/case-studies/ali-scroll.webp",
    alt: "Fahrschule Ali Qaderi website showing the Lexus driving sequence and licence options",
    domain: "ali-fahrschule.de",
    width: 1440,
    height: 2700,
  },
  corridor: {
    src: "/case-studies/corridor-selected-scroll.png",
    alt: "Tandarts Corridor website: dental care and treatments",
    domain: "tandarts-corridor.nl",
    width: 1280,
    height: 2195,
  },
  atlantis: {
    src: "/case-studies/atlantis-scroll.png",
    alt: "Atlantis Wellness Centers homepage and wellness services",
    domain: "atlantiswellnesscenters.com",
    width: 1440,
  },
  veenendaal: {
    src: "/case-studies/veenendaal-scroll.png",
    alt: "Mondzorgpraktijk Veenendaal dental practice homepage",
    domain: "mondzorgpraktijkveenendaal.nl",
    width: 1440,
  },
  haveneiland: {
    src: "/case-studies/haveneiland-scroll.png",
    alt: "Mondzorg Haveneiland dental practice homepage",
    domain: "mondzorghaveneiland.nl",
    width: 1380,
  },
  onelogy: {
    src: "/case-studies/onelogy-scroll.png",
    alt: "Onelogy skincare shop homepage",
    domain: "onelogy.com",
    width: 1440,
  },
  samaniist: {
    src: "/case-studies/samaniist-home.png",
    alt: "Samaniist personal website: Saman Pouryaghma’s story, work, and public voice",
    domain: "samaniist.com",
    width: 1440,
    height: 1100,
  },
  niksupports: {
    src: "/case-studies/niksupports-home.png",
    alt: "Nik Supports website: personal support in Melbourne and online",
    domain: "niksupports.com",
    width: 1440,
    height: 1000,
  },
  mag: {
    src: "/case-studies/mag-home.png",
    alt: "MAG Rénovation concept landing page with cinematic renovation hero",
    domain: "nexlytic.de/mag",
    width: 1440,
    height: 1000,
  },
  sepehr: {
    src: "/case-studies/sepehr-scroll.png",
    alt: "The Sepehr website homepage",
    domain: "thesepehr.org",
    width: 1440,
  },
};

const altDE: Record<ProjectPreviewName,string> = {
  ali: "Website der Fahrschule Ali Qaderi mit Lexus-Fahrt und Führerscheinklassen",
  atlantis: "Startseite und Angebote von Atlantis Wellness Centers",
  corridor: "Website von Tandarts Corridor mit Informationen zu Zahnbehandlungen",
  veenendaal: "Startseite der Zahnarztpraxis Mondzorgpraktijk Veenendaal",
  haveneiland: "Startseite der Zahnarztpraxis Mondzorg Haveneiland",
  onelogy: "Startseite des Onelogy-Shops für Hautpflege",
  samaniist: "Samaniist – Saman Pouryaghmas persönliche Website mit Projekten und Beiträgen",
  niksupports: "Nik Supports – persönliche Unterstützung in Melbourne und online",
  mag: "Landingpage-Konzept für MAG Rénovation mit animierter Renovierung",
  sepehr: "Startseite von The Sepehr",
};

export default function ProjectPreview({ lang="en", preview, index }: { lang?:"en"|"de"; preview: ProjectPreviewName; index: number }) {
  const screenshot = screenshots[preview];

  return (
    <div className="relative h-full bg-[#11120f]">
      <div className="flex h-10 items-center gap-2 border-b border-white/10 bg-[#11120f] px-4">
        <span className="h-1.5 w-1.5 rounded-full bg-white/30" />
        <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
        <span className="h-1.5 w-1.5 rounded-full bg-[#b9ff2b]" />
        <span className="ml-2 truncate font-mono text-[8px] tracking-[0.12em] text-white/40">
          {screenshot.domain}
        </span>
      </div>
      <div className="relative h-[calc(100%-2.5rem)] overflow-hidden bg-zinc-900">
        <LiveSiteImage lang={lang}
          src={screenshot.src}
          alt={lang === "de" ? altDE[preview] : screenshot.alt}
          width={screenshot.width}
          height={screenshot.height ?? 3600}
          sizes="(max-width: 1023px) 100vw, 58vw"
          delay={index * 0.12}
        />
      </div>
    </div>
  );
}
