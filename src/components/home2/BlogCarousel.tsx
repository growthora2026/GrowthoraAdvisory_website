"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { ArrowRight, ArrowLeft, PenTool, Calendar, Clock, FileText, Shield, TrendingUp, Landmark, Scale } from "lucide-react";
import { useRef } from "react";
import Image from "next/image";

export type BlogItem = {
  title: string;
  slug: string;
  category: string;
  summary?: string;
  datePublished: string;
  bannerImage?: { url: string; alt?: string };
};

export function BlogCarousel({ blogs = [] }: { blogs?: BlogItem[] }) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { current } = scrollRef;
      const scrollAmount = direction === 'left' ? -400 : 400;
      current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  const getCardTheme = (index: number) => {
    const themes = [
      {
        tagBg: "bg-green-100",
        tagText: "text-green-700",
        linkText: "text-green-600 hover:text-green-800"
      },
      {
        tagBg: "bg-blue-100",
        tagText: "text-blue-700",
        linkText: "text-blue-600 hover:text-blue-800"
      },
      {
        tagBg: "bg-orange-100",
        tagText: "text-orange-700",
        linkText: "text-orange-600 hover:text-orange-800"
      }
    ];
    return themes[index % themes.length];
  };

  // Show latest 8 articles in the homepage carousel to maintain fast performance and healthy DOM size
  const displayBlogs = blogs.length > 0 ? blogs.slice(0, 8) : [
    { title: "Credit Guarantee Scheme for Startups (CGSS): What Changed in 2025", slug: "#", category: "FUNDING", summary: "A complete breakdown of the updated CGSS norms, eligibility, coverage, and how startups can benefit in 2025.", datePublished: "2025-08-21T00:00:00.000Z", bannerImage: { url: "/images/hero-stock.jpg" } },
    { title: "VC Funding for Startups in India: The Ladder, the Terms, and What Actually Matters", slug: "#", category: "FUNDING", summary: "Understand the funding journey, key terms investors look for, and how to prepare for each stage of growth.", datePublished: "2025-08-21T00:00:00.000Z", bannerImage: { url: "/images/hero-stock.jpg" } },
    { title: "Angel Investment for Startups in India: The Post-Angel-Tax Landscape", slug: "#", category: "INVESTMENT", summary: "Explore how the angel investment ecosystem has evolved after angel tax removal and what it means for founders.", datePublished: "2025-08-21T00:00:00.000Z", bannerImage: { url: "/images/hero-stock.jpg" } }
  ];

  return (
    <section className="pt-8 pb-16 lg:py-24 bg-white relative overflow-hidden">
      <div className="container px-4 mx-auto max-w-7xl relative z-10">

        {/* Header Section */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <PenTool className="w-5 h-5 text-orange-500" />
              <span className="font-bold text-orange-500 text-xs tracking-wider uppercase">INSIGHTS & STRATEGIES</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-bold text-[#0D1836] tracking-tight leading-tight mb-4">
              Latest Insights & Strategies
            </h2>
            <p className="text-slate-500 text-sm md:text-base max-w-xl">
              Actionable advice on funding, compliance, and growth from our experts.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <Link href="/blog" className="hidden sm:flex items-center gap-2 px-6 py-3 bg-[#0D1836] text-white font-bold rounded-full hover:bg-blue-900 transition-colors text-sm">
              View All Articles <ArrowRight className="w-4 h-4" />
            </Link>
            <button
              onClick={() => scroll('left')}
              className="w-11 h-11 rounded-full border border-slate-200 flex items-center justify-center text-slate-400 hover:bg-slate-50 hover:text-slate-900 transition-colors"
              aria-label="Scroll left"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => scroll('right')}
              className="w-11 h-11 rounded-full border border-slate-200 flex items-center justify-center text-slate-400 hover:bg-slate-50 hover:text-slate-900 transition-colors"
              aria-label="Scroll right"
            >
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Carousel */}
        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto pb-12 snap-x snap-mandatory hide-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {displayBlogs.map((blog, index) => {
            const formattedDate = new Date(blog.datePublished).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric"
            });
            const theme = getCardTheme(index);

            return (
              <motion.div
                key={blog.slug || index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: index * 0.1 }}
                className="w-[85vw] sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] flex-shrink-0 snap-start bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.04)] group flex flex-col"
              >
                <div className={`h-64 w-full bg-slate-100 relative overflow-hidden p-6`}>
                  {blog.bannerImage?.url && (
                    <Image
                      src={blog.bannerImage.url}
                      alt={blog.bannerImage.alt || blog.title}
                      fill
                      sizes="(max-width: 640px) 85vw, (max-width: 1024px) 50vw, 380px"
                      className="object-[80%] transition-transform duration-500 group-hover:scale-105"
                    />
                  )}
                  {blog.category && (
                    <div className={`absolute top-4 left-4 ${theme.tagBg} ${theme.tagText} px-3 py-1 rounded text-[10px] font-bold uppercase tracking-wider`}>
                      {blog.category}
                    </div>
                  )}
                </div>

                <div className="p-6 md:p-8 flex flex-col flex-1">
                  <div className="flex items-center gap-3 text-xs text-slate-500 mb-4 font-medium">
                    <div className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5" /> {formattedDate}</div>
                    <span className="w-1 h-1 rounded-full bg-slate-300"></span>
                    <div className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" /> 5 min read</div>
                  </div>

                  {/* Title is normally here, but based on the screenshot it seems they might be in the images. We'll render them here if they aren't provided in images. */}
                  {!(blog.bannerImage?.url?.includes('hero-stock')) && (
                    <h3 className="text-xl font-bold text-[#0D1836] mb-3 group-hover:text-blue-600 transition-colors line-clamp-2 leading-tight">
                      {blog.title}
                    </h3>
                  )}

                  {/* Summary hidden as per request */}

                  <div className="mt-auto pt-2">
                    <Link href={`/blog/${blog.slug}`} className={`inline-flex items-center gap-2 text-sm font-bold ${theme.linkText} transition-colors`}>
                      Read Article <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Toolbar */}
        <div className="flex justify-center mt-4 w-full">
          <div className="flex items-center p-2 bg-white rounded-full border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.06)] pl-3 pr-2 py-2 w-full max-w-4xl overflow-hidden relative">

            <div className="flex items-center gap-2 pr-4 border-r border-slate-100 bg-white relative z-10 shrink-0">
              <div className="w-8 h-8 rounded-full bg-[#0D1836] flex items-center justify-center text-white shrink-0">
                <FileText className="w-4 h-4" />
              </div>
              <span className="font-bold text-[#0D1836] text-sm whitespace-nowrap hidden sm:inline-block">Explore by Topic</span>
            </div>

            {/* Infinite Marquee Container */}
            <div className="flex-1 overflow-hidden relative pl-4">
              <div className="animate-marquee-50 flex items-center gap-3 w-max">
                {[...Array(2)].map((_, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <button className="flex items-center gap-2 px-4 py-2 rounded-full bg-green-50 text-green-700 text-xs font-bold hover:bg-green-100 transition-colors whitespace-nowrap">
                      <Shield className="w-3.5 h-3.5" /> Funding
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-blue-700 text-xs font-bold hover:bg-blue-100 transition-colors whitespace-nowrap">
                      <FileText className="w-3.5 h-3.5" /> Compliance
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-blue-700 text-xs font-bold hover:bg-blue-100 transition-colors whitespace-nowrap">
                      <TrendingUp className="w-3.5 h-3.5" /> Startup Growth
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 rounded-full bg-orange-50 text-orange-700 text-xs font-bold hover:bg-orange-100 transition-colors whitespace-nowrap">
                      <Landmark className="w-3.5 h-3.5" /> Government Schemes
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 rounded-full bg-purple-50 text-purple-700 text-xs font-bold hover:bg-purple-100 transition-colors whitespace-nowrap">
                      <Scale className="w-3.5 h-3.5" /> Tax & Legal
                    </button>
                  </div>
                ))}
              </div>

              {/* Fade out edges for smoothness */}
              <div className="absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-white to-transparent pointer-events-none" />
              <div className="absolute inset-y-0 left-0 w-4 bg-gradient-to-r from-white to-transparent pointer-events-none z-10" />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

