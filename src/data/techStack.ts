// Tools we work with day to day. Kept short on purpose: these are what we actually use,
// not every tool we have heard of. Family names only, so the list doesn't go out of date.
export interface StackGroup {
  id: string;
  title: string;
  description: string;
  tools: string[];
}

export const techStack: StackGroup[] = [
  {
    id: "frontend",
    title: "Websites & apps",
    description: "Fast pages that work well on phones.",
    tools: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vite"],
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
    tools: ["Node.js", "Python", "PostgreSQL", "Supabase"],
  },
  {
    id: "ai",
    title: "AI",
    description: "Leading models, used where they genuinely help.",
    tools: ["Claude", "OpenAI", "Gemini"],
  },
  {
    id: "hosting",
    title: "Hosting & email",
    description: "Reliable hosting and email delivery, in your own accounts.",
    tools: ["Vercel", "Cloudflare", "GitHub", "Resend"],
  },
];
