import type { Metadata } from "next";
import Link from "next/link";
import {
  Bot,
  Code2,
  Cloud,
  Box,
  ShieldCheck,
  UserCheck,
  MessagesSquare,
  ArrowRight,
} from "lucide-react";
import StageHero from "@/components/StageHero";
import ShippingLog from "@/components/ShippingLog";
import CtaPanel from "@/components/CtaPanel";
import { sawariReleaseCount, sawariFirstRelease, formatDate } from "@/data/shippingLog";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CinematicScrollTracker from "@/components/CinematicScrollTracker";
import { BreadcrumbJsonLd, PageJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "About Us: A Small Software Studio",
  description:
    "AIRACODE is a small software studio. We build and run our own products, starting with Sawari, and build websites, web apps and custom AI agents for businesses.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Us: A Small Software Studio | AIRACODE",
    description:
      "A new software studio that builds and runs its own products, starting with Sawari, and builds for businesses.",
    url: "https://www.airacode.online/about",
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
    role: "Custom AI agents",
    focus: "Built for your business",
    desc: "Agents that read your data, use your tools and handle routine work, with a person in charge of anything important.",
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
    icon: Box,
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
          url: "https://www.airacode.online/about",
          mainEntity: { "@id": "https://www.airacode.online/#organization" },
        }}
      />
      <CinematicScrollTracker />
      <Navbar />

      <main className="relative z-10 flex-1 w-full">
        <StageHero
          variant="skyline"
          title="A small studio that ships."
          intro={
            <div className="space-y-4">
              <p>
                AIRACODE is a new software studio. We started by building our own product: Sawari, a free 3D driving
                simulator on real Hyderabad roads, now live and free for anyone to use.
              </p>
              <p>
                We&apos;re now taking on our first client projects: websites, web apps, custom AI agents and 3D experiences,
                built with the same care and handed over completely.
              </p>
            </div>
          }
          meta={<>{sawariReleaseCount} releases of Sawari since {formatDate(sawariFirstRelease)}</>}
        >
          <div className="pt-2">
            <Link href="/contact" className="clay-btn clay-btn-coral px-6 py-3 text-base">
              <span>Work with us</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </StageHero>

        {/* What we bring: a bento where the 3D work leads */}
        <section className="px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 py-14 sm:py-24 w-full">
          <div className="max-w-[1200px] mx-auto">
            <h2 className="text-balance text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.03em] leading-[1.08] text-[#1e2530] dark:text-[#f3f4f6] mb-10 max-w-2xl">The skills behind Sawari, available for your project</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-3 gap-4">
              {team.map((t) => {
                const Icon = t.icon;
                const lead = t.role.startsWith("3D");
                return lead ? (
                  <Link
                    key={t.role}
                    href="/products/sawari"
                    className="md:col-span-2 md:row-span-3 md:order-first relative rounded-[24px] overflow-hidden bg-[#0a0c11] text-white min-h-[320px] p-7 sm:p-10 flex flex-col justify-end isolate group dark:ring-1 dark:ring-white/10"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="https://sawari.airacode.online/img/hero.webp" alt="" className="absolute inset-0 w-full h-full object-cover -z-20 opacity-70 transition-transform duration-700 group-hover:scale-[1.03]" />
                    <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-[#0a0c11] via-[#0a0c11]/60 to-transparent" />
                    <Icon className="w-6 h-6 text-[#ff7a5c] mb-4" />
                    <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight">{t.role}</h3>
                    <p className="mt-2 text-base text-white/70 max-w-md">{t.desc}</p>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#ff9a5a]">
                      See Sawari <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </Link>
                ) : (
                  <div key={t.role} className="clay-card p-6 flex flex-col gap-3">
                    <span className="w-10 h-10 rounded-xl flex items-center justify-center bg-[#cf3d1d]/10 text-[#cf3d1d] dark:text-[#ff7a5c]">
                      <Icon className="w-5 h-5" />
                    </span>
                    <h3 className="text-lg font-semibold text-[#1e2530] dark:text-[#f3f4f6]">{t.role}</h3>
                    <p className="text-sm text-[#4b5563] dark:text-[#9ca3af] leading-relaxed">{t.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Shipping log */}
        <section className="px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 py-14 sm:py-20 w-full">
          <div className="max-w-[1200px] mx-auto">
            <h2 className="text-balance text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.03em] leading-[1.08] text-[#1e2530] dark:text-[#f3f4f6] mb-6">We ship often, in public</h2>
            <ShippingLog />
          </div>
        </section>

        {/* How we work + principles */}
        <section className="px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 py-14 sm:py-24 w-full">
          <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-14">
            <div>
              <h2 className="text-balance text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.03em] leading-[1.08] text-[#1e2530] dark:text-[#f3f4f6] mb-8">How we work</h2>
              <ol className="space-y-6">
                {howWeWork.map((item, i) => (
                  <li key={item.title} className="grid grid-cols-[2.5rem_1fr] gap-3 border-t border-[#1e2530]/10 dark:border-white/10 pt-5">
                    <span className="font-mono text-sm text-[#cf3d1d] dark:text-[#ff7a5c] pt-1">{String(i + 1).padStart(2, "0")}</span>
                    <div>
                      <h3 className="text-lg font-semibold text-[#1e2530] dark:text-[#f3f4f6]">{item.title}</h3>
                      <p className="mt-1 text-sm text-[#4b5563] dark:text-[#9ca3af] leading-relaxed">{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <div>
              <h2 className="text-balance text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.03em] leading-[1.08] text-[#1e2530] dark:text-[#f3f4f6] mb-8">What we believe</h2>
              <ul className="space-y-6">
                {principles.map((p) => {
                  const Icon = p.icon;
                  return (
                    <li key={p.title} className="grid grid-cols-[2.5rem_1fr] gap-3 border-t border-[#1e2530]/10 dark:border-white/10 pt-5">
                      <Icon className="w-5 h-5 text-[#cf3d1d] dark:text-[#ff7a5c] mt-1" />
                      <div>
                        <h3 className="text-lg font-semibold text-[#1e2530] dark:text-[#f3f4f6]">{p.title}</h3>
                        <p className="mt-1 text-sm text-[#4b5563] dark:text-[#9ca3af] leading-relaxed">{p.desc}</p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </section>

        <CtaPanel title="Let's talk" text="Book a free 30-minute call with the people who would build your project." />
      </main>

      <Footer />
    </>
  );
}
