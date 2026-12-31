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
  ["Amazon Growth", "amazon"],
  ["Local SEO", "seo"],
  ["Performance Marketing", "performance-marketing"],
] as const;

const germanTags: Record<string,string> = {
  "Web Design": "Webdesign", "Digital Experience": "Digitaler Auftritt",
  "Brand Presentation": "Markenauftritt", "Digital Product": "Digitales Produkt",
  "Development": "Entwicklung", "Scroll Animation": "Scroll-Animation",
  "Personal Brand": "Personenmarke", "Interactive Storytelling": "Interaktives Storytelling",
  "Interactive Experience": "Interaktive Website", "Service Design": "Servicedesign",
  "Concept Design": "Konzeption", "Creative Development": "Kreative Entwicklung",
  "Motion & Interaction": "Animation & Interaktion", "User Experience": "Nutzererlebnis",
  "Local Positioning": "Lokale Positionierung", "Healthcare": "Gesundheitswesen",
  "Mission-driven Experience": "Digitale Projektpräsentation", "Web Development": "Webentwicklung",
  "Conversion Optimization": "Conversion-Optimierung", "Growth Strategy": "Wachstumsstrategie",
  "Local SEO": "Lokale SEO", "Amazon Growth": "Wachstum auf Amazon", "E-commerce Growth": "Wachstum im Onlinehandel",
};

export const germanTag = (tag:string) => germanTags[tag] ?? tag;

const descriptionsDE: Record<ProjectPreview,string> = {
  atlantis: "Die Website von Atlantis Wellness Centers ordnet das umfangreiche Wellnessangebot so, dass Besucher die Leistungen vergleichen und die passende Behandlung finden können.",
  onelogy: "Im Onlineshop von Onelogy erfahren Kunden, wie die Hautpflegeprodukte wirken, und können das Sortiment erkunden.",
  ali: "Beim Scrollen fährt ein Lexus durch die Stadt und stellt die Münchner Fahrschule von Ali Qaderi vor. Fahrschüler können auf Deutsch oder Persisch Führerscheinklassen vergleichen, den Fuhrpark ansehen und Preise prüfen.",
  samaniist: "Saman Pouryaghmas persönliche Website verbindet seine Geschichte, kreative Arbeiten und öffentliche Beiträge durch markante Typografie und interaktives Storytelling.",
  niksupports: "Dezente Animationen, eine persönliche Vorstellung und klar gegliederte Angebote helfen Besuchern, sich in Ruhe über die Unterstützung von Nik Supports zu informieren.",
  mag: "Ein Landingpage-Konzept für einen Renovierungsbetrieb in Bordeaux. Beim Scrollen verwandelt sich der Raum wie im Film. Materialien lassen sich interaktiv erkunden.",
  veenendaal: "Auf der Website der Zahnarztpraxis in Veenendaal finden Patienten Informationen zu Behandlungen und können einen Termin anfragen.",
  haveneiland: "Die Website von Mondzorg Haveneiland stellt die Zahnarztpraxis vor und gibt neuen Patienten einen Überblick über die Behandlungsmöglichkeiten.",
  sepehr: "Geschichten, Hintergründe und die Ziele von The Sepehr stehen im Mittelpunkt der Website.",
  corridor: "Die Website von Tandarts Corridor führt von den Informationen zur Zahnbehandlung direkt zur passenden Versorgung und zur Terminbuchung.",
};

export const getGermanProjects = (): WebProject[] => webProjects.map(project => ({
  ...project,
  description: descriptionsDE[project.preview],
  services: project.services.map(germanTag),
  searchPerformance: project.searchPerformance && {
    ...project.searchPerformance,
    source: "Google Search Console · Websuche · 12-Monats-Ansicht · September 2026",
    metrics: project.searchPerformance.metrics.map(({value},i) => ({
      label: ["Organische Klicks","Impressionen","Mittlere Klickrate","Mittlere Position"][i],
      value: value.replace(".",",").replace("K"," Tsd.").replace("%"," %"),
    })),
  },
}));
