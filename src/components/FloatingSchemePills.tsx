"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ShieldCheck, Rocket } from "lucide-react";
import { isRestrictedBlogPath } from "@/lib/restrictedBlogSlugs";

export function FloatingSchemePills() {
  const pathname = usePathname();

  if (pathname?.startsWith("/dashboard") || isRestrictedBlogPath(pathname)) {
    return null;
  }

  return (
    <aside
      aria-label="Featured Government Funding Schemes"
      className="fixed bottom-4 right-3 sm:bottom-5 sm:right-4 z-[240] flex flex-col items-end gap-1.5 sm:gap-2 pointer-events-auto"
    >
      {/* ── WhatsApp Floating Button (Positioned just above the pills) ── */}
      <a
        href="https://wa.me/919005427979"
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_4px_14px_rgba(37,211,102,0.45)] border border-white/50 transition-all duration-200 hover:scale-110 active:scale-95 hover:shadow-[0_6px_22px_rgba(37,211,102,0.6)] group mb-0.5 cursor-pointer"
        aria-label="Chat on WhatsApp"
        title="Chat with us on WhatsApp"
      >
        <svg
          viewBox="0 0 448 512"
          width="18"
          height="18"
          fill="currentColor"
          className="drop-shadow-xs group-hover:rotate-6 transition-transform sm:w-5 sm:h-5"
        >
          <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z" />
        </svg>
      </a>

      {/* ── 1. CGTMSE Scheme Pill (Compact) ── */}
      <Link
        href="/schemes/cgtmse"
        className="group flex items-center gap-1.5 sm:gap-2 rounded-full bg-white/95 backdrop-blur-md px-2.5 py-1 sm:px-3 sm:py-1.5 shadow-[0_3px_14px_rgba(0,0,0,0.08)] border border-orange-100 hover:border-orange-500 hover:shadow-[0_6px_20px_rgba(234,88,12,0.18)] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
        title="View CGTMSE Scheme Details"
      >
        {/* Pulsing Live Dot */}
        <span className="relative flex h-1.5 w-1.5 sm:h-2 sm:w-2 shrink-0">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-orange-400 opacity-75" />
          <span className="relative inline-flex h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full bg-orange-500" />
        </span>

        {/* Scheme Badge */}
        <span className="inline-flex items-center gap-1 rounded-full bg-orange-50 px-2 py-0.5 text-[9px] sm:text-[10px] font-extrabold uppercase tracking-wide text-orange-600 border border-orange-200/70">
          <ShieldCheck className="h-2.5 w-2.5 sm:h-3 sm:w-3 text-orange-600" />
          CGTMSE SCHEME
        </span>

        {/* Highlight Text */}
        <span className="text-[10px] sm:text-[11px] font-bold text-[#0D1836] tracking-tight group-hover:text-orange-600 transition-colors">
          ₹10 Cr Collateral-Free Loans
        </span>

        {/* Arrow Circle */}
        <span className="flex h-4 w-4 sm:h-5 sm:w-5 shrink-0 items-center justify-center rounded-full bg-orange-50 text-orange-600 border border-orange-100 group-hover:bg-gradient-to-r group-hover:from-orange-500 group-hover:to-orange-600 group-hover:text-white group-hover:border-transparent transition-all">
          <ArrowRight className="h-2.5 w-2.5 sm:h-3 sm:w-3 group-hover:translate-x-0.5 transition-transform" />
        </span>
      </Link>

      {/* ── 2. CGSS Scheme Pill (Compact) ── */}
      <Link
        href="/schemes/cgss"
        className="group flex items-center gap-1.5 sm:gap-2 rounded-full bg-white/95 backdrop-blur-md px-2.5 py-1 sm:px-3 sm:py-1.5 shadow-[0_3px_14px_rgba(0,0,0,0.08)] border border-amber-100/80 hover:border-amber-500 hover:shadow-[0_6px_20px_rgba(245,158,11,0.18)] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
        title="View CGSS Scheme Details"
      >
        {/* Pulsing Live Dot */}
        <span className="relative flex h-1.5 w-1.5 sm:h-2 sm:w-2 shrink-0">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-75" />
          <span className="relative inline-flex h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full bg-amber-500" />
        </span>

        {/* Scheme Badge */}
        <span className="inline-flex items-center gap-1 rounded-full bg-[#1D1435]/5 px-2 py-0.5 text-[9px] sm:text-[10px] font-extrabold uppercase tracking-wide text-[#1D1435] border border-[#1D1435]/15">
          <Rocket className="h-2.5 w-2.5 sm:h-3 sm:w-3 text-orange-600" />
          CGSS SCHEME
        </span>

        {/* Highlight Text */}
        <span className="text-[10px] sm:text-[11px] font-bold text-[#0D1836] tracking-tight group-hover:text-orange-600 transition-colors">
          ₹20 Cr Funding Eligibility
        </span>

        {/* Arrow Circle */}
        <span className="flex h-4 w-4 sm:h-5 sm:w-5 shrink-0 items-center justify-center rounded-full bg-amber-50 text-amber-700 border border-amber-100 group-hover:bg-gradient-to-r group-hover:from-orange-500 group-hover:to-amber-500 group-hover:text-white group-hover:border-transparent transition-all">
          <ArrowRight className="h-2.5 w-2.5 sm:h-3 sm:w-3 group-hover:translate-x-0.5 transition-transform" />
        </span>
      </Link>
    </aside>
  );
}

export default FloatingSchemePills;
