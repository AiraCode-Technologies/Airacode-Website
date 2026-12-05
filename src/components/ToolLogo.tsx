import {
  siClaude, siCursor, siGithubcopilot, siV0, siGooglegemini, siWindsurf, siNextdotjs, siReact, siTypescript,
  siJavascript, siTailwindcss, siShadcnui, siVite, siGsap, siFramer, siThreedotjs, siWebgl, siBlender,
  siOpenstreetmap, siNodedotjs, siPython, siPostgresql, siSupabase, siFirebase, siPrisma, siDrizzle, siMongodb,
  siRedis, siHuggingface, siLangchain, siOllama, siStripe, siRazorpay, siClerk, siResend, siWhatsapp, siVercel,
  siCloudflare, siNetlify, siGooglecloud, siDocker, siGithub, siN8n, siZapier, siMake, siNotion, siShopify,
  siWordpress, siWebflow, siFigma, siGoogleanalytics, siGooglesearchconsole, siPosthog, siSentry, siVitest,
  siEslint,
} from "simple-icons";

type Icon = { path: string; hex: string };

// Display name -> Simple Icons logo. Logos are trademarks of their owners, shown to say
// which tools we use.
const LOGOS: Record<string, Icon> = {
  Claude: siClaude, Cursor: siCursor, "GitHub Copilot": siGithubcopilot, v0: siV0, Gemini: siGooglegemini,
  Windsurf: siWindsurf, "Next.js": siNextdotjs, React: siReact, TypeScript: siTypescript, JavaScript: siJavascript,
  "Tailwind CSS": siTailwindcss, "shadcn/ui": siShadcnui, Vite: siVite, GSAP: siGsap, Framer: siFramer,
  "Three.js": siThreedotjs, WebGL: siWebgl, Blender: siBlender, OpenStreetMap: siOpenstreetmap,
  "Node.js": siNodedotjs, Python: siPython, PostgreSQL: siPostgresql, Supabase: siSupabase, Firebase: siFirebase,
  Prisma: siPrisma, Drizzle: siDrizzle, MongoDB: siMongodb, Redis: siRedis, "Hugging Face": siHuggingface,
  LangChain: siLangchain, Ollama: siOllama, Stripe: siStripe, Razorpay: siRazorpay, Clerk: siClerk,
  Resend: siResend, WhatsApp: siWhatsapp, Vercel: siVercel, Cloudflare: siCloudflare, Netlify: siNetlify,
  "Google Cloud": siGooglecloud, Docker: siDocker, GitHub: siGithub, n8n: siN8n, Zapier: siZapier, Make: siMake,
  Notion: siNotion, Shopify: siShopify, WordPress: siWordpress, Webflow: siWebflow, Figma: siFigma,
  "Google Analytics": siGoogleanalytics, "Google Search Console": siGooglesearchconsole, PostHog: siPosthog,
  Sentry: siSentry, Vitest: siVitest, ESLint: siEslint,
};

// Dark brand colours (black logos and the like) would vanish on a dark page, so those
// follow the text colour instead.
const isDark = (hex: string) => {
  const n = parseInt(hex, 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  return 0.2126 * r + 0.7152 * g + 0.0722 * b < 70;
};

export default function ToolLogo({ name, className = "w-5 h-5", mono = false }: { name: string; className?: string; mono?: boolean }) {
  const icon = LOGOS[name];
  if (!icon) {
    const initials = name.split(/\s+/).map((w) => w[0]).join("").slice(0, 2).toUpperCase();
    return (
      <span aria-hidden className={`${className} inline-flex items-center justify-center rounded-md bg-current/10 font-mono text-[9px] font-bold`}>
        {initials}
      </span>
    );
  }
  const fill = mono || isDark(icon.hex) ? "currentColor" : `#${icon.hex}`;
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden fill={fill}>
      <path d={icon.path} />
    </svg>
  );
}
