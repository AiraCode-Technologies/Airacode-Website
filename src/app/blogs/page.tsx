import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CinematicScrollTracker from "@/components/CinematicScrollTracker";
import SiteBackground from "@/components/SiteBackground";
import BlogsDirectory from "@/components/BlogsDirectory";
import { BreadcrumbJsonLd, PageJsonLd } from "@/components/JsonLd";
import { blogPosts } from "@/data/blogs";

export const metadata: Metadata = {
  title: "Blogs — Practical Guides on AI Agents, Cloud & Automation",
  description:
    "Plain-English engineering guides from AIRACODE on safe AI agents, zero-downtime system upgrades, private cloud AI, workflow automation, and building interactive web products.",
  alternates: {
    canonical: "/blogs",
  },
  openGraph: {
    title: "Blogs — Practical Guides on AI Agents, Cloud & Automation | AIRACODE",
    description:
      "Field notes and practical guides on AI systems, workflow automation, private cloud deployments, and modern web engineering.",
    url: "https://airacode.online/blogs",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Blogs | AIRACODE",
    description:
      "Practical engineering guides on AI agents, zero-downtime modernization, private AI, and automation.",
  },
};

export default function BlogsPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Overview", path: "/" },
          { name: "Blogs", path: "/blogs" },
        ]}
      />
      <PageJsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Blog",
          name: "AIRACODE Engineering Blog",
          description:
            "Practical guides from AIRACODE on AI agents, workflow automation, private cloud AI, legacy system upgrades, and product engineering.",
          url: "https://airacode.online/blogs",
          publisher: { "@id": "https://airacode.online/#organization" },
          blogPost: blogPosts.map((post) => ({
            "@type": "BlogPosting",
            headline: post.title,
            description: post.summary,
            datePublished: post.publishedAt,
            url: `https://airacode.online/blogs/${post.slug}`,
            author: {
              "@type": "Organization",
              name: post.author,
            },
          })),
        }}
      />
      <CinematicScrollTracker />
      <SiteBackground />
      <Navbar />

      <main className="relative z-10 flex-1 w-full">
        {/* ================= SECTION 01: HERO ================= */}
        <section className="relative pt-10 pb-12 sm:pt-14 sm:pb-16 lg:pt-18 px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 2xl:px-24 w-full">
          <div className="w-full max-w-[1800px] mx-auto text-center space-y-5">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white dark:bg-[#151a24] border border-black/5 dark:border-white/10 shadow-sm text-xs font-mono font-bold text-[#eb4a2d]">
              <BookOpen className="w-3.5 h-3.5" />
              <span>Engineering Notes &amp; Field Guides</span>
            </div>

            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-[#1e2530] dark:text-[#f3f4f6] tracking-tight leading-[1.05]">
              Our{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#eb4a2d] via-[#8b5cf6] to-[#3b82f6]">
                blogs
              </span>
            </h1>

            <p className="text-base sm:text-xl text-[#4b5563] dark:text-[#9ca3af] max-w-2xl mx-auto font-medium">
              Practical guides on AI agents, private cloud hosting, workflow automation, and upgrading old software without breaking your business.
            </p>
          </div>
        </section>

        {/* ================= SECTION 02: BLOG DIRECTORY ================= */}
        <section className="relative pb-16 sm:pb-24 px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 2xl:px-24 w-full">
          <div className="w-full max-w-[1600px] mx-auto">
            <BlogsDirectory />
          </div>
        </section>

        {/* ================= SECTION 03: CTA ================= */}
        <section className="relative py-14 sm:py-20 px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 2xl:px-24 border-t border-[#ede9e0] dark:border-white/10 w-full">
          <div className="clay-card p-8 sm:p-12 text-center space-y-4 max-w-3xl mx-auto">
            <h2 className="text-3xl sm:text-5xl font-black text-[#1e2530] dark:text-[#f3f4f6]">
              Want to apply{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#eb4a2d] via-[#8b5cf6] to-[#3b82f6]">
                these ideas?
              </span>
            </h2>
            <p className="text-sm sm:text-base text-[#4b5563] dark:text-[#9ca3af] max-w-lg mx-auto font-medium">
              Tell us what your team is trying to automate or build. A developer will reply within one business day.
            </p>
            <div className="pt-2">
              <Link
                href="/contact"
                className="clay-btn clay-btn-coral px-8 py-3.5 text-base font-black"
              >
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
