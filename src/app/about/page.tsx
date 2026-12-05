import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  Bot,
  Code2,
  Cloud,
  Workflow,
  ShieldCheck,
  UserCheck,
  CalendarClock,
  MessagesSquare,
  ArrowRight,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CinematicScrollTracker from "@/components/CinematicScrollTracker";
import SiteBackground from "@/components/SiteBackground";
import SectionHeader from "@/components/SectionHeader";
import { BreadcrumbJsonLd, PageJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "About Us: A Small Software Studio",
  description:
    "AIRACODE is a small software studio. We build and run our own products, starting with Sawari, and build websites, web apps and AI features for businesses.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Us: A Small Software Studio | AIRACODE",
    description:
      "A new software studio that builds and runs its own products, starting with Sawari, and builds for businesses.",
    url: "https://airacode.online/about",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "About Us | AIRACODE",
    description:
      "A new software studio that builds and runs its own products, starting with Sawari, and builds for businesses.",
  },
};

const team = [
  {
    role: "AI features",
    focus: "Used where they help",
    desc: "Choosing the right model, connecting it to your content, and keeping a person in charge of anything important.",
    icon: Bot,
  },
  {
    role: "Websites & apps",
    focus: "Fast on any phone",
    desc: "What your customers and team actually use: fast websites, web apps and dashboards.",
    icon: Code2,
  },
  {
    role: "Hosting & email",
    focus: "In your own accounts",
    desc: "Reliable, affordable hosting and email delivery, set up in accounts you own.",
    icon: Cloud,
  },
  {
    role: "3D & interactive",
    focus: "Real-time, in the browser",
    desc: "3D scenes and simulators that run smoothly on phones, like our driving simulator Sawari.",
    icon: Workflow,
  },
];

const howWeWork = [
  {
    title: "A written plan first",
    desc: "A short plan and a fixed quote before any work starts, so everyone agrees on what's being built.",
  },
  {
    title: "You talk to the builders",
    desc: "No account managers in between. You get a shared chat with the engineers doing the work.",
  },
  {
    title: "A demo every week",
    desc: "You see working software every week and can change direction early, not at the end.",
  },
  {
    title: "Small first versions",
    desc: "We aim for a useful first version quickly, then improve it with real feedback.",
  },
];

const principles = [
  {
    title: "You own everything",
    desc: "All code, designs and documents are yours from day one.",
    icon: Code2,
  },
  {
    title: "Your data stays private",
    desc: "Your data stays in your accounts, and we only use it to build what you asked for.",
    icon: ShieldCheck,
  },
  {
    title: "People stay in charge",
    desc: "Any AI we build asks a person before doing anything important.",
    icon: UserCheck,
  },
  {
    title: "Clear and honest",
    desc: "Fixed prices after a free call, plain-English updates, and no surprises.",
    icon: MessagesSquare,
  },
];

export default function AboutPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Overview", path: "/" },
          { name: "About Us", path: "/about" },
        ]}
      />
      <PageJsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "AboutPage",
          name: "About AIRACODE Technologies",
          url: "https://airacode.online/about",
          mainEntity: { "@id": "https://airacode.online/#organization" },
        }}
      />
      <CinematicScrollTracker />
      <SiteBackground />
      <Navbar />

      <main className="relative z-10 flex-1 w-full">
        {/* ================= SECTION 01: HERO ================= */}
        <section className="relative pt-8 pb-16 sm:pt-12 sm:pb-20 lg:pt-16 px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 2xl:px-24 w-full">
          <div className="w-full max-w-[1400px] mx-auto text-center space-y-6 sm:space-y-8">
            <div className="relative mx-auto w-24 h-24 sm:w-28 sm:h-28">
              <Image
                src="/logo.png"
                alt="AIRACODE logo"
                width={256}
                height={256}
                className="w-full h-full object-contain"
                priority
              />
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#1e2530] dark:text-[#f3f4f6] tracking-tight leading-[1.08]">
              A small studio{" "}
              <span className="text-[#cf3d1d] dark:text-[#ff7a5c]">that ships.</span>
            </h1>

            <div className="text-lg text-[#4b5563] dark:text-[#9ca3af] max-w-2xl mx-auto leading-relaxed space-y-4">
              <p>
                AIRACODE is a new software studio. We started by building our own product: Sawari, a free 3D driving
                simulator on real Hyderabad roads, now live and free for anyone to use.
              </p>
              <p>
                We&apos;re now taking on our first client projects: websites, web apps, AI features and 3D experiences,
                built with the same care and handed over completely.
              </p>
            </div>

            <div className="pt-2 flex justify-center">
              <Link href="/contact" className="clay-btn clay-btn-coral px-8 py-3.5 text-base font-bold tracking-wide">
                <span>Work with us</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* ================= SECTION 02: THE TEAM ================= */}
        <section className="relative py-14 sm:py-20 px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 2xl:px-24 border-t border-[#ede9e0] dark:border-white/10 w-full">
          <div className="w-full max-w-[1400px] mx-auto space-y-10">
            <SectionHeader
              title="What we"
              highlightedWord="bring"
              subtitle="The skills behind Sawari, available for your project."
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
              {team.map((member) => {
                const Icon = member.icon;
                return (
                  <div key={member.role} className="clay-card p-6 sm:p-7 space-y-3">
                    <div className="w-11 h-11 rounded-xl flex items-center justify-center bg-[#cf3d1d]/10 text-[#cf3d1d] dark:text-[#ff7a5c]">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-[#1e2530] dark:text-[#f3f4f6]">{member.role}</h3>
                      <span className="text-xs font-semibold text-[#cf3d1d]">{member.focus}</span>
                    </div>
                    <p className="text-sm text-[#4b5563] dark:text-[#9ca3af] leading-relaxed">{member.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================= SECTION 03: HOW WE WORK TOGETHER ================= */}
        <section className="relative py-14 sm:py-20 px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 2xl:px-24 border-t border-[#ede9e0] dark:border-white/10 w-full">
          <div className="w-full max-w-[1400px] mx-auto space-y-10">
            <SectionHeader
              title="How we"
              highlightedWord="work"
              subtitle="A short path from idea to launch."
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {howWeWork.map((item, i) => (
                <div key={item.title} className="clay-card p-6 space-y-2">
                  <span className="text-2xl font-bold text-[#cf3d1d]">0{i + 1}</span>
                  <h3 className="text-base font-bold text-[#1e2530] dark:text-[#f3f4f6]">{item.title}</h3>
                  <p className="text-sm text-[#4b5563] dark:text-[#9ca3af] leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= SECTION 04: WHAT WE BELIEVE ================= */}
        <section className="relative py-14 sm:py-20 px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 2xl:px-24 border-t border-[#ede9e0] dark:border-white/10 w-full">
          <div className="w-full max-w-[1400px] mx-auto space-y-10">
            <SectionHeader title="What we" highlightedWord="believe" />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
              {principles.map((p) => {
                const Icon = p.icon;
                return (
                  <div key={p.title} className="clay-card p-6 sm:p-8 flex gap-4">
                    <div className="w-11 h-11 rounded-2xl bg-[#cf3d1d]/10 text-[#cf3d1d] flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="space-y-1">
                      <h3 className="text-lg font-bold text-[#1e2530] dark:text-[#f3f4f6]">{p.title}</h3>
                      <p className="text-sm text-[#4b5563] dark:text-[#9ca3af] leading-relaxed">{p.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================= SECTION 05: CTA ================= */}
        <section className="relative py-14 sm:py-20 px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 2xl:px-24 border-t border-[#ede9e0] dark:border-white/10 w-full">
          <div className="clay-card p-8 sm:p-12 text-center space-y-4 max-w-3xl mx-auto">
            <CalendarClock className="w-8 h-8 text-[#cf3d1d] mx-auto" />
            <h2 className="text-3xl sm:text-5xl font-bold text-[#1e2530] dark:text-[#f3f4f6]">
              Let&apos;s{" "}
              <span className="text-[#cf3d1d] dark:text-[#ff7a5c]">
                talk
              </span>
            </h2>
            <p className="text-sm sm:text-base text-[#4b5563] dark:text-[#9ca3af] max-w-lg mx-auto font-medium">
              Book a free 30-minute call with the people who would build your project.
            </p>
            <div className="pt-2">
              <Link href="/contact" className="clay-btn clay-btn-coral px-8 py-3.5 text-base font-bold">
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
