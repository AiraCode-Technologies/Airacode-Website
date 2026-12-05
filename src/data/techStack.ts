// Tools we build with, grouped for the "Tools we use" section. Logos come from
// Simple Icons (see src/components/ToolLogo.tsx); a tool without one shows its initials.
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
    tools: ["Claude", "Cursor", "GitHub Copilot", "v0", "Gemini", "Windsurf"],
  },
  {
    id: "frontend",
    title: "Websites & apps",
    description: "Fast pages that work well on phones.",
    tools: ["Next.js", "React", "TypeScript", "JavaScript", "Tailwind CSS", "shadcn/ui", "Vite", "GSAP", "Framer"],
  },
  {
    id: "3d",
    title: "3D & interactive",
    description: "Real-time 3D in the browser, no download.",
    tools: ["Three.js", "WebGL", "Blender", "OpenStreetMap"],
  },
  {
    id: "backend",
    title: "Backend & data",
    description: "The engine and data behind your product.",
    tools: ["Node.js", "Python", "PostgreSQL", "Supabase", "Firebase", "Prisma", "Drizzle", "MongoDB", "Redis"],
  },
  {
    id: "ai",
    title: "AI in your product",
    description: "Leading models, used where they genuinely help.",
    tools: ["Claude", "OpenAI", "Gemini", "Hugging Face", "LangChain", "Ollama"],
  },
  {
    id: "commerce",
    title: "Payments, sign-in & messages",
    description: "The parts customers touch: paying, logging in, getting emails.",
    tools: ["Stripe", "Razorpay", "Clerk", "Resend", "WhatsApp"],
  },
  {
    id: "hosting",
    title: "Hosting & delivery",
    description: "Reliable hosting in your own accounts.",
    tools: ["Vercel", "Cloudflare", "Netlify", "Google Cloud", "Docker", "GitHub"],
  },
  {
    id: "automation",
    title: "Automation & content",
    description: "Connecting the tools you already use.",
    tools: ["n8n", "Zapier", "Make", "Notion", "Shopify", "WordPress", "Webflow"],
  },
  {
    id: "quality",
    title: "Design, analytics & quality",
    description: "Designed first, measured after, checked throughout.",
    tools: ["Figma", "Google Analytics", "Google Search Console", "PostHog", "Sentry", "Vitest", "ESLint"],
  },
];
