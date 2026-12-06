"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { MSME_SUMMITS, MsmeSummitItem } from "@/data/suchnaSummitData";

interface SchemesAndTrackerProps {
  onApply: (schemeName: string, schemeSlug?: string) => void;
  onTrack: (summitOrId?: string | MsmeSummitItem | any) => void;
  onOpenCompare?: () => void;
}

const SCHEME_DEADLINES: Record<string, string> = {
  pmegp: "Active for FY 2026-27",
  cgtmse: "Year-Round Guarantee",
  mudra: "Fast-Track Bank Sanction",
  standup: "Special Women / SC / ST Quota",
};

const SCHEMES = [
  {
    id: "pmegp",
    title: "PMEGP",
    subtitle: "Prime Minister's Employment Generation Programme",
    amount: "Upto ₹50 Lakh",
    image: "/images/suchna_scheme_pmegp.jpg",
    type: "Subsidy",
  },
  {
    id: "cgtmse",
    title: "CGTMSE",
    subtitle: "Credit Guarantee for Micro & Small Enterprises",
    amount: "Upto ₹5 Crore",
    image: "/images/suchna_scheme_cgtmse.jpg",
    type: "Guarantee",
  },
  {
    id: "mudra",
    title: "Mudra Loan",
    subtitle: "Financial Support for Micro Enterprises",
    amount: "Upto ₹10 Lakh",
    image: "/images/suchna_scheme_mudra.jpg",
    type: "Loan",
  },
  {
    id: "standup",
    title: "Stand Up India",
    subtitle: "Loans for Women & SC/ST Entrepreneurs",
    amount: "Upto ₹1 Crore",
    image: "/images/suchna_scheme_standup.jpg",
    type: "Loan",
  },
];

export function SchemesAndTracker({ onApply, onTrack, onOpenCompare }: SchemesAndTrackerProps) {
  const [isPaused, setIsPaused] = useState(false);

  // Duplicate summits array for continuous seamless infinite loop
  const tickerSummits = [...MSME_SUMMITS, ...MSME_SUMMITS];

  return (
    <section className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          
          {/* Left Column: Top Government Schemes (7 cols) */}
          <div className="lg:col-span-7">
            
            {/* Header */}
            <div className="flex items-end justify-between mb-6 gap-2">
              <div>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-orange-50 border border-orange-200/80 text-[11px] font-bold text-[#e05626] mb-1.5">
                  <span>🏛</span>
                  <span>Government Subsidies &amp; Grants</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900 font-display">
                  Top Government Schemes for MSMEs
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                  Curated subsidies and financial assistance based on your business profile.
                </p>
              </div>

              <div className="flex items-center gap-2">
                {onOpenCompare && (
                  <button
                    type="button"
                    onClick={onOpenCompare}
                    className="text-xs font-bold text-slate-700 hover:text-[#e05626] bg-slate-100 hover:bg-orange-50 border border-slate-200 px-3 py-1.5 rounded-xl transition-all flex items-center gap-1 cursor-pointer whitespace-nowrap shadow-2xs"
                  >
                    <span>⚖️</span>
                    <span>Compare</span>
                  </button>
                )}
                <Link
                  href="/govtschemes"
                  className="text-xs sm:text-sm font-bold text-[#e05626] hover:text-[#c84618] flex items-center gap-1 group whitespace-nowrap"
                >
                  <span>View All</span>
                  <span className="transition-transform group-hover:translate-x-1">→</span>
                </Link>
              </div>
            </div>

            {/* Schemes 2x2 Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {SCHEMES.map((scheme) => (
                <div
                  key={scheme.id}
                  className="suchna-glass-card rounded-2xl overflow-hidden flex flex-col justify-between group hover:shadow-md hover:border-orange-200/80 transition-all duration-300"
                >
                  {/* Image */}
                  <div className="relative h-36 w-full overflow-hidden bg-slate-100">
                    <Image
                      src={scheme.image}
                      alt={scheme.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-2.5 left-2.5 bg-white/90 backdrop-blur-md px-2.5 py-0.5 rounded-md text-[10px] font-extrabold text-slate-800 shadow-xs border border-white/60">
                      {scheme.type}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      {/* Active Status Badge */}
                      <div className="flex items-center gap-1 text-[10px] text-emerald-700 font-bold mb-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                        <span>{SCHEME_DEADLINES[scheme.id] || "Active 2026"}</span>
                      </div>

                      <h3 className="text-base font-bold text-slate-900 font-display">
                        {scheme.title}
                      </h3>
                      <p className="text-xs text-slate-600 mt-1 line-clamp-2 leading-relaxed">
                        {scheme.subtitle}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1 text-[#e05626] font-extrabold text-xs">
                        <span>🏷</span>
                        <span>{scheme.amount}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => onApply(scheme.title, scheme.id)}
                        className="text-xs font-bold text-[#e05626] hover:text-[#c84618] hover:bg-orange-50 px-2.5 py-1 rounded-lg transition-colors flex items-center gap-1 cursor-pointer"
                      >
                        <span>Apply Now</span>
                        <span>→</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

          </div>

          {/* Right Column: MSME Government Summits Auto Vertical Ticker (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-slate-50/70 p-5 sm:p-6 rounded-3xl border border-slate-200/90 shadow-xs relative overflow-hidden">
            
            {/* Header */}
            <div className="flex items-start justify-between mb-3.5 gap-2 relative z-10">
              <div>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-orange-50 border border-orange-200 text-[10px] font-extrabold text-[#e05626] mb-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#e05626] animate-ping"></span>
                  <span>Live Govt Summits &amp; Expos</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900 font-display">
                  MSME Government Summits
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Auto-sliding national summits &amp; conclaves. Click for details.
                </p>
              </div>

              <button
                type="button"
                onClick={() => onTrack(MSME_SUMMITS[0])}
                className="text-xs font-bold text-[#e05626] hover:text-[#c84618] flex items-center gap-1 group cursor-pointer shrink-0 mt-1"
              >
                <span>View All</span>
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </button>
            </div>

            {/* Auto Vertical Ticker Container (Bottom to Top Scroll) */}
            <div
              className="relative h-[380px] overflow-hidden rounded-2xl my-1 group/ticker"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
            >
              {/* Top and Bottom Smooth Fade Gradient Masks */}
              <div className="pointer-events-none absolute top-0 left-0 right-0 h-8 bg-gradient-to-b from-slate-50/90 to-transparent z-20"></div>
              <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-slate-50/90 to-transparent z-20"></div>

              {/* Scrolling List */}
              <div
                className="animate-vertical-ticker flex flex-col gap-3 py-1"
                style={{
                  animationPlayState: isPaused ? "paused" : "running",
                }}
              >
                {tickerSummits.map((summit, idx) => (
                  <div
                    key={`${summit.id}-${idx}`}
                    onClick={() => onTrack(summit)}
                    className="p-3.5 sm:p-4 rounded-2xl bg-white border border-slate-200/90 shadow-2xs hover:shadow-md hover:border-orange-300 transition-all duration-300 cursor-pointer flex flex-col gap-2 group relative"
                  >
                    {/* Top Row: Category Pill + Status Badge */}
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-md border ${summit.categoryBadge.bg} ${summit.categoryBadge.text} ${summit.categoryBadge.border}`}
                      >
                        {summit.category}
                      </span>
                      
                      <span
                        className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full border ${summit.statusBadge.bg} ${summit.statusBadge.textCol} ${summit.statusBadge.border}`}
                      >
                        <span className={`w-1.5 h-1.5 rounded-full ${summit.statusBadge.dot} animate-pulse`}></span>
                        <span>{summit.statusBadge.text}</span>
                      </span>
                    </div>

                    {/* Heading & Subheading */}
                    <div>
                      <h4 className="text-xs sm:text-sm font-bold text-slate-900 group-hover:text-[#e05626] transition-colors leading-snug">
                        {summit.title}
                      </h4>
                      <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">
                        {summit.subheading}
                      </p>
                    </div>

                    {/* Meta Row: Date & Venue */}
                    <div className="flex items-center justify-between text-[11px] text-slate-600 pt-1.5 border-t border-slate-100 flex-wrap gap-1">
                      <div className="flex items-center gap-1 font-semibold text-slate-800">
                        <span>📅</span>
                        <span>{summit.date}</span>
                      </div>
                      <div className="flex items-center gap-1 text-slate-500 truncate max-w-[190px]">
                        <span>📍</span>
                        <span className="truncate">{summit.location.split(",")[0]}</span>
                      </div>
                    </div>

                    {/* Highlight Tag & Click Hint */}
                    <div className="flex items-center justify-between gap-2 pt-0.5">
                      <span className="text-[10px] font-bold text-[#e05626] bg-orange-50 px-2 py-0.5 rounded-md border border-orange-200/60 truncate max-w-[220px]">
                        🏷 {summit.stallSubsidy.split("•")[0]}
                      </span>

                      <span className="text-[10px] font-bold text-slate-400 group-hover:text-[#e05626] transition-colors flex items-center gap-0.5 shrink-0">
                        <span>View Details</span>
                        <span>›</span>
                      </span>
                    </div>

                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Quick Action / Info Bar */}
            <div className="mt-3 pt-3 border-t border-slate-200/80 flex items-center justify-between gap-2">
              <div className="text-[11px] text-slate-500 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                <span>Hover to pause &bull; Click to register</span>
              </div>
              <button
                type="button"
                onClick={() => onTrack(MSME_SUMMITS[0])}
                className="bg-[#0f172a] hover:bg-[#e05626] text-white font-bold text-xs px-3.5 py-1.5 rounded-xl transition-all cursor-pointer shadow-2xs shrink-0"
              >
                Claim Summit Pass →
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
