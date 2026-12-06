"use client";

import React from "react";
import Link from "next/link";
import "./blog-page.css";

interface BlogPageHeaderProps {
  onCategorySelect?: (category: string) => void;
  selectedCategory?: string;
}

export function BlogPageHeader({ onCategorySelect, selectedCategory }: BlogPageHeaderProps) {
  const navItems = [
    { label: "All", category: "All" },
    { label: "Funding", category: "Government Funding" },
    { label: "Government Schemes", category: "Government Schemes" },
    { label: "Certifications", category: "Certificates" },
    { label: "Startup Guides", category: "Startup Schemes" },
  ];

  return (
    <div className="blog-insights-header">
      <div className="blog-insights-header-container">
        <div className="blog-header-left">
          <span className="blog-header-brand">GROWTHORA BLOG</span>
          <span className="blog-header-subtitle">Business Updates & Resources</span>
        </div>
        <div className="blog-header-right">
          <nav className="blog-header-nav" aria-label="Blog Navigation">
            {navItems.map((item, index) => {
              const isActive = selectedCategory === item.category;
              return (
                <button
                  key={index}
                  type="button"
                  onClick={() => onCategorySelect && onCategorySelect(item.category)}
                  className={`blog-header-link ${isActive ? "text-[#2563EB] font-semibold" : ""}`}
                  style={{ background: "none", border: "none", cursor: "pointer" }}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>
      </div>
    </div>
  );
}

export default BlogPageHeader;
