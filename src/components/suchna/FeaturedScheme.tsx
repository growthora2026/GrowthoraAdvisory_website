"use client";

import Image from "next/image";
import Link from "next/link";

interface FeaturedSchemeProps {
  onApply: (schemeName: string, schemeSlug?: string) => void;
}

export function FeaturedScheme({ onApply }: FeaturedSchemeProps) {
  return (
    <section className="py-6 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Banner Card */}
        <div className="relative rounded-3xl overflow-hidden border border-amber-200/90 bg-gradient-to-r from-[#fff9ed] via-[#fff4dc] to-[#faebd2] shadow-sm p-6 sm:p-8 lg:p-10">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Column: Scheme Details */}
            <div className="lg:col-span-7">
              
              {/* Badge */}
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#e05626] text-white text-[11px] font-extrabold uppercase tracking-wider mb-4 shadow-2xs">
                <span>⭐</span>
                <span>Featured Scheme</span>
              </div>

              {/* Title */}
              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-950 font-display leading-tight mb-3">
                PMEGP – Prime Minister&apos;s Employment Generation Programme
              </h3>

              {/* Description */}
              <p className="text-slate-700 text-xs sm:text-sm leading-relaxed mb-6 max-w-xl">
                Get subsidy up to ₹50 Lakh for manufacturing and service businesses. Start or expand your MSME with government support.
              </p>

              {/* CTAs */}
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onApply("PMEGP", "pmegp")}
                  className="bg-[#e05626] hover:bg-[#c84618] text-white font-bold text-xs sm:text-sm px-6 py-3 rounded-xl transition-all shadow-md active:scale-95 flex items-center gap-2 cursor-pointer"
                >
                  <span>Apply Now</span>
                  <span>→</span>
                </button>
                <Link
                  href="/schemes"
                  className="bg-white/90 hover:bg-white text-slate-800 border border-slate-300/80 font-bold text-xs sm:text-sm px-5 py-3 rounded-xl transition-all shadow-2xs hover:shadow-xs active:scale-95"
                >
                  View Full Details
                </Link>
              </div>

            </div>

            {/* Middle Feature Highlights (2x2) */}
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
              
              <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-white/85 backdrop-blur-sm border border-amber-200/70 shadow-2xs">
                <div className="w-10 h-10 rounded-xl bg-amber-100/90 flex items-center justify-center text-amber-800 shrink-0 text-base">
                  ⏱
                </div>
                <div>
                  <div className="text-[11px] text-slate-500 font-medium">Subsidy up to</div>
                  <div className="text-sm font-black text-slate-900">₹50 Lakh</div>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-white/85 backdrop-blur-sm border border-amber-200/70 shadow-2xs">
                <div className="w-10 h-10 rounded-xl bg-orange-100/90 flex items-center justify-center text-orange-800 shrink-0 text-base">
                  🏭
                </div>
                <div>
                  <div className="text-[11px] text-slate-500 font-medium">Eligible for</div>
                  <div className="text-xs font-bold text-slate-900">Manufacturing &amp; Service</div>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-white/85 backdrop-blur-sm border border-amber-200/70 shadow-2xs">
                <div className="w-10 h-10 rounded-xl bg-blue-100/90 flex items-center justify-center text-blue-800 shrink-0 text-base">
                  🏛
                </div>
                <div>
                  <div className="text-[11px] text-slate-500 font-medium">Supported by</div>
                  <div className="text-xs font-bold text-slate-900">Ministry of MSME</div>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-white/85 backdrop-blur-sm border border-amber-200/70 shadow-2xs">
                <div className="w-10 h-10 rounded-xl bg-emerald-100/90 flex items-center justify-center text-emerald-800 shrink-0 text-base">
                  💳
                </div>
                <div>
                  <div className="text-[11px] text-slate-500 font-medium">Bank Benefit</div>
                  <div className="text-xs font-bold text-slate-900">Low Interest Loans</div>
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
