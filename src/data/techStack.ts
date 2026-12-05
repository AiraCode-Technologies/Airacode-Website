// Tools we build with, grouped for the "Tools we use" section. Only tools we actually use.
// Logos: Simple Icons, plus a few files in public/logos (see src/components/ToolLogo.tsx).
export interface StackGroup {
  id: string;
  title: string;
  description: string;
  tools: string[];
}

export const techStack: StackGroup[] = [
  {
    id: "ai-build",
    title: "AI-assisted building",
    description: "AI coding agents write the first draft; we review, test and ship it.",
    tools: ["Claude", "Codex", "Cursor", "OpenCode", "v0", "21st.dev", "Gemini"],
  },
  {
    id: "agents",
    title: "Custom AI agents",
    description: "Agents built for your business, on the model that fits the job.",
    tools: ["Claude", "OpenAI", "Gemini", "Hugging Face", "LangChain", "Ollama"],
  },
  {
    id: "frontend",
    title: "Websites & apps",
    description: "Fast pages that work well on phones.",
    tools: ["Next.js", "React", "TypeScript", "JavaScript", "Tailwind CSS", "shadcn/ui", "Vite"],
  },
  {
    id: "3d",
    title: "3D & interactive",
    description: "Real-time 3D in the browser, no download.",
    tools: ["Three.js", "WebGL", "OpenStreetMap"],
  },
  {
    id: "backend",
    title: "Backend & data",
    description: "The engine and data behind your product.",
    tools: ["Node.js", "Python", "PostgreSQL", "Supabase", "MongoDB", "Redis"],
  },
  {
    id: "cloud",
    title: "Cloud & hosting",
    description: "Reliable hosting in your own accounts.",
    tools: ["AWS", "Google Cloud", "Vercel", "Netlify", "Docker", "GitHub"],
  },
  {
    id: "google",
    title: "Google APIs",
    description: "Sign-in with Google and Google services, through Google Cloud.",
    tools: ["Google OAuth", "YouTube API", "Gmail API", "Google Drive API", "Google Sheets API", "Google Maps API"],
  },
  {
    id: "messages",
    title: "Payments & messages",
    description: "Paying, emails and chat: the parts customers touch.",
    tools: ["Stripe", "Razorpay", "Resend", "SMTP email", "WhatsApp", "Telegram"],
  },
  {
    id: "automation",
    title: "Automation & content",
    description: "Connecting the tools you already use.",
    tools: ["n8n", "Zapier", "Make", "Shopify", "WordPress"],
  },
  {
    id: "quality",
    title: "Design, SEO & quality",
    description: "Designed first, found in search, checked throughout.",
    tools: ["Figma", "Google Analytics", "Google Search Console", "Bing Webmaster Tools", "Sentry", "Vitest", "ESLint"],
  },
];
