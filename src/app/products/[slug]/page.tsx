import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CinematicScrollTracker from "@/components/CinematicScrollTracker";
import SiteBackground from "@/components/SiteBackground";
import { BreadcrumbJsonLd, PageJsonLd } from "@/components/JsonLd";
import { products, getProductBySlug } from "@/data/products";
import { getServiceById } from "@/data/servicesData";

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProductBySlug(slug);
  if (!p) return {};
  return {
    title: `${p.name}: ${p.tagline}`,
    description: p.summary,
    alternates: { canonical: `/products/${p.slug}` },
    openGraph: {
      title: `${p.name}: ${p.tagline} | AIRACODE`,
      description: p.summary,
      url: `https://airacode.online/products/${p.slug}`,
      type: "website",
      images: [{ url: p.image, alt: p.imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${p.name} | AIRACODE`,
      description: p.summary,
      images: [p.image],
    },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProductBySlug(slug);
  if (!p) notFound();

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Overview", path: "/" },
          { name: "Products", path: "/products" },
          { name: p.name, path: `/products/${p.slug}` },
        ]}
      />
      <PageJsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: p.name,
          description: p.summary,
          url: p.liveUrl,
          sameAs: `https://airacode.online/products/${p.slug}`,
          applicationCategory: "GameApplication",
          operatingSystem: "Web Browser",
          isAccessibleForFree: true,
          inLanguage: ["en", "hi", "ur", "te"],
          image: p.image,
          creator: { "@id": "https://airacode.online/#organization" },
          offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: "USD",
          },
        }}
      />
      <CinematicScrollTracker />
      <SiteBackground />
      <Navbar />

      <main className="relative z-10 flex-1 w-full px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 2xl:px-24">
        <article className="w-full max-w-4xl mx-auto pt-10 sm:pt-14 pb-14 sm:pb-20 space-y-10">
          {/* Header */}
          <header className="space-y-5">
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#6b7280] dark:text-[#9ca3af] hover:text-[#cf3d1d] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" /> All products
            </Link>
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="font-semibold text-[#cf3d1d] px-3 py-1 rounded-full bg-[#cf3d1d]/10">{p.category}</span>
              <span className="font-semibold text-[#059669] px-3 py-1 rounded-full bg-[#059669]/10">Live</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-semibold tracking-[-0.04em] text-[#1e2530] dark:text-[#f3f4f6] leading-[1.1]">{p.name}</h1>
            <p className="text-lg sm:text-xl font-semibold text-[#1e2530] dark:text-[#f3f4f6]">{p.tagline}</p>
            <p className="text-base sm:text-lg text-[#4b5563] dark:text-[#9ca3af] leading-relaxed">{p.summary}</p>
            <a href={p.liveUrl} target="_blank" rel="noopener" className="clay-btn clay-btn-coral px-7 py-3.5 text-base font-bold inline-flex">
              <span>{p.liveLabel}</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </header>

          {/* Screenshot */}
          <a href={p.liveUrl} target="_blank" rel="noopener" className="block clay-card overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={p.image} alt={p.imageAlt} width={1600} height={900} className="w-full h-auto" />
          </a>

          {/* Facts */}
          <section aria-label="At a glance" className="grid grid-cols-3 gap-3">
            {p.facts.map((f) => (
              <div key={f.label} className="clay-card p-4 sm:p-6 text-center">
                <span className="block text-xl sm:text-3xl font-bold text-[#1e2530] dark:text-[#f3f4f6]">{f.value}</span>
                <span className="block text-xs sm:text-sm text-[#6b7280] dark:text-[#9ca3af] mt-1">{f.label}</span>
              </div>
            ))}
          </section>

          {/* Story */}
          <section className="clay-card p-6 sm:p-10 space-y-8">
            <div className="space-y-2">
              <h2 className="text-sm font-bold uppercase tracking-wider text-[#cf3d1d]">Why we built it</h2>
              <p className="text-base text-[#1e2530] dark:text-[#f3f4f6] leading-relaxed">{p.problem}</p>
            </div>

            <div className="space-y-3">
              <h2 className="text-sm font-bold uppercase tracking-wider text-[#059669]">What it does</h2>
              <ul className="space-y-3">
                {p.whatItDoes.map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-[#059669] shrink-0 mt-0.5" />
                    <span className="text-base text-[#1e2530] dark:text-[#f3f4f6] leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <h2 className="text-sm font-bold uppercase tracking-wider text-[#7c3aed]">How we built it</h2>
              <ol className="space-y-3">
                {p.howWeBuiltIt.map((step, i) => (
                  <li key={step} className="flex gap-3">
                    <span className="w-6 h-6 rounded-full bg-[#7c3aed]/10 text-[#7c3aed] text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {i + 1}
                    </span>
                    <span className="text-base text-[#1e2530] dark:text-[#f3f4f6] leading-relaxed">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          {/* Services + stack */}
          <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="clay-card p-6 space-y-3">
              <h2 className="text-sm font-bold text-[#1e2530] dark:text-[#f3f4f6]">What it took</h2>
              <ul className="flex flex-wrap gap-1.5">
                {p.servicesUsed.map((id) => (
                  <li key={id}>
                    <Link
                      href={`/services#${id}`}
                      className="inline-block px-2.5 py-1 rounded-lg bg-[#f6f3ee] dark:bg-white/5 text-xs font-medium text-[#1e2530] dark:text-[#f3f4f6] hover:text-[#cf3d1d]"
                    >
                      {getServiceById(id)?.title ?? id}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="clay-card p-6 space-y-3">
              <h2 className="text-sm font-bold text-[#1e2530] dark:text-[#f3f4f6]">Built with</h2>
              <ul className="flex flex-wrap gap-1.5">
                {p.stack.map((tool) => (
                  <li key={tool} className="px-2.5 py-1 rounded-lg bg-[#f6f3ee] dark:bg-white/5 text-xs font-medium text-[#1e2530] dark:text-[#f3f4f6]">
                    {tool}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* CTAs */}
          <nav className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <a href={p.liveUrl} target="_blank" rel="noopener" className="clay-card p-6 group">
              <span className="text-xs font-semibold text-[#6b7280] dark:text-[#9ca3af]">Free, in your browser</span>
              <span className="flex items-center gap-1.5 text-base font-bold text-[#1e2530] dark:text-[#f3f4f6] mt-1 group-hover:text-[#cf3d1d] transition-colors">
                Try {p.name.split(" · ")[0]} <ArrowUpRight className="w-4 h-4" />
              </span>
            </a>
            <Link href="/contact" className="clay-btn clay-btn-coral p-6 group flex-col items-start! justify-center! rounded-[1.25rem]!">
              <span className="text-xs font-semibold text-white/80">Want something like this built?</span>
              <span className="flex items-center gap-1.5 text-base font-bold text-white mt-1">
                Start a project <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </Link>
          </nav>
        </article>
      </main>

      <Footer />
    </>
  );
}
