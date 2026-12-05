"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Clock, Search, Sparkles } from "lucide-react";
import { blogPosts, BLOG_CATEGORIES, type BlogCategory } from "@/data/blogs";

const CATEGORY_BADGE_COLORS: Record<BlogCategory, string> = {
  "AI Agents": "bg-[#eb4a2d]/10 text-[#eb4a2d]",
  "Modernization": "bg-[#7c3aed]/10 text-[#7c3aed]",
  "AI Security & Cloud": "bg-[#2563eb]/10 text-[#2563eb]",
  "Automation": "bg-[#059669]/10 text-[#059669]",
  "AI Websites": "bg-[#d97706]/10 text-[#d97706]",
  "Product Engineering": "bg-[#db2777]/10 text-[#db2777]",
};

function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}

export default function BlogsDirectory() {
  const [selectedCategory, setSelectedCategory] = useState<"All" | BlogCategory>("All");
  const [query, setQuery] = useState("");

  const q = query.trim().toLowerCase();
  const filtered = blogPosts.filter((post) => {
    const matchesCategory = selectedCategory === "All" || post.category === selectedCategory;
    if (!matchesCategory) return false;
    if (!q) return true;
    return (
      post.title.toLowerCase().includes(q) ||
      post.summary.toLowerCase().includes(q) ||
      post.category.toLowerCase().includes(q) ||
      post.tags.some((t) => t.toLowerCase().includes(q))
    );
  });

  const featuredPost =
    selectedCategory === "All" && !q ? filtered.find((p) => p.featured) || filtered[0] : null;
  const gridPosts = featuredPost
    ? filtered.filter((p) => p.slug !== featuredPost.slug)
    : filtered;

  return (
    <div className="space-y-10">
      {/* Filter Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Blog topics">
          <button
            type="button"
            onClick={() => setSelectedCategory("All")}
            className={`px-3.5 py-2 rounded-2xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              selectedCategory === "All"
                ? "bg-[#eb4a2d] text-white shadow-sm"
                : "bg-white dark:bg-[#151a24] text-[#4b5563] dark:text-[#9ca3af] hover:text-[#1e2530] dark:hover:text-white border border-black/5 dark:border-white/10"
            }`}
          >
            All ({blogPosts.length})
          </button>
          {BLOG_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-2 rounded-2xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                selectedCategory === cat
                  ? "bg-[#eb4a2d] text-white shadow-sm"
                  : "bg-white dark:bg-[#151a24] text-[#4b5563] dark:text-[#9ca3af] hover:text-[#1e2530] dark:hover:text-white border border-black/5 dark:border-white/10"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-72 shrink-0">
          <Search className="w-4 h-4 text-[#6b7280] dark:text-[#9ca3af] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search articles, AI, cloud..."
            aria-label="Search blog articles"
            className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-white dark:bg-[#151a24] text-xs sm:text-sm text-[#1e2530] dark:text-[#f3f4f6] placeholder-[#9ca3af] border border-black/5 dark:border-white/10 focus:outline-none focus:ring-2 focus:ring-[#eb4a2d]"
          />
        </div>
      </div>

      {/* Featured Article */}
      {featuredPost && (
        <article className="clay-card p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-8 space-y-4">
            <div className="flex flex-wrap items-center gap-2.5 text-xs">
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#eb4a2d] text-white font-bold">
                <Sparkles className="w-3.5 h-3.5" /> Featured guide
              </span>
              <span className={`px-3 py-1 rounded-full font-bold ${CATEGORY_BADGE_COLORS[featuredPost.category]}`}>
                {featuredPost.category}
              </span>
              <span className="inline-flex items-center gap-1 font-mono text-[#6b7280] dark:text-[#9ca3af] font-semibold">
                <Clock className="w-3.5 h-3.5" /> {featuredPost.readTime}
              </span>
              <time dateTime={featuredPost.publishedAt} className="font-mono text-[#6b7280] dark:text-[#9ca3af]">
                {formatDate(featuredPost.publishedAt)}
              </time>
            </div>

            <h2 className="text-2xl sm:text-4xl font-black text-[#1e2530] dark:text-[#f3f4f6] leading-tight">
              <Link href={`/blogs/${featuredPost.slug}`} className="hover:text-[#eb4a2d] transition-colors">
                {featuredPost.title}
              </Link>
            </h2>

            <p className="text-sm sm:text-base text-[#4b5563] dark:text-[#9ca3af] leading-relaxed font-medium">
              {featuredPost.summary}
            </p>

            <div className="pt-1">
              <Link
                href={`/blogs/${featuredPost.slug}`}
                className="clay-btn clay-btn-coral px-6 py-3 text-sm font-black inline-flex"
              >
                <span>Read full guide</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-4 p-5 rounded-2xl bg-[#f6f3ee] dark:bg-[#1a2130] space-y-3 border border-black/5 dark:border-white/10">
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#eb4a2d] block">
              Key takeaways
            </span>
            <ul className="space-y-2 text-xs text-[#1e2530] dark:text-[#d1d5db] font-medium leading-relaxed">
              {featuredPost.keyTakeaways.slice(0, 3).map((point) => (
                <li key={point} className="flex gap-2">
                  <span className="text-[#eb4a2d] font-black">•</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </article>
      )}

      {/* Article Grid */}
      {gridPosts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {gridPosts.map((post) => (
            <article key={post.slug} className="clay-card p-6 sm:p-7 flex flex-col justify-between gap-5">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className={`px-3 py-1 rounded-full font-bold ${CATEGORY_BADGE_COLORS[post.category]}`}>
                    {post.category}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-[#6b7280] dark:text-[#9ca3af] font-semibold">
                    <Clock className="w-3.5 h-3.5" /> {post.readTime}
                  </span>
                </div>

                <h2 className="text-xl font-black text-[#1e2530] dark:text-[#f3f4f6] leading-snug">
                  <Link href={`/blogs/${post.slug}`} className="hover:text-[#eb4a2d] transition-colors">
                    {post.title}
                  </Link>
                </h2>

                <p className="text-xs sm:text-sm text-[#4b5563] dark:text-[#9ca3af] leading-relaxed font-medium">
                  {post.summary}
                </p>
              </div>

              <div className="space-y-4 pt-3 border-t border-[#ede9e0] dark:border-white/10">
                <div className="flex flex-wrap gap-1.5">
                  {post.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-0.5 rounded-lg bg-[#f6f3ee] dark:bg-white/5 text-[11px] font-mono text-[#4b5563] dark:text-[#9ca3af] font-semibold"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between text-xs">
                  <time dateTime={post.publishedAt} className="font-mono text-[#6b7280] dark:text-[#9ca3af]">
                    {formatDate(post.publishedAt)}
                  </time>
                  <Link
                    href={`/blogs/${post.slug}`}
                    className="inline-flex items-center gap-1.5 font-bold text-[#eb4a2d] hover:underline"
                  >
                    <span>Read article</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="clay-card p-10 text-center space-y-3">
          <p className="text-base font-bold text-[#1e2530] dark:text-[#f3f4f6]">
            No articles matched &ldquo;{query}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("All");
              setQuery("");
            }}
            className="clay-btn clay-btn-white px-5 py-2 text-xs font-bold text-[#eb4a2d] cursor-pointer"
          >
            Reset filters
          </button>
        </div>
      )}
    </div>
  );
}
