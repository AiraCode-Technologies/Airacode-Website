import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import StageHero from "@/components/StageHero";
import ShippingLog from "@/components/ShippingLog";
import CtaPanel from "@/components/CtaPanel";
import { sawariReleaseCount, sawariFirstRelease, formatDate } from "@/data/shippingLog";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CinematicScrollTracker from "@/components/CinematicScrollTracker";
import { BreadcrumbJsonLd, PageJsonLd } from "@/components/JsonLd";
import { products } from "@/data/products";

export const metadata: Metadata = {
  title: "Products — Live AI & Simulation Software",
  description:
    "Products we have built and run ourselves, live today, including Sawari, a free 3D driving simulator on real Hyderabad roads.",
  alternates: { canonical: "/products" },
  openGraph: {
    title: "Products — Live AI & Simulation Software | AIRACODE",
    description:
      "Things we have built and run ourselves, live and free to try today, including Sawari · Drive Hyderabad.",
    url: "https://www.airacode.online/products",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Products | AIRACODE",
    description:
      "Live software built by AIRACODE, including Sawari, a free 3D driving simulator on real Hyderabad roads.",
  },
};

export default function ProductsPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Overview", path: "/" },
          { name: "Products", path: "/products" },
        ]}
      />
      <PageJsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "AIRACODE Products",
          url: "https://www.airacode.online/products",
          mainEntity: {
            "@type": "ItemList",
            itemListElement: products.map((p, idx) => ({
              "@type": "ListItem",
              position: idx + 1,
              name: p.name,
              description: p.summary,
              url: `https://www.airacode.online/products/${p.slug}`,
            })),
          },
        }}
      />
      <CinematicScrollTracker />
      <Navbar />

      <main className="relative z-10 flex-1 w-full">
        <StageHero
          seed={4}
          title="Software we build and run ourselves."
          intro="Our products are live, free to try and updated often. They're also where we test every tool and technique before we use it for clients."
          meta={<>{sawariReleaseCount} releases since {formatDate(sawariFirstRelease)}</>}
        />

        <section className="px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 py-14 sm:py-20 w-full">
          <div className="max-w-[1200px] mx-auto space-y-8">
            {products.map((p) => (
              <article key={p.id} className="relative rounded-[28px] overflow-hidden bg-[#0a0c11] dark:ring-1 dark:ring-white/10 text-white grid grid-cols-1 lg:grid-cols-5 isolate">
                <div aria-hidden className="glow-blob absolute -bottom-40 -right-20 w-[480px] h-[480px] rounded-full bg-[#ff5a36]/20 -z-10" />
                <Link href={`/products/${p.slug}`} className="lg:col-span-3 block overflow-hidden group">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.image} alt={p.imageAlt} width={1600} height={900} className="w-full h-full object-cover aspect-video lg:aspect-auto transition-transform duration-700 group-hover:scale-[1.03]" />
                </Link>
                <div className="lg:col-span-2 p-7 sm:p-10 flex flex-col gap-5">
                  <p className="text-sm text-white/60"><span className="text-[#34d399]">Live</span> in {p.category.toLowerCase()}</p>
                  <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">{p.name}</h2>
                  <p className="text-base text-white/65 leading-relaxed">{p.summary}</p>
                  <dl className="grid grid-cols-3 border-y border-white/10 divide-x divide-white/10">
                    {p.facts.map((f) => (
                      <div key={f.label} className="py-4 px-3 first:pl-0 flex flex-col-reverse">
                        <dt className="text-xs text-white/50 mt-1">{f.label}</dt>
                        <dd className="text-3xl font-semibold tracking-tight">{f.value}</dd>
                      </div>
                    ))}
                  </dl>
                  <div className="flex flex-col sm:flex-row gap-3 mt-auto">
                    <a href={p.liveUrl} target="_blank" rel="noopener" className="clay-btn clay-btn-coral px-5 py-2.5 text-sm">
                      <span>{p.liveLabel}</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                    <Link href={`/products/${p.slug}`} className="clay-btn px-5 py-2.5 text-sm text-white border-white/20! bg-white/5 hover:bg-white/10">
                      <span>Play it here, and how we built it</span>
                    </Link>
                  </div>
                </div>
              </article>
            ))}
            <div className="rounded-[28px] border border-dashed border-[#1e2530]/20 dark:border-white/15 p-8 sm:p-10 grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-4 items-center">
              <div>
                <h2 className="text-xl font-semibold text-[#1e2530] dark:text-[#f3f4f6]">Next product</h2>
                <p className="text-sm text-[#4b5563] dark:text-[#9ca3af] mt-1">In the works. It will be listed here when it&apos;s live, not before.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 py-14 sm:py-20 w-full">
          <div className="max-w-[1200px] mx-auto">
            <h2 className="text-balance text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.03em] leading-[1.08] text-[#1e2530] dark:text-[#f3f4f6] mb-6">How often we ship</h2>
            <ShippingLog limit={8} />
          </div>
        </section>

        <CtaPanel title="Want something like this built?" text="Tell us what you're trying to make. We reply within one business day." label="Start a project" />
      </main>

      <Footer />
    </>
  );
}
