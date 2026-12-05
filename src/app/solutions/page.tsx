import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import StageHero from "@/components/StageHero";
import StackedSteps from "@/components/StackedSteps";
import QuotePreview from "@/components/QuotePreview";
import CtaPanel from "@/components/CtaPanel";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CinematicScrollTracker from "@/components/CinematicScrollTracker";
import { BreadcrumbJsonLd, PageJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "How We Work: Free Call, Fixed Quote, Weekly Demos",
  description:
    "How a project with AIRACODE runs: a free call, a written plan with a fixed quote, weekly demos, and a launch in your own accounts with everything handed over.",
  alternates: {
    canonical: "/solutions",
  },
  openGraph: {
    title: "How We Work | AIRACODE",
    description:
      "A free call, a written plan with a fixed quote, a demo every week, and a launch in your own accounts.",
    url: "https://www.airacode.online/solutions",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "How We Work | AIRACODE",
    description:
      "A free call, a written plan with a fixed quote, a demo every week, and a launch in your own accounts.",
  },
};

const steps = [
  {
    title: "Free call",
    detail: ["30 minutes", "Video or phone", "No obligation"],
    desc: "A 30-minute call about what you want to build, who it's for and what success looks like. If we're not the right fit, we'll tell you, and point you somewhere better if we can.",
  },
  {
    title: "Written plan and fixed quote",
    detail: ["Within a few days", "One fixed price", "Nothing starts until you agree"],
    desc: "Within a few days you get a short plan: what the first version includes, what it leaves out for later, the timeline and one fixed price. Nothing starts until you agree.",
  },
  {
    title: "Build, with a demo every week",
    detail: ["Weekly demo link", "Change priorities early", "Shared chat with the builder"],
    desc: "We build in small steps and show you a working version every week. You can try it, give feedback and change priorities early, while changes are still cheap.",
  },
  {
    title: "Launch in your accounts",
    detail: ["Tested on real devices", "Your domain and hosting", "Code, logins and notes"],
    desc: "We test on real phones and computers, then launch on your domain and in hosting accounts you own. You get the code, logins and hand-over notes.",
  },
  {
    title: "After launch",
    detail: ["Fixes for what we delivered", "Further work by agreement", "No lock-in"],
    desc: "We fix anything that's broken in what we delivered. If you'd like us to keep improving it, we agree that separately; there's no lock-in either way.",
  },
];

const quoteIncludes = [
  "What the first version does, screen by screen",
  "What it deliberately leaves out",
  "The timeline and when you'll see each demo",
  "One fixed price, and how payments are split",
  "Which accounts and services you'll own",
];

const principles = [
  {
    title: "You own everything",
    desc: "Code, domain, hosting and data stay in your name. Any developer can pick the project up after us.",
  },
  {
    title: "Plain language",
    desc: "No jargon in plans, quotes or updates. If something is uncertain, we say so.",
  },
  {
    title: "AI only where it helps",
    desc: "We add AI when it clearly saves time or improves the product, and a person approves anything important.",
  },
  {
    title: "We use what we sell",
    desc: "The tools and process we use for you are the same ones behind our own product, Sawari.",
  },
];

export default function HowWeWorkPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Overview", path: "/" },
          { name: "How we work", path: "/solutions" },
        ]}
      />
      <PageJsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "HowTo",
          name: "How a project with AIRACODE works",
          step: steps.map((s, i) => ({
            "@type": "HowToStep",
            position: i + 1,
            name: s.title,
            text: s.desc,
          })),
        }}
      />
      <CinematicScrollTracker />
      <Navbar />

      <main className="relative z-10 flex-1 w-full">
        <StageHero
          variant="contours"
          title="How a project runs, from first call to launch."
          intro="Simple, predictable and written down. Here's exactly what happens, and what you get at each step."
        />

        <section className="px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 py-14 sm:py-24 w-full">
          <div className="max-w-[1100px] mx-auto">
            <h2 className="text-balance text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.03em] leading-[1.08] text-[#1e2530] dark:text-[#f3f4f6] mb-10 sm:mb-14 max-w-2xl">Five steps, the same on every project</h2>
            <StackedSteps steps={steps} />
          </div>
        </section>

        <section className="px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 py-14 sm:py-24 w-full">
          <div className="max-w-[1100px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-5">
              <h2 className="text-balance text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.03em] leading-[1.08] text-[#1e2530] dark:text-[#f3f4f6]">Everything is agreed in writing first</h2>
              <p className="text-base text-[#4b5563] dark:text-[#9ca3af] leading-relaxed">
                After the first call you get a short plan and one fixed price. It covers:
              </p>
              <ul className="space-y-3">
                {quoteIncludes.map((item) => (
                  <li key={item} className="flex gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#059669] shrink-0 mt-0.5" />
                    <span className="text-base text-[#1e2530] dark:text-[#f3f4f6]">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <QuotePreview />
          </div>
        </section>

        <section className="px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 py-14 sm:py-24 w-full">
          <div className="max-w-[1100px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10">
            <h2 className="lg:col-span-4 text-balance text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.03em] leading-[1.08] text-[#1e2530] dark:text-[#f3f4f6]">What we stand by</h2>
            <ul className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-9">
              {principles.map((p) => (
                <li key={p.title} className="space-y-2 border-t border-[#1e2530]/15 dark:border-white/15 pt-5">
                  <h3 className="text-lg font-semibold text-[#1e2530] dark:text-[#f3f4f6]">{p.title}</h3>
                  <p className="text-sm text-[#4b5563] dark:text-[#9ca3af] leading-relaxed">{p.desc}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <CtaPanel title="Start with a free call" text="Tell us what you'd like to build. We reply within one business day." />
      </main>

      <Footer />
    </>
  );
}
