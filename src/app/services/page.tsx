import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import StageHero from "@/components/StageHero";
import ServiceExplorer from "@/components/ServiceExplorer";
import CtaPanel from "@/components/CtaPanel";
import { techStack } from "@/data/techStack";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CinematicScrollTracker from "@/components/CinematicScrollTracker";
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
      <Navbar />

      <main className="relative z-10 flex-1 w-full">
        <StageHero
          variant="constellation"
          title="Four things we build, end to end."
          intro="Websites, web apps, AI features and real-time 3D. Each starts with a free call and a fixed quote, and you own everything we make."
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
          <div className="relative max-w-[1200px] mx-auto">
            <h2 className="text-balance text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-[#1e2530] dark:text-[#f3f4f6] mb-8 sm:mb-10">
              Choose a service to see what&apos;s included
            </h2>
            <ServiceExplorer />
          </div>
        </section>

        <section id="stack" className="px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 py-14 sm:py-20 w-full scroll-mt-24">
          <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4 space-y-3">
              <h2 className="text-balance text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-[#1e2530] dark:text-[#f3f4f6]">Tools we use</h2>
              <p className="text-base text-[#4b5563] dark:text-[#9ca3af] leading-relaxed">
                A short list of proven tools we use every day, including on our own products.
              </p>
            </div>
            <dl className="lg:col-span-8 divide-y divide-[#1e2530]/10 dark:divide-white/10 border-y border-[#1e2530]/10 dark:border-white/10">
              {techStack.map((g) => (
                <div key={g.id} className="grid grid-cols-1 sm:grid-cols-[13rem_1fr] gap-2 sm:gap-6 py-5">
                  <dt>
                    <span className="block text-base font-semibold text-[#1e2530] dark:text-[#f3f4f6]">{g.title}</span>
                    <span className="block text-sm text-[#6b7280] dark:text-[#9ca3af]">{g.description}</span>
                  </dt>
                  <dd className="flex flex-wrap gap-1.5 content-start">
                    {g.tools.map((t) => (
                      <span key={t} className="font-mono text-xs px-2.5 py-1 rounded-md bg-[#1e2530]/[0.05] dark:bg-white/5 text-[#1e2530] dark:text-[#e5e7eb]">
                        {t}
                      </span>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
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
