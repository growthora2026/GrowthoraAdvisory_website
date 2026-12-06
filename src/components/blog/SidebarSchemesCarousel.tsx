"use client";

import { useState } from "react";
import Link from "next/link";
import { FEATURED_SCHEMES } from "@/lib/site";

const featured = FEATURED_SCHEMES.slice(0, 4);
const ORANGE = "oklch(0.72 0.13 52)";

export function SidebarSchemesCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % featured.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + featured.length) % featured.length);
  };

  const currentScheme = featured[currentIndex];

  return (
    <div className="rounded-xl border border-neutral-200 bg-[#F1E9DF] p-5 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <h4 className="text-[0.85rem] font-bold uppercase tracking-wider text-ink">
          Latest Schemes
        </h4>
        <div className="flex gap-2">
          <button
            onClick={handlePrev}
            className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-neutral-600 transition-colors hover:bg-neutral-100"
            aria-label="Previous scheme"
          >
            <svg width="12" height="12" viewBox="0 0 16 16" fill="none">
              <path d="M10 12L6 8L10 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button
            onClick={handleNext}
            className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-neutral-600 transition-colors hover:bg-neutral-100"
            aria-label="Next scheme"
          >
            <svg width="12" height="12" viewBox="0 0 16 16" fill="none">
              <path d="M6 4L10 8L6 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>
      
      <div className="relative overflow-hidden rounded-lg bg-evergreen-900 p-5 text-white">
        <span
          className="mb-2 block text-[0.68rem] font-bold uppercase tracking-[0.12em]"
          style={{ color: ORANGE }}
        >
          {currentScheme.tag}
        </span>
        <h5 className="mb-2 font-display text-[1.1rem] font-bold leading-tight">
          {currentScheme.name}
        </h5>
        <p className="mb-4 text-[0.8rem] leading-relaxed text-white/70 line-clamp-3">
          {currentScheme.about}
        </p>
        <Link
          href={`/govtschemes/${currentScheme.slug}`}
          className="inline-flex items-center gap-1.5 text-[0.8rem] font-semibold text-brass-400 transition-colors hover:text-brass-300"
        >
          View Details
          <svg width="12" height="12" viewBox="0 0 16 16" fill="none">
            <path d="M3 8H13M9 4L13 8L9 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Link>
      </div>
    </div>
  );
}
