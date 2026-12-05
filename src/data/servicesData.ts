// What we offer. Kept deliberately short and honest: these are the things we have
// actually built (see /products), with no invented results or client claims.

export interface ServiceItem {
  id: string;
  title: string;
  /** Short name used in tight spaces (selects, pills). */
  shortTitle: string;
  slug: string;
  tagline: string;
  description: string;
  badge: string;
  iconName: string;
  metrics: { label: string; value: string }[];
  deliverables: string[];
  techStack: string[];
  useCases: string[];
}

export const servicesData: ServiceItem[] = [
  {
    id: "ai-website-dev",
    slug: "websites",
    title: "Websites for businesses",
    shortTitle: "Website",
    tagline: "Fast, clear websites that turn visitors into enquiries",
    description:
      "A website that loads quickly on any phone, explains what you do in plain words and is easy for you to update. Set up for search engines from day one.",
    badge: "Websites",
    iconName: "Globe",
    metrics: [
      { label: "Pricing", value: "Fixed quote" },
      { label: "You own", value: "All code" },
      { label: "Hosting", value: "Your account" },
    ],
    deliverables: [
      "Design and build of every page, for phones first",
      "Contact forms that email you straight away",
      "SEO basics: titles, sitemap, structured data, fast loading",
      "Content you can edit yourself, or we update it for you",
      "Analytics so you can see where visitors come from",
    ],
    techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vercel"],
    useCases: [
      "A first website for a new business",
      "Replacing a slow or outdated site",
      "Landing pages for a product or campaign",
    ],
  },
  {
    id: "ai-product-dev",
    slug: "web-apps",
    title: "Web apps & MVPs",
    shortTitle: "Web app / MVP",
    tagline: "From an idea to a working first version people can use",
    description:
      "We turn an idea into a working web app: a focused first version you can put in front of real users, then improve based on what they actually do.",
    badge: "Apps",
    iconName: "Sparkles",
    metrics: [
      { label: "Pricing", value: "Fixed quote" },
      { label: "Updates", value: "Weekly demos" },
      { label: "You own", value: "All code" },
    ],
    deliverables: [
      "A short written plan of what the first version does, and what it doesn't",
      "User accounts, dashboards and the data behind them",
      "Works on phones, tablets and computers",
      "A demo you can click through every week",
      "Hand-over notes so any developer can continue the work",
    ],
    techStack: ["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL", "Vercel"],
    useCases: [
      "A first version of a startup idea",
      "Internal tools that replace spreadsheets",
      "Booking, ordering or customer portals",
    ],
  },
  {
    id: "workflow-automation",
    slug: "ai-automation",
    title: "Custom AI agents & automation",
    shortTitle: "AI agents / automation",
    tagline: "AI agents built for your business, plus automation around them",
    description:
      "We build custom AI agents for your business: they read your documents and data, use your tools (email, Telegram, WhatsApp, Google apps) and handle routine work, with a person approving anything important. Plus the automation that connects it all.",
    badge: "AI",
    iconName: "Bot",
    metrics: [
      { label: "Pricing", value: "Fixed quote" },
      { label: "Approval", value: "By a person" },
      { label: "You own", value: "All code" },
    ],
    deliverables: [
      "An honest look at whether AI is the right fit for the task",
      "A custom agent for your business: answers, drafts, sorts and follows up",
      "Connected to your tools: email (SMTP), Telegram, WhatsApp, Google apps",
      "Chat or search over your own documents and FAQs",
      "Automations that move data between the tools you already use",
      "Clear limits: the AI asks a person before anything important",
      "A log of what was done, so you can check it",
    ],
    techStack: ["Claude", "OpenAI", "Python", "Node.js", "Telegram", "SMTP email", "PostgreSQL"],
    useCases: [
      "An agent that answers customers on WhatsApp or Telegram",
      "Turning emails or forms into organised records",
      "Drafting routine documents for review",
    ],
  },
  {
    id: "interactive-3d",
    slug: "3d-interactive",
    title: "3D & interactive web",
    shortTitle: "3D / interactive",
    tagline: "3D scenes, simulators and interactive experiences in the browser",
    description:
      "Interactive 3D that runs in the browser on phones and computers, with no download. This is the work behind Sawari, our free driving simulator on real Hyderabad roads.",
    badge: "3D",
    iconName: "Cpu",
    metrics: [
      { label: "Pricing", value: "Fixed quote" },
      { label: "Runs on", value: "Any browser" },
      { label: "You own", value: "All code" },
    ],
    deliverables: [
      "3D scenes built with Three.js, tuned to run smoothly on phones",
      "Maps and real-world data turned into interactive worlds",
      "Touch, keyboard and controller input",
      "Product viewers, configurators and walkthroughs",
      "A fast, search-friendly website around the experience",
    ],
    techStack: ["Three.js", "JavaScript", "WebGL", "OpenStreetMap", "Vite"],
    useCases: [
      "Training and practice simulators",
      "Interactive product or property viewers",
      "Maps and data shown in 3D",
    ],
  },
];

export const getServiceById = (id: string) => servicesData.find((s) => s.id === id);
