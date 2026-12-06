"use client";

import Link from "next/link";
import { SITE } from "@/lib/site";

const UPDATE_ITEMS = [
  {
    icon: "🔥",
    highlight: "90+ Govt Schemes:",
    text: "Get Subsidy up to 35% on Project Cost under PMEGP & CGTMSE",
    linkText: "Explore Schemes",
    href: "/govtschemes",
  },
  {
    icon: "⚡",
    highlight: "Collateral-Free Loans:",
    text: "Fast-track MSME & Startup Funding up to ₹5 Crore",
    linkText: "Check Eligibility",
    href: "/services/finance-funding",
  },
  {
    icon: "🏆",
    highlight: "Proven Track Record:",
    text: "₹19+ Cr Funding Facilitated · 2,170+ Businesses Empowered",
    linkText: "View Success Stories",
    href: "/about",
  },
  {
    icon: "📜",
    highlight: "Compliance & Registrations:",
    text: "Udyam, GST, ISO & Startup India Recognition",
    linkText: "Register Now",
    href: "/services/registration",
  },
  {
    icon: "💡",
    highlight: "Free Expert Consultation:",
    text: "Speak with verified MSME & Growth Advisors today",
    linkText: "Book Free Slot",
    href: "/book-a-consultation",
  },
];

export function UpdatesTicker() {
  const items = UPDATE_ITEMS;

  return (
    <div className="relative z-20 overflow-hidden border-y border-white/10 bg-gradient-to-r from-[#070D1E] via-[#0D1836] to-[#070D1E] text-white shadow-md">
      <div className="mx-auto flex h-[40px] sm:h-[44px] items-center">
        {/* Left Live Updates Badge */}
        <div className="shrink-0 flex items-center gap-1.5 bg-gradient-to-r from-[#E64A19] to-orange-500 px-3 sm:px-4 h-full text-[0.72rem] sm:text-[0.76rem] font-black uppercase tracking-wider text-white z-10 shadow-sm">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
          </span>
          <span>Updates</span>
        </div>

        {/* Continuous Scrolling Marquee */}
        <div className="relative flex-1 overflow-hidden">
          <div className="header-ticker-track whitespace-nowrap">
            {/* First sequence */}
            <div className="flex shrink-0 items-center gap-8 px-4 text-[0.78rem] sm:text-[0.82rem] tracking-wide">
              {items.map((item, idx) => (
                <div key={`s1-${idx}`} className="inline-flex items-center gap-2">
                  <span>{item.icon}</span>
                  <span className="font-extrabold text-orange-400">{item.highlight}</span>
                  <span className="text-slate-200">{item.text}</span>
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1 rounded-full bg-white/10 hover:bg-orange-500/30 px-2.5 py-0.5 text-[0.7rem] sm:text-[0.72rem] font-bold text-orange-300 hover:text-white transition-colors ml-1"
                  >
                    <span>{item.linkText}</span>
                    <span aria-hidden>→</span>
                  </Link>
                  <span className="text-slate-600 ml-4">•</span>
                </div>
              ))}
            </div>

            {/* Duplicated sequence for infinite loop */}
            <div className="flex shrink-0 items-center gap-8 px-4 text-[0.78rem] sm:text-[0.82rem] tracking-wide" aria-hidden="true">
              {items.map((item, idx) => (
                <div key={`s2-${idx}`} className="inline-flex items-center gap-2">
                  <span>{item.icon}</span>
                  <span className="font-extrabold text-orange-400">{item.highlight}</span>
                  <span className="text-slate-200">{item.text}</span>
                  <Link
                    href={item.href}
                    tabIndex={-1}
                    className="inline-flex items-center gap-1 rounded-full bg-white/10 hover:bg-orange-500/30 px-2.5 py-0.5 text-[0.7rem] sm:text-[0.72rem] font-bold text-orange-300 hover:text-white transition-colors ml-1"
                  >
                    <span>{item.linkText}</span>
                    <span aria-hidden>→</span>
                  </Link>
                  <span className="text-slate-600 ml-4">•</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Toll-Free Quick Link */}
        <div className="hidden shrink-0 items-center gap-2 border-l border-white/10 px-3 sm:px-4 h-full bg-[#0D1836]/90 text-[0.74rem] sm:text-[0.78rem] font-medium text-slate-300 z-10 sm:flex">
          <svg
            width="13"
            height="13"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="text-orange-400 shrink-0"
          >
            <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
          </svg>
          <a
            href={`tel:${SITE.tollFree.replace(/\s/g, "")}`}
            className="font-bold text-white hover:text-orange-400 transition-colors flex items-center gap-1.5"
          >
            <span className="text-slate-400 font-normal text-[0.7rem]">Toll-Free Numnber:</span>
            <span>{SITE.tollFree}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
