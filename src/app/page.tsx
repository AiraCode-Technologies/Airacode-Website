import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Globe, Sparkles, Bot, Cpu } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CinematicScrollTracker from "@/components/CinematicScrollTracker";
import HeroScene from "@/components/HeroScene";
import ToolLogo from "@/components/ToolLogo";
import ScrollTimeline from "@/components/ScrollTimeline";
import { PageJsonLd } from "@/components/JsonLd";
import { products } from "@/data/products";
import { servicesData } from "@/data/servicesData";
import { blogPosts } from "@/data/blogs";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

const sawari = products[0];
const icons: Record<string, React.ElementType> = { Globe, Sparkles, Bot, Cpu };

const marquee = [
  "Claude", "Codex", "Cursor", "Next.js", "React", "TypeScript", "Three.js", "Tailwind CSS", "Node.js", "PostgreSQL",
  "Supabase", "AWS", "Vercel", "Stripe", "Razorpay", "Resend", "Telegram", "Figma", "GitHub", "Vite",
];

const steps = [
  { title: "Free call", desc: "30 minutes to understand what you need, and whether we're the right fit. If we're not, we'll say so." },
  { title: "Plan & fixed quote", desc: "A short written plan: what we'll build, what we won't, the timeline and one fixed price." },
  { title: "Build in small steps", desc: "A working demo every week, so you see real progress and can change course early." },
  { title: "Launch & hand over", desc: "Launched in your own accounts, with the code, logins and notes handed over to you." },
];

const reasons = [
  { k: "Direct", title: "You talk to the people building it", desc: "No account managers in between. The person on your call writes the code." },
  { k: "Proven", title: "We build and run our own products", desc: "Sawari is live and used every day. We know what it takes to ship and keep it running." },
  { k: "Honest", title: "Straight answers", desc: "If AI, 3D or a new app isn't the right answer for you, we'll tell you before you spend anything." },
  { k: "Yours", title: "No lock-in", desc: "You own the code, domain and hosting. Any developer can pick it up after us." },
];

const homeFaqs = [
  {
    q: "How does pricing and scoping work at AIRACODE?",
    a: "Every project starts with a free 30-minute call. Afterwards we send a short written plan stating what we will build, what we won't, the timeline, and one fixed price.",
  },
  {
    q: "Who owns the code, domain, and cloud hosting?",
    a: "You do, 100%. Projects launch in your own accounts with all source code, logins, and hand-over notes delivered to you—never locked into a proprietary platform.",
  },
  {
    q: "How do you keep AI features accurate and safe for business operations?",
    a: "We use AI only where it saves real time, ground answers in your own documents, keep a log of every action, and require a person to approve anything important.",
  },
  {
    q: "What live product has AIRACODE built and launched?",
    a: "Sawari · Drive Hyderabad is our free browser-based 3D driving simulator built with Three.js and OpenStreetMap data, featuring five real Hyderabad routes and four vehicle types.",
  },
];

const pad = "px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20";

function Heading({ label, title, children }: { label: string; title: React.ReactNode; children?: React.ReactNode }) {
  return (
    <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10 sm:mb-14">
      <div className="max-w-2xl space-y-4">
        <p className="eyebrow">
          {label}
        </p>
        <h2 className="text-balance text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.03em] leading-[1.08] text-[#1e2530] dark:text-[#f3f4f6]">
          {title}
        </h2>
      </div>
      {children}
    </div>
  );
}

export default function HomePage() {
  const latestBlogs = blogPosts.slice(0, 3);

  return (
    <>
      <PageJsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: homeFaqs.map((faq) => ({
            "@type": "Question",
            name: faq.q,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.a,
            },
          })),
        }}
      />
      <CinematicScrollTracker />
      <Navbar />

      <main className="relative z-10 flex-1 w-full">
        {/* ================= HERO: a live 3D scene ================= */}
        <section className="px-3 sm:px-6 pt-4 w-full">
          <div data-no-reveal className="relative mx-auto max-w-[1400px] min-h-[640px] h-[calc(100svh-6rem)] max-h-[900px] rounded-[28px] overflow-hidden bg-[#0a0c11] dark:ring-1 dark:ring-white/10 text-white isolate">
            <HeroScene className="absolute inset-0 -z-10" />
            <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,rgba(10,12,17,0)_0%,rgba(10,12,17,0.2)_60%,#0a0c11_100%)]" />
            <div aria-hidden className="absolute inset-y-0 left-0 w-full md:w-[65%] -z-10 bg-gradient-to-r from-[#0a0c11]/95 via-[#0a0c11]/80 to-transparent" />
            <div aria-hidden className="glow-blob absolute -top-40 -left-40 w-[520px] h-[520px] rounded-full bg-[#ff5a36]/25 -z-10" />

            <div className="relative h-full flex flex-col justify-between p-6 sm:p-10 lg:p-14">
              <div />
              <div className="max-w-2xl space-y-7">
                <p className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 backdrop-blur px-3 py-1.5 text-xs font-mono tracking-wide text-white/80">
                  <span className="relative flex w-2 h-2">
                    <span className="absolute inset-0 rounded-full bg-[#34d399] animate-ping opacity-60" />
                    <span className="relative w-2 h-2 rounded-full bg-[#34d399]" />
                  </span>
                  Software studio · Taking on new projects
                </p>
                <h1 className="text-[2.6rem] leading-[1.02] sm:text-6xl lg:text-7xl font-semibold tracking-[-0.04em]">
                  Software people
                  <br />
                  <span className="text-glow">actually use.</span>
                </h1>
                <p className="text-base sm:text-lg text-white/70 leading-relaxed max-w-xl">
                  We build websites, web apps, custom AI agents and real-time 3D. Our first product, Sawari, puts real
                  Hyderabad roads in your browser. We bring the same craft to your project.
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <Link href="/contact" className="clay-btn clay-btn-coral px-6 py-3 text-base">
                    <span>Book a free call</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href={`/products/${sawari.slug}`}
                    className="clay-btn px-6 py-3 text-base text-white border-white/20! bg-white/5 hover:bg-white/10 backdrop-blur"
                  >
                    <span>See what we&apos;ve built</span>
                  </Link>
                </div>
              </div>

              <div className="mt-10 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 text-xs font-mono text-white/50">
                <p className="max-w-xs">This city is rendered live in your browser with Three.js. Move your cursor to look around.</p>
                <a
                  href={sawari.liveUrl}
                  target="_blank"
                  rel="noopener"
                  className="group inline-flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 backdrop-blur px-4 py-3 text-white/80 hover:bg-white/10 transition-colors"
                >
                  <span className="text-[#34d399]">● Live</span>
                  <span className="text-white font-sans text-sm font-semibold">{sawari.name}</span>
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ================= MARQUEE ================= */}
        <section className="py-10 sm:py-12 w-full" aria-label="What we work with">
          <div className="marquee overflow-hidden">
            <div className="marquee-track">
              {[...marquee, ...marquee].map((m, i) => (
                <span key={i} className="group flex items-center gap-3 pr-12 text-lg sm:text-xl font-semibold tracking-tight text-[#1e2530]/50 dark:text-white/40 whitespace-nowrap">
                  <ToolLogo name={m} className="w-6 h-6 grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition" />
                  {m}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ================= SERVICES ================= */}
        <section className={`${pad} py-14 sm:py-20 w-full`}>
          <div className="max-w-[1200px] mx-auto">
            <Heading label="What we do" title="Four things we do well, end to end.">
              <Link href="/services" className="clay-btn clay-btn-white px-5 py-2.5 text-sm self-start md:self-auto">
                <span>All services</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Heading>
            <div data-stagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {servicesData.map((s, i) => {
                const Icon = icons[s.iconName] ?? Bot;
                return (
                  <Link key={s.id} href={`/services#${s.id}`} className="clay-card p-6 flex flex-col gap-4 min-h-[300px] group">
                    <div className="flex items-center justify-between">
                      <span className="w-10 h-10 rounded-xl flex items-center justify-center bg-[#cf3d1d]/10 text-[#cf3d1d] dark:text-[#ff7a5c]">
                        <Icon className="w-5 h-5" />
                      </span>
                      <span className="font-mono text-xs text-[#9ca3af]">0{i + 1}</span>
                    </div>
                    <h3 className="text-xl font-semibold tracking-tight text-[#1e2530] dark:text-[#f3f4f6]">{s.title}</h3>
                    <p className="text-sm text-[#4b5563] dark:text-[#9ca3af] leading-relaxed">{s.description}</p>
                    <div className="mt-auto flex flex-wrap gap-1.5">
                      {s.techStack.slice(0, 3).map((t) => (
                        <span key={t} className="font-mono text-[11px] px-2 py-0.5 rounded-md border border-[#1e2530]/10 dark:border-white/10 text-[#6b7280] dark:text-[#9ca3af]">
                          {t}
                        </span>
                      ))}
                    </div>
                    <span className="text-sm font-semibold text-[#cf3d1d] dark:text-[#ff7a5c] inline-flex items-center gap-1">
                      What&apos;s included <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================= PRODUCT ================= */}
        <section className={`${pad} py-14 sm:py-20 w-full`}>
          <div className="max-w-[1200px] mx-auto">
            <Heading label="What we've built" title="Our first product is live today.">
              <Link href="/products" className="clay-btn clay-btn-white px-5 py-2.5 text-sm self-start md:self-auto">
                <span>All products</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Heading>

            <article className="relative rounded-[28px] overflow-hidden bg-[#0a0c11] dark:ring-1 dark:ring-white/10 text-white grid grid-cols-1 lg:grid-cols-5 isolate">
              <div aria-hidden className="glow-blob absolute -bottom-40 -right-20 w-[480px] h-[480px] rounded-full bg-[#ff5a36]/20 -z-10" />
              <Link href={`/products/${sawari.slug}`} className="lg:col-span-3 block overflow-hidden group">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={sawari.image}
                  alt={sawari.imageAlt}
                  width={1600}
                  height={900}
                  loading="lazy"
                  className="w-full h-full object-cover aspect-video lg:aspect-auto transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </Link>
              <div className="lg:col-span-2 p-7 sm:p-10 flex flex-col gap-5">
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                  <span className="text-[#34d399]">● Live</span>
                  <span className="text-white/40">/</span>
                  <span className="text-white/60">{sawari.category}</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight">{sawari.name}</h3>
                <p className="text-base text-white/65 leading-relaxed">{sawari.summary}</p>
                <dl className="grid grid-cols-3 border-y border-white/10 divide-x divide-white/10">
                  {sawari.facts.map((f) => (
                    <div key={f.label} className="py-4 px-3 first:pl-0 flex flex-col-reverse">
                      <dt className="text-xs text-white/50 mt-1">{f.label}</dt>
                      <dd className="text-3xl font-semibold tracking-tight">{f.value}</dd>
                    </div>
                  ))}
                </dl>
                <div className="flex flex-col sm:flex-row gap-3 mt-auto">
                  <a href={sawari.liveUrl} target="_blank" rel="noopener" className="clay-btn clay-btn-coral px-5 py-2.5 text-sm">
                    <span>{sawari.liveLabel}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                  <Link href={`/products/${sawari.slug}`} className="clay-btn px-5 py-2.5 text-sm text-white border-white/20! bg-white/5 hover:bg-white/10">
                    <span>How we built it</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </article>
            <p className="mt-5 text-sm font-mono text-[#6b7280] dark:text-[#9ca3af]">More products are on the way.</p>
          </div>
        </section>

        {/* ================= HOW WE WORK ================= */}
        <section className={`${pad} py-14 sm:py-20 w-full`}>
          <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
            <div className="lg:col-span-5 lg:sticky lg:top-28 self-start space-y-5">
              <p className="eyebrow">How we work</p>
              <h2 className="text-balance text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.03em] leading-[1.08] text-[#1e2530] dark:text-[#f3f4f6]">
                Simple, predictable, in writing.
              </h2>
              <p className="text-base text-[#4b5563] dark:text-[#9ca3af] leading-relaxed max-w-md">
                No surprises on scope or price. You always know what&apos;s being built, what it costs and when you&apos;ll see it.
              </p>
              <Link href="/solutions" className="clay-btn clay-btn-white px-5 py-2.5 text-sm">
                <span>The full process</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="lg:col-span-7">
              <ScrollTimeline steps={steps} />
            </div>
          </div>
        </section>

        {/* ================= WHY US ================= */}
        <section className={`${pad} py-14 sm:py-20 w-full`}>
          <div className="max-w-[1200px] mx-auto">
            <Heading label="Why a small studio" title={<>We&apos;re new, and upfront about it.</>} />
            <div data-stagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {reasons.map((r) => (
                <div key={r.title} className="clay-card p-6 space-y-3">
                  <p className="font-mono text-xs uppercase tracking-widest text-[#9ca3af]">{r.k}</p>
                  <h3 className="text-lg font-semibold tracking-tight text-[#1e2530] dark:text-[#f3f4f6]">{r.title}</h3>
                  <p className="text-sm text-[#4b5563] dark:text-[#9ca3af] leading-relaxed">{r.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= BLOGS ================= */}
        <section className={`${pad} py-14 sm:py-20 w-full`}>
          <div className="max-w-[1200px] mx-auto">
            <Heading label="Practical guides" title="From our engineering blog.">
              <Link href="/blogs" className="clay-btn clay-btn-white px-5 py-2.5 text-sm self-start md:self-auto">
                <span>All {blogPosts.length} guides</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Heading>
            <div data-stagger className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {latestBlogs.map((post) => (
                <article key={post.slug} className="clay-card p-6 flex flex-col gap-3">
                  <div className="flex items-center justify-between text-xs font-mono text-[#9ca3af]">
                    <span className="text-[#cf3d1d] dark:text-[#ff7a5c] font-semibold">{post.category}</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h3 className="text-lg font-semibold tracking-tight text-[#1e2530] dark:text-[#f3f4f6] leading-snug">
                    <Link href={`/blogs/${post.slug}`} className="hover:text-[#cf3d1d] dark:hover:text-[#ff7a5c] transition-colors">
                      {post.title}
                    </Link>
                  </h3>
                  <p className="text-sm text-[#4b5563] dark:text-[#9ca3af] leading-relaxed line-clamp-3">
                    {post.summary}
                  </p>
                  <Link
                    href={`/blogs/${post.slug}`}
                    className="mt-auto pt-2 text-sm font-semibold text-[#cf3d1d] dark:text-[#ff7a5c] inline-flex items-center gap-1"
                  >
                    Read guide <ArrowRight className="w-4 h-4" />
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ================= QUICK ANSWERS (GEO) ================= */}
        <section className={`${pad} py-14 sm:py-20 w-full`}>
          <div className="max-w-[1200px] mx-auto">
            <Heading label="Common questions" title="Straight answers before you book a call." />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {homeFaqs.map((faq) => (
                <div key={faq.q} className="clay-card p-6 space-y-2">
                  <h3 className="text-base sm:text-lg font-semibold tracking-tight text-[#1e2530] dark:text-[#f3f4f6]">
                    {faq.q}
                  </h3>
                  <p className="text-sm text-[#4b5563] dark:text-[#9ca3af] leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= CTA ================= */}
        <section className={`${pad} py-14 sm:py-20 w-full`}>
          <div className="relative max-w-[1200px] mx-auto rounded-[28px] overflow-hidden bg-[#0a0c11] dark:ring-1 dark:ring-white/10 text-white px-6 py-16 sm:px-14 sm:py-24 text-center isolate">
            <div aria-hidden className="absolute inset-0 dark-grid -z-10 [mask-image:radial-gradient(ellipse_at_center,#000_20%,transparent_75%)]" />
            <div aria-hidden className="glow-blob absolute left-1/2 top-full -translate-x-1/2 -translate-y-1/2 w-[640px] h-[420px] rounded-full bg-[#ff5a36]/35 -z-10" />
            <h2 className="text-4xl sm:text-6xl font-semibold tracking-[-0.04em] leading-[1.02]">
              Have an idea? <span className="text-glow">Let&apos;s talk.</span>
            </h2>
            <p className="mt-5 text-base sm:text-lg text-white/65 max-w-xl mx-auto">
              Tell us what you&apos;d like to build. We reply within one business day, and the first call is free.
            </p>
            <div className="mt-9 flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/contact" className="clay-btn clay-btn-coral px-7 py-3 text-base">
                <span>Book a free call</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a href="mailto:contact@airacode.online" className="clay-btn px-7 py-3 text-base text-white border-white/20! bg-white/5 hover:bg-white/10">
                contact@airacode.online
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
