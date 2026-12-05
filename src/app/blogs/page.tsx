import type { Metadata } from "next";
import StageHero from "@/components/StageHero";
import CtaPanel from "@/components/CtaPanel";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CinematicScrollTracker from "@/components/CinematicScrollTracker";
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
    url: "https://www.airacode.online/blogs",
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
          url: "https://www.airacode.online/blogs",
          publisher: { "@id": "https://www.airacode.online/#organization" },
          blogPost: blogPosts.map((post) => ({
            "@type": "BlogPosting",
            headline: post.title,
            description: post.summary,
            datePublished: post.publishedAt,
            url: `https://www.airacode.online/blogs/${post.slug}`,
            author: {
              "@type": "Organization",
              name: post.author,
            },
          })),
        }}
      />
      <CinematicScrollTracker />
      <Navbar />

      <main className="relative z-10 flex-1 w-full">
        <StageHero
          variant="ripple"
          title="Notes from building real software."
          intro="Practical guides on AI agents, automation, private AI hosting and web performance, plus how we built Sawari."
        />

        {/* ================= SECTION 02: BLOG DIRECTORY ================= */}
        <section className="relative pt-10 sm:pt-14 pb-16 sm:pb-24 px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 2xl:px-24 w-full">
          <div className="w-full max-w-[1600px] mx-auto">
            <BlogsDirectory />
          </div>
        </section>

        <CtaPanel
          title="Want to apply these ideas?"
          text="Tell us what your team is trying to automate or build. A developer will reply within one business day."
          label="Start a project"
        />
      </main>

      <Footer />
    </>
  );
}
