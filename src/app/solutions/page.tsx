import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CinematicScrollTracker from "@/components/CinematicScrollTracker";
import SiteBackground from "@/components/SiteBackground";
import SectionHeader from "@/components/SectionHeader";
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
    url: "https://airacode.online/solutions",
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
    desc: "A 30-minute call about what you want to build, who it's for and what success looks like. If we're not the right fit, we'll tell you, and point you somewhere better if we can.",
  },
  {
    title: "Written plan and fixed quote",
    desc: "Within a few days you get a short plan: what the first version includes, what it leaves out for later, the timeline and one fixed price. Nothing starts until you agree.",
  },
  {
    title: "Build, with a demo every week",
    desc: "We build in small steps and show you a working version every week. You can try it, give feedback and change priorities early, while changes are still cheap.",
  },
  {
    title: "Launch in your accounts",
    desc: "We test on real phones and computers, then launch on your domain and in hosting accounts you own. You get the code, logins and hand-over notes.",
  },
  {
    title: "After launch",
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
      <SiteBackground />
      <Navbar />

      <main className="relative z-10 flex-1 w-full">
        {/* ================= HERO ================= */}
        <section className="pt-12 pb-14 sm:pt-16 sm:pb-16 px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 w-full">
          <div className="max-w-3xl mx-auto text-center space-y-5">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#1e2530] dark:text-[#f3f4f6] leading-[1.08]">
              How we <span className="text-[#cf3d1d] dark:text-[#ff7a5c]">work</span>
            </h1>
            <p className="text-lg text-[#4b5563] dark:text-[#9ca3af] leading-relaxed">
              Simple, predictable and written down. Here&apos;s exactly what happens from the first call to launch.
            </p>
          </div>
        </section>

        {/* ================= STEPS ================= */}
        <section className="pb-14 sm:pb-20 px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 w-full">
          <ol className="max-w-3xl mx-auto space-y-4">
            {steps.map((s, i) => (
              <li key={s.title} className="clay-card p-6 sm:p-7 flex gap-5">
                <span className="w-9 h-9 rounded-full bg-[#cf3d1d]/10 text-[#cf3d1d] dark:text-[#ff7a5c] text-sm font-bold flex items-center justify-center shrink-0">
                  {i + 1}
                </span>
                <div className="space-y-1.5">
                  <h2 className="text-lg font-bold text-[#1e2530] dark:text-[#f3f4f6]">{s.title}</h2>
                  <p className="text-base text-[#4b5563] dark:text-[#9ca3af] leading-relaxed">{s.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* ================= WHAT A QUOTE INCLUDES ================= */}
        <section className="py-14 sm:py-20 px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 border-t border-[#1e2530]/10 dark:border-white/10 w-full">
          <div className="max-w-[1100px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
            <div className="space-y-3">
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1e2530] dark:text-[#f3f4f6]">
                What&apos;s in <span className="text-[#cf3d1d] dark:text-[#ff7a5c]">your quote</span>
              </h2>
              <p className="text-base text-[#4b5563] dark:text-[#9ca3af] leading-relaxed">
                Every project gets a written plan before any work starts, so you know exactly what you&apos;re paying for.
              </p>
            </div>
            <ul className="clay-card p-6 sm:p-8 space-y-3.5">
              {quoteIncludes.map((item) => (
                <li key={item} className="flex gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#059669] shrink-0 mt-0.5" />
                  <span className="text-base text-[#1e2530] dark:text-[#f3f4f6]">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ================= PRINCIPLES ================= */}
        <section className="py-14 sm:py-20 px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 border-t border-[#1e2530]/10 dark:border-white/10 w-full">
          <div className="max-w-[1100px] mx-auto">
            <SectionHeader title="What we" highlightedWord="stand by" subtitle="The few rules every project follows." />
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8">
              {principles.map((p) => (
                <li key={p.title} className="space-y-1.5 border-l-2 border-[#cf3d1d] pl-4">
                  <h3 className="text-base font-bold text-[#1e2530] dark:text-[#f3f4f6]">{p.title}</h3>
                  <p className="text-sm text-[#4b5563] dark:text-[#9ca3af] leading-relaxed">{p.desc}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ================= CTA ================= */}
        <section className="py-14 sm:py-20 px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 w-full">
          <div className="max-w-[1100px] mx-auto rounded-2xl bg-[#1e2530] dark:bg-[#161b22] dark:border dark:border-white/10 px-6 py-12 sm:px-12 text-center space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">Start with a free call</h2>
            <p className="text-base text-white/70 max-w-xl mx-auto">
              Tell us what you&apos;d like to build. We reply within one business day.
            </p>
            <div className="pt-3">
              <Link href="/contact" className="clay-btn clay-btn-coral px-7 py-3 text-base">
                <span>Book a free call</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
