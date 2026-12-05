import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, MessageSquare, FileText, Hammer, Rocket } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CinematicScrollTracker from "@/components/CinematicScrollTracker";
import SiteBackground from "@/components/SiteBackground";
import SectionHeader from "@/components/SectionHeader";
import ServicesGrid from "@/components/ServicesGrid";
import { products } from "@/data/products";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

const sawari = products[0];

const steps = [
  { icon: MessageSquare, title: "Free call", desc: "30 minutes to understand what you need and whether we're the right fit." },
  { icon: FileText, title: "Plan & fixed quote", desc: "A short written plan: what we'll build, what we won't, the price and the timeline." },
  { icon: Hammer, title: "Build in small steps", desc: "A working demo every week, so you see progress and can change course early." },
  { icon: Rocket, title: "Launch & hand over", desc: "Launched in your own accounts, with the code and notes handed over to you." },
];

const reasons = [
  { title: "You talk to the people building it", desc: "No account managers in between. The person on your call is the person writing the code." },
  { title: "We build and run our own products", desc: "Sawari is live and used every day. We know what it takes to ship and keep something running." },
  { title: "Honest about what's possible", desc: "If AI, a 3D scene or a new app isn't the right answer for you, we'll say so before you spend anything." },
  { title: "No lock-in", desc: "You own the code, the domain and the hosting accounts. Any developer can pick it up after us." },
];

export default function HomePage() {
  return (
    <>
      <CinematicScrollTracker />
      <SiteBackground />
      <Navbar />

      <main className="relative z-10 flex-1 w-full">
        {/* ================= HERO ================= */}
        <section className="px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 pt-12 pb-16 sm:pt-16 sm:pb-20 w-full">
          <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
            <div className="space-y-6">
              <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#4b5563] dark:text-[#9ca3af]">
                <span className="w-2 h-2 rounded-full bg-[#059669]" />
                A small software studio
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#1e2530] dark:text-[#f3f4f6] leading-[1.08]">
                Websites, web apps and AI,{" "}
                <span className="text-[#cf3d1d] dark:text-[#ff7a5c]">built with care.</span>
              </h1>
              <p className="text-lg text-[#4b5563] dark:text-[#9ca3af] leading-relaxed max-w-xl">
                We build our own products and we build for businesses. Our first product, Sawari, is a free 3D
                driving simulator on real Hyderabad roads. We bring the same care to your website, app or AI feature.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <Link href="/contact" className="clay-btn clay-btn-coral px-6 py-3 text-base">
                  <span>Book a free call</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href={`/products/${sawari.slug}`} className="clay-btn clay-btn-white px-6 py-3 text-base">
                  <span>See what we&apos;ve built</span>
                </Link>
              </div>
            </div>

            <a href={sawari.liveUrl} target="_blank" rel="noopener" className="clay-card overflow-hidden block group">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={sawari.image} alt={sawari.imageAlt} width={1600} height={900} className="w-full h-auto aspect-video object-cover" />
              <div className="px-5 py-4 flex items-center justify-between gap-3 border-t border-[#1e2530]/10 dark:border-white/10">
                <div>
                  <span className="block text-xs font-semibold text-[#6b7280] dark:text-[#9ca3af]">Our first product · Live</span>
                  <span className="block text-base font-bold text-[#1e2530] dark:text-[#f3f4f6]">{sawari.name}</span>
                </div>
                <span className="inline-flex items-center gap-1 text-sm font-semibold text-[#cf3d1d] dark:text-[#ff7a5c] shrink-0">
                  Try it <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </span>
              </div>
            </a>
          </div>
        </section>

        {/* ================= PROMISES ================= */}
        <section className="px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 pb-16 w-full">
          <dl className="max-w-[1200px] mx-auto grid grid-cols-2 md:grid-cols-4 border-y border-[#1e2530]/10 dark:border-white/10">
            {[
              ["Pricing", "Fixed quote, agreed up front"],
              ["Ownership", "You own all the code"],
              ["Progress", "A working demo every week"],
              ["Replies", "Within one business day"],
            ].map(([k, v], i) => (
              <div
                key={k}
                className={`py-5 px-4 ${i % 2 ? "border-l" : ""} ${i === 2 ? "md:border-l" : ""} ${i > 1 ? "border-t md:border-t-0" : ""} border-[#1e2530]/10 dark:border-white/10`}
              >
                <dt className="text-xs font-semibold uppercase tracking-wider text-[#6b7280] dark:text-[#9ca3af]">{k}</dt>
                <dd className="mt-1 text-sm sm:text-base font-semibold text-[#1e2530] dark:text-[#f3f4f6]">{v}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* ================= SERVICES ================= */}
        <section className="px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 py-14 sm:py-20 w-full">
          <div className="max-w-[1200px] mx-auto">
            <SectionHeader
              title="What we"
              highlightedWord="do"
              subtitle="Four things we do well, each with a fixed quote and code you own."
            />
            <ServicesGrid />
          </div>
        </section>

        {/* ================= OUR PRODUCT ================= */}
        <section className="px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 py-14 sm:py-20 border-t border-[#1e2530]/10 dark:border-white/10 w-full">
          <div className="max-w-[1200px] mx-auto space-y-10">
            <SectionHeader
              title="Our"
              highlightedWord="products"
              subtitle="We build and run our own software. It's the best proof of how we work."
            />
            {products.map((p) => (
              <article key={p.id} className="clay-card overflow-hidden grid grid-cols-1 lg:grid-cols-2">
                <Link href={`/products/${p.slug}`} className="block bg-[#1e2530]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.image} alt={p.imageAlt} width={1600} height={900} loading="lazy" className="w-full h-full object-cover aspect-video lg:aspect-auto" />
                </Link>
                <div className="p-6 sm:p-8 flex flex-col gap-3">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                    <span className="text-[#cf3d1d] dark:text-[#ff7a5c] px-2.5 py-1 rounded-full bg-[#cf3d1d]/10">{p.category}</span>
                    <span className="text-[#059669] px-2.5 py-1 rounded-full bg-[#059669]/10">Live</span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-bold text-[#1e2530] dark:text-[#f3f4f6] leading-snug">{p.name}</h3>
                  <p className="text-base text-[#4b5563] dark:text-[#9ca3af] leading-relaxed">{p.summary}</p>
                  <ul className="grid grid-cols-3 gap-2.5 pt-1">
                    {p.facts.map((f) => (
                      <li key={f.label} className="p-3 rounded-xl bg-[#1e2530]/[0.04] dark:bg-white/5 text-center">
                        <span className="block text-xl font-bold text-[#1e2530] dark:text-[#f3f4f6]">{f.value}</span>
                        <span className="block text-xs text-[#6b7280] dark:text-[#9ca3af]">{f.label}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-col sm:flex-row gap-3 pt-2 mt-auto">
                    <a href={p.liveUrl} target="_blank" rel="noopener" className="clay-btn clay-btn-coral px-5 py-2.5 text-sm">
                      <span>{p.liveLabel}</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                    <Link href={`/products/${p.slug}`} className="clay-btn clay-btn-white px-5 py-2.5 text-sm">
                      <span>How we built it</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
            <p className="text-center text-sm text-[#6b7280] dark:text-[#9ca3af]">More products are on the way.</p>
          </div>
        </section>

        {/* ================= HOW WE WORK ================= */}
        <section className="px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 py-14 sm:py-20 border-t border-[#1e2530]/10 dark:border-white/10 w-full">
          <div className="max-w-[1200px] mx-auto">
            <SectionHeader
              title="How we"
              highlightedWord="work"
              subtitle="Simple, predictable and in writing. No surprises on scope or price."
            />
            <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {steps.map((s, i) => (
                <li key={s.title} className="clay-card p-6 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="w-10 h-10 rounded-xl flex items-center justify-center bg-[#cf3d1d]/10 text-[#cf3d1d] dark:text-[#ff7a5c]">
                      <s.icon className="w-5 h-5" />
                    </span>
                    <span className="text-sm font-semibold text-[#9ca3af]">Step {i + 1}</span>
                  </div>
                  <h3 className="text-lg font-bold text-[#1e2530] dark:text-[#f3f4f6]">{s.title}</h3>
                  <p className="text-sm text-[#4b5563] dark:text-[#9ca3af] leading-relaxed">{s.desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ================= WHY A SMALL STUDIO ================= */}
        <section className="px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 py-14 sm:py-20 border-t border-[#1e2530]/10 dark:border-white/10 w-full">
          <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-3 gap-10">
            <div className="space-y-3">
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1e2530] dark:text-[#f3f4f6]">
                Why work with a <span className="text-[#cf3d1d] dark:text-[#ff7a5c]">small studio</span>
              </h2>
              <p className="text-base text-[#4b5563] dark:text-[#9ca3af] leading-relaxed">
                We&apos;re new, and we&apos;re upfront about it. Here&apos;s what you get in return.
              </p>
            </div>
            <ul className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-7">
              {reasons.map((r) => (
                <li key={r.title} className="space-y-1.5 border-l-2 border-[#cf3d1d] pl-4">
                  <h3 className="text-base font-bold text-[#1e2530] dark:text-[#f3f4f6]">{r.title}</h3>
                  <p className="text-sm text-[#4b5563] dark:text-[#9ca3af] leading-relaxed">{r.desc}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ================= CTA ================= */}
        <section className="px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 py-14 sm:py-20 w-full">
          <div className="max-w-[1200px] mx-auto rounded-2xl bg-[#1e2530] dark:bg-[#161b22] dark:border dark:border-white/10 px-6 py-12 sm:px-12 sm:py-16 text-center space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">Have something in mind?</h2>
            <p className="text-base text-white/70 max-w-xl mx-auto">
              Tell us what you&apos;d like to build. We reply within one business day, and the first call is free.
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
