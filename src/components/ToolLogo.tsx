import { Mail } from "lucide-react";
import {
  siClaude, siCursor, siOpencode, siV0, siGooglegemini, siNextdotjs, siReact, siTypescript, siJavascript,
  siTailwindcss, siShadcnui, siVite, siThreedotjs, siWebgl, siOpenstreetmap, siNodedotjs, siPython,
  siPostgresql, siSupabase, siMongodb, siRedis, siHuggingface, siLangchain, siOllama, siStripe, siRazorpay,
  siResend, siWhatsapp, siTelegram, siVercel, siNetlify, siGooglecloud, siDocker, siGithub, siN8n, siZapier,
  siMake, siShopify, siWordpress, siFigma, siGoogleanalytics, siGooglesearchconsole, siSentry, siVitest,
  siEslint, siGoogle, siYoutube, siGmail, siGoogledrive, siGooglesheets, siGooglemaps,
} from "simple-icons";

type Icon = { path: string; hex: string };

// Display name -> Simple Icons logo. Logos are trademarks of their owners, shown to say
// which tools we use.
const LOGOS: Record<string, Icon> = {
  Claude: siClaude, Cursor: siCursor, OpenCode: siOpencode, v0: siV0, Gemini: siGooglegemini,
  "Next.js": siNextdotjs, React: siReact, TypeScript: siTypescript, JavaScript: siJavascript,
  "Tailwind CSS": siTailwindcss, "shadcn/ui": siShadcnui, Vite: siVite, "Three.js": siThreedotjs, WebGL: siWebgl,
  OpenStreetMap: siOpenstreetmap, "Node.js": siNodedotjs, Python: siPython, PostgreSQL: siPostgresql,
  Supabase: siSupabase, MongoDB: siMongodb, Redis: siRedis, "Hugging Face": siHuggingface, LangChain: siLangchain,
  Ollama: siOllama, Stripe: siStripe, Razorpay: siRazorpay, Resend: siResend, WhatsApp: siWhatsapp,
  Telegram: siTelegram, Vercel: siVercel, Netlify: siNetlify, "Google Cloud": siGooglecloud, Docker: siDocker,
  GitHub: siGithub, n8n: siN8n, Zapier: siZapier, Make: siMake, Shopify: siShopify, WordPress: siWordpress,
  Figma: siFigma, "Google Analytics": siGoogleanalytics, "Google Search Console": siGooglesearchconsole,
  Sentry: siSentry, Vitest: siVitest, ESLint: siEslint, "Google OAuth": siGoogle, "YouTube API": siYoutube,
  "Gmail API": siGmail, "Google Drive API": siGoogledrive, "Google Sheets API": siGooglesheets,
  "Google Maps API": siGooglemaps,
};

// Logos not in Simple Icons, served from public/logos (from svgl.app and 21st.dev).
// "dark" is the version drawn for dark backgrounds.
const FILES: Record<string, { light: string; dark?: string }> = {
  AWS: { light: "/logos/aws-light.svg", dark: "/logos/aws-dark.svg" },
  OpenAI: { light: "/logos/openai-light.svg", dark: "/logos/openai-dark.svg" },
  Codex: { light: "/logos/codex-light.svg", dark: "/logos/codex-dark.svg" },
  "Bing Webmaster Tools": { light: "/logos/bing.svg" },
  "21st.dev": { light: "/logos/21st.png" },
};

// Dark brand colours (black logos and the like) would vanish on a dark page, so those
// follow the text colour instead.
const isDark = (hex: string) => {
  const n = parseInt(hex, 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  return Math.max(r, g, b) < 90 || 0.2126 * r + 0.7152 * g + 0.0722 * b < 45;
};

export default function ToolLogo({
  name,
  className = "w-5 h-5",
  mono = false,
  onDark = false,
}: {
  name: string;
  className?: string;
  mono?: boolean;
  /** Always sits on a dark panel, whatever the site theme. */
  onDark?: boolean;
}) {
  const file = FILES[name];
  if (file) {
    /* eslint-disable @next/next/no-img-element */
    if (!file.dark) return <img src={file.light} alt="" className={`${className} object-contain`} />;
    if (onDark) return <img src={file.dark} alt="" className={`${className} object-contain`} />;
    return (
      <>
        <img src={file.light} alt="" className={`${className} object-contain dark:hidden`} />
        <img src={file.dark} alt="" className={`${className} object-contain hidden dark:block`} />
      </>
    );
    /* eslint-enable @next/next/no-img-element */
  }
  const icon = LOGOS[name];
  if (!icon) return <Mail aria-hidden className={className} />;
  const fill = mono || isDark(icon.hex) ? "currentColor" : `#${icon.hex}`;
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden fill={fill}>
      <path d={icon.path} />
    </svg>
  );
}
