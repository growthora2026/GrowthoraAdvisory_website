"use client";

import { useState, useRef, useEffect, useCallback, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  Calendar,
  Share2,
  Check,
  BookOpen,
  Sparkles,
  ChevronRight,
  Pause,
  Play,
  HelpCircle,
  FileText,
  Shield,
  TrendingUp,
  Landmark,
  Scale,
  PenTool,
} from "lucide-react";

export interface BlogItem {
  title: string;
  slug: string;
  category: string;
  summary?: string;
  datePublished?: string;
  date?: string;
  bannerImage?: { url: string; alt?: string; title?: string };
  image?: string;
  readTime?: string;
  highlight?: string;
  keyPoints?: string[];
}

export interface SuchnaBlogCarouselProps {
  blogs?: any[];
  onConsultation?: (topic?: string) => void;
}

// Fallback curated articles for MSME Business Suchna (when Sanity has fewer items)
const FALLBACK_MSME_BLOGS: BlogItem[] = [
  {
    title: "PMEGP Scheme 2026: Complete Subsidy & Application Guide for MSMEs",
    slug: "make-in-india-2-0",
    category: "Government Schemes",
    highlight: "Up to 35% Subsidy",
    datePublished: "2026-10-12T00:00:00.000Z",
    readTime: "7 min read",
    bannerImage: { url: "/images/insights/pmegp-scheme-2026-guide.jpg", alt: "PMEGP Scheme 2026" },
    summary:
      "Comprehensive breakdown of Prime Minister Employment Generation Programme, 15%-35% margin money subsidies, and bank loan approvals up to ₹50 Lakh.",
    keyPoints: ["₹50L Project Limit", "15-35% Subsidy", "Govt Margin Money"],
  },
  {
    title: "CGTMSE Scheme 2026: Collateral-Free Loans Up to ₹10 Crore",
    slug: "government-loan-for-startup-schemes-apply-2026",
    category: "Funding",
    highlight: "No Collateral Required",
    datePublished: "2026-10-08T00:00:00.000Z",
    readTime: "8 min read",
    bannerImage: { url: "/images/insights/cgtmse-eligibility-2026.jpg", alt: "CGTMSE Scheme 2026" },
    summary:
      "How micro & small enterprises can secure up to ₹10 Crore working capital and term loans without pledging property or third-party guarantee.",
    keyPoints: ["Up to ₹10 Cr Limit", "85% Guarantee Cover", "Low Bank Interest"],
  },
  {
    title: "Mudra Loan vs CGTMSE: Which Scheme is Best for Your Business?",
    slug: "mudra-loan-vs-cgtmse-2026",
    category: "Funding",
    highlight: "Loan Comparison",
    datePublished: "2026-10-04T00:00:00.000Z",
    readTime: "6 min read",
    bannerImage: { url: "/images/insights/mudra-loan-vs-cgtmse-2026.jpg", alt: "Mudra Loan vs CGTMSE" },
    summary:
      "Compare PMMY Mudra loans (up to ₹20 Lakh) with CGTMSE guarantee loans (up to ₹10 Crore) to pick the right funding structure for your scale.",
    keyPoints: ["Shishu / Tarun / Kishore", "Zero Mortgage", "Fast Approval"],
  },
  {
    title: "ZED Certification for MSMEs: Up to 80% Subsidy & Quality Edge",
    slug: "zed-certification-msme-guide",
    category: "Certifications",
    highlight: "80% Govt Subsidy",
    datePublished: "2026-09-28T00:00:00.000Z",
    readTime: "6 min read",
    bannerImage: { url: "/images/insights/zed-certification-msme-guide.jpg", alt: "ZED Certification MSME" },
    summary:
      "Step-by-step roadmap for Bronze, Silver, and Gold Zero Defect Zero Effect certifications with concessional bank interest and GeM tender benefits.",
    keyPoints: ["80% Subsidy on Fees", "GeM Tender Points", "Loan Concessions"],
  },
  {
    title: "AI Startup in India 2026: Grants, Seed Funds & Founder Guide",
    slug: "ai-startup-in-india-2026-guide-for-founders",
    category: "Startup Growth",
    highlight: "Compute & Grant Funds",
    datePublished: "2026-09-23T00:00:00.000Z",
    readTime: "5 min read",
    bannerImage: { url: "/images/insights/100-crore-business-roadmap-india.png", alt: "AI Startup India 2026" },
    summary:
      "Complete guide for artificial intelligence ventures navigating DPIIT recognition, IndiaAI compute grants, IP patent fast-tracking, and seed rounds.",
    keyPoints: ["IndiaAI Mission", "DPIIT Recognition", "Patent Fast-Track"],
  },
  {
    title: "TIDE 2.0 Scheme: Funding, Eligibility and How to Apply",
    slug: "tide-2-0-scheme-funding-eligibility-apply",
    category: "Startup Growth",
    highlight: "Up to ₹50L Prototyping",
    datePublished: "2026-09-14T00:00:00.000Z",
    readTime: "7 min read",
    bannerImage: { url: "/images/insights/msme-subsidy-schemes-india-2026.jpg", alt: "TIDE 2.0 Scheme" },
    summary:
      "How tech startups can leverage MeitY TIDE 2.0 grants for prototyping, POC validation, and commercialization through premier incubation centers.",
    keyPoints: ["MeitY Support", "Incubation Grant", "Commercialization"],
  },
  {
    title: "Scaling Your MSME from ₹1 Cr to ₹10 Cr Revenue: A Playbook",
    slug: "scaling-msme-revenue-playbook-india",
    category: "Business Growth",
    highlight: "Scale-Up Playbook",
    datePublished: "2026-08-18T00:00:00.000Z",
    readTime: "9 min read",
    bannerImage: { url: "/images/insights/breaking-5-crore-revenue-plateau-india.jpg", alt: "Scaling MSME Revenue" },
    summary:
      "Practical execution blueprint for product line expansion, financial restructuring, team delegation, and institutional working capital in India.",
    keyPoints: ["Revenue Roadmap", "Working Capital", "Delegation Systems"],
  },
  {
    title: "Section 80-IAC Tax Exemption: 3-Year 100% Tax Holiday Guide",
    slug: "80-iac-tax-exemption-startup-india",
    category: "Compliance",
    highlight: "100% Income Tax Relief",
    datePublished: "2026-08-10T00:00:00.000Z",
    readTime: "10 min read",
    bannerImage: { url: "/images/insights/80-iac-tax-exemption-startup-india.jpg", alt: "Section 80-IAC Tax Exemption" },
    summary:
      "Eligible DPIIT startups can claim 100% income tax exemption for any 3 consecutive assessment years. Review statutory criteria and IMB filings.",
    keyPoints: ["3-Yr Tax Holiday", "Turnover < ₹100 Cr", "IMB Certification"],
  },
  {
    title: "Udyam Registration 2026: 10 Major Government Benefits Unlocked",
    slug: "udyam-registration-2026",
    category: "Government Schemes",
    highlight: "Essential MSME ID",
    datePublished: "2026-08-02T00:00:00.000Z",
    readTime: "5 min read",
    bannerImage: { url: "/images/insights/udyam-registration-2026.jpg", alt: "Udyam Registration Benefits" },
    summary:
      "Why every Indian business must register on Udyam: priority lending, electricity tariff rebates, delayed payment protections, and tender fee waivers.",
    keyPoints: ["Delayed Payment Cover", "Subsidized Loans", "Tender Exemption"],
  },
];

const CATEGORIES = [
  "All",
  "Government Schemes",
  "Funding",
  "Startup Growth",
  "Compliance",
  "Certifications",
] as const;

export function SuchnaBlogCarousel({ blogs = [], onConsultation }: SuchnaBlogCarouselProps) {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const scrollRef = useRef<HTMLDivElement>(null);
  const autoPlayRef = useRef<NodeJS.Timeout | null>(null);

  // Normalize blogs from Sanity and merge with fallback if needed
  const normalizedBlogs = useMemo<BlogItem[]>(() => {
    if (blogs && blogs.length > 0) {
      // Map Sanity posts to unified schema
      const mappedSanity = blogs.map((b) => ({
        title: b.title,
        slug: b.slug,
        category: b.category || "Government Schemes",
        summary: b.summary || b.description || "In-depth guide and advisory from Growthora MSME specialists.",
        datePublished: b.datePublished || b.date,
        bannerImage: b.bannerImage?.url
          ? b.bannerImage
          : { url: b.image || "/images/insights/pmegp-scheme-2026-guide.jpg", alt: b.title },
        readTime: b.readTime || "6 min read",
        highlight: b.highlight || "Expert Advisory",
        keyPoints: b.keyPoints || ["Official Portal", "Detailed Checklist", "Expert Guidance"],
      }));

      // If Sanity has fewer than 4 posts, append fallback to create an impressive carousel
      if (mappedSanity.length < 5) {
        const existingSlugs = new Set(mappedSanity.map((p) => p.slug));
        const additional = FALLBACK_MSME_BLOGS.filter((fb) => !existingSlugs.has(fb.slug));
        return [...mappedSanity, ...additional];
      }

      return mappedSanity;
    }

    return FALLBACK_MSME_BLOGS;
  }, [blogs]);

  // Filter posts based on category
  const filteredBlogs = useMemo(() => {
    if (activeCategory === "All") return normalizedBlogs;
    const catLower = activeCategory.toLowerCase();
    return normalizedBlogs.filter((post) => {
      const pCat = (post.category || "").toLowerCase();
      if (catLower === "government schemes") {
        return pCat.includes("scheme") || pCat.includes("govt") || pCat.includes("yojna") || pCat.includes("government");
      }
      if (catLower === "funding") {
        return pCat.includes("funding") || pCat.includes("loan") || pCat.includes("finance") || pCat.includes("subsidy");
      }
      if (catLower === "startup growth") {
        return pCat.includes("startup") || pCat.includes("growth") || pCat.includes("scale");
      }
      if (catLower === "compliance") {
        return pCat.includes("compliance") || pCat.includes("tax") || pCat.includes("legal");
      }
      if (catLower === "certifications") {
        return pCat.includes("cert") || pCat.includes("zed") || pCat.includes("iso");
      }
      return pCat.includes(catLower);
    });
  }, [normalizedBlogs, activeCategory]);

  // Card Color Themes matching Home Page
  const getCardTheme = (index: number, category: string) => {
    const cat = category.toLowerCase();
    if (cat.includes("fund") || cat.includes("loan")) {
      return {
        tagBg: "bg-emerald-100",
        tagText: "text-emerald-800",
        border: "border-emerald-200",
        linkText: "text-emerald-700 hover:text-emerald-900",
        dot: "bg-emerald-600",
      };
    }
    if (cat.includes("scheme") || cat.includes("govt")) {
      return {
        tagBg: "bg-orange-100",
        tagText: "text-orange-800",
        border: "border-orange-200",
        linkText: "text-orange-700 hover:text-orange-900",
        dot: "bg-orange-600",
      };
    }
    if (cat.includes("startup") || cat.includes("growth")) {
      return {
        tagBg: "bg-blue-100",
        tagText: "text-blue-800",
        border: "border-blue-200",
        linkText: "text-blue-700 hover:text-blue-900",
        dot: "bg-blue-600",
      };
    }
    if (cat.includes("cert") || cat.includes("tax") || cat.includes("compliance")) {
      return {
        tagBg: "bg-purple-100",
        tagText: "text-purple-800",
        border: "border-purple-200",
        linkText: "text-purple-700 hover:text-purple-900",
        dot: "bg-purple-600",
      };
    }
    const themes = [
      {
        tagBg: "bg-emerald-100",
        tagText: "text-emerald-800",
        border: "border-emerald-200",
        linkText: "text-emerald-700 hover:text-emerald-900",
        dot: "bg-emerald-600",
      },
      {
        tagBg: "bg-blue-100",
        tagText: "text-blue-800",
        border: "border-blue-200",
        linkText: "text-blue-700 hover:text-blue-900",
        dot: "bg-blue-600",
      },
      {
        tagBg: "bg-orange-100",
        tagText: "text-orange-800",
        border: "border-orange-200",
        linkText: "text-orange-700 hover:text-orange-900",
        dot: "bg-orange-600",
      },
    ];
    return themes[index % themes.length];
  };

  // Scroll controls (like home page)
  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const { current } = scrollRef;
      const scrollAmount = direction === "left" ? -400 : 400;
      current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  // Check scroll position
  const updateScrollState = useCallback(() => {
    if (!scrollRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
    setCanScrollLeft(scrollLeft > 10);
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);

    const cardWidth = 390;
    const idx = Math.round(scrollLeft / cardWidth);
    setCurrentIndex(Math.min(Math.max(idx, 0), filteredBlogs.length - 1));
  }, [filteredBlogs.length]);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    updateScrollState();
    el.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState);
    return () => {
      el.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, [updateScrollState]);

  // Jump directly to card via pagination dot
  const scrollToIndex = (index: number) => {
    if (!scrollRef.current) return;
    const container = scrollRef.current;
    const cards = container.children;
    if (cards[index]) {
      (cards[index] as HTMLElement).scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "start",
      });
    }
  };

  // Autoplay advances every 4.5s
  useEffect(() => {
    if (isPaused || filteredBlogs.length <= 1) {
      if (autoPlayRef.current) clearInterval(autoPlayRef.current);
      return;
    }

    autoPlayRef.current = setInterval(() => {
      if (!scrollRef.current) return;
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      if (scrollLeft >= scrollWidth - clientWidth - 20) {
        scrollRef.current.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        scroll("right");
      }
    }, 4500);

    return () => {
      if (autoPlayRef.current) clearInterval(autoPlayRef.current);
    };
  }, [isPaused, filteredBlogs.length]);

  // Share handler
  const handleShare = async (e: React.MouseEvent, post: BlogItem) => {
    e.preventDefault();
    e.stopPropagation();
    const fullUrl = `${window.location.origin}/blog/${post.slug}`;
    if (navigator.share) {
      try {
        await navigator.share({
          title: post.title,
          text: post.summary,
          url: fullUrl,
        });
        return;
      } catch {
        // cancelled
      }
    }
    navigator.clipboard.writeText(fullUrl);
    setCopiedSlug(post.slug);
    setTimeout(() => setCopiedSlug(null), 2500);
  };

  return (
    <section
      id="suchna-blogs"
      className="pt-10 pb-16 lg:py-20 bg-gradient-to-b from-white via-[#fcfbf9] to-white border-y border-slate-200/80 relative overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Decorative ambient background accents */}
      <div className="absolute top-0 right-0 -mr-24 -mt-24 w-96 h-96 bg-amber-100/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 -ml-24 -mb-24 w-96 h-96 bg-orange-100/30 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Header Section (matching Home Page pattern & Business Suchna branding) */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <PenTool className="w-5 h-5 text-[#e05626]" />
              <span className="font-extrabold text-[#e05626] text-xs tracking-wider uppercase">
                INSIGHTS &amp; STRATEGIES
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#e05626] animate-pulse" />
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0D1836] font-display tracking-tight leading-tight">
              Latest Insights &amp; Strategies{" "}
              <span className="text-[#e05626] text-2xl sm:text-3xl lg:text-4xl block sm:inline font-sans font-bold">
                (योजना एवं व्यापार ब्लॉग्स)
              </span>
            </h2>

            <p className="text-slate-600 text-sm sm:text-base mt-2 max-w-2xl leading-relaxed">
              Actionable advice on government schemes, collateral-free funding, compliance, and growth from Growthora specialists.
            </p>
          </div>

          {/* Action buttons & carousel navigation */}
          <div className="flex items-center flex-wrap gap-3 self-start lg:self-end">
            
            {/* Autoplay Pause / Play toggle */}
            {/* 
             */}

            {/* View All Articles Button */}
            <Link
              href="/blog"
              className="hidden sm:flex items-center gap-2 px-6 py-2.5 bg-[#0D1836] text-white font-bold rounded-full hover:bg-[#e05626] transition-colors text-sm shadow-2xs active:scale-95"
            >
              View All Articles <ArrowRight className="w-4 h-4" />
            </Link>

            {/* Scroll Navigation Arrows */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scroll("left")}
                disabled={!canScrollLeft}
                aria-label="Scroll left"
                className={`w-10 h-10 rounded-full border flex items-center justify-center transition-all cursor-pointer ${
                  canScrollLeft
                    ? "bg-white border-slate-300 text-slate-700 hover:bg-slate-50 hover:text-slate-900 shadow-2xs active:scale-95"
                    : "bg-slate-100 border-slate-200 text-slate-300 cursor-not-allowed opacity-60"
                }`}
              >
                <ArrowLeft className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={() => scroll("right")}
                disabled={!canScrollRight}
                aria-label="Scroll right"
                className={`w-10 h-10 rounded-full border flex items-center justify-center transition-all cursor-pointer ${
                  canScrollRight
                    ? "bg-white border-slate-300 text-slate-700 hover:bg-slate-50 hover:text-slate-900 shadow-2xs active:scale-95"
                    : "bg-slate-100 border-slate-200 text-slate-300 cursor-not-allowed opacity-60"
                }`}
              >
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>

          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-6 scrollbar-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setActiveCategory(cat);
                  if (scrollRef.current) {
                    scrollRef.current.scrollTo({ left: 0, behavior: "smooth" });
                  }
                }}
                className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all whitespace-nowrap cursor-pointer flex items-center gap-1.5 ${
                  isActive
                    ? "bg-[#0D1836] text-white shadow-xs"
                    : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50 hover:text-slate-900"
                }`}
              >
                <span>{cat}</span>
              </button>
            );
          })}
        </div>

        {/* Carousel Scroll Track */}
        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto pb-8 snap-x snap-mandatory hide-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {filteredBlogs.map((blog, index) => {
            const formattedDate = blog.datePublished
              ? new Date(blog.datePublished).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })
              : blog.date || "Recent";

            const theme = getCardTheme(index, blog.category);
            const imageUrl =
              blog.bannerImage?.url ||
              blog.image ||
              "/images/insights/pmegp-scheme-2026-guide.jpg";

            return (
              <motion.article
                key={blog.slug || index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: index * 0.08 }}
                className="w-[85vw] sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] flex-shrink-0 snap-start bg-white rounded-3xl border border-slate-200/90 overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-xl group flex flex-col justify-between transition-all duration-300"
              >
                <div>
                  
                  {/* Card Media Header */}
                  <div className="h-60 sm:h-64 w-full bg-slate-100 relative overflow-hidden">
                    <Image
                      src={imageUrl}
                      alt={blog.bannerImage?.alt || blog.title}
                      fill
                      sizes="(max-width: 640px) 85vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />

                    {/* Gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-black/20" />

                    {/* Category Tag on top-left */}
                    {blog.category && (
                      <div className="absolute top-4 left-4">
                        <span
                          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-[11px] font-extrabold uppercase tracking-wider border backdrop-blur-md shadow-2xs ${theme.tagBg} ${theme.tagText} ${theme.border}`}
                        >
                          <span className={`w-1.5 h-1.5 rounded-full ${theme.dot}`} />
                          {blog.category}
                        </span>
                      </div>
                    )}

                    {/* Read Time on top-right */}
                    <div className="absolute top-4 right-4 flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-900/80 backdrop-blur-md text-white text-[11px] font-medium shadow-2xs">
                      <Clock className="w-3 h-3 text-amber-300" />
                      <span>{blog.readTime || "6 min read"}</span>
                    </div>

                    {/* Bottom Highlight Chip & Share Button */}
                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                      {blog.highlight ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/95 backdrop-blur-md text-slate-900 text-xs font-extrabold shadow-sm">
                          <Sparkles className="w-3 h-3 text-[#e05626]" />
                          <span>{blog.highlight}</span>
                        </span>
                      ) : (
                        <div />
                      )}

                      <button
                        type="button"
                        onClick={(e) => handleShare(e, blog)}
                        title="Share Article Link"
                        className="p-1.5 rounded-lg bg-black/60 hover:bg-[#e05626] text-white backdrop-blur-md transition-colors cursor-pointer"
                      >
                        {copiedSlug === blog.slug ? (
                          <Check className="w-3.5 h-3.5 text-emerald-300" />
                        ) : (
                          <Share2 className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>

                  </div>

                  {/* Card Content Body */}
                  <div className="p-6 md:p-7 flex flex-col flex-1">
                    
                    {/* Meta Row: Date & Author */}
                    <div className="flex items-center gap-3 text-xs text-slate-500 mb-3 font-medium">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-slate-400" />
                        <span>{formattedDate}</span>
                      </div>
                      <span className="w-1 h-1 rounded-full bg-slate-300" />
                      <div className="text-slate-600 font-semibold">Growthora Advisory</div>
                    </div>

                    {/* Title */}
                    <h3 className="text-lg sm:text-xl font-bold text-[#0D1836] mb-3 group-hover:text-[#e05626] transition-colors line-clamp-2 leading-tight">
                      <Link href={`/blog/${blog.slug}`}>
                        {blog.title}
                      </Link>
                    </h3>

                    {/* Summary */}
                    {blog.summary && (
                      <p className="text-slate-600 text-xs sm:text-sm line-clamp-2 leading-relaxed mb-4">
                        {blog.summary}
                      </p>
                    )}

                    {/* Key Highlights Micro Tags */}
                    {blog.keyPoints && blog.keyPoints.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mb-2">
                        {blog.keyPoints.slice(0, 3).map((pt, idx) => (
                          <span
                            key={idx}
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-50 border border-slate-200/80 text-[11px] font-semibold text-slate-700"
                          >
                            <span className="text-[#e05626] font-bold">✓</span>
                            {pt}
                          </span>
                        ))}
                      </div>
                    )}

                  </div>

                </div>

                {/* Card Footer Actions */}
                <div className="px-6 md:px-7 pb-6 pt-3 border-t border-slate-100 flex items-center justify-between gap-2 bg-slate-50/40">
                  <Link
                    href={`/blog/${blog.slug}`}
                    className={`inline-flex items-center gap-1.5 text-sm font-bold ${theme.linkText} transition-colors group/link`}
                  >
                    <span>Read Article</span>
                    <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                  </Link>

                  {onConsultation && (
                    <button
                      type="button"
                      onClick={() => onConsultation(blog.title)}
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500 hover:text-slate-900 bg-white hover:bg-slate-100 border border-slate-200 px-2.5 py-1 rounded-lg transition-all cursor-pointer shadow-2xs"
                    >
                      <HelpCircle className="w-3 h-3 text-amber-600" />
                      <span>Ask Expert</span>
                    </button>
                  )}
                </div>

              </motion.article>
            );
          })}
        </div>

        {/* Carousel Pagination Progress Dots */}
        <div className="flex items-center justify-center gap-2 mt-2 mb-8">
          {filteredBlogs.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => scrollToIndex(idx)}
              aria-label={`Jump to article ${idx + 1}`}
              className={`transition-all rounded-full cursor-pointer ${
                currentIndex === idx
                  ? "w-8 h-2 bg-[#0D1836]"
                  : "w-2 h-2 bg-slate-200 hover:bg-slate-300"
              }`}
            />
          ))}
        </div>

        {/* Bottom Toolbar: Explore by Topic (matching Home Page implementation) */}
        <div className="flex justify-center mt-2 w-full">
          <div className="flex items-center p-2 bg-white rounded-full border border-slate-200/90 shadow-[0_8px_30px_rgb(0,0,0,0.06)] pl-3 pr-2 py-2 w-full max-w-4xl overflow-hidden relative">

            <div className="flex items-center gap-2 pr-4 border-r border-slate-200 bg-white relative z-10 shrink-0">
              <div className="w-8 h-8 rounded-full bg-[#0D1836] flex items-center justify-center text-white shrink-0">
                <FileText className="w-4 h-4" />
              </div>
              <span className="font-bold text-[#0D1836] text-xs sm:text-sm whitespace-nowrap hidden sm:inline-block">
                Explore by Topic
              </span>
            </div>

            {/* Infinite Marquee Container */}
            <div className="flex-1 overflow-hidden relative pl-4">
              <div className="animate-marquee-50 flex items-center gap-3 w-max">
                {[...Array(2)].map((_, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setActiveCategory("Funding")}
                      className="flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold hover:bg-emerald-100 transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <Shield className="w-3.5 h-3.5" /> Funding &amp; Loans
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveCategory("Government Schemes")}
                      className="flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-orange-50 text-orange-800 text-xs font-bold hover:bg-orange-100 transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <Landmark className="w-3.5 h-3.5" /> Government Schemes
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveCategory("Startup Growth")}
                      className="flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-blue-50 text-blue-800 text-xs font-bold hover:bg-blue-100 transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <TrendingUp className="w-3.5 h-3.5" /> Startup Growth
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveCategory("Certifications")}
                      className="flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-purple-50 text-purple-800 text-xs font-bold hover:bg-purple-100 transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <Scale className="w-3.5 h-3.5" /> Certifications &amp; ZED
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveCategory("Compliance")}
                      className="flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-amber-50 text-amber-800 text-xs font-bold hover:bg-amber-100 transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <FileText className="w-3.5 h-3.5" /> Compliance &amp; Tax
                    </button>
                  </div>
                ))}
              </div>

              {/* Fade out edges */}
              <div className="absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-white to-transparent pointer-events-none" />
              <div className="absolute inset-y-0 left-0 w-4 bg-gradient-to-r from-white to-transparent pointer-events-none z-10" />
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
