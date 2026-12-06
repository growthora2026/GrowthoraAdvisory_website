"use client";

import React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, Phone, Sparkles } from "lucide-react";
import { SITE } from "@/lib/site";

export function SuccessStoriesCta() {
  return (
    <section className="relative overflow-hidden bg-[#070D1E] py-16 lg:py-24 text-white">
      {/* Background Mountain Silhouette / Sunset Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#070D1E] via-[#0D1836] to-[#1E1128] opacity-95"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 w-[550px] h-[350px] bg-orange-600/15 blur-[120px] rounded-full"
      />

      <div className="relative mx-auto max-w-[1340px] px-6 z-10">
        <div className="rounded-[32px] bg-gradient-to-r from-white/5 via-white/10 to-white/5 border border-white/15 p-8 sm:p-12 lg:p-16 backdrop-blur-md shadow-2xl relative overflow-hidden">
          {/* Cursive Tag in top corner */}
          <div className="hidden sm:block absolute top-6 right-8 italic font-serif text-base sm:text-lg font-bold text-amber-300/80 drop-shadow-sm">
            &ldquo;Some Businesses, Bigger Tomorrows&rdquo;
          </div>

          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-[#EA580C] mb-3">
              <Sparkles className="h-4 w-4" />
              <span>YOUR TURN TO GROW</span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight tracking-tight">
              Your Success Story Starts{" "}
              <span className="bg-gradient-to-r from-orange-400 via-orange-500 to-amber-400 bg-clip-text text-transparent">
                Here.
              </span>
            </h2>

            <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl font-normal">
              Let&apos;s discuss how we can help your business grow with the right guidance, schemes and support.
            </p>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/book-a-consultation"
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-orange-500 via-orange-600 to-amber-600 px-7 py-4 text-xs sm:text-sm font-bold text-white shadow-lg shadow-orange-500/30 hover:shadow-xl hover:shadow-orange-500/40 hover:-translate-y-0.5 transition-all"
              >
                <span>Book a Consultation</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <a
                href={`tel:${SITE.phone.replace(/\s/g, "")}`}
                className="inline-flex items-center justify-center gap-2.5 rounded-2xl bg-white/10 border border-white/20 px-6 py-4 text-xs sm:text-sm font-bold text-white hover:bg-white hover:text-slate-900 transition-all"
              >
                <Phone className="h-4 w-4" />
                <span>Talk to an Advisor</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
