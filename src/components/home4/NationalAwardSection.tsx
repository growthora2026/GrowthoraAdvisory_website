"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  ChevronLeft,
  ChevronRight,
  Trophy,
  X,
  ZoomIn,
} from "lucide-react";

const AWARD_IMAGES = [
  {
    src: "/images/awards/nla-award-trophy.webp?v=3",
    alt: "National Leaders Awards 2026 Trophy presented to Mr. Nikhil Sankhala, Growthora Advisory Private Limited",
    label: "Award Trophy",
  },
  {
    src: "/images/awards/nla-certificate.webp?v=3",
    alt: "Official National Leaders Awards Certificate - Best Startup & Ecosystem (ID: NLA2026ACS185)",
    label: "Official Certificate",
  },
];

export function NationalAwardSection() {
  const [previewIdx, setPreviewIdx] = useState<number | null>(null);

  useEffect(() => {
    if (previewIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPreviewIdx(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [previewIdx]);

  const activeImage = previewIdx !== null ? AWARD_IMAGES[previewIdx] : null;

  return (
    <section
      className="relative overflow-hidden border-y border-orange-200/70 bg-gradient-to-b from-[#FFFDF9] via-[#FFF7ED] to-[#FFFDF9] py-16 sm:py-20"
      aria-labelledby="nla-award-heading"
    >
      {/* Subtle warm radial accent */}
      <div
        className="pointer-events-none absolute -right-24 top-1/2 h-[380px] w-[380px] -translate-y-1/2 rounded-full bg-gradient-to-br from-amber-300/20 via-orange-400/10 to-transparent blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Briefing & Award Details */}
          <div className="lg:col-span-6">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-amber-300/80 bg-amber-50 px-3.5 py-1.5 text-[11.5px] font-extrabold uppercase tracking-wider text-amber-800 shadow-sm">
              <Trophy className="h-3.5 w-3.5 text-orange-600" aria-hidden="true" />
              <span>National Recognition · NLA Conference 2026</span>
            </div>

            <h2
              id="nla-award-heading"
              className="font-heading text-[28px] font-extrabold leading-[1.14] tracking-tight text-[#1F1A3A] sm:text-[36px] lg:text-[40px]"
            >
              Honored as{" "}
              <span className="bg-gradient-to-r from-orange-600 via-amber-600 to-orange-500 bg-clip-text text-transparent">
                Best Startup &amp; Ecosystem
              </span>{" "}
              at National Leaders Awards
            </h2>

            <p className="mt-4 text-[15px] leading-relaxed text-slate-700 sm:text-[16px]">
              <strong>Growthora Advisory Private Limited</strong>, led by{" "}
              <strong>Mr. Nikhil Sankhala</strong>, was awarded the prestigious{" "}
              <strong>Best Startup &amp; Ecosystem</strong> accolade at the{" "}
              <strong>National Leaders Awards Ceremony</strong> (organised by
              ACS &amp; Kiteskraft Productions LLP) in recognition of our
              measurable impact helping Indian startups and MSMEs secure
              funding, government schemes, registrations, and end-to-end growth
              support.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Link
                href="/success-stories"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 via-orange-600 to-amber-500 px-6 py-3 text-[14px] font-bold text-white shadow-md shadow-orange-500/20 transition-all hover:scale-[1.02] hover:shadow-orange-500/35"
              >
                <span>Explore Client Impact</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center gap-1.5 text-[14px] font-bold text-[#1F1A3A] transition-colors hover:text-orange-600"
              >
                <span>About Growthora</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Right Column: Trophy & Certificate Visual Showcase */}
          <div className="lg:col-span-6">
            <div className="grid grid-cols-2 gap-3 sm:gap-6 items-center">
              <button
                type="button"
                onClick={() => setPreviewIdx(0)}
                className="group relative cursor-pointer bg-transparent border-0 p-0 focus:outline-none"
                aria-label="View National Leaders Awards Trophy"
              >
                <div className="relative h-56 sm:h-[380px] w-full flex items-center justify-center">
                  <img
                    src={AWARD_IMAGES[0].src}
                    alt={AWARD_IMAGES[0].alt}
                    loading="lazy"
                    className="h-full w-full object-contain drop-shadow-[0_18px_32px_rgba(31,26,58,0.18)] transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute bottom-1 sm:bottom-2 left-1/2 -translate-x-1/2 inline-flex items-center gap-1 sm:gap-1.5 whitespace-nowrap rounded-full bg-[#1F1A3A]/90 px-2.5 py-1 sm:px-3.5 text-[10.5px] sm:text-[11.5px] font-semibold text-white shadow-md backdrop-blur-sm">
                    <Trophy className="h-3 w-3 text-amber-400" aria-hidden="true" />
                    {AWARD_IMAGES[0].label}
                  </span>
                  <span className="absolute right-2 top-2 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#1F1A3A] shadow opacity-0 transition group-hover:opacity-100">
                    <ZoomIn className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setPreviewIdx(1)}
                className="group relative cursor-pointer bg-transparent border-0 p-0 focus:outline-none"
                aria-label="View Official National Leaders Awards Certificate"
              >
                <div className="relative h-56 sm:h-[380px] w-full flex items-center justify-center">
                  <img
                    src={AWARD_IMAGES[1].src}
                    alt={AWARD_IMAGES[1].alt}
                    loading="lazy"
                    className="h-full w-full object-contain drop-shadow-[0_18px_32px_rgba(31,26,58,0.18)] transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute bottom-1 sm:bottom-2 left-1/2 -translate-x-1/2 inline-flex items-center gap-1 sm:gap-1.5 whitespace-nowrap rounded-full bg-[#1F1A3A]/90 px-2.5 py-1 sm:px-3.5 text-[10.5px] sm:text-[11.5px] font-semibold text-white shadow-md backdrop-blur-sm">
                    <Award className="h-3 w-3 text-amber-400" aria-hidden="true" />
                    {AWARD_IMAGES[1].label}
                  </span>
                  <span className="absolute right-2 top-2 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#1F1A3A] shadow opacity-0 transition group-hover:opacity-100">
                    <ZoomIn className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Preview Modal */}
      {activeImage && previewIdx !== null && (
        <div
          className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={activeImage.label}
          onClick={() => setPreviewIdx(null)}
        >
          <div
            className="relative w-full max-w-[460px] rounded-2xl border border-amber-400/25 bg-gradient-to-b from-[#1F1A3A] to-[#130F24] p-4 sm:p-5 shadow-[0_25px_70px_rgba(0,0,0,0.65)]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="mb-3 flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-500/15 px-3 py-1 text-xs font-bold text-amber-300">
                {previewIdx === 0 ? (
                  <Trophy className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Award className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                {activeImage.label}
              </span>

              <button
                type="button"
                onClick={() => setPreviewIdx(null)}
                aria-label="Close award preview"
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Centered Image */}
            <div className="flex items-center justify-center rounded-xl bg-white/[0.04] p-3">
              <img
                src={activeImage.src}
                alt={activeImage.alt}
                className="max-h-[65vh] w-auto max-w-full object-contain drop-shadow-[0_14px_30px_rgba(0,0,0,0.5)]"
              />
            </div>

            {/* Caption + Switcher */}
            <p className="mt-3 text-center text-xs leading-relaxed text-neutral-300">
              {activeImage.alt}
            </p>

            <div className="mt-3 flex items-center justify-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setPreviewIdx(
                    (previewIdx - 1 + AWARD_IMAGES.length) % AWARD_IMAGES.length
                  )
                }
                aria-label="Previous"
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition hover:bg-white/15"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              {AWARD_IMAGES.map((item, idx) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => setPreviewIdx(idx)}
                  className={`cursor-pointer rounded-full px-3 py-1 text-xs font-semibold transition ${
                    previewIdx === idx
                      ? "bg-orange-500 text-white"
                      : "bg-white/10 text-neutral-300 hover:bg-white/20"
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() =>
                  setPreviewIdx((previewIdx + 1) % AWARD_IMAGES.length)
                }
                aria-label="Next"
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition hover:bg-white/15"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
