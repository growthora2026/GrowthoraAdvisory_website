"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { FAQS } from "@/lib/site";

function FAQCard({
  item,
  index,
}: {
  item: { q: string; a: string };
  index: number;
}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.div
      layout
      transition={{ duration: 0.3, ease: [0.25, 1, 0.5, 1] }}
      className={`group relative overflow-hidden rounded-[14px] border transition-all duration-300 ${
        isOpen
          ? "border-evergreen-700 bg-evergreen-900/[0.07]"
          : "border-neutral-300 bg-[#F1E9DF] hover:border-evergreen-500 hover:shadow-sm"
      }`}
    >
      {/* Subtle top accent line when open */}
      <div
        className={`absolute inset-x-0 top-0 h-[2px] rounded-t-[14px] transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "opacity-0"
        }`}
        style={{
          background:
            "linear-gradient(90deg, oklch(0.32 0.12 315), oklch(0.62 0.14 52))",
        }}
      />

      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        className="flex w-full cursor-pointer items-start justify-between gap-4 p-6 text-left"
      >
        <h3
          className={`font-display text-[1.05rem] font-semibold leading-[1.35] transition-colors duration-200 ${
            isOpen
              ? "text-evergreen-700"
              : "text-ink group-hover:text-evergreen-700"
          }`}
        >
          {item.q}
        </h3>

        {/* +/− icon circle */}
        <span
          aria-hidden="true"
          className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ease-[cubic-bezier(0.25,1,0.5,1)] ${
            isOpen
              ? "rotate-45 border-evergreen-700 bg-evergreen-100 text-evergreen-700"
              : "border-neutral-300 bg-[#F1E9DF] text-evergreen-700 group-hover:border-evergreen-500"
          }`}
        >
          <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
            <path
              d="M6 1.5 V10.5 M1.5 6 H10.5"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
        </span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.25, 1, 0.5, 1] }}
            className="overflow-hidden"
          >
            <p className="px-6 pb-6 text-[0.97rem] leading-[1.75] text-neutral-600">
              {item.a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

/**
 * FAQ section - 2-column card grid layout with brand theme (purple-maroon + copper).
 * Heading stays pinned on the left; cards animate open/closed with height transitions.
 */
export function FAQ() {
  return (
    <section
      style={{
        background:
          "radial-gradient(ellipse 90% 70% at 100% 0%, oklch(0.93 0.028 315 / 0.35) 0%, oklch(0.97 0.004 315) 55%)",
      }}
    >
      <div className="mx-auto max-w-[1280px] px-6 py-20 lg:py-28">
        {/* Section header - left-aligned, matches brand style */}
        <div className="mb-12">
          <p className="text-sm font-semibold tracking-[0.05em] uppercase text-brass-600">
            Questions, before you ask
          </p>
          <h2 className="mt-3 max-w-[28ch] font-display text-[clamp(1.75rem,3.5vw,2.75rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-ink">
            Questions founders ask first.
          </h2>
          <p className="mt-4 max-w-[48ch] text-[1rem] leading-[1.7] text-neutral-600">
            If your question isn&apos;t here, the 30-minute consultation is
            free. Bring the file you&apos;ve been stuck on.
          </p>
        </div>

        {/* 2-column card grid */}
        <div className="grid gap-4 sm:grid-cols-2">
          {FAQS.map((item, i) => (
            <FAQCard key={item.q} item={item} index={i} />
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 flex justify-center">
          <a
            href="/book-a-consultation"
            className="inline-flex items-center gap-2 rounded-full border border-evergreen-700 bg-evergreen-900 px-8 py-3.5 font-semibold text-white shadow-md transition-all duration-200 hover:bg-brass-500 hover:border-brass-500 hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-brass-500"
          >
            Book a free consultation
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              aria-hidden="true"
              fill="none"
            >
              <path
                d="M3 8H12M9 5l3 3-3 3"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
