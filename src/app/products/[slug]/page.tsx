import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import StageHero from "@/components/StageHero";
import ShippingLog from "@/components/ShippingLog";
import SawariEmbed from "@/components/SawariEmbed";
import CtaPanel from "@/components/CtaPanel";
import { sawariReleaseCount, sawariFirstRelease, formatDate } from "@/data/shippingLog";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CinematicScrollTracker from "@/components/CinematicScrollTracker";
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
      url: `https://www.airacode.online/products/${p.slug}`,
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
          sameAs: `https://www.airacode.online/products/${p.slug}`,
          applicationCategory: "GameApplication",
          operatingSystem: "Web Browser",
          isAccessibleForFree: true,
          inLanguage: ["en", "hi", "ur", "te"],
          image: p.image,
          creator: { "@id": "https://www.airacode.online/#organization" },
          offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: "USD",
          },
        }}
      />
      <CinematicScrollTracker />
      <Navbar />

      <main className="relative z-10 flex-1 w-full">
        <StageHero
          seed={8}
          title={p.name}
          intro={<p>{p.tagline}. {p.summary}</p>}
          meta={<>{sawariReleaseCount} releases since {formatDate(sawariFirstRelease)}. Stack: {p.stack.join(", ")}</>}
        >
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <a href={p.liveUrl} target="_blank" rel="noopener" className="clay-btn clay-btn-coral px-6 py-3 text-base">
              <span>{p.liveLabel}</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <Link href="/products" className="clay-btn px-6 py-3 text-base text-white border-white/20! bg-white/5 hover:bg-white/10">
              <ArrowLeft className="w-4 h-4" />
              <span>All products</span>
            </Link>
          </div>
        </StageHero>

        {/* Play it right here */}
        <section className="px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 pt-10 sm:pt-14 w-full">
          <div className="max-w-[1200px] mx-auto">
            <SawariEmbed src={p.liveUrl} poster={p.image} alt={p.imageAlt} />
            <dl className="mt-6 grid grid-cols-3 border-y border-[#1e2530]/10 dark:border-white/10 divide-x divide-[#1e2530]/10 dark:divide-white/10">
              {p.facts.map((f) => (
                <div key={f.label} className="py-5 px-4 first:pl-0 flex flex-col-reverse">
                  <dt className="text-sm text-[#6b7280] dark:text-[#9ca3af] mt-1">{f.label}</dt>
                  <dd className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#1e2530] dark:text-[#f3f4f6]">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Story */}
        <section className="px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 py-14 sm:py-24 w-full">
          <div className="max-w-[1200px] mx-auto space-y-16 sm:space-y-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12">
              <h2 className="lg:col-span-4 text-balance text-3xl sm:text-4xl font-semibold tracking-[-0.03em] leading-[1.1] text-[#1e2530] dark:text-[#f3f4f6]">Why we built it</h2>
              <p className="lg:col-span-8 text-lg sm:text-xl text-[#1e2530] dark:text-[#e5e7eb] leading-relaxed">{p.problem}</p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12">
              <h2 className="lg:col-span-4 text-balance text-3xl sm:text-4xl font-semibold tracking-[-0.03em] leading-[1.1] text-[#1e2530] dark:text-[#f3f4f6]">What it does</h2>
              <ul className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5">
                {p.whatItDoes.map((item) => (
                  <li key={item} className="flex gap-3 border-t border-[#1e2530]/10 dark:border-white/10 pt-4">
                    <CheckCircle2 className="w-5 h-5 text-[#059669] shrink-0 mt-0.5" />
                    <span className="text-base text-[#1e2530] dark:text-[#e5e7eb] leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12">
              <h2 className="lg:col-span-4 text-balance text-3xl sm:text-4xl font-semibold tracking-[-0.03em] leading-[1.1] text-[#1e2530] dark:text-[#f3f4f6]">How we built it</h2>
              <ol className="lg:col-span-8 space-y-4">
                {p.howWeBuiltIt.map((step, i) => (
                  <li key={step} className="grid grid-cols-[2.5rem_1fr] gap-3 border-t border-[#1e2530]/10 dark:border-white/10 pt-4">
                    <span className="font-mono text-sm text-[#cf3d1d] dark:text-[#ff7a5c] pt-0.5">{String(i + 1).padStart(2, "0")}</span>
                    <span className="text-base text-[#1e2530] dark:text-[#e5e7eb] leading-relaxed">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* Release history */}
        <section className="px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 py-14 sm:py-20 w-full">
          <div className="max-w-[1200px] mx-auto">
            <h2 className="text-balance text-3xl sm:text-4xl font-semibold tracking-[-0.03em] leading-[1.1] text-[#1e2530] dark:text-[#f3f4f6] mb-6">Release history</h2>
            <ShippingLog />
          </div>
        </section>

        {/* Services used */}
        <section className="px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 py-10 w-full">
          <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12">
            <h2 className="lg:col-span-4 text-xl font-semibold text-[#1e2530] dark:text-[#f3f4f6]">What it took</h2>
            <ul className="lg:col-span-8 flex flex-wrap gap-2">
              {p.servicesUsed.map((id) => (
                <li key={id}>
                  <Link
                    href={`/services#${id}`}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#1e2530]/15 dark:border-white/15 text-sm font-medium text-[#1e2530] dark:text-[#f3f4f6] hover:border-[#cf3d1d] hover:text-[#cf3d1d] transition-colors"
                  >
                    {getServiceById(id)?.title ?? id}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <CtaPanel title="Want something like this built?" text="Tell us what you're trying to make. We reply within one business day." label="Start a project" />
      </main>

      <Footer />
    </>
  );
}
