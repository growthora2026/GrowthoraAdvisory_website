"use client";

import { useState } from "react";
import Link from "next/link";
import { FEATURED_SCHEMES } from "@/lib/site";

const featured = FEATURED_SCHEMES.slice(0, 4);
const ORANGE = "#F67537";

export function DarkSidebarSchemesCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % featured.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + featured.length) % featured.length);
  };

  const currentScheme = featured[currentIndex];

  return (
    <div className="rounded-2xl border border-white/5 bg-[#1C1A24] p-5 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <h4 className="text-[0.85rem] font-bold uppercase tracking-wider text-white">
          Latest Schemes
        </h4>
        <div className="flex gap-2">
          <button
            onClick={handlePrev}
            className="flex h-7 w-7 items-center justify-center rounded-full bg-white/10 text-neutral-300 transition-colors hover:bg-white/20"
            aria-label="Previous scheme"
          >
            <svg width="12" height="12" viewBox="0 0 16 16" fill="none">
              <path d="M10 12L6 8L10 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button
            onClick={handleNext}
            className="flex h-7 w-7 items-center justify-center rounded-full bg-white/10 text-neutral-300 transition-colors hover:bg-white/20"
            aria-label="Next scheme"
          >
            <svg width="12" height="12" viewBox="0 0 16 16" fill="none">
              <path d="M6 4L10 8L6 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>
      
      <div className="relative overflow-hidden rounded-lg bg-[#25232F] p-5 text-white border border-white/5">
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
          className="inline-flex items-center gap-1.5 text-[0.8rem] font-semibold transition-colors hover:text-white"
          style={{ color: ORANGE }}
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
