import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, Clock, Sparkles } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CinematicScrollTracker from "@/components/CinematicScrollTracker";
import SiteBackground from "@/components/SiteBackground";
import { BreadcrumbJsonLd, PageJsonLd } from "@/components/JsonLd";
import { blogPosts, getBlogBySlug } from "@/data/blogs";
import { getServiceById } from "@/data/servicesData";

export const dynamicParams = false;

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.summary,
    keywords: post.tags,
    alternates: { canonical: `/blogs/${post.slug}` },
    openGraph: {
      title: `${post.title} | AIRACODE`,
      description: post.summary,
      url: `https://www.airacode.online/blogs/${post.slug}`,
      type: "article",
      publishedTime: post.publishedAt,
      authors: [post.author],
      tags: post.tags,
      images: [
        {
          url: "https://www.airacode.online/og-image.png",
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${post.title} | AIRACODE`,
      description: post.summary,
      images: ["https://www.airacode.online/og-image.png"],
    },
  };
}

function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) notFound();

  const relatedArticles = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Overview", path: "/" },
          { name: "Blogs", path: "/blogs" },
          { name: post.title, path: `/blogs/${post.slug}` },
        ]}
      />
      <PageJsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.summary,
          datePublished: post.publishedAt,
          dateModified: post.publishedAt,
          articleSection: post.category,
          keywords: post.tags.join(", "),
          inLanguage: "en-US",
          image: "https://www.airacode.online/og-image.png",
          mainEntityOfPage: {
            "@type": "WebPage",
            "@id": `https://www.airacode.online/blogs/${post.slug}`,
          },
          author: {
            "@type": "Organization",
            name: post.author,
            url: "https://www.airacode.online",
          },
          publisher: { "@id": "https://www.airacode.online/#organization" },
        }}
      />
      {post.faqs.length > 0 && (
        <PageJsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: post.faqs.map((faq) => ({
              "@type": "Question",
              name: faq.q,
              acceptedAnswer: {
                "@type": "Answer",
                text: faq.a,
              },
            })),
          }}
        />
      )}

      <CinematicScrollTracker />
      <SiteBackground />
      <Navbar />

      <main className="relative z-10 flex-1 w-full px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 2xl:px-24">
        <article className="w-full max-w-4xl mx-auto pt-10 sm:pt-14 pb-16 sm:pb-24 space-y-10">
          {/* Header */}
          <header className="space-y-5">
            <Link
              href="/blogs"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#6b7280] dark:text-[#9ca3af] hover:text-[#cf3d1d] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" /> All blogs
            </Link>

            <div className="flex flex-wrap items-center gap-2.5 text-xs">
              <span className="font-bold text-[#cf3d1d] px-3 py-1 rounded-full bg-[#cf3d1d]/10">
                {post.category}
              </span>
              <span className="inline-flex items-center gap-1 font-mono text-[#6b7280] dark:text-[#9ca3af] font-semibold">
                <Clock className="w-3.5 h-3.5" /> {post.readTime}
              </span>
              <time
                dateTime={post.publishedAt}
                className="font-mono text-[#6b7280] dark:text-[#9ca3af]"
              >
                {formatDate(post.publishedAt)}
              </time>
              <span className="text-[#6b7280] dark:text-[#9ca3af]">• By {post.author}</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-semibold tracking-[-0.04em] text-[#1e2530] dark:text-[#f3f4f6] leading-[1.12]">
              {post.title}
            </h1>

            <p className="text-base sm:text-xl text-[#4b5563] dark:text-[#9ca3af] leading-relaxed font-medium">
              {post.summary}
            </p>
          </header>

          {/* Key Takeaways */}
          <section
            aria-label="Key takeaways"
            className="clay-card p-6 sm:p-8 space-y-4 border-l-4 border-[#cf3d1d]"
          >
            <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#cf3d1d]">
              <Sparkles className="w-4 h-4" />
              <span>Key takeaways</span>
            </div>
            <ul className="space-y-2.5">
              {post.keyTakeaways.map((point) => (
                <li key={point} className="flex gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-[#059669] shrink-0 mt-0.5" />
                  <span className="text-sm sm:text-base text-[#1e2530] dark:text-[#f3f4f6] font-medium leading-relaxed">
                    {point}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          {/* Article Body Sections */}
          <div className="clay-card p-6 sm:p-10 space-y-10">
            {post.sections.map((section) => (
              <section key={section.heading} className="space-y-4">
                <h2 className="text-xl sm:text-2xl font-bold text-[#1e2530] dark:text-[#f3f4f6] tracking-tight">
                  {section.heading}
                </h2>

                {section.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="text-sm sm:text-base text-[#4b5563] dark:text-[#d1d5db] leading-relaxed font-medium"
                  >
                    {paragraph}
                  </p>
                ))}

                {section.bullets && (
                  <ul className="space-y-2.5 pt-1">
                    {section.bullets.map((item) => (
                      <li key={item} className="flex gap-2.5">
                        <span className="w-2 h-2 rounded-full bg-[#cf3d1d] shrink-0 mt-2" />
                        <span className="text-sm sm:text-base text-[#1e2530] dark:text-[#f3f4f6] leading-relaxed font-medium">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}

                {section.comparisonTable && (
                  <div className="overflow-x-auto rounded-2xl border border-[#ede9e0] dark:border-white/10 bg-[#faf8f5] dark:bg-[#1a2130]/70 mt-4">
                    <table className="w-full text-left border-collapse text-xs sm:text-sm">
                      {section.comparisonTable.caption && (
                        <caption className="sr-only">{section.comparisonTable.caption}</caption>
                      )}
                      <thead>
                        <tr className="border-b border-[#ede9e0] dark:border-white/10 bg-[#f0ece2]/70 dark:bg-white/5">
                          {section.comparisonTable.headers.map((header) => (
                            <th
                              key={header}
                              className="py-3 px-4 font-mono text-[11px] uppercase tracking-wider font-black text-[#1e2530] dark:text-[#f3f4f6]"
                            >
                              {header}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#ede9e0] dark:divide-white/10">
                        {section.comparisonTable.rows.map((row) => (
                          <tr key={row[0]} className="hover:bg-white/60 dark:hover:bg-white/5">
                            {row.map((cell, idx) => (
                              <td
                                key={`${row[0]}-${idx}`}
                                className={`py-3 px-4 leading-relaxed ${
                                  idx === 0
                                    ? "font-bold text-[#1e2530] dark:text-[#f3f4f6]"
                                    : "text-[#4b5563] dark:text-[#d1d5db] font-medium"
                                }`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {section.callout && (
                  <div className="p-4 sm:p-5 rounded-2xl bg-[#f6f3ee] dark:bg-[#1a2130] border border-[#ede9e0] dark:border-white/10 space-y-1.5 mt-3">
                    <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#cf3d1d] block">
                      {section.callout.title}
                    </span>
                    <p className="text-xs sm:text-sm text-[#1e2530] dark:text-[#f3f4f6] font-medium leading-relaxed">
                      {section.callout.text}
                    </p>
                  </div>
                )}
              </section>
            ))}
          </div>

          {/* Article FAQs */}
          {post.faqs.length > 0 && (
            <section className="clay-card p-6 sm:p-8 space-y-5">
              <h2 className="text-xl sm:text-2xl font-bold text-[#1e2530] dark:text-[#f3f4f6]">
                Quick answers
              </h2>
              <div className="space-y-4">
                {post.faqs.map((faq) => (
                  <div
                    key={faq.q}
                    className="p-4 rounded-2xl bg-[#f6f3ee] dark:bg-[#1a2130] space-y-1.5"
                  >
                    <h3 className="text-sm sm:text-base font-bold text-[#1e2530] dark:text-[#f3f4f6]">
                      {faq.q}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#4b5563] dark:text-[#9ca3af] leading-relaxed font-medium">
                      {faq.a}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Tags & Related Services */}
          <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="clay-card p-6 space-y-3">
              <h2 className="text-sm font-bold text-[#1e2530] dark:text-[#f3f4f6]">
                Related services
              </h2>
              <ul className="flex flex-wrap gap-2">
                {post.relatedServices.map((id) => (
                  <li key={id}>
                    <Link
                      href={`/services#${id}`}
                      className="inline-block px-3 py-1.5 rounded-xl bg-[#f6f3ee] dark:bg-white/5 text-xs font-bold text-[#1e2530] dark:text-[#f3f4f6] hover:text-[#cf3d1d] transition-colors"
                    >
                      {getServiceById(id)?.title ?? id}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="clay-card p-6 space-y-3">
              <h2 className="text-sm font-bold text-[#1e2530] dark:text-[#f3f4f6]">Topics</h2>
              <ul className="flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <li
                    key={tag}
                    className="px-3 py-1.5 rounded-xl bg-[#f6f3ee] dark:bg-white/5 text-xs font-mono text-[#4b5563] dark:text-[#9ca3af] font-semibold"
                  >
                    #{tag}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Keep Reading + CTA */}
          <section className="space-y-4">
            <h2 className="text-lg font-bold text-[#1e2530] dark:text-[#f3f4f6]">
              More from our blog
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {relatedArticles.map((other) => (
                <Link
                  key={other.slug}
                  href={`/blogs/${other.slug}`}
                  className="clay-card p-5 space-y-2 group block"
                >
                  <span className="text-[11px] font-mono font-bold text-[#cf3d1d] uppercase">
                    {other.category} • {other.readTime}
                  </span>
                  <h3 className="text-base font-bold text-[#1e2530] dark:text-[#f3f4f6] group-hover:text-[#cf3d1d] transition-colors">
                    {other.title}
                  </h3>
                </Link>
              ))}
            </div>
          </section>

          <div className="clay-card p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <h2 className="text-lg sm:text-xl font-bold text-[#1e2530] dark:text-[#f3f4f6]">
                Ready to build this for your team?
              </h2>
              <p className="text-xs sm:text-sm text-[#4b5563] dark:text-[#9ca3af] font-medium">
                Book a free 30-minute call and talk directly with the engineers who build your project.
              </p>
            </div>
            <Link
              href="/contact"
              className="clay-btn clay-btn-coral px-6 py-3 text-sm font-bold shrink-0"
            >
              <span>Start a project</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </article>
      </main>

      <Footer />
    </>
  );
}
