"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { BorderGlow } from "@/components/ui/BorderGlow";
import { JsonLd } from "@/components/JsonLd";
import { SITE } from "@/lib/site";
import type { BlogPost } from "@/lib/site";
const categories = ["All", "Funding", "Compliance", "Certifications", "Strategy"];

const blogSchema = (allInsights: BlogPost[]) => ({
  "@context": "https://schema.org",
  "@type": "Blog",
  "@id": `${SITE.url}/blog#blog`,
  name: "Growthora Insights",
  description:
    "Guides on MSME funding, government schemes, registration, compliance, and startup growth in India.",
  url: `${SITE.url}/blog`,
  inLanguage: "en-IN",
  publisher: { "@id": `${SITE.url}/#organization` },
  blogPost: allInsights.map((post) => ({
    "@type": "BlogPosting",
    headline: post.title,
    description: post.summary,
    url: `${SITE.url}/blog/${post.slug}`,
    datePublished: post.datePublished,
    dateModified: post.dateModified,
    keywords: post.keywords?.join(", ") || "",
    articleSection: post.category,
    author: { "@type": "Organization", name: "Growthora Advisory" },
  })),
});

const POST_IMAGES: Record<string, string> = {
  "cgtmse-eligibility-2026": "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80",
  "udyam-registration-step-by-step": "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=1200&q=80",
  "msme-financial-model-template": "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1200&q=80",
  "udyam-registration-2026": "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=1200&q=80",
  "gst-compliance-msme-2026": "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1200&q=80",
  "msme-business-loan-10-lakh": "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=1200&q=80",
  "pmegp-scheme-2026-guide": "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?auto=format&fit=crop&w=1200&q=80",
  "dpiit-startup-india-recognition-2026": "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&q=80",
  "mudra-loan-vs-cgtmse-2026": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=1200&q=80",
  "private-limited-vs-llp-vs-opc-india": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1200&q=80",
  "stand-up-india-scheme-2026": "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&q=80",
  "msme-subsidy-schemes-india-2026": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=1200&q=80",
  "gem-registration-msme-2026": "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80",
  "iso-certification-msme-guide": "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80",
  "pmfme-scheme-food-processing-subsidy": "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1200&q=80",
};

export default function BlogClient({ allInsights }: { allInsights: BlogPost[] }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredInsights = allInsights.filter((post) => {
    const matchesCategory = activeCategory === "All" || post.category === activeCategory;
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const isFilterActive = searchQuery !== "" || activeCategory !== "All";
  const featuredPost = !isFilterActive && allInsights.length > 0 ? allInsights[0] : null;
  const secondaryPosts = featuredPost
    ? filteredInsights.filter((post) => post.slug !== featuredPost.slug)
    : filteredInsights;

  return (
    <>
      <JsonLd id="blog-listing" data={blogSchema(allInsights)} />
      <PageHeader
        title="Articles that answer a specific business question."
        lede="Practical reads - each one helps a founder decide whether a scheme, filing, or growth move is actually worth pursuing."
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Growthora Insights", href: "/growthora-insights" },
        ]}
      />

      <section className="mx-auto max-w-[1380px] px-6 py-16 lg:py-24">
        {/* Search + Category filter */}
        <div className="flex flex-col gap-6 border-b border-neutral-300 pb-10 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-2 order-2 md:order-1">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-200 ${activeCategory === cat
                    ? "bg-evergreen-700 text-white shadow-sm"
                    : "bg-[#F1E9DF] border border-neutral-300 text-neutral-600 hover:border-neutral-400"
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="w-full max-w-xs order-1 md:order-2">
            <label htmlFor="search-blog" className="sr-only">Search articles</label>
            <div className="relative">
              <input
                type="search"
                id="search-blog"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-full border border-neutral-300 bg-[#F1E9DF] px-5 py-3 pr-10 text-[0.95rem] text-ink shadow-[0_1px_2px_rgba(0,0,0,0.06)] transition-colors placeholder:text-neutral-500 focus:border-evergreen-700 focus:outline-none focus:ring-2 focus:ring-brass-500/20"
              />
              <svg
                className="absolute right-3.5 top-3.5 h-4.5 w-4.5 text-neutral-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>
        </div>

        {/* Featured post */}
        {featuredPost && (
          <Reveal delay={0} className="mt-14 mb-20">
            <div className="group grid gap-8 overflow-hidden rounded-2xl border border-evergreen-700/30 bg-evergreen-900 p-6 shadow-[0_8px_32px_-12px_rgba(0,0,0,0.4)] lg:grid-cols-12 lg:gap-12 lg:p-8">
              <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-evergreen-700/20 lg:col-span-7 lg:aspect-auto lg:h-[400px]">
                <Image
                  src={POST_IMAGES[featuredPost.slug] ?? "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80"}
                  alt={featuredPost.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 700px"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
                <span className="absolute left-4 top-4 rounded-full bg-evergreen-700 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#F5EDD8] shadow-md">
                  Featured
                </span>
              </div>

              <div className="flex flex-col justify-between py-2 lg:col-span-5">
                <div>
                  <div className="flex items-center gap-3 text-xs font-semibold text-[#F5EDD8]/50">
                    <span className="uppercase tracking-wider text-brass-400">{featuredPost.category}</span>
                    <span className="h-1 w-1 rounded-full bg-[#F5EDD8]/20" />
                    <span className="tabular">{featuredPost.minutes} min read</span>
                  </div>
                  <h2 className="mt-5 font-display text-[1.85rem] font-semibold leading-[1.15] text-[#F5EDD8] transition-colors group-hover:text-brass-400">
                    <Link href={`/growthora-insights/${featuredPost.slug}`}>{featuredPost.title}</Link>
                  </h2>
                  <p className="mt-5 text-[1.02rem] leading-[1.65] text-[#F5EDD8]/60">{featuredPost.summary}</p>
                </div>
                <div className="mt-8">
                  <Link
                    href={`/growthora-insights/${featuredPost.slug}`}
                    className="inline-flex items-center gap-2.5 rounded-full bg-evergreen-700 px-7 py-3.5 text-[0.95rem] font-semibold text-[#F5EDD8] shadow-sm transition-all hover:bg-evergreen-500 hover:-translate-y-0.5"
                  >
                    Read article
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12l5-5-5-5" />
                    </svg>
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        )}

        {/* Grid */}
        {secondaryPosts.length > 0 ? (
          <div>
            {featuredPost && (
              <h3 className="mb-8 font-display text-xl font-semibold text-ink">More from the blog</h3>
            )}
            <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {secondaryPosts.map((post, i) => (
                <Reveal as="li" key={post.slug} delay={i * 60}>
                  <BorderGlow
                    className="h-full"
                    borderRadius={16}
                    backgroundColor="oklch(0.22 0.08 315)"
                    animated={true}
                    glowColor="24 70 70"
                    colors={["oklch(0.18 0.10 315)", "oklch(0.32 0.12 315)", "oklch(0.62 0.14 52)"]}
                    fillOpacity={0.12}
                  >
                    <Link href={`/growthora-insights/${post.slug}`} className="group flex h-full flex-col justify-between p-8">
                      <div>
                        <div className="flex items-center justify-between text-xs font-semibold">
                          <span className="uppercase tracking-wider text-[oklch(0.72_0.13_52)]">{post.category}</span>
                          <span className="text-[#F1E9DF]/50 tabular">{post.minutes} min read</span>
                        </div>
                        <h4 className="mt-5 font-display text-[1.35rem] font-semibold leading-[1.2] text-[#F1E9DF] transition-colors group-hover:text-[oklch(0.72_0.13_52)]">
                          {post.title}
                        </h4>
                        <p className="mt-4 text-[0.98rem] leading-[1.6] text-[#F1E9DF]/60">{post.summary}</p>
                      </div>
                      <div className="mt-8 flex items-center gap-2 text-xs font-semibold text-[oklch(0.72_0.13_52)] transition-colors group-hover:text-[oklch(0.82_0.13_52)]">
                        <span>Read article</span>
                        <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true" className="transition-transform group-hover:translate-x-1">
                          <path d="M3 8 H12 M9 5 L12 8 L9 11" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </div>
                    </Link>
                  </BorderGlow>
                </Reveal>
              ))}
            </ul>
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-[1.05rem] text-neutral-600">No posts found matching your criteria.</p>
            <button
              type="button"
              onClick={() => { setSearchQuery(""); setActiveCategory("All"); }}
              className="mt-4 text-sm font-semibold text-evergreen-700 underline decoration-brass-500"
            >
              Clear filters
            </button>
          </div>
        )}
      </section>
    </>
  );
}
