export type ProjectPreview =
  | "atlantis"
  | "veenendaal"
  | "haveneiland"
  | "onelogy"
  | "samaniist"
  | "niksupports"
  | "ali"
  | "mag"
  | "corridor"
  | "sepehr";

export type WebProject = {
  name: string;
  domain: string;
  href: string;
  description: string;
  services: string[];
  preview: ProjectPreview;
  size: "wide" | "compact" | "full";
  searchPerformance?: {
    source: string;
    screenshot: string;
    metrics: { label: string; value: string }[];
  };
};

export const webProjects: WebProject[] = [
  {
    name: "Atlantis Wellness Centers",
    domain: "atlantiswellnesscenters.com",
    href: "https://www.atlantiswellnesscenters.com/",
    description:
      "The Atlantis Wellness Centers website organises a wide range of wellness services so visitors can compare options and find care.",
    services: ["Web Design", "Digital Experience"],
    preview: "atlantis",
    size: "wide",
  },
  {
    name: "Onelogy",
    domain: "onelogy.com",
    href: "https://onelogy.com/",
    description:
      "A skincare storefront for Onelogy that shows how its products work and helps shoppers explore the range.",
    services: ["Web Design", "Brand Presentation", "Digital Product"],
    preview: "onelogy",
    size: "compact",
  },
  {
    name: "Fahrschule Ali Qaderi",
    domain: "ali-fahrschule.de",
    href: "https://www.ali-fahrschule.de/",
    description:
      "A Lexus moves through the city as you scroll, introducing Ali Qaderi’s Munich driving school. Learners can compare licence options, explore the fleet and check prices in German or Persian.",
    services: ["Web Design", "Development", "Scroll Animation"],
    preview: "ali",
    size: "full",
  },
  {
    name: "Samaniist",
    domain: "samaniist.com",
    href: "https://samaniist.com/",
    description:
      "A personal website bringing together Saman Pouryaghma’s story, creative work, and public voice through expressive typography and interactive storytelling.",
    services: ["Web Design", "Personal Brand", "Interactive Storytelling"],
    preview: "samaniist",
    size: "compact",
  },
  {
    name: "Nik Supports",
    domain: "niksupports.com",
    href: "https://niksupports.com/",
    description:
      "A welcoming support-services website combining gentle motion, clear service pathways, and a personal introduction to help people take their first step at their own pace.",
    services: ["Web Design", "Interactive Experience", "Service Design"],
    preview: "niksupports",
    size: "wide",
  },
  {
    name: "MAG Rénovation",
    domain: "nexlytic.de/mag",
    href: "/mag",
    description:
      "A concept landing page for a Bordeaux renovation business, featuring a cinematic transformation, scroll-driven choreography, and interactive material exploration.",
    services: ["Concept Design", "Creative Development", "Motion & Interaction"],
    preview: "mag",
    size: "full",
  },
  {
    name: "Mondzorgpraktijk Veenendaal",
    domain: "mondzorgpraktijkveenendaal.nl",
    href: "https://mondzorgpraktijkveenendaal.nl/",
    description:
      "The Veenendaal dental practice website helps patients find treatment information and request an appointment.",
    services: ["Web Design", "User Experience", "Local Positioning"],
    preview: "veenendaal",
    size: "compact",
    searchPerformance: {
      source: "Google Search Console · Web search · 12-month view · September 2026",
      screenshot: "/case-studies/veenendaal-google-search-console.png",
      metrics: [
        { label: "Organic clicks", value: "8.97K" },
        { label: "Search impressions", value: "643K" },
        { label: "Average CTR", value: "1.4%" },
        { label: "Average position", value: "9.8" },
      ],
    },
  },
  {
    name: "Mondzorg Haveneiland",
    domain: "mondzorghaveneiland.nl",
    href: "https://mondzorghaveneiland.nl/",
    description:
      "A dental website for Mondzorg Haveneiland that introduces the practice and helps new patients find information about care.",
    services: ["Web Design", "User Experience", "Healthcare"],
    preview: "haveneiland",
    size: "wide",
  },
  {
    name: "The Sepehr",
    domain: "thesepehr.org",
    href: "https://thesepehr.org/",
    description:
      "A mission-led digital experience structured to give stories, context, and purpose room to resonate.",
    services: ["Web Design", "Storytelling", "Mission-driven Experience"],
    preview: "sepehr",
    size: "wide",
  },
  {
    name: "Tandarts Corridor",
    domain: "tandarts-corridor.nl",
    href: "https://tandarts-corridor.nl/",
    description:
      "The Tandarts Corridor website pairs treatment information with clear routes to dental care and appointment booking.",
    services: ["Web Design", "User Experience", "Healthcare"],
    preview: "corridor",
    size: "compact",
  },
];

export const capabilities = [
  ["Web Design", "web-design"],
  ["Web Development", "development"],
  ["Conversion Optimization", "marketing-growth#conversion"],
  ["Growth Strategy", "marketing-growth"],
  ["Amazon Growth", "e-commerce#amazon"],
  ["Performance Marketing", "performance-marketing"],
] as const;
