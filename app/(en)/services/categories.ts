import type { Lang } from "@/lib/i18n";
import { germanCopy } from "./categories-de";

export type Category = {
  slug: string;
  title: string;
  short: string;
  searchTitle: string;
  heading: string;
  sectionTitle: string;
  description: string;
  overview: string;
  imageAlt: string;
  intro: string;
  example: [string, string, string, string];
  items: [string, string, boolean?][];
};

export const categories: Category[] = [
  {
    slug: "creative-design", short: "Creative", title: "Creative & design",
    searchTitle: "Branding & Web Design in Munich",
    heading: "Branding & web design",
    sectionTitle: "Brand identity, UX and motion design",
    description: "Our Munich designers turn your brand identity into responsive websites, from the first user flow to the final animation.",
    overview: "We start with the action a visitor needs to take. For a service business, that might mean designing a clear path from a first visit to a booking. We prototype that journey before adding motion.",
    imageAlt: "Samaniist personal website with expressive typography",
    intro: "Our designers bring your brand identity to the web through responsive layouts, art direction and motion design.",
    example: ["Samaniist", "samaniist", "https://samaniist.com/", "Personal branding and interactive storytelling"],
    items: [
      ["Brand strategy & identity", "We define your audience, positioning and tone of voice, then build a logo system, colour palette and typography with guidelines for web and print."],
      ["UI & UX design", "We map the journey from first visit to enquiry, prototype the key screens and deliver responsive layouts with reusable interface components."],
      ["Art direction", "We set the lighting, framing, type and image treatment for a launch, so the campaign and landing page feel like one experience."],
      ["Motion design & animation", "We choreograph transitions, scroll sequences and small moments of feedback, with a quieter version for visitors who prefer less motion."],
      ["AI image & video production", "Bring a product reference and a creative brief. We can explore a storyboard and a test shot before agreeing on production, formats and usage rights.", true],
      ["Interactive storytelling", "We turn a product story into scenes visitors can explore through scrolling, touch and pointer movement. Each scene reveals a feature or answers a question."],
    ],
  },
  {
    slug: "development", short: "Development", title: "Development & technology",
    searchTitle: "Next.js & WordPress Development in Munich",
    heading: "Web development",
    sectionTitle: "Custom websites and integrations",
    description: "Hire a Munich web development team for custom Next.js sites, WordPress relaunches, web apps and CRM integrations, from prototype to launch.",
    overview: "Choose WordPress when your editors need familiar publishing tools. For a custom interface, we can build in Next.js and connect your CMS, booking system or CRM.",
    imageAlt: "MAG Rénovation concept landing page for a Bordeaux renovation business",
    intro: "We build fast, accessible websites, from interactive landing pages to custom Next.js sites and WordPress relaunches.",
    example: ["MAG Rénovation", "mag", "/mag", "Creative development and scroll animation for a renovation concept"],
    items: [
      ["Creative web development", "We connect video, typography and 3D effects to real interactions. We test touch controls and plan lightweight fallbacks for smaller devices."],
      ["Next.js & custom websites", "We build business websites and landing pages with reusable components, search-friendly page structure and a content workflow your team can maintain."],
      ["Web apps & SaaS", "Start with one core task, such as onboarding a customer or managing a booking. We can scope a prototype, permissions and the data model before quoting a full build.", true],
      ["WordPress development", "We design editable templates, migrate content and map old URLs to their replacements so important links survive a relaunch."],
      ["API & system integration", "We connect forms, CRM records and third-party tools, define which system owns each field and plan how to handle failed transfers."],
      ["Website maintenance", "We review updates, fix broken journeys and check performance after releases. Together we set a maintenance schedule around your busiest periods."],
    ],
  },
  {
    slug: "ai-automation", short: "AI & automation", title: "AI & automation",
    searchTitle: "AI Agents & Workflow Automation in Munich",
    heading: "AI automation",
    sectionTitle: "AI agents and CRM workflows",
    description: "Automate lead routing, appointment booking and follow-ups with AI agents and CRM integrations. Our Munich team maps where human review is needed.",
    overview: "Start with one repetitive task. A booking workflow can check for duplicate leads and assign a follow-up. An AI agent can draft replies from approved material and flag uncertain cases for review.",
    imageAlt: "",
    intro: "Connect enquiries, CRM records and follow-ups. We map the work your team repeats and identify where a person needs to stay involved.",
    example: ["Enquiry to appointment", "", "", "Example workflow · A form checks for an existing contact, creates a CRM task and offers a booking link. Unclear enquiries go to a person for review."],
    items: [
      ["AI agents & chatbots", "We can scope an assistant around approved documents, test it against real questions and define when it should hand over to your team.", true],
      ["Business process automation", "We map recurring tasks, define triggers and build workflows for notifications, approvals and handoffs between teams."],
      ["CRM & workflow integration", "We map form fields to your CRM, check for duplicate contacts and route each new enquiry to the right owner."],
      ["Lead generation & booking", "We connect campaign pages, lead magnets and booking calendars. Follow-up sequences help interested prospects take the next step."],
      ["AI customer support", "A pilot could classify tickets and draft answers from your help centre. Your support team reviews replies and handles sensitive cases.", true],
    ],
  },
  {
    slug: "marketing-growth", short: "Growth", title: "Marketing & growth",
    searchTitle: "SEO & Digital Marketing Agency in Munich",
    heading: "SEO & marketing",
    sectionTitle: "Local SEO and conversion",
    description: "Our Munich team audits technical SEO, improves local search visibility and tracks how organic visits turn into qualified enquiries and sales.",
    overview: "We check which pages appear in search and where visitors leave. For a local practice, that means tracing the path from a treatment query to the service page and the appointment form.",
    imageAlt: "Mondzorgpraktijk Veenendaal dental practice homepage",
    intro: "We combine local SEO, paid ads and landing page tests to find which channels bring qualified enquiries and sales.",
    example: ["Mondzorgpraktijk Veenendaal", "veenendaal", "https://mondzorgpraktijkveenendaal.nl/", "Local positioning and patient experience for a dental practice"],
    items: [
      ["SEO & local search", "We check indexing and page speed, research local search terms and align service pages with your Google Business Profile."],
      ["AI search optimisation (GEO)", "We structure answers to buyer questions, check service details against public profiles and link claims to evidence. AI citations cannot be guaranteed.", true],
      ["Google & Meta Ads", "We plan paid search and social campaigns, test creative and compare cost per qualified lead or sale before reallocating budget."],
      ["Conversion optimisation", "We look for drop-offs in forms, landing pages and checkout, then test changes to copy, layout and calls to action."],
      ["Analytics & tracking", "We define conversion events, check that they fire once and connect campaign spend to enquiries, appointments and orders."],
      ["Email marketing", "We can plan welcome emails, customer segments and re-engagement campaigns around your consent records and sales cycle.", true],
    ],
  },
  {
    slug: "e-commerce", short: "Commerce", title: "E-commerce",
    searchTitle: "Shopify, WooCommerce & Amazon Services in Munich",
    heading: "E-commerce",
    sectionTitle: "Online shops and marketplaces",
    description: "Build a Shopify, WooCommerce or Shopware store with Nexlytic in Munich. Get help with Amazon listings, advertising and mobile checkout.",
    overview: "For your own store, we review product pages, payment options and checkout on mobile. For Amazon, we look at search terms, listing content and ad spend for each product.",
    imageAlt: "Onelogy skincare storefront and product presentation",
    intro: "We design online shops and manage marketplace listings, from the first product image to mobile checkout.",
    example: ["Onelogy", "onelogy", "https://onelogy.com/", "Skincare product presentation and web design"],
    items: [
      ["Shopify", "We design storefronts, configure payments and shipping, and test checkout on mobile. For existing shops we start with where shoppers leave."],
      ["Amazon", "We manage Amazon listings, product launches and PPC campaigns. We review search terms, product images, A+ content and Brand Stores."],
      ["WooCommerce", "We configure product variations, tax and delivery rules, and resolve plugin conflicts that slow down browsing or checkout."],
      ["Shopware", "We build storefronts for complex catalogues, connect inventory systems and configure sales channels across markets."],
      ["Marketplace management", "We review catalogue quality, stock updates and promotion schedules. For channels beyond Amazon, we first check platform access and feed requirements.", true],
    ],
  },
  {
    slug: "white-label", short: "White-label", title: "White-label partnerships",
    searchTitle: "White-Label Web Design & Development for Agencies",
    heading: "White-label services",
    sectionTitle: "How we support agencies",
    description: "Our Munich studio delivers white-label web design, development and campaign support. Your agency keeps the client relationship and presents the work.",
    overview: "Send us a brief or an approved design. We agree on deliverables and review dates, share a staging link with your team and hand over source files for you to present under your brand.",
    imageAlt: "",
    intro: "Your agency leads the client relationship. Our Munich studio works behind the scenes on design, development and campaigns under your name.",
    example: ["A launch under your name", "", "", "Example engagement · You supply an approved brief. We prototype the landing page, build it in staging and hand over the tested site for your client presentation."],
    items: [
      ["Design partner", "Send a brief and brand assets. We deliver concepts, responsive designs and organised source files for your team to present."],
      ["Development partner", "We turn approved designs into working sites, share a staging preview for review and hand over the code and launch notes."],
      ["Dedicated creative team", "For larger launches we can scope a team around your production calendar, required roles, review cadence and available capacity.", true],
      ["Ongoing agency support", "Agree on a monthly workload, one point of contact and a review process for ongoing design, development and campaign requests."],
    ],
  },
];

const germanCategories = categories.map((source): Category => {
  const de = germanCopy[source.slug];
  if (!de || de.items.length !== source.items.length) {
    throw new Error("Missing German service copy for " + source.slug);
  }
  return {
    ...de,
    slug: source.slug,
    example: [de.example[0], source.example[1], source.example[2], de.example[1]],
    items: de.items.map(([label, description], i) => [label, description, source.items[i][2]]),
  };
});

export const getCategories = (lang: Lang) => lang === "de" ? germanCategories : categories;
