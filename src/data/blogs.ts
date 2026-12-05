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
  comparisonTable?: {
    caption?: string;
    headers: string[];
    rows: string[][];
  };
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
        comparisonTable: {
          caption: "AI agent permission tiers used in production",
          headers: ["Control Tier", "Typical Actions", "Human Check", "Safety Boundary"],
          rows: [
            ["Tier 1: Read & Draft", "Search docs, summarize emails, draft responses", "Optional", "Read-only API tokens"],
            ["Tier 2: Routine Writes", "Tag tickets, log CRM notes, route requests", "Logged & reversible", "Strict JSON schema validation"],
            ["Tier 3: High Impact", "Refunds, client emails, billing or access changes", "Required in Slack/Teams", "Blocked until explicit sign-off"],
          ],
        },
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
    relatedServices: ["workflow-automation"],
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
        comparisonTable: {
          caption: "All-at-once rewrite vs. incremental zero-downtime upgrade",
          headers: ["Factor", "All-at-Once Rewrite", "4-Step Incremental Upgrade"],
          rows: [
            ["Downtime risk", "High during final cutover", "Zero planned downtime"],
            ["Time to first improvement", "6–12+ months before launch", "First module live in weeks"],
            ["Rollback safety", "Complex and slow", "One-click routing fallback"],
            ["Daily business impact", "Feature freeze during rebuild", "Existing tools keep running"],
          ],
        },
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
    relatedServices: ["ai-product-dev"],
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
        comparisonTable: {
          caption: "Enterprise AI APIs vs. Private VPC AI models",
          headers: ["Dimension", "Enterprise Cloud APIs", "Private VPC Custom Models"],
          rows: [
            ["Launch speed", "Fastest (days to weeks)", "1–3 months with evals"],
            ["Data residency", "Zero-data-retention vendor API", "100% inside your AWS/GCP/Azure VPC"],
            ["Cost at high volume", "Scales linearly per token", "Predictable fixed GPU/instance cost"],
            ["Best fit", "Complex open-ended reasoning", "Domain-specific extraction & regulated data"],
          ],
        },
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
    relatedServices: ["workflow-automation", "ai-product-dev"],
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
        comparisonTable: {
          caption: "Manual handoffs vs. automated workflow pipelines",
          headers: ["Operation", "Manual Handoff", "Automated Workflow (n8n / APIs)"],
          rows: [
            ["Lead to CRM & NDA", "Copy-paste between tools (hours)", "Runs automatically in seconds"],
            ["Vendor PDF invoices", "Manual typing & spreadsheet checks", "AI extraction + Slack approval"],
            ["Error handling", "Discovered days later", "Automatic retries + instant alerts"],
            ["Visibility", "Scattered across inboxes", "Single audit log of every run"],
          ],
        },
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
    relatedServices: ["workflow-automation"],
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
    relatedServices: ["ai-website-dev", "workflow-automation"],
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
    relatedServices: ["interactive-3d", "ai-product-dev", "ai-website-dev"],
    tags: ["Sawari", "Three.js", "OpenStreetMap", "WebGL", "Product Engineering"],
  },
  {
    slug: "what-a-small-business-website-should-include-and-fixed-price-quotes",
    title: "What a Small Business Website Should Include — and How a Fixed-Price Quote Works",
    category: "AI Websites",
    publishedAt: "2026-12-01",
    readTime: "6 min read",
    author: "AIRACODE Engineering Team",
    summary:
      "Before you ask anyone for a price, decide what your website actually has to do. Here is a plain checklist of what a small business site needs on day one, what can wait, and how a written scope turns into a fixed quote you can trust.",
    keyTakeaways: [
      "Start from the one action you want visitors to take—call, book, enquire, or buy—and design every page around it.",
      "A solid first version is usually a handful of pages: home, services, about, contact, and pages that answer real customer questions.",
      "Technical basics (fast loading, mobile layout, SEO metadata, analytics, a working contact form) matter more than extra pages.",
      "A fixed quote is only as reliable as the written scope behind it—get the page list, features, and exclusions in writing before you pay.",
      "Make sure the domain, hosting, and code are registered in your own accounts from day one.",
    ],
    sections: [
      {
        heading: "Begin With the One Thing Visitors Should Do",
        paragraphs: [
          "Most small business websites are judged by a single outcome: did the visitor get in touch? A clinic wants appointment requests, a caterer wants enquiries with dates and guest counts, a shop wants orders. Writing that one action down first makes every later decision easier.",
          "Once the goal is clear, each page has a job: explain what you offer, show why someone should trust you, and make the next step obvious on every screen—especially on a phone, where most local searches happen.",
        ],
      },
      {
        heading: "A Sensible Day-One Checklist",
        paragraphs: [
          "You do not need dozens of pages to look professional. A focused first version usually covers:",
        ],
        bullets: [
          "Home page: who you are, who you serve, and a clear call to action above the fold.",
          "Services or products: one section or page per offering, written in the words customers actually search for.",
          "About: the people and story behind the business, with real photos where possible.",
          "Contact: a short form, phone and WhatsApp links, address with a map if you have a physical location, and business hours.",
          "Trust and answers: an FAQ that handles common objections, plus genuine reviews only if you already have them.",
          "Technical basics: mobile-first layout, fast loading, page titles and descriptions, a sitemap, analytics, privacy policy, and form submissions that reliably reach your inbox.",
        ],
        callout: {
          title: "What can wait for version two",
          text: "Blogs, customer logins, multilingual content, and booking or payment integrations are valuable, but they are easier to add once the core site is live and you know which questions visitors ask most.",
        },
      },
      {
        heading: "How a Fixed-Price Quote Is Built",
        paragraphs: [
          "A fixed price works when both sides agree on exactly what is being built. At AIRACODE, every project starts with a free 30-minute call, followed by a written plan that lists the pages, features, integrations, content responsibilities, and what is explicitly out of scope. The quote is attached to that plan.",
          "If something new comes up mid-project, it is written up as a small separate change with its own price, so the original quote never silently grows. You see progress in weekly demos instead of waiting for a single big reveal at the end.",
        ],
        bullets: [
          "Ask for the page list and feature list in writing, not just a total price.",
          "Check who writes the copy and supplies photos—this is a common source of delays.",
          "Confirm how many rounds of revisions are included.",
          "Agree on what launch means: domain connected, forms tested, analytics working, and handover done.",
        ],
      },
      {
        heading: "Own Everything From the Start",
        paragraphs: [
          "Your domain, hosting account, analytics, and code repository should be in your name, with the developer added as a collaborator. That way you can change providers at any time without asking permission. We launch every project in the client's own accounts and hand over all source code.",
        ],
      },
    ],
    faqs: [
      {
        q: "How many pages does a small business website need?",
        a: "Usually fewer than people expect. Home, services, about, and contact—plus pages that answer common customer questions—are enough for a strong first version. More pages can be added once you see what visitors look for.",
      },
      {
        q: "Why do website quotes vary so much between developers?",
        a: "Quotes often cover very different scopes: templates versus custom design, who writes content, how many revisions, and whether SEO, analytics, and hosting setup are included. Comparing written scopes, not just totals, gives a fair comparison.",
      },
      {
        q: "What happens if I need a new feature after the quote is agreed?",
        a: "With a fixed-price plan, new requests are written up as separate changes with their own price and timeline, so you decide whether to add them now or later.",
      },
    ],
    relatedServices: ["ai-website-dev"],
    tags: ["Small Business Website", "Website Cost", "Fixed-Price Quote", "Web Design", "Website Checklist"],
  },
  {
    slug: "website-builder-vs-custom-website-for-small-business",
    title: "Website Builder or Custom Website? An Honest Guide for Small Businesses",
    category: "AI Websites",
    publishedAt: "2026-12-02",
    readTime: "6 min read",
    author: "AIRACODE Engineering Team",
    summary:
      "Wix, Squarespace, Shopify, and WordPress themes are genuinely good choices for many businesses. A custom-built site makes sense in specific situations. Here is how to tell which one fits you—without the sales pitch.",
    keyTakeaways: [
      "If a template already does 90% of what you need and you want to edit it yourself, a website builder is often the right choice.",
      "Custom sites make sense when you need unusual functionality, tight integrations, top performance, or a distinctive brand experience.",
      "Compare the total cost over a few years, including monthly plans, paid plugins or apps, and transaction fees—not just the launch price.",
      "Whichever route you choose, keep your domain and content exportable so you are never locked in.",
    ],
    sections: [
      {
        heading: "When a Website Builder Is the Right Call",
        paragraphs: [
          "Hosted builders have matured a lot. For a simple brochure site, a portfolio, or a small online shop with standard products, they offer polished templates, built-in hosting, and an editor you can use yourself without calling a developer.",
          "If your budget is tight, your needs are standard, and you want to change text and photos weekly on your own, a builder is often the most sensible place to start. We would rather tell you that on a free call than sell you something you do not need.",
        ],
      },
      {
        heading: "Signs You Have Outgrown a Template",
        paragraphs: [
          "Custom development starts to pay off when the template is fighting you rather than helping you:",
        ],
        bullets: [
          "You need a feature the builder does not support, such as a custom quote calculator, a booking flow tied to your own rules, or a customer portal.",
          "You rely on several paid plugins or apps stitched together, and they conflict or slow the site down.",
          "Your pages load slowly on mobile and you cannot control the scripts the platform injects.",
          "You need to connect deeply with your own CRM, inventory, or internal tools.",
          "Your brand relies on a distinctive experience—an interactive configurator, 3D product view, or custom animation—that templates cannot express.",
        ],
      },
      {
        heading: "Comparing Real Costs Over Time",
        paragraphs: [
          "Builders look cheaper at launch because there is no build fee, but monthly plans, premium themes, paid apps, and in some cases transaction fees add up every year. A custom site has a larger upfront cost, then usually modest hosting costs—many marketing sites can run on low-cost or free tiers of modern hosting platforms.",
          "Neither is automatically cheaper. Write down what you would pay over three years for each option, including your own time spent maintaining it, and compare those totals.",
        ],
        callout: {
          title: "A middle path",
          text: "Some businesses keep a builder for the parts staff edit often, such as the blog or product catalogue, and add a custom-built tool—a calculator, portal, or booking flow—on a subdomain. You do not have to choose all or nothing.",
        },
      },
      {
        heading: "Avoiding Lock-In Either Way",
        paragraphs: [
          "Register your domain separately from your website platform, keep copies of your text and images, and make sure you can export products and customer data. For custom work, insist that the code lives in a repository you own and that hosting is billed to your account.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is a custom website better for SEO than Wix or Squarespace?",
        a: "Not automatically. Good content, sensible page structure, and fast loading matter most. Custom builds give more control over performance and structured data, which helps when a template's limits start holding you back.",
      },
      {
        q: "Can I move from a website builder to a custom site later?",
        a: "Yes. If you own your domain and have your content, a custom site can replace the builder with redirects set up so existing search rankings and links keep working.",
      },
      {
        q: "Will I be able to edit a custom website myself?",
        a: "It depends on how it is built. Content that changes often can be connected to a simple editing tool or headless CMS, so you update text and images without touching code.",
      },
    ],
    relatedServices: ["ai-website-dev", "ai-product-dev"],
    tags: ["Website Builder", "Custom Website", "Wix vs Custom", "Small Business", "Web Development"],
  },
  {
    slug: "how-to-scope-a-web-app-mvp-in-four-weeks",
    title: "How to Scope a Web App MVP You Can Launch in Four Weeks",
    category: "Product Engineering",
    publishedAt: "2026-12-02",
    readTime: "7 min read",
    author: "AIRACODE Engineering Team",
    summary:
      "Most MVPs run late because they try to be the full product. A practical method for founders to cut an idea down to one core workflow that real users can try within a month—and what to deliberately leave out.",
    keyTakeaways: [
      "Define the MVP as one user completing one valuable workflow end to end, not a smaller version of every feature.",
      "Write the core user story first, then list everything else as 'later' until it proves necessary.",
      "Use proven building blocks—managed auth, a hosted database, payments providers—instead of building them from scratch.",
      "Plan weekly demos so you see working software early and can cut scope before deadlines slip.",
      "Decide up front what you will measure after launch so the MVP actually answers a question.",
    ],
    sections: [
      {
        heading: "An MVP Is a Question, Not a Mini Product",
        paragraphs: [
          "The point of a minimum viable product is to learn something you cannot learn from a slide deck: will people sign up, will they complete the task, will they pay? Every feature that does not help answer that question delays the answer.",
          "A useful test: can you describe the MVP in one sentence of the form 'A [type of user] can [do one thing] and get [one result]'? If you need several sentences, the scope is probably too big for four weeks.",
        ],
      },
      {
        heading: "A Four-Week Shape That Works",
        paragraphs: [
          "Every project differs, but a focused MVP often follows this rhythm, with a working demo at the end of each week:",
        ],
        bullets: [
          "Week 1 — Foundations: sign-up and login, database schema, deployment pipeline, and a clickable skeleton of the core screens.",
          "Week 2 — The core workflow: the one thing users come to do, working end to end with real data.",
          "Week 3 — The edges that matter: validation, emails or notifications, payments if you are testing willingness to pay, and a basic admin view.",
          "Week 4 — Polish and launch: mobile layout, error states, analytics, a short onboarding, and going live in your own accounts.",
        ],
        callout: {
          title: "The 'later' list is your friend",
          text: "Keep a written list of every good idea that is not in the MVP. It reassures stakeholders that nothing is forgotten, and after launch real usage will tell you which items actually matter.",
        },
      },
      {
        heading: "What to Leave Out (For Now)",
        paragraphs: [
          "These are common time sinks that rarely decide whether an early product succeeds:",
        ],
        bullets: [
          "Complex roles and permissions beyond 'user' and 'admin'.",
          "Native iOS and Android apps—a responsive web app works on every phone and can be installed as a PWA.",
          "Custom-built authentication, billing, or email infrastructure when reliable managed services exist.",
          "Elaborate dashboards before you know which numbers users care about.",
          "Automated handling of rare edge cases that a person can resolve manually in the early days.",
        ],
      },
      {
        heading: "Fixed Scope, Weekly Demos, Your Accounts",
        paragraphs: [
          "Our process is built around this kind of scoping: a free 30-minute call, a written plan with a fixed quote, weekly demos, and launch in your own hosting and code accounts so you own everything from day one. Sawari, our own product, has shipped frequent small releases rather than one big launch—the same habit we recommend for any MVP.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can a real MVP be built in four weeks?",
        a: "A focused one usually can, if the scope is limited to one core workflow and uses managed services for auth, data, and payments. Larger ideas are better split into a first four-week release and follow-up iterations.",
      },
      {
        q: "Should my MVP be a web app or a mobile app?",
        a: "For most early products, a responsive web app is faster to build, works on every device, and needs no app store review. Native apps can follow once you know people want the product.",
      },
      {
        q: "Who owns the code for my MVP?",
        a: "You should. We launch in your own accounts and hand over the full repository, so you can continue with us, hire your own team, or switch providers at any time.",
      },
    ],
    relatedServices: ["ai-product-dev", "workflow-automation"],
    tags: ["MVP", "Startup", "Product Scoping", "Founders", "Web App Development"],
  },
  {
    slug: "threejs-3d-product-and-property-viewers-lessons-from-sawari",
    title: "3D Product and Property Viewers on the Web: Lessons From Building Sawari",
    category: "Product Engineering",
    publishedAt: "2026-12-03",
    readTime: "7 min read",
    author: "AIRACODE Engineering Team",
    summary:
      "Interactive 3D lets shoppers spin a product or walk through a flat right in the browser. What we learned shipping Sawari—a Three.js driving simulator on real Hyderabad roads—applies directly to e-commerce and real estate viewers that must run smoothly on ordinary phones.",
    keyTakeaways: [
      "3D earns its place when customers need to understand shape, scale, or space—furniture, machinery, jewellery, apartments, plots, and site layouts.",
      "Phones are the real target: budget polygon counts, texture sizes, and draw calls for mid-range devices, not your development laptop.",
      "Load a light first view fast, then stream detail; never make visitors stare at a blank canvas.",
      "Always provide fallbacks—photos, a still render, or a simplified mode—for devices that struggle with WebGL.",
    ],
    sections: [
      {
        heading: "Where 3D Actually Helps Buyers",
        paragraphs: [
          "Photos flatten things. When a buyer needs to judge how a sofa looks from the side, how a machine part fits, or how rooms in a flat connect, an interactive model answers questions that a gallery cannot.",
          "Typical uses include 360-degree product spinners, colour and material configurators, apartment or villa walkthroughs, plotted-layout maps for land projects, and interactive site plans showing amenities. The best ones feel like a natural part of the page, not a separate gadget.",
        ],
      },
      {
        heading: "What Sawari Taught Us About 3D in the Browser",
        paragraphs: [
          "Sawari is our free browser-based driving simulator. It recreates five real Hyderabad routes from OpenStreetMap data, offers four vehicles—car, SUV, pickup, and motorbike—runs in English, Hindi, Urdu, and Telugu, and works on phones without any download. It has gone through 26 releases since 13 November 2026.",
          "Rendering a whole city on a phone forced the same discipline that a product or property viewer needs:",
        ],
        bullets: [
          "Treat performance as a feature: test on real mid-range Android phones throughout development, not just at the end.",
          "Generate geometry from data where possible—Sawari builds roads and buildings from map data rather than hand-modelling every street, the same way a property viewer can be generated from floor plans.",
          "Reuse geometry and materials for repeated objects such as trees, lamps, chairs, or windows instead of creating thousands of unique meshes.",
          "Keep the interface usable with touch: large controls, simple gestures, and no reliance on keyboard shortcuts.",
          "Ship small improvements often and watch how people actually use the experience.",
        ],
      },
      {
        heading: "Building a Viewer That Loads Fast",
        paragraphs: [
          "For product and property viewers, the asset pipeline matters as much as the rendering code. Models from CAD tools or architects are usually far too heavy for the web and need to be cleaned up and compressed.",
        ],
        bullets: [
          "Export to glTF/GLB, the widely supported web format for 3D models, and compress meshes and textures.",
          "Show a lightweight preview or poster image immediately, then load full detail in the background.",
          "Bake lighting into textures where possible so the phone does less work at runtime.",
          "Lazy-load the 3D viewer only when it scrolls into view so the rest of the page stays fast.",
        ],
        callout: {
          title: "Start with Three.js or model-viewer",
          text: "For a single product spinner, Google's open-source <model-viewer> web component can be enough. Configurators, walkthroughs, and anything with custom logic usually need Three.js directly, which gives full control over cameras, materials, and interaction.",
        },
      },
      {
        heading: "Planning a 3D Project",
        paragraphs: [
          "Before building, gather what source material exists—CAD files, architectural drawings, product photos, or floor plans—and decide which few interactions matter most. A focused viewer that loads quickly beats an ambitious one that stutters. We scope these projects the same way as any other: a written plan, a fixed quote, and weekly demos you can open on your own phone.",
        ],
      },
    ],
    faqs: [
      {
        q: "Do customers need to install an app to see a 3D model?",
        a: "No. Modern browsers support WebGL, so a Three.js viewer runs directly on the web page—just as Sawari runs in a phone browser with no download.",
      },
      {
        q: "Can 3D viewers work on budget smartphones?",
        a: "Yes, if they are designed for it from the start: optimised models, compressed textures, reused geometry, and a fallback view for devices that cannot keep up.",
      },
      {
        q: "What files do I need to start a 3D product viewer?",
        a: "Existing CAD or 3D files are ideal. If you only have photos and dimensions, models can be created, though that adds modelling work to the scope.",
      },
    ],
    relatedServices: ["interactive-3d", "ai-website-dev"],
    tags: ["Three.js", "3D Product Viewer", "Real Estate 3D", "WebGL", "Sawari", "E-commerce"],
  },
  {
    slug: "fast-websites-on-indian-mobile-networks-core-web-vitals",
    title: "Making Your Website Fast on Indian Mobile Networks: A Core Web Vitals Guide",
    category: "AI Websites",
    publishedAt: "2026-12-04",
    readTime: "6 min read",
    author: "AIRACODE Engineering Team",
    summary:
      "Many of your visitors arrive on a mid-range phone over a patchy mobile connection. Here is what Google's Core Web Vitals measure, the thresholds that count as 'good', and practical fixes that make a business website feel fast for real customers.",
    keyTakeaways: [
      "Core Web Vitals measure loading (LCP), responsiveness (INP), and visual stability (CLS) using data from real Chrome users.",
      "Google's 'good' thresholds are LCP within 2.5 seconds, INP under 200 milliseconds, and CLS under 0.1, assessed at the 75th percentile of visits.",
      "The biggest wins are usually oversized images, heavy third-party scripts, and web fonts that block rendering.",
      "Test on a real mid-range Android phone with network throttling, not only on office Wi-Fi.",
    ],
    sections: [
      {
        heading: "Why Speed Matters More on Mobile",
        paragraphs: [
          "A site that feels instant on a fibre connection and a new laptop can feel sluggish on a budget phone moving between 4G and weaker signal—exactly the situation for many people searching for a local business on the go.",
          "Slow pages cost you in two ways: impatient visitors leave before seeing your offer, and Google uses page experience signals, including Core Web Vitals, as part of how it evaluates pages.",
        ],
      },
      {
        heading: "The Three Core Web Vitals in Plain Language",
        paragraphs: [
          "Google publishes these metrics and thresholds openly on web.dev, and reports them for your site in Search Console:",
        ],
        bullets: [
          "Largest Contentful Paint (LCP): how long until the main content—often a hero image or headline—appears. Good is 2.5 seconds or less.",
          "Interaction to Next Paint (INP): how quickly the page responds when someone taps a button or opens a menu. Good is 200 milliseconds or less. INP replaced First Input Delay as a Core Web Vital in March 2024.",
          "Cumulative Layout Shift (CLS): how much content jumps around while loading, such as a button moving just as you tap it. Good is 0.1 or less.",
        ],
        callout: {
          title: "Lab scores vs. real users",
          text: "A Lighthouse score is a useful lab test, but Core Web Vitals in Search Console come from real visitors' devices. A site can score well on your laptop and still struggle in the field, so check both.",
        },
      },
      {
        heading: "Practical Fixes That Usually Help Most",
        paragraphs: [
          "Most slow business websites suffer from the same handful of problems:",
        ],
        bullets: [
          "Images: serve modern formats such as WebP or AVIF, size them for the screen they appear on, and lazy-load anything below the first screen.",
          "Third-party scripts: chat widgets, multiple analytics tags, and social embeds often cost more than your own code. Remove what you do not use and load the rest after the page is interactive.",
          "Fonts: limit font families and weights, self-host them, and use font-display swap so text shows immediately.",
          "Layout stability: reserve space for images, ads, and embeds with fixed dimensions so nothing jumps.",
          "Rendering: pre-render pages as static HTML where possible and serve them from a CDN close to your visitors.",
          "JavaScript: ship less of it. Heavy sliders and animation libraries rarely earn their weight on a phone.",
        ],
      },
      {
        heading: "How We Approach Performance",
        paragraphs: [
          "We build marketing sites with Next.js using static rendering by default and treat mobile performance as part of the scope, not an afterthought. Sawari, our own 3D driving simulator, runs in phone browsers, so testing on everyday Android devices is a habit for us rather than a final checkbox.",
        ],
      },
    ],
    faqs: [
      {
        q: "Where can I check my website's Core Web Vitals?",
        a: "Google Search Console has a Core Web Vitals report based on real-user data, and PageSpeed Insights shows both field data (when available) and a lab test for any URL.",
      },
      {
        q: "Do Core Web Vitals directly decide my Google ranking?",
        a: "They are one of many signals. Relevant, helpful content matters most, but a fast, stable page helps both rankings and the chance that visitors stay and contact you.",
      },
      {
        q: "Can an existing slow website be fixed without a full rebuild?",
        a: "Often yes. Compressing images, trimming third-party scripts, and fixing fonts and layout shifts can bring large improvements. A rebuild makes sense when the platform itself is the bottleneck.",
      },
    ],
    relatedServices: ["ai-website-dev"],
    tags: ["Core Web Vitals", "Website Speed", "Mobile Performance", "India", "Next.js", "SEO"],
  },
  {
    slug: "website-emails-going-to-spam-spf-dkim-dmarc-resend",
    title: "Why Your Website's Emails Land in Spam: SPF, DKIM, and DMARC Explained",
    category: "Automation",
    publishedAt: "2026-12-05",
    readTime: "6 min read",
    author: "AIRACODE Engineering Team",
    summary:
      "Contact-form notifications, order confirmations, and password resets are useless if they end up in spam. A practical guide to sending transactional email properly with a service such as Resend and the three DNS records that prove your emails are genuine.",
    keyTakeaways: [
      "Transactional emails (receipts, resets, form notifications) should go through a dedicated email API, not your web server's built-in mail function.",
      "SPF lists who may send for your domain, DKIM cryptographically signs each message, and DMARC tells inboxes what to do when checks fail.",
      "Since February 2024, Gmail and Yahoo require bulk senders to authenticate with SPF, DKIM, and DMARC—good practice for every business domain.",
      "Send from a subdomain such as mail.yourdomain.com to protect your main domain's reputation, and keep marketing and transactional mail separate.",
    ],
    sections: [
      {
        heading: "Why Website Emails Go Missing",
        paragraphs: [
          "A common story: a website's contact form 'works', but enquiries quietly land in spam or never arrive. Often the site sends mail directly from its server, claiming to be from your domain without any proof. Inbox providers have become strict about that kind of unauthenticated mail.",
          "The fix is not a trick—it is setting up email the way providers expect: a reputable sending service plus DNS records that prove the email really comes from you.",
        ],
      },
      {
        heading: "SPF, DKIM, and DMARC Without the Jargon",
        paragraphs: [
          "All three are DNS records you add at your domain registrar or DNS host:",
        ],
        bullets: [
          "SPF (Sender Policy Framework): a TXT record listing the servers allowed to send email for your domain.",
          "DKIM (DomainKeys Identified Mail): a public key published in DNS; your sending service signs each message with the matching private key so receivers can verify it was not altered or forged.",
          "DMARC (Domain-based Message Authentication, Reporting and Conformance): a policy telling receivers what to do if SPF or DKIM checks fail—monitor (p=none), send to spam (p=quarantine), or reject—and where to send reports.",
        ],
        callout: {
          title: "Roll out DMARC gradually",
          text: "Start with p=none and reporting enabled, confirm all your legitimate senders (website, invoicing tool, newsletter platform, Google Workspace or Microsoft 365) pass, then tighten the policy. Jumping straight to reject can block your own emails.",
        },
      },
      {
        heading: "Sending Transactional Email With an API Like Resend",
        paragraphs: [
          "Services such as Resend, Postmark, Amazon SES, and SendGrid are built for application email. They give you an API to send from your code and provide the exact SPF and DKIM records to add for your domain. Resend, for example, walks you through verifying a domain by adding its DNS records and shows the status of each one.",
        ],
        bullets: [
          "Verify a sending subdomain and add the provider's SPF and DKIM records.",
          "Use a real From address on your domain and a monitored Reply-To so customers can respond.",
          "Send transactional emails from server-side code only, keeping API keys out of the browser.",
          "Use templates with plain-text alternatives, and keep transactional emails free of heavy marketing content.",
          "Log delivery events (delivered, bounced, complained) via webhooks so failures are visible, and retry safely when the API is temporarily unavailable.",
        ],
      },
      {
        heading: "Testing Before You Launch",
        paragraphs: [
          "Send test messages to Gmail and Outlook accounts and open the message headers: you want to see SPF, DKIM, and DMARC all marked as passing. We include this check in every website and web app launch, alongside testing every form end to end, so the first real enquiry does not disappear.",
        ],
      },
    ],
    faqs: [
      {
        q: "Why do my contact form emails go to spam?",
        a: "Usually because they are sent without proper authentication—no SPF, DKIM, or DMARC—or from a server with poor reputation. Sending through a transactional email service with verified DNS records typically solves it.",
      },
      {
        q: "Do I need DMARC if I only send a few emails?",
        a: "Gmail and Yahoo's strictest rules target bulk senders, but DMARC is cheap to set up and helps protect your domain from being spoofed in phishing emails, so it is worth having for any business.",
      },
      {
        q: "Can I keep using Google Workspace or Microsoft 365 for my team's mailboxes?",
        a: "Yes. Your team mailboxes and your website's transactional sender can coexist—the SPF record lists both, and each service signs mail with its own DKIM key.",
      },
    ],
    relatedServices: ["workflow-automation", "ai-website-dev", "ai-product-dev"],
    tags: ["Transactional Email", "SPF", "DKIM", "DMARC", "Resend", "Email Deliverability"],
  },
];

export const getBlogBySlug = (slug: string) =>
  blogPosts.find((post) => post.slug === slug);
