export type BlogCategory =
  | "AI Agents"
  | "Modernization"
  | "AI Security & Cloud"
  | "Automation"
  | "AI Websites"
  | "Product Engineering";

export interface BlogSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  callout?: {
    title: string;
    text: string;
  };
}

export interface BlogFaq {
  q: string;
  a: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  category: BlogCategory;
  publishedAt: string;
  readTime: string;
  author: string;
  summary: string;
  keyTakeaways: string[];
  sections: BlogSection[];
  faqs: BlogFaq[];
  relatedServices: string[];
  tags: string[];
  featured?: boolean;
}

export const BLOG_CATEGORIES: BlogCategory[] = [
  "AI Agents",
  "Modernization",
  "AI Security & Cloud",
  "Automation",
  "AI Websites",
  "Product Engineering",
];

export const blogPosts: BlogPost[] = [
  {
    slug: "ai-agents-with-human-approval-for-operations",
    title: "AI Agents With Human Checks: How to Automate Operations Without Risk",
    category: "AI Agents",
    publishedAt: "2026-11-18",
    readTime: "6 min read",
    author: "AIRACODE Engineering Team",
    summary:
      "Most businesses want AI that actually finishes repetitive work—not just a chatbot. Here is how to design multi-step AI agents with strict permissions, audit logs, and human sign-off before key actions run.",
    featured: true,
    keyTakeaways: [
      "Separate read-only research steps (autonomous) from state-changing actions (approval-gated).",
      "Give AI tools narrow schemas and least-privilege API tokens instead of open database credentials.",
      "Log every prompt, tool call, and approval decision so teams can audit or undo work in seconds.",
      "Route edge cases and low-confidence outputs to Slack, Teams, or email for fast human review.",
    ],
    sections: [
      {
        heading: "Why Chatbots Alone Rarely Save Enough Time",
        paragraphs: [
          "A standard chat interface answers a question, then leaves your staff to do the actual work: opening the CRM, checking an order status, drafting a refund, updating a spreadsheet, and emailing the customer.",
          "An AI agent closes that gap by reading an incoming request, looking up live facts across your tools, preparing the exact action needed, and executing approved steps automatically.",
        ],
      },
      {
        heading: "The Three-Tier Control Model We Use in Production",
        paragraphs: [
          "Turning an LLM loose on production systems without boundaries creates unnecessary risk. Instead, we divide every workflow into clear permission tiers:",
        ],
        bullets: [
          "Tier 1 — Autonomous Read & Draft: Reading tickets, searching internal knowledge bases, summarizing attachments, and drafting replies.",
          "Tier 2 — Guarded Routine Updates: Tagging tickets, updating internal statuses, or logging structured notes validated against a strict JSON schema.",
          "Tier 3 — Human Approval Required: Issuing refunds, sending external client commitments, changing billing records, or modifying permissions—paused in Slack or Teams until a team member clicks Approve.",
        ],
        callout: {
          title: "Design rule for reliable agents",
          text: "Never ask an AI model to be careful with open permissions. Enforce permissions in application code so the agent physically cannot run restricted actions without a signed human approval.",
        },
      },
      {
        heading: "Memory, Context & Auditability",
        paragraphs: [
          "Good operational agents also need structured memory: knowing which customer is asking, what happened on past tickets, and which policies apply today. Pairing vector search (such as pgvector) with explicit workflow logs ensures every decision cites real company records instead of guessing.",
          "At AIRACODE, every agent run writes a plain-English activity log showing what data it read, which tools it called, and who approved the final action.",
        ],
      },
    ],
    faqs: [
      {
        q: "How long does it take to launch a safe AI agent for operations?",
        a: "Most focused operational agents—such as support triage, invoice verification, or internal request routing—go live in 1 to 3 months, with a working prototype testable within the first few weeks.",
      },
      {
        q: "Can AI agents ask a human before sending emails or changing records?",
        a: "Yes. Human-in-the-loop approval gates pause execution on high-impact steps and send a summary card to Slack, Microsoft Teams, or email for one-click approval.",
      },
    ],
    relatedServices: ["agentic-ai", "workflow-automation"],
    tags: ["AI Agents", "Human-in-the-Loop", "LangGraph", "MCP", "Enterprise AI"],
  },
  {
    slug: "upgrade-legacy-systems-without-downtime",
    title: "How to Upgrade Old Business Software Without Stopping Operations",
    category: "Modernization",
    publishedAt: "2026-11-10",
    readTime: "7 min read",
    author: "AIRACODE Engineering Team",
    summary:
      "Replacing an aging core system all at once is one of the riskiest projects a company can fund. A four-step incremental upgrade keeps daily operations running while you modernize piece by piece.",
    keyTakeaways: [
      "Never do a big-bang rewrite while the old business system is actively serving customers.",
      "Mirror live database changes into a modern store first so new services always see fresh data.",
      "Use an edge router (the Strangler Pattern) to move one workflow at a time to modern code.",
      "Keep one-click rollback ready at every traffic cutover milestone.",
    ],
    sections: [
      {
        heading: "Why All-at-Once Rewrites Stall or Fail",
        paragraphs: [
          "Businesses stick with brittle 10-year-old software for a simple reason: it still runs invoicing, inventory, or customer logins every single day. Stopping operations for a year-long rewrite is rarely realistic.",
          "Worse, big-bang rewrites freeze new product features while teams try to rebuild years of edge cases from scratch.",
        ],
      },
      {
        heading: "The Four-Step Zero-Downtime Upgrade Protocol",
        paragraphs: [
          "When we modernize an older monolith at AIRACODE, we keep the existing platform running throughout the entire migration:",
        ],
        bullets: [
          "Step 1 — Copy live data safely: Stream changes from your existing database into a modern database without locking production tables.",
          "Step 2 — Rebuild in bounded pieces: Pick the highest-friction workflow first—like checkout, reporting, or search—and build it cleanly as an isolated service.",
          "Step 3 — Add private AI where it helps: Once clean data flows into the new layer, connect semantic search, document extraction, or forecasting inside your own cloud account.",
          "Step 4 — Switch traffic gradually: Route 5%, then 25%, then 100% of users to the updated service while keeping the legacy fallback ready to restore in one click.",
        ],
      },
      {
        heading: "Business Benefits You See in Month One",
        paragraphs: [
          "Because each piece ships independently every two weeks, your team gets measurable improvements early—faster page loads, automated reports, or cleaner APIs—long before the final legacy module is retired.",
        ],
      },
    ],
    faqs: [
      {
        q: "Does legacy modernization require taking our website or portal offline?",
        a: "No. By mirroring live data and routing features incrementally, your legacy system stays online until every modernized piece is verified in production.",
      },
      {
        q: "What happens if an issue appears after switching users to a modernized module?",
        a: "Traffic routing rules let us roll back to the previous path immediately while preserving data integrity.",
      },
    ],
    relatedServices: ["cloud-infrastructure", "data-engineering", "ai-product-dev"],
    tags: ["Legacy Modernization", "Zero Downtime", "Strangler Pattern", "Cloud Migration"],
  },
  {
    slug: "private-vpc-ai-vs-public-apis-for-business-data",
    title: "Running AI Inside Your Own Cloud vs. Public AI APIs: A Practical Guide",
    category: "AI Security & Cloud",
    publishedAt: "2026-10-28",
    readTime: "6 min read",
    author: "AIRACODE Engineering Team",
    summary:
      "Should your company call hosted public AI APIs or deploy models inside your own AWS, GCP, or Azure cloud? Compare privacy, compliance, latency, and long-term token costs.",
    keyTakeaways: [
      "Hosted enterprise APIs work great for rapid prototyping when zero-data-retention contracts are enabled.",
      "Private VPC deployments are essential for regulated healthcare, finance, legal, or proprietary source code.",
      "Fine-tuning a compact open-weight model on domain examples often beats giant models on speed and monthly cost.",
      "Your cloud architecture should let you switch models without rewriting your app.",
    ],
    sections: [
      {
        heading: "The Core Question: Where Does Sensitive Data Travel?",
        paragraphs: [
          "Every time an application sends a customer contract, medical note, or financial spreadsheet to an external endpoint, security and compliance teams rightly ask who sees it, where it is logged, and whether it ever trains future public models.",
          "For many businesses, keeping data strictly inside their own AWS, Google Cloud, or Microsoft Azure account eliminates legal friction before it starts.",
        ],
      },
      {
        heading: "When Public Enterprise APIs Make Sense vs. Private Cloud Models",
        paragraphs: [
          "You do not always need custom GPU servers on day one. Choose based on workload sensitivity and volume:",
        ],
        bullets: [
          "Choose Enterprise-Tier Cloud APIs (Claude, Gemini, GPT) when reasoning over complex ambiguous tasks, launching an MVP quickly, and operating under strict zero-retention agreements.",
          "Choose Private VPC Models (LoRA fine-tuned open models via vLLM) when handling strict HIPAA/financial records, repeating predictable classification or extraction tasks at high volume, or cutting per-request inference bills.",
        ],
        callout: {
          title: "Smaller fine-tuned models punch above their weight",
          text: "Adapting a compact model on a few thousand high-quality examples from your business frequently delivers higher accuracy on your exact format at a fraction of the latency and cost.",
        },
      },
      {
        heading: "Keeping Data Isolation Non-Negotiable",
        paragraphs: [
          "Whether we deploy custom weights or integrate frontier APIs, AIRACODE enforces strict cloud boundaries: private networking, customer-managed encryption keys, zero public training opt-in, and full ownership of every model artifact and configuration script.",
        ],
      },
    ],
    faqs: [
      {
        q: "Will our company documents be used to train public AI models?",
        a: "No. AIRACODE configures zero-retention enterprise endpoints or runs models directly inside your own private cloud account so your data stays exclusively yours.",
      },
      {
        q: "Can we switch AI models later as new ones launch?",
        a: "Yes. We build a clean model-routing layer so your product can swap providers or upgrade weights without rebuilding application logic.",
      },
    ],
    relatedServices: ["ai-fine-tuning", "cloud-infrastructure"],
    tags: ["Private AI", "Cloud Security", "LLM Fine-Tuning", "AWS", "GCP", "Azure"],
  },
  {
    slug: "automating-crm-erp-and-invoicing-with-workflows",
    title: "Connecting Your CRM, Invoicing, and Spreadsheets With Workflow Automation",
    category: "Automation",
    publishedAt: "2026-10-15",
    readTime: "5 min read",
    author: "AIRACODE Engineering Team",
    summary:
      "Manual copy-pasting between forms, CRMs, accounting tools, and chat silently drains hours every week. Learn how modern workflow automation eliminates busywork reliably.",
    keyTakeaways: [
      "Target high-frequency handoffs first: lead intake, onboarding checklists, invoice matching, and stock sync.",
      "Self-hosted n8n inside your cloud gives you unlimited workflow runs without runaway per-task SaaS fees.",
      "Combine deterministic webhooks with AI document parsing for messy PDFs and emails.",
      "Always build automatic retries, duplicate checks, and failure alerts.",
    ],
    sections: [
      {
        heading: "Spotting Hidden Manual Bottlenecks",
        paragraphs: [
          "In growing companies, teams rarely struggle with one giant software problem—they lose hours every day copying details from website forms into a CRM, generating onboarding folders, chasing approvals in Slack, and re-keying PDF invoices into accounting software.",
          "Each task takes five minutes, but multiplied across dozens of customers and staff members, it creates delays, typos, and burnout.",
        ],
      },
      {
        heading: "How Reliable Business Automation Works",
        paragraphs: [
          "Connecting tools with platforms like n8n, Make, or Zapier—paired with custom Node.js nodes and AI extraction—turns fragile manual chains into 24/7 background pipelines:",
        ],
        bullets: [
          "Lead & Client Onboarding: Form submission creates the CRM deal, spins up a shared Slack channel, sends an NDA, and schedules a kickoff task automatically.",
          "AI Document & Invoice Parsing: Incoming vendor PDFs are read cleanly, validated against purchase orders, and queued in Slack for one-click approval before posting to accounting.",
          "Cross-Store Inventory Sync: Orders across Shopify, marketplaces, and ERP tools stay synchronized without overselling or manual CSV imports.",
        ],
      },
      {
        heading: "Built-In Resilience Instead of Brittle Zaps",
        paragraphs: [
          "Production automation needs engineering discipline: idempotency keys so a webhook firing twice does not create duplicate invoices, exponential retries when third-party APIs hiccup, and an audit log showing every step executed.",
        ],
      },
    ],
    faqs: [
      {
        q: "Do we have to replace our existing CRM or accounting software to automate?",
        a: "No. Workflow automation connects directly to the tools you already rely on—HubSpot, Salesforce, Slack, Google Workspace, Shopify, Xero, QuickBooks, or custom databases.",
      },
      {
        q: "Can automation pipelines run inside our own server for privacy?",
        a: "Yes. Self-hosted n8n deployments run inside your own cloud environment, giving you full data control and predictable infrastructure costs.",
      },
    ],
    relatedServices: ["workflow-automation", "data-engineering"],
    tags: ["Workflow Automation", "n8n", "CRM Integration", "Operations"],
  },
  {
    slug: "semantic-search-and-ai-assistants-for-business-websites",
    title: "Why Keyword Search Fails Visitors — And How Semantic Search Fixes It",
    category: "AI Websites",
    publishedAt: "2026-10-02",
    readTime: "5 min read",
    author: "AIRACODE Engineering Team",
    summary:
      "Visitors leave fast when a website search returns zero results for plain-English questions. See how semantic search, fast Next.js rendering, and clear SEO/GEO structure lift conversions.",
    keyTakeaways: [
      "Semantic vector search matches visitor intent even when they don't know your exact product jargon.",
      "Ground AI website assistants strictly in your verified documentation and link straight to source pages.",
      "Keep Core Web Vitals high (90+ scores) by streaming AI features progressively instead of blocking initial page paint.",
      "Clean HTML semantics, Schema.org JSON-LD, and llms.txt help both Google and AI search engines recommend your brand.",
    ],
    sections: [
      {
        heading: "Keyword Matching vs. Understanding Intent",
        paragraphs: [
          "Traditional website search looks for exact word matches. If a prospect types 'how do I connect my accounting tool without IT' and your help article is titled 'API Webhook Setup Guide', keyword search comes up empty.",
          "Semantic search converts your pages, product specs, and help docs into vector embeddings so visitors immediately find the right answer—even when phrasing things in everyday language.",
        ],
      },
      {
        heading: "Grounded AI Chat That Doesn't Make Things Up",
        paragraphs: [
          "An on-site AI assistant should never invent pricing, timelines, or product features. By pairing vector retrieval with strict system instructions and direct citation links, the assistant answers accurately from your real website and routes qualified buyers straight to booking a call.",
        ],
      },
      {
        heading: "Built for Both Traditional SEO and Generative Search (GEO)",
        paragraphs: [
          "Modern search no longer stops at ten blue links. Buyers increasingly ask ChatGPT, Perplexity, Claude, and Google AI Overviews which vendor solves their problem.",
          "Fast static or edge Next.js rendering, explicit canonical URLs, XML image sitemaps, structured Schema.org JSON-LD graphs, and clean llms.txt summaries ensure both human visitors and AI crawlers understand what your business builds.",
        ],
      },
    ],
    faqs: [
      {
        q: "Does adding AI search slow down website loading speeds?",
        a: "Not when engineered properly. Core page content renders immediately on the edge while search indexing and assistant streaming load asynchronously.",
      },
      {
        q: "What is GEO (Generative Engine Optimization)?",
        a: "GEO structures your website's facts, Schema.org markup, crawl rules, and llms.txt documentation so AI answer engines like ChatGPT, Perplexity, and Gemini accurately understand and cite your company.",
      },
    ],
    relatedServices: ["ai-website-dev", "web-maintenance-opt"],
    tags: ["Semantic Search", "Next.js", "SEO", "GEO", "AI Chat"],
  },
  {
    slug: "how-we-built-sawari-3d-driving-simulator-in-the-browser",
    title: "Building Sawari: A 3D Hyderabad Driving Simulator in a Mobile Browser",
    category: "Product Engineering",
    publishedAt: "2026-09-20",
    readTime: "7 min read",
    author: "AIRACODE Engineering Team",
    summary:
      "How AIRACODE engineered Sawari · Drive Hyderabad—turning real OpenStreetMap roads, flyovers, and left-hand traffic rules into a smooth Three.js driving simulator running free in any browser.",
    keyTakeaways: [
      "Built five real Hyderabad routes—including Tank Bund, Necklace Road, Charminar Old City, and HITEC City over the Durgam Cheruvu cable bridge—from OpenStreetMap and terrain elevation data.",
      "Engineered driving physics, four vehicle types (car, SUV, pickup truck, motorbike), AI traffic, and pedestrians in Three.js tuned for mobile browsers.",
      "Automated route builds and junction/footpath validation pipelines in Python.",
      "Shipped across four languages (English, Hindi, Urdu, and Telugu) with zero downloads or sign-ups required.",
    ],
    sections: [
      {
        heading: "Why We Built Sawari",
        paragraphs: [
          "New drivers in Hyderabad often experience the city's busiest flyovers, median U-turns, autos, and dense intersections for the very first time in live traffic. There was no free, safe way to learn those exact roads before getting behind the wheel.",
          "We set out to build Sawari · Drive Hyderabad so anyone with a phone, tablet, or laptop could open a link and start practicing immediately—with no app store download and no sign-up wall.",
        ],
      },
      {
        heading: "Turning Real Map Data Into Playable 3D Streets",
        paragraphs: [
          "Rather than hand-modeling generic imaginary tracks, we built automated Python tooling that pulls OpenStreetMap road networks, flyovers, lakes, buildings, and railway corridors onto real terrain elevation heights.",
          "Automated validation checks inspect every junction, lane connection, signal placement, and footpath across all five routes so traffic and pedestrians behave naturally.",
        ],
      },
      {
        heading: "Real-Time Physics, Traffic AI & Mobile Performance",
        paragraphs: [
          "Running a 3D city smoothly on everyday smartphones required disciplined browser engineering in Three.js and JavaScript:",
        ],
        bullets: [
          "Four distinct vehicles—car, SUV, pickup truck, and motorbike—with custom dimensions, handling, and driver cockpit views.",
          "Left-hand Indian traffic rules with functioning traffic signals, configurable AI traffic density, and pedestrians crossing at zebra crossings.",
          "Morning, midday, evening, and night lighting modes with dynamic headlights and street lamps after dark.",
          "Turn-by-turn spoken guidance plus a clear fault debrief covering speeding, red lights, and missed indicators.",
          "Full multilingual support across English, Hindi, Urdu, and Telugu, hosted on Vercel for fast global delivery.",
        ],
      },
    ],
    faqs: [
      {
        q: "Where can I try Sawari · Drive Hyderabad?",
        a: "Sawari is live and completely free at https://sawari.airacode.online/ in your desktop, tablet, or mobile browser.",
      },
      {
        q: "Can AIRACODE build custom interactive web apps, 3D tools, or simulations for businesses?",
        a: "Yes. Sawari demonstrates how our engineering team ships fast, complex interactive products—combining frontend 3D rendering, data pipelines, and multilingual web UX.",
      },
    ],
    relatedServices: ["ai-product-dev", "ai-website-dev", "data-engineering", "cloud-infrastructure"],
    tags: ["Sawari", "Three.js", "OpenStreetMap", "WebGL", "Product Engineering"],
  },
];

export const getBlogBySlug = (slug: string) =>
  blogPosts.find((post) => post.slug === slug);
