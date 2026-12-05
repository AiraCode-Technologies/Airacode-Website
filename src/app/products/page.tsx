import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CinematicScrollTracker from "@/components/CinematicScrollTracker";
import SiteBackground from "@/components/SiteBackground";
import { products } from "@/data/products";

export const metadata: Metadata = {
  title: "Products | AIRACODE",
  description:
    "Products we have built and run ourselves, live today, including Sawari, a free 3D driving simulator on real Hyderabad roads.",
  alternates: { canonical: "https://airacode.online/products" },
};

export default function ProductsPage() {
  return (
    <>
      <CinematicScrollTracker />
      <SiteBackground />
      <Navbar />

      <main className="relative z-10 flex-1 w-full">
        {/* ================= SECTION 01: HERO ================= */}
        <section className="relative pt-10 pb-12 sm:pt-14 sm:pb-16 lg:pt-18 px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 2xl:px-24 w-full">
          <div className="w-full max-w-[1800px] mx-auto text-center space-y-5">
            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-[#1e2530] dark:text-[#f3f4f6] tracking-tight leading-[1.05]">
              Our{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#eb4a2d] via-[#8b5cf6] to-[#3b82f6]">
                products
              </span>
            </h1>
            <p className="text-base sm:text-xl text-[#4b5563] dark:text-[#9ca3af] max-w-2xl mx-auto font-medium">
              Things we have built and run ourselves, live and free to try today.
            </p>
          </div>
        </section>

        {/* ================= SECTION 02: PRODUCTS ================= */}
        <section className="relative pb-14 sm:pb-20 px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 2xl:px-24 w-full">
          <div className="w-full max-w-[1200px] mx-auto space-y-8">
            {products.map((p) => (
              <article key={p.id} className="clay-card overflow-hidden grid grid-cols-1 lg:grid-cols-2">
                <Link href={`/products/${p.slug}`} className="block bg-[#1e2530]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.image} alt={p.imageAlt} width={1600} height={900} loading="lazy" className="w-full h-full object-cover aspect-video lg:aspect-auto" />
                </Link>
                <div className="p-6 sm:p-10 flex flex-col gap-4">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="font-semibold text-[#eb4a2d] px-3 py-1 rounded-full bg-[#eb4a2d]/10">{p.category}</span>
                    <span className="font-semibold text-[#059669] px-3 py-1 rounded-full bg-[#059669]/10">Live</span>
                  </div>
                  <h2 className="text-2xl sm:text-4xl font-black text-[#1e2530] dark:text-[#f3f4f6] leading-tight">
                    <Link href={`/products/${p.slug}`} className="hover:text-[#eb4a2d] transition-colors">{p.name}</Link>
                  </h2>
                  <p className="text-base font-semibold text-[#1e2530] dark:text-[#f3f4f6]">{p.tagline}</p>
                  <p className="text-sm sm:text-base text-[#4b5563] dark:text-[#9ca3af] leading-relaxed">{p.summary}</p>
                  <div className="grid grid-cols-3 gap-2.5">
                    {p.facts.map((f) => (
                      <div key={f.label} className="p-3 rounded-xl bg-[#f6f3ee] dark:bg-[#1a2130] text-center">
                        <span className="block text-xl font-black text-[#1e2530] dark:text-[#f3f4f6]">{f.value}</span>
                        <span className="block text-xs text-[#6b7280] dark:text-[#9ca3af]">{f.label}</span>
                      </div>
                    ))}
                  </div>
                  <div className="flex flex-col sm:flex-row gap-3 pt-2 mt-auto">
                    <a href={p.liveUrl} target="_blank" rel="noopener" className="clay-btn clay-btn-coral px-6 py-3 text-sm font-black">
                      <span>{p.liveLabel}</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                    <Link href={`/products/${p.slug}`} className="clay-btn clay-btn-white px-6 py-3 text-sm font-bold text-[#1e2530] dark:text-[#f3f4f6]">
                      <span>How we built it</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ================= SECTION 03: CTA ================= */}
        <section className="relative py-14 sm:py-20 px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 2xl:px-24 border-t border-[#ede9e0] dark:border-white/10 w-full">
          <div className="clay-card p-8 sm:p-12 text-center space-y-4 max-w-3xl mx-auto">
            <h2 className="text-3xl sm:text-5xl font-black text-[#1e2530] dark:text-[#f3f4f6]">
              Want something like this{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#eb4a2d] via-[#8b5cf6] to-[#3b82f6]">
                built?
              </span>
            </h2>
            <p className="text-sm sm:text-base text-[#4b5563] dark:text-[#9ca3af] max-w-lg mx-auto font-medium">
              Tell us what you&apos;re trying to make. We&apos;ll reply within one business day.
            </p>
            <div className="pt-2">
              <Link href="/contact" className="clay-btn clay-btn-coral px-8 py-3.5 text-base font-black">
                <span>Start a project</span>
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
