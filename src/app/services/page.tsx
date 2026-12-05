import type { Metadata } from "next";
import Link from "next/link";
import { Globe, Sparkles, Cpu, Bot, ArrowRight, CheckCircle2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CinematicScrollTracker from "@/components/CinematicScrollTracker";
import SiteBackground from "@/components/SiteBackground";
import SectionHeader from "@/components/SectionHeader";
import TechStackGrid from "@/components/TechStackGrid";
import { BreadcrumbJsonLd, PageJsonLd } from "@/components/JsonLd";
import { servicesData } from "@/data/servicesData";

export const metadata: Metadata = {
  title: "Services: Websites, Web Apps, AI & 3D",
  description:
    "Websites for businesses, web apps and MVPs, AI features and automation, and 3D interactive web: what each includes, with a fixed quote after a free call.",
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    title: "Services: Websites, Web Apps, AI & 3D | AIRACODE",
    description:
      "Four things we do well, each with a free call, a fixed quote and code you own.",
    url: "https://airacode.online/services",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Services | AIRACODE",
    description:
      "Websites, web apps and MVPs, AI features and automation, and 3D interactive web.",
  },
};

const iconMap: Record<string, React.ElementType> = { Globe, Sparkles, Cpu, Bot };

export default function ServicesPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Overview", path: "/" },
          { name: "Services", path: "/services" },
        ]}
      />
      <PageJsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "AIRACODE Services",
          itemListElement: servicesData.map((s, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            name: s.title,
            description: s.description,
            url: `https://airacode.online/services#${s.id}`,
          })),
        }}
      />
      <CinematicScrollTracker />
      <SiteBackground />
      <Navbar />

      <main className="relative z-10 flex-1 w-full">
        {/* ================= SECTION 01: HERO ================= */}
        <section className="relative pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24 px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 2xl:px-24 overflow-hidden w-full">
          <div className="w-full max-w-[1800px] mx-auto text-center space-y-5">
            <h1 className="text-5xl sm:text-6xl md:text-6xl lg:text-7xl font-bold text-[#1e2530] dark:text-[#f3f4f6] tracking-tight leading-[1.05]">
              Our{" "}
              <span className="text-[#cf3d1d] dark:text-[#ff7a5c]">
                services
              </span>
            </h1>

            <p className="text-base sm:text-xl text-[#4b5563] dark:text-[#9ca3af] max-w-2xl mx-auto font-medium">
              Four things we do well. Each starts with a free call and a fixed quote, and you own everything we build.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
              {servicesData.map((s) => (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  className="px-3.5 py-1.5 rounded-full bg-white dark:bg-[#151a24] border border-transparent dark:border-white/10 shadow-sm hover:shadow-md text-xs font-bold text-[#4b5563] dark:text-[#9ca3af] hover:text-[#cf3d1d] dark:hover:text-[#cf3d1d] transition-all"
                >
                  {s.shortTitle}
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* ================= SECTION 02: SERVICES ================= */}
        <section className="relative py-14 sm:py-20 px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 2xl:px-24 border-t border-[#ede9e0] dark:border-white/10 w-full">
          <div className="w-full max-w-[1800px] mx-auto space-y-10 sm:space-y-12">
            <SectionHeader
              title="What you"
              highlightedWord="get"
              subtitle="What each service includes, and who it's a good fit for."
            />

            <div className="space-y-8 sm:space-y-10">
              {servicesData.map((service) => {
                const Icon = iconMap[service.iconName] || Bot;
                
                return (
                  <div
                    key={service.id}
                    id={service.id}
                    className="scroll-mt-28 clay-card p-6 sm:p-10 relative overflow-hidden"
                  >
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
                      {/* Left: Summary & Metrics */}
                      <div className="lg:col-span-5 space-y-4">
                        <div className="flex items-center gap-3">
                          <span className="w-12 h-12 rounded-xl flex items-center justify-center bg-[#cf3d1d]/10 text-[#cf3d1d] dark:text-[#ff7a5c] shrink-0">
                            <Icon className="w-6 h-6" />
                          </span>
                          <div>
                            <span className="text-[10px] font-mono uppercase tracking-widest text-[#6b7280] dark:text-[#9ca3af] block font-bold">
                              {service.badge}
                            </span>
                            <h2 className="text-xl sm:text-2xl font-bold text-[#1e2530] dark:text-[#f3f4f6] leading-snug">
                              {service.title}
                            </h2>
                          </div>
                        </div>

                        <p className="text-xs sm:text-sm text-[#4b5563] dark:text-[#9ca3af] leading-relaxed font-medium">
                          {service.description}
                        </p>

                        {/* Metrics Grid */}
                        <div className="grid grid-cols-3 gap-2 pt-1">
                          {service.metrics.map((m) => (
                            <div key={m.label} className="p-2 rounded-xl bg-[#f6f3ee] dark:bg-[#1a2130] text-center">
                              <span className="text-[10px] text-[#6b7280] dark:text-[#9ca3af] font-bold block truncate">{m.label}</span>
                              <span className="text-sm font-mono font-bold text-[#1e2530] dark:text-[#f3f4f6]">{m.value}</span>
                            </div>
                          ))}
                        </div>

                        {/* Tech Stack Pills */}
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {service.techStack.slice(0, 5).map((tech) => (
                            <span
                              key={tech}
                              className="px-2.5 py-1 rounded-lg bg-white dark:bg-[#151a24] border border-transparent dark:border-white/10 shadow-sm text-[11px] font-mono font-bold text-[#1e2530] dark:text-[#f3f4f6]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Right: Deliverables & CTA */}
                      <div className="lg:col-span-7 space-y-4 lg:pl-8 lg:border-l lg:border-[#ede9e0] dark:lg:border-white/10">
                        <span className="text-xs font-mono uppercase tracking-wider text-[#1e2530] dark:text-[#f3f4f6] font-bold flex items-center gap-1.5">
                          <CheckCircle2 className="w-4 h-4 text-[#059669]" />
                          What you get
                        </span>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm text-[#4b5563] dark:text-[#cbd5e1] font-medium">
                          {service.deliverables.map((item) => (
                            <div key={item} className="p-2.5 rounded-xl bg-white/70 dark:bg-[#151a24]/70 border border-[#ede9e0] dark:border-white/10 flex items-center gap-2">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#cf3d1d] shrink-0" />
                              <span>{item}</span>
                            </div>
                          ))}
                        </div>

                        <div className="flex flex-wrap items-center gap-1.5 pt-1 text-xs">
                          <span className="font-semibold text-[#6b7280] dark:text-[#9ca3af] mr-1">Good for:</span>
                          {service.useCases.map((u) => (
                            <span key={u} className="px-2.5 py-1 rounded-full bg-[#f6f3ee] dark:bg-white/5 text-[#1e2530] dark:text-[#f3f4f6] font-medium">
                              {u}
                            </span>
                          ))}
                        </div>

                        <div className="pt-2 flex justify-end">
                          <Link
                            href={`/contact?service=${service.id}`}
                            className="clay-btn clay-btn-coral px-6 py-2.5 text-xs font-bold"
                          >
                            <span>Get a quote</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================= SECTION 03: TECH STACK ================= */}
        <section id="stack" className="relative py-14 sm:py-20 px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 2xl:px-24 border-t border-[#ede9e0] dark:border-white/10 scroll-mt-24 w-full">
          <div className="w-full max-w-[1800px] mx-auto space-y-10">
            <SectionHeader
              title="Tools we"
              highlightedWord="use"
              subtitle="A short list of proven tools we use every day, including on our own products."
            />
            <TechStackGrid />
          </div>
        </section>

        {/* ================= SECTION 04: HOW WE WORK ================= */}
        <section className="relative py-14 sm:py-20 px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 2xl:px-24 border-t border-[#ede9e0] dark:border-white/10 w-full">
          <div className="w-full max-w-[1800px] mx-auto space-y-10">
            <SectionHeader
              title="How we"
              highlightedWord="work"
              subtitle="Four simple steps from first call to launch, and beyond."
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {[
                {
                  step: "01",
                  title: "Free call",
                  desc: "A 30-minute chat about what you need. Afterwards you get a short written plan and a fixed quote.",
                },
                {
                  step: "02",
                  title: "First version",
                  desc: "We build in small steps and show you a working demo every week, so there are no surprises.",
                },
                {
                  step: "03",
                  title: "Launch",
                  desc: "We test on real phones and computers, launch in your own accounts and hand over everything.",
                },
                {
                  step: "04",
                  title: "Support",
                  desc: "We fix anything that breaks and can keep improving it with you, if you want us to.",
                },
              ].map((phase) => (
                <div key={phase.step} className="clay-card p-6 space-y-2">
                  <span className="text-2xl font-bold text-[#cf3d1d]">
                    {phase.step}
                  </span>
                  <h4 className="text-base font-bold text-[#1e2530] dark:text-[#f3f4f6]">{phase.title}</h4>
                  <p className="text-sm text-[#4b5563] dark:text-[#9ca3af] leading-relaxed">{phase.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}
