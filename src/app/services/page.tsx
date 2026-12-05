import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import StageHero from "@/components/StageHero";
import ServiceExplorer from "@/components/ServiceExplorer";
import CtaPanel from "@/components/CtaPanel";
import { techStack } from "@/data/techStack";
import ToolLogo from "@/components/ToolLogo";
import AiBuildPanel from "@/components/AiBuildPanel";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CinematicScrollTracker from "@/components/CinematicScrollTracker";
import { BreadcrumbJsonLd, PageJsonLd } from "@/components/JsonLd";
import { servicesData } from "@/data/servicesData";

export const metadata: Metadata = {
  title: "Services: Websites, Web Apps, AI & 3D",
  description:
    "Websites for businesses, web apps and MVPs, custom AI agents and automation, and 3D interactive web: what each includes, with a fixed quote after a free call.",
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    title: "Services: Websites, Web Apps, AI & 3D | AIRACODE",
    description:
      "Four things we do well, each with a free call, a fixed quote and code you own.",
    url: "https://www.airacode.online/services",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Services | AIRACODE",
    description:
      "Websites, web apps and MVPs, custom AI agents and automation, and 3D interactive web.",
  },
};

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
            url: `https://www.airacode.online/services#${s.id}`,
          })),
        }}
      />
      <CinematicScrollTracker />
      <Navbar />

      <main className="relative z-10 flex-1 w-full">
        <StageHero
          variant="constellation"
          title="Four things we build, end to end."
          intro="Websites, web apps, custom AI agents and real-time 3D. Each starts with a free call and a fixed quote, and you own everything we make."
        >
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <Link href="/contact" className="clay-btn clay-btn-coral px-6 py-3 text-base">
              <span>Book a free call</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/solutions" className="clay-btn px-6 py-3 text-base text-white border-white/20! bg-white/5 hover:bg-white/10">
              <span>How a project runs</span>
            </Link>
          </div>
        </StageHero>

        <section className="px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 py-14 sm:py-20 w-full">
          <div className="relative max-w-[1200px] mx-auto space-y-10">
            <div>
              <h2 className="text-balance text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-[#1e2530] dark:text-[#f3f4f6] mb-8 sm:mb-10">
                Choose a service to see what&apos;s included
              </h2>
              <ServiceExplorer />
            </div>

            <div className="clay-card p-6 sm:p-8 overflow-x-auto">
              <div className="mb-4">
                <h3 className="text-lg sm:text-xl font-semibold tracking-tight text-[#1e2530] dark:text-[#f3f4f6]">
                  Compare our four services
                </h3>
                <p className="text-sm text-[#4b5563] dark:text-[#9ca3af]">
                  Every project comes with a fixed quote, weekly demos, and full ownership in your own accounts.
                </p>
              </div>
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-[#1e2530]/10 dark:border-white/10 font-mono text-[11px] uppercase tracking-wider text-[#6b7280] dark:text-[#9ca3af]">
                    <th className="py-3 pr-4">Service</th>
                    <th className="py-3 pr-4">Best for</th>
                    <th className="py-3 pr-4">How it runs</th>
                    <th className="py-3">Core stack</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1e2530]/10 dark:divide-white/10">
                  {servicesData.map((s) => (
                    <tr key={s.id}>
                      <td className="py-3 pr-4 font-semibold text-[#1e2530] dark:text-[#f3f4f6]">
                        <Link href={`#${s.id}`} className="hover:text-[#cf3d1d] dark:hover:text-[#ff7a5c] transition-colors">
                          {s.title}
                        </Link>
                      </td>
                      <td className="py-3 pr-4 text-[#4b5563] dark:text-[#9ca3af]">{s.useCases[0]}</td>
                      <td className="py-3 pr-4 font-mono text-xs text-[#059669]">
                        {s.metrics.map((m) => m.value).join(" · ")}
                      </td>
                      <td className="py-3 font-mono text-xs text-[#6b7280] dark:text-[#cbd5e1]">
                        {s.techStack.slice(0, 4).join(", ")}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 pt-14 sm:pt-20 w-full">
          <div className="max-w-[1200px] mx-auto">
            <AiBuildPanel />
          </div>
        </section>

        <section id="stack" className="px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 py-14 sm:py-20 w-full scroll-mt-24">
          <div className="max-w-[1200px] mx-auto">
            <div className="max-w-2xl space-y-3 mb-10">
              <h2 className="text-balance text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-[#1e2530] dark:text-[#f3f4f6]">Tools we use</h2>
              <p className="text-base text-[#4b5563] dark:text-[#9ca3af] leading-relaxed">
                Proven tools we use every day, including on our own products. We pick what fits your project and
                budget, and set it up in accounts you own.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {techStack.map((g) => (
                <div key={g.id} className="clay-card p-6 flex flex-col gap-4">
                  <div>
                    <h3 className="text-base font-semibold text-[#1e2530] dark:text-[#f3f4f6]">{g.title}</h3>
                    <p className="text-sm text-[#6b7280] dark:text-[#9ca3af] mt-0.5">{g.description}</p>
                  </div>
                  <ul className="grid grid-cols-2 gap-2">
                    {g.tools.map((t) => (
                      <li
                        key={t}
                        className="group flex items-center gap-2.5 rounded-xl border border-[#1e2530]/10 dark:border-white/10 px-3 py-2.5 text-sm text-[#1e2530] dark:text-[#e5e7eb] hover:border-[#1e2530]/25 dark:hover:border-white/25 transition-colors"
                      >
                        <ToolLogo name={t} className="w-5 h-5 shrink-0" />
                        <span className="leading-tight">{t}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <CtaPanel
          title="Not sure which one you need?"
          text="Describe the problem instead. We'll tell you what we'd build, or if you don't need us at all."
        />
      </main>

      <Footer />
    </>
  );
}
