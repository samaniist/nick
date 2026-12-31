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
  items: [id: string, label: string, copy: string, byRequest?: boolean][];
  buyingGuide: {
    question: string;
    steps: [label: string, explanation: string][];
  };
};

export const categories: Category[] = [
  {
    slug: "creative-design", short: "Creative", title: "Creative & design",
    searchTitle: "Branding & Visual Identity Design in Munich",
    heading: "Branding & visual identity",
    sectionTitle: "From a logo to a design system",
    description: "Plan a brand refresh with our Munich studio. Compare visual identity, UX prototypes and motion design, and see what to request for the handover.",
    overview: "A logo has to work on a storefront, in a mobile header and inside a small social profile. We test the same identity across those settings before choosing type, colour and photography for the wider brand.",
    imageAlt: "Samaniist personal website with expressive typography",
    intro: "Shape how people recognise your business across your website, campaigns and printed materials.",
    buyingGuide: {
      question: "How much of your brand needs to change?",
      steps: [
        ["Keep what customers recognise", "Bring your logo files, a recent campaign and a page that feels out of place. We compare how each uses type, colour and spacing and flag where the identity breaks down."],
        ["Test the direction", "If the logo still works, a new type scale and image treatment may be enough. For a new audience or offer, we can compare alternative identities on the same product page before you choose."],
        ["Agree on the handover", "A brief for a refresh might cover vector logos, colour values, font licences and a sample layout. If several teams publish content, we can also define reusable components and rules for editors."],
      ],
    },
    example: ["Samaniist", "samaniist", "https://samaniist.com/", "Personal branding and interactive storytelling"],
    items: [
      ["identity", "Brand strategy & identity", "We define your audience, positioning and tone of voice, then build a logo system, colour palette and typography with guidelines for web and print."],
      ["ux", "UI & UX design", "We map the journey from first visit to enquiry, prototype the key screens and deliver responsive layouts with reusable interface components."],
      ["art-direction", "Art direction", "We set the lighting, framing, type and image treatment for a launch, so the campaign and landing page feel like one experience."],
      ["motion", "Motion design & animation", "We choreograph transitions, scroll sequences and small moments of feedback, with a quieter version for visitors who prefer less motion."],
      ["ai-production", "AI image & video production", "Bring a product reference and a creative brief. We can explore a storyboard and a test shot before agreeing on production, formats and usage rights.", true],
      ["storytelling", "Interactive storytelling", "We turn a product story into scenes visitors can explore through scrolling, touch and pointer movement. Each scene reveals a feature or answers a question."],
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
    buyingGuide: {
      question: "What has to survive a website relaunch?",
      steps: [
        ["List the routes people rely on", "Send the current URL, your publishing workflow and a list of essential integrations. We map existing pages, downloads and incoming campaign links to their destinations on the new site."],
        ["Try a real editing task", "Ask an editor to change a service, replace a photo and publish the update on a preview site. That test often settles whether a WordPress template or a custom Next.js interface suits your team."],
        ["Check delivery before launch", "Follow a test enquiry from the phone screen to the right inbox or CRM record. We use the result, the redirect map and a list of outstanding issues to agree when to switch over."],
      ],
    },
    example: ["MAG Rénovation", "mag", "/mag", "Creative development and scroll animation for a renovation concept"],
    items: [
      ["creative-development", "Creative web development", "We connect video, typography and 3D effects to real interactions. We test touch controls and plan lightweight fallbacks for smaller devices."],
      ["nextjs", "Next.js & custom websites", "We build business websites and landing pages with reusable components, search-friendly page structure and a content workflow your team can maintain."],
      ["web-apps", "Web apps & SaaS", "Start with one core task, such as onboarding a customer or managing a booking. We can scope a prototype, permissions and the data model before quoting a full build.", true],
      ["wordpress", "WordPress development", "We design editable templates, migrate content and map old URLs to their replacements so important links survive a relaunch."],
      ["integrations", "API & system integration", "We connect forms, CRM records and third-party tools, define which system owns each field and plan how to handle failed transfers."],
      ["maintenance", "Website maintenance", "We review updates, fix broken journeys and check performance after releases. Together we set a maintenance schedule around your busiest periods."],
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
    buyingGuide: {
      question: "Which tasks should an AI agent handle?",
      steps: [
        ["Choose a recurring decision", "Share a few anonymised enquiries and how your team handled them. A fixed rule can route a selected service to a department. Free-text requests may need classification or a draft reply."],
        ["Define the exceptions", "A missing contact detail, an ambiguous request or an unavailable calendar needs a named owner. We can design a review queue with the original context and a clear next action."],
        ["Test the pilot", "Run familiar examples through the proposed workflow. Check which records changed, where staff intervened and whether retrying a failed step creates a duplicate. Use those findings to decide what can go live."],
      ],
    },
    example: ["Enquiry to appointment", "", "", "Example workflow · A form checks for an existing contact, creates a CRM task and offers a booking link. Unclear enquiries go to a person for review."],
    items: [
      ["ai-agents", "AI agents & chatbots", "We can scope an assistant around approved documents, test it against real questions and define when it should hand over to your team.", true],
      ["automation", "Business process automation", "We map recurring tasks, define triggers and build workflows for notifications, approvals and handoffs between teams."],
      ["crm", "CRM & workflow integration", "We map form fields to your CRM, check for duplicate contacts and route each new enquiry to the right owner."],
      ["booking", "Lead generation & booking", "We connect campaign pages, lead magnets and booking calendars. Follow-up sequences help interested prospects take the next step."],
      ["customer-support", "AI customer support", "A pilot could classify tickets and draft answers from your help centre. Your support team reviews replies and handles sensitive cases.", true],
    ],
  },
  {
    slug: "marketing-growth", short: "Marketing", title: "Marketing & growth",
    searchTitle: "Digital Marketing Agency in Munich",
    heading: "Digital marketing",
    sectionTitle: "A channel plan built around sales",
    description: "Our Munich team plans digital marketing around qualified enquiries and orders. Review channel strategy, conversion optimisation and tracking with Nexlytic.",
    overview: "A dental practice can receive plenty of form submissions and still have empty appointments. We trace the route from the first visit to the booking, then check whether the next investment belongs in search, ads, the page itself or follow-up.",
    imageAlt: "Mondzorgpraktijk Veenendaal dental practice homepage",
    intro: "Compare SEO, paid campaigns and conversion work against the leads or orders your business actually needs.",
    buyingGuide: {
      question: "Where should the next marketing euro go?",
      steps: [
        ["Agree on a useful outcome", "Define what counts as a qualified lead, booked visit or completed order. Compare a sample of recorded conversions with the enquiries or sales your team actually received."],
        ["Locate the drop-off", "Few relevant visitors may call for search or campaign work. If visitors start the booking form but leave before confirming, check mobile fields, available times and error messages first."],
        ["Set the next test", "Our plan names the change, who owns it and how to judge the result. For a form test, compare completed bookings and lead quality by channel over comparable periods before changing spend."],
      ],
    },
    example: ["Mondzorgpraktijk Veenendaal", "veenendaal", "https://mondzorgpraktijkveenendaal.nl/", "Local positioning and patient experience for a dental practice"],
    items: [
      ["seo", "SEO & local search", "We check indexing and page speed, research local search terms and align service pages with your Google Business Profile."],
      ["ai-search", "AI search optimisation (GEO)", "We structure answers to buyer questions, check service details against public profiles and link claims to evidence. AI citations cannot be guaranteed.", true],
      ["ads", "Google & Meta Ads", "We plan paid search and social campaigns, test creative and compare cost per qualified lead or sale before reallocating budget."],
      ["conversion", "Conversion optimisation", "We look for drop-offs in forms, landing pages and checkout, then test changes to copy, layout and calls to action."],
      ["tracking", "Analytics & tracking", "We define conversion events, check that they fire once and connect campaign spend to enquiries, appointments and orders."],
      ["email", "Email marketing", "We can plan welcome emails, customer segments and re-engagement campaigns around your consent records and sales cycle.", true],
    ],
  },
  {
    slug: "e-commerce", short: "Commerce", title: "E-commerce",
    searchTitle: "E-commerce Agency in Munich for Online Stores",
    heading: "Online stores",
    sectionTitle: "Shopify, WooCommerce or Shopware?",
    description: "Build or migrate an online shop with Nexlytic in Munich. Compare Shopify, WooCommerce and Shopware for your catalogue, inventory sync and mobile checkout.",
    overview: "We start with the hardest product to sell online. A configurable item with multiple prices, stock locations and shipping rules tells us more about the right shop system than a simple product count.",
    imageAlt: "Onelogy skincare storefront and product presentation",
    intro: "Build your online shop, connect inventory and manage Amazon listings alongside your own sales channels.",
    buyingGuide: {
      question: "What determines the scope of a shop migration?",
      steps: [
        ["Review a sample catalogue", "Include a product with variants, a discontinued item and a price change. We map the identifiers, images and stock fields and check which system should update each value."],
        ["Choose the storefront", "We can test a Shopify theme for a standard catalogue, WooCommerce for a WordPress publishing workflow or Shopware for separate sales channels. Existing integrations and editing needs shape the choice."],
        ["Rehearse the order", "Use a test order to check discounts, shipping, payment status and the stock update in the back office. A cancellation then shows whether the stock count and order records agree."],
      ],
    },
    example: ["Onelogy", "onelogy", "https://onelogy.com/", "Skincare product presentation and web design"],
    items: [
      ["shopify", "Shopify", "We design storefronts, configure payments and shipping, and test checkout on mobile. For existing shops we start with where shoppers leave."],
      ["amazon", "Amazon", "We manage Amazon listings, product launches and PPC campaigns. We review search terms, product images, A+ content and Brand Stores."],
      ["woocommerce", "WooCommerce", "We configure product variations, tax and delivery rules, and resolve plugin conflicts that slow down browsing or checkout."],
      ["shopware", "Shopware", "We build storefronts for complex catalogues, connect inventory systems and configure sales channels across markets."],
      ["marketplaces", "Marketplace management", "We review catalogue quality, stock updates and promotion schedules. For channels beyond Amazon, we first check platform access and feed requirements.", true],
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
    buyingGuide: {
      question: "How does a white-label project change hands?",
      steps: [
        ["Set the boundary", "Share the deliverables, planned review dates and an anonymised brief. We agree who speaks to the client, who approves the work and whether our role covers design, development or both."],
        ["Review under your brand", "Your project lead can collect comments on a preview before showing it to the client. A shared change list separates corrections to the agreed work from requests that need a new estimate."],
        ["Prepare the handover", "For a website, agree on the source files, hosting responsibilities, third-party licences and support period in advance. We can organise release notes so your team can present and maintain the result."],
      ],
    },
    example: ["A launch under your name", "", "", "Example engagement · You supply an approved brief. We prototype the landing page, build it in staging and hand over the tested site for your client presentation."],
    items: [
      ["design-partner", "Design partner", "Send a brief and brand assets. We deliver concepts, responsive designs and organised source files for your team to present."],
      ["development-partner", "Development partner", "We turn approved designs into working sites, share a staging preview for review and hand over the code and launch notes."],
      ["team", "Dedicated creative team", "For larger launches we can scope a team around your production calendar, required roles, review cadence and available capacity.", true],
      ["support", "Ongoing agency support", "Agree on a monthly workload, one point of contact and a review process for ongoing design, development and campaign requests."],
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
    items: de.items.map(([label, description], i) => {
      const [id, , , byRequest] = source.items[i];
      return [id, label, description, byRequest];
    }),
  };
});

export const getCategories = (lang: Lang) => lang === "de" ? germanCategories : categories;
