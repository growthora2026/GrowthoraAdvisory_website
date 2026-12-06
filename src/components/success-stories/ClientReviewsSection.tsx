"use client";

import React from "react";
import Link from "next/link";
import { Star, Quote, ArrowRight, ShieldCheck } from "lucide-react";
import { TESTIMONIALS } from "@/lib/site";

export function ClientReviewsSection() {
  return (
    <section id="client-reviews" className="relative overflow-hidden bg-[#0D1836] py-16 lg:py-24 text-white">
      {/* Background radial glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/4 w-[600px] h-[600px] bg-orange-500/10 blur-[130px] rounded-full"
      />

      <div className="relative mx-auto max-w-[1340px] px-6 z-10">
        {/* Header with Google Reviews Badge */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-[#EA580C] mb-2">
              <span className="h-0.5 w-5 bg-[#EA580C]" />
              <span>What Our Clients Say</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
              Verified Google Reviews
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-slate-400 font-medium">
              Rated 4.9/5 by 500+ MSMEs and Startups across India.
            </p>
          </div>

          {/* Google 4.9/5 Rating Badge & Button */}
          <div className="flex flex-wrap items-center gap-4 bg-white/5 border border-white/10 rounded-2xl p-3 sm:px-5 sm:py-3.5 backdrop-blur-md">
            {/* Google G Logo SVG */}
            <div className="flex items-center gap-2.5">
              <svg className="h-6 w-6 shrink-0" viewBox="0 0 24 24">
                <path
                  fill="#EA4335"
                  d="M12 5c1.6 0 3 .6 4.1 1.6l3.1-3.1C17.3 1.7 14.8 1 12 1 7.5 1 3.7 3.6 1.9 7.3l3.7 2.9C6.5 7.4 9 5 12 5z"
                />
                <path
                  fill="#4285F4"
                  d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.7l3.7 2.9c2.2-2 3.7-5 3.7-8.8z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.6 14.8c-.2-.7-.4-1.5-.4-2.3s.2-1.6.4-2.3L1.9 7.3C.7 9.7 0 12.3 0 15.2s.7 5.5 1.9 7.9l3.7-2.9z"
                />
                <path
                  fill="#34A853"
                  d="M12 24c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3 0-5.5-2.4-6.4-5.2L1.9 17C3.7 20.7 7.5 24 12 24z"
                />
              </svg>

              <div>
                <div className="flex items-center gap-1">
                  <span className="font-bold text-sm text-white">4.9/5</span>
                  <div className="flex text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </div>
                </div>
                <div className="text-[10px] text-slate-400 font-medium">
                  Based on 500+ Google reviews
                </div>
              </div>
            </div>

            <Link
              href="https://www.google.com/search?q=growthora"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 px-3.5 py-2 text-xs font-bold text-white hover:bg-orange-600 transition-colors"
            >
              <span>View All Google Reviews</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* Testimonial Cards Grid using exact same TESTIMONIALS from home3 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TESTIMONIALS.map((rev, i) => {
            const initials = rev.name
              .split(" ")
              .map((n) => n[0])
              .join("")
              .slice(0, 2);

            return (
              <div
                key={i}
                className="relative overflow-hidden rounded-3xl bg-white p-6 sm:p-7 text-slate-800 shadow-xl border border-white/20 flex flex-col justify-between hover:-translate-y-1 transition-all duration-300 group"
              >
                {/* Top Row: User Avatar, Name, Stars & Google Icon */}
                <div>
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-500 to-amber-500 text-white font-bold text-sm shadow-md">
                        {initials}
                      </div>
                      <div>
                        <div className="font-display text-sm font-bold text-[#1F1A3A] leading-tight">
                          {rev.name}
                        </div>
                        <div className="text-[10px] text-slate-400 mt-0.5">
                          {rev.time || "Verified MSME Review"}
                        </div>
                      </div>
                    </div>

                    {/* Google Mini Icon */}
                    <svg className="h-5 w-5 shrink-0 opacity-80" viewBox="0 0 24 24">
                      <path
                        fill="#EA4335"
                        d="M12 5c1.6 0 3 .6 4.1 1.6l3.1-3.1C17.3 1.7 14.8 1 12 1 7.5 1 3.7 3.6 1.9 7.3l3.7 2.9C6.5 7.4 9 5 12 5z"
                      />
                      <path
                        fill="#4285F4"
                        d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.7l3.7 2.9c2.2-2 3.7-5 3.7-8.8z"
                      />
                      <path
                        fill="#FBBC05"
                        d="M5.6 14.8c-.2-.7-.4-1.5-.4-2.3s.2-1.6.4-2.3L1.9 7.3C.7 9.7 0 12.3 0 15.2s.7 5.5 1.9 7.9l3.7-2.9z"
                      />
                      <path
                        fill="#34A853"
                        d="M12 24c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3 0-5.5-2.4-6.4-5.2L1.9 17C3.7 20.7 7.5 24 12 24z"
                      />
                    </svg>
                  </div>

                  {/* 5 Stars */}
                  <div className="flex text-amber-400 mb-3">
                    {[...Array(5)].map((_, s) => (
                      <Star key={s} className="h-4 w-4 fill-current" />
                    ))}
                  </div>

                  {/* Review Body */}
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                    &ldquo;{rev.quote}&rdquo;
                  </p>
                </div>

                {/* Bottom Quote Mark / Role */}
                <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
                  <span className="font-semibold text-slate-600 truncate mr-2">
                    {rev.role}
                  </span>
                  <Quote className="h-5 w-5 shrink-0 text-orange-200 group-hover:text-orange-400 transition-colors" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
