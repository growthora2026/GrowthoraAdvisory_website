"use client";

import { useState } from "react";
import { FAQS } from "@/lib/site";

export function HomeReading() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  function toggle(i: number) {
    setOpenIndex(openIndex === i ? null : i);
  }

  return (
    <section
      style={{ background: "#F1E9DF" }}
    >
      <div className="mx-auto max-w-[860px] px-6 pt-24 pb-16 lg:pt-28 lg:pb-20">

        {/* Header */}
        <div className="mb-12">
          <p className="text-sm font-semibold uppercase tracking-[0.05em] text-brass-600">
            Questions, before you ask
          </p>
          <h2 className="mt-3 font-display text-[clamp(2rem,3.6vw,3rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-ink text-balance">
            Questions founders ask first.
          </h2>
          <p className="mt-4 max-w-[52ch] text-[1rem] leading-[1.7] text-neutral-600">
            If your question isn&apos;t here, the 30-minute consultation is free.
            Bring the file you&apos;ve been stuck on.
          </p>
        </div>

        {/* Single column accordion */}
        <div className="flex flex-col gap-3">
          {FAQS.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <div
                key={item.q}
                className={`overflow-hidden rounded-2xl border transition-colors duration-200 ${
                  isOpen ? "border-[oklch(0.72_0.13_52)/50]" : "border-white/10"
                }`}
                style={{ background: "oklch(0.22 0.08 315)" }}
              >
                <button
                  type="button"
                  onClick={() => toggle(i)}
                  aria-expanded={isOpen}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="font-display text-[1.05rem] font-semibold leading-[1.35] text-[#F1E9DF]">
                    {item.q}
                  </span>

                  <span
                    aria-hidden="true"
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                      isOpen
                        ? "rotate-45 border-[oklch(0.72_0.13_52)] bg-[oklch(0.72_0.13_52)/15] text-[oklch(0.72_0.13_52)]"
                        : "border-white/20 text-[#F1E9DF]/60"
                    }`}
                  >
                    <svg width="11" height="11" viewBox="0 0 12 12" fill="none">
                      <path
                        d="M6 1.5V10.5M1.5 6H10.5"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                </button>

                {/* Answer with CSS height transition */}
                <div
                  style={{
                    display: "grid",
                    gridTemplateRows: isOpen ? "1fr" : "0fr",
                    transition: "grid-template-rows 0.3s ease",
                  }}
                >
                  <div style={{ overflow: "hidden" }}>
                    <p className="px-6 pb-6 text-[0.97rem] leading-[1.75] text-[#F1E9DF]/70">
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>


      </div>
    </section>
  );
}
