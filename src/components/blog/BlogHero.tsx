"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { ArrowRight, Search, Clock, Calendar, User, X } from "lucide-react";
import { BLOG_POSTS, BlogPostData } from "@/data/blogData";
import "./blog-page.css";

interface BlogHeroProps {
  posts?: any[];
  searchQuery?: string;
  onSearchChange?: (val: string) => void;
  selectedCategory?: string;
  onCategorySelect?: (category: string) => void;
  onSearchSubmit?: () => void;
}

const TRENDING_CATEGORIES = [
  "Government Scheme",
  "Startup Schemes",
  "Certifications",
  "Business Growth",
];

function formatHeroCategory(cat?: string): string {
  if (!cat) return "Government Scheme";
  const trimmed = cat.trim();
  const lower = trimmed.toLowerCase();
  if (lower === "infromal blog" || lower === "informal blog") return "Informal Blog";
  if (lower.includes("scheme") || lower.includes("yojna") || lower.includes("yojana")) return "Government Scheme";
  if (lower.includes("loan") || lower.includes("funding")) return "Funding & Loans";
  if (lower.includes("certif")) return "Certificates";
  return trimmed;
}

export function BlogHero({
  posts = [],
  searchQuery = "",
  onSearchChange,
  selectedCategory = "All",
  onCategorySelect,
  onSearchSubmit,
}: BlogHeroProps) {
  const [mounted, setMounted] = useState(false);
  const [showRecommendations, setShowRecommendations] = useState(false);
  const [localSearch, setLocalSearch] = useState(searchQuery);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setLocalSearch(searchQuery);
  }, [searchQuery]);

  // Merge Sanity posts with fallback posts
  const formattedPosts: BlogPostData[] = useMemo(() => {
    if (posts && posts.length > 0) {
      return posts.map((p, idx) => ({
        id: p._id || p.id || `sanity-blog-${idx}`,
        slug: p.slug || "",
        title: p.title || "Untitled Article",
        category: formatHeroCategory(p.category),
        date: p.datePublished
          ? new Date(p.datePublished).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
          })
          : "Recent",
        author: p.author || "Growthora",
        readTime: p.minutes ? `${p.minutes} min read` : "5 min read",
        featured: idx === 0,
        image:
          p.bannerImage?.url ||
          p.image ||
          "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80",
        description: p.summary || p.description || "",
        link: p.slug ? `/blog/${p.slug}` : "/blog",
        tags: p.keywords || [],
      }));
    }
    return BLOG_POSTS;
  }, [posts]);

  const mainFeatured = formattedPosts[0] || BLOG_POSTS[0];

  // Dynamically compute 3 related recommendation posts
  const relatedPosts = useMemo(() => {
    if (!mainFeatured) return [];
    const others = formattedPosts.filter(
      (p) => p.slug !== mainFeatured.slug && (p.id !== mainFeatured.id)
    );

    // Match by category
    const matched = others.filter(
      (post) =>
        post.category &&
        mainFeatured.category &&
        post.category.toLowerCase().includes(mainFeatured.category.toLowerCase())
    );

    if (matched.length >= 3) {
      return matched.slice(0, 3);
    }

    const remaining = others.filter((post) => !matched.includes(post));
    const combined = [...matched, ...remaining];

    // If fewer than 3, backfill from fallback
    if (combined.length < 3) {
      const fallbackRemaining = BLOG_POSTS.filter(
        (bp) => bp.slug !== mainFeatured.slug && !combined.some((c) => c.slug === bp.slug)
      );
      return [...combined, ...fallbackRemaining].slice(0, 3);
    }

    return combined.slice(0, 3);
  }, [mainFeatured, formattedPosts]);

  const handleFeaturedCardClick = () => {
    setShowRecommendations((prev) => !prev);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSearchChange) {
      onSearchChange(localSearch);
    }
    if (onSearchSubmit) {
      onSearchSubmit();
    }
  };

  const handleCategoryClick = (cat: string) => {
    if (onCategorySelect) {
      onCategorySelect(cat);
    }
  };

  return (
    <section className={`blog-hero ${mounted ? "is-visible" : ""}`}>
      <div className="blog-hero-container">

        {/* Left Side */}
        <div className="blog-hero-left">
          <div className="blog-breadcrumb">
            <Link href="/">Home</Link> / <span>Blog</span>
          </div>

          <div className="blog-eyebrow">
            GROWTHORA BLOG • BUSINESS RESOURCES
          </div>

          <h1 className="blog-main-heading">
            Ideas That Help<br />
            Businesses<br />
            <span className="blog-highlight-orange">Move Forward.</span>
          </h1>

          <p className="blog-description">
            Practical insights on funding, government schemes, business compliance, certifications and startup growth.
          </p>

          <form className="blog-search-wrapper" onSubmit={handleSearchSubmit}>
            <div className="blog-search-input-container">
              <Search className="blog-search-icon" size={19} />
              <input
                type="text"
                className="blog-search-input"
                placeholder="Search articles, schemes, funding, compliance..."
                value={localSearch}
                onChange={(e) => {
                  setLocalSearch(e.target.value);
                  if (onSearchChange) onSearchChange(e.target.value);
                }}
              />
              <button type="submit" className="blog-search-btn">
                Search <ArrowRight size={15} />
              </button>
            </div>
          </form>

          <div className="blog-trending">
            <span className="blog-trending-label">Trending:</span>
            <div className="blog-trending-pills">
              {TRENDING_CATEGORIES.map((cat, idx) => {
                const isActive =
                  selectedCategory.toLowerCase() === cat.toLowerCase() ||
                  (cat === "Government Scheme" && selectedCategory === "Government Schemes");
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleCategoryClick(cat)}
                    className={`blog-category-pill ${isActive ? "active" : ""}`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Side */}
        <div
          className={`blog-hero-right ${showRecommendations ? "recommendations-open" : "recommendations-closed"
            }`}
        >
          {mainFeatured && (
            <div
              className={`blog-featured-card ${showRecommendations ? "is-active" : ""}`}
              onClick={handleFeaturedCardClick}
              role="button"
              tabIndex={0}
              aria-expanded={showRecommendations}
              title={
                showRecommendations
                  ? "Click to hide recommendations"
                  : "Click to view related recommendations"
              }
            >
              <Link
                href={mainFeatured.link || `/blog/${mainFeatured.slug}`}
                className="blog-featured-img-wrap"
                onClick={(e) => e.stopPropagation()}
              >
                {mainFeatured.image && (
                  <img
                    src={mainFeatured.image}
                    alt={mainFeatured.title}
                    className="blog-featured-img"
                  />
                )}
              </Link>

              <div className="blog-featured-content">
                <div className="blog-featured-meta">
                  <span className="blog-badge-featured">FEATURED</span>
                  <span className="blog-card-category">{mainFeatured.category}</span>
                </div>

                <Link
                  href={mainFeatured.link || `/blog/${mainFeatured.slug}`}
                  className="blog-featured-title-link"
                  onClick={(e) => e.stopPropagation()}
                >
                  <h2 className="blog-featured-title">{mainFeatured.title}</h2>
                </Link>

                {/* Interactive Recommendation Drawer Toggle */}
                <div className="blog-featured-toggle-btn">
                  <span>
                    {showRecommendations
                      ? "Hide recommendations ←"
                      : "Related Articles (3) →"}
                  </span>
                </div>

                <Link
                  href={mainFeatured.link || `/blog/${mainFeatured.slug}`}
                  className="blog-featured-follow-link"
                  onClick={(e) => e.stopPropagation()}
                >
                  Read full article →
                </Link>

                <div className="blog-card-footer" onClick={(e) => e.stopPropagation()}>
                  <span className="blog-card-readtime">
                    <Calendar size={13} /> {mainFeatured.date} • <User size={13} /> {mainFeatured.author}
                  </span>
                  <Link
                    href={mainFeatured.link || `/blog/${mainFeatured.slug}`}
                    className="blog-card-arrow-btn"
                    aria-label={`Read ${mainFeatured.title}`}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <ArrowRight size={15} />
                  </Link>
                </div>
              </div>
            </div>
          )}

          {/* Expandable Recommendation Panel */}
          <div
            className={`blog-mini-cards ${showRecommendations ? "panel-open" : "panel-closed"
              }`}
          >
            <div className="blog-mini-cards-header">
              <span className="blog-mini-cards-title">Recommended Articles</span>
              <button
                type="button"
                className="blog-mini-cards-close"
                onClick={(e) => {
                  e.stopPropagation();
                  setShowRecommendations(false);
                }}
                aria-label="Close recommendations"
              >
                <X size={14} />
              </button>
            </div>

            {relatedPosts.map((card, idx) => (
              <Link
                key={card.id || card.slug || idx}
                href={card.link || `/blog/${card.slug}`}
                className={`blog-mini-card stagger-${idx + 1}`}
              >
                {card.image && (
                  <div className="blog-mini-card-img-wrap">
                    <img src={card.image} alt={card.title} className="blog-mini-card-img" />
                  </div>
                )}
                <div className="blog-mini-card-content">
                  <span className="blog-card-category">{card.category}</span>
                  <h3 className="blog-mini-title">{card.title}</h3>
                  <div className="blog-card-footer">
                    <span className="blog-card-readtime">
                      <Clock size={12} /> {card.date}
                    </span>
                    <span className="blog-card-arrow-btn">
                      <ArrowRight size={13} />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}

export default BlogHero;
