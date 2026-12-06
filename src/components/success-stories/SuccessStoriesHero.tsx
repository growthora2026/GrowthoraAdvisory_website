"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import {
  Play,
  Star,
  Building2,
  TrendingUp,
  Award,
  ShieldCheck,
  CheckCircle2,
  BarChart3,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import { VideoModal } from "./VideoModal";

const STATS_DATA = [
  {
    value: "2,137+",
    label: "Businesses Supported",
    icon: Building2,
  },
  {
    value: "₹190 Cr+",
    label: "Funding Facilitated",
    icon: TrendingUp,
  },
  {
    value: "97%",
    label: "Success Rate",
    icon: ShieldCheck,
  },
  {
    value: "4.9/5",
    label: "Google Rating",
    icon: Star,
  },
  {
    value: "12+",
    label: "Industries Served",
    icon: Award,
  },
];

export function SuccessStoriesHero() {
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-b from-[#FAF5EE] via-[#FFFDF9] to-[#FAF4EC] pt-28 sm:pt-32 lg:pt-36 pb-12 lg:pb-16 border-b border-[#ebdcd0]">
        {/* Background ambient lighting glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-1/4 w-[520px] h-[520px] bg-orange-200/25 blur-[120px] rounded-full"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 -left-20 w-[420px] h-[420px] bg-amber-200/20 blur-[100px] rounded-full"
        />

        <div className="relative mx-auto max-w-[1340px] px-4 sm:px-6">
          {/* Breadcrumb Navigation */}
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex items-center gap-2 text-xs font-semibold text-slate-400">
              <li>
                <Link href="/" className="hover:text-orange-600 transition-colors">
                  Home
                </Link>
              </li>
              <li className="text-slate-300">/</li>
              <li className="text-slate-700 font-bold">Success Stories</li>
            </ol>
          </nav>

          {/* Hero Main Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Content Column */}
            <div className="lg:col-span-6 z-10 space-y-6">
              {/* Badge */}
              <div className="inline-flex items-center gap-2.5 rounded-full bg-orange-50 border border-orange-200/80 px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-widest text-[#EA580C] shadow-xs">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-600"></span>
                </span>
                <span>Real Journeys · Proven Impact</span>
              </div>

              {/* Main Headline */}
              <h1 className="font-display text-[clamp(2.35rem,4.2vw,3.65rem)] font-extrabold text-[#1F1A3A] leading-[1.12] tracking-tight">
                Empowering Founders with Capital, Subsidies &{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#EA580C] via-orange-600 to-amber-600">
                  Unstoppable Growth
                </span>
              </h1>

              {/* Description */}
              <p className="text-sm sm:text-base text-slate-600 font-normal leading-relaxed max-w-xl">
                From collateral-free CGTMSE funding to Startup India recognition and government
                subsidies &mdash; discover how 2,130+ businesses across India unlocked capital and
                scaled with Growthora Advisory.
              </p>

              {/* Real Client Proof Bar with Avatars */}
              <div className="flex flex-wrap items-center gap-4 pt-1">
                {/* 4 Client Face Avatars */}
                <div className="flex -space-x-2.5 overflow-hidden">
                  <div className="relative inline-block h-10 w-10 rounded-full ring-2 ring-white overflow-hidden bg-slate-200 shadow-sm">
                    <Image
                      src="/testimonial/1.jpg"
                      alt="Client"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="relative inline-block h-10 w-10 rounded-full ring-2 ring-white overflow-hidden bg-slate-200 shadow-sm">
                    <Image
                      src="/testimonial/2.jpg"
                      alt="Client"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="relative inline-block h-10 w-10 rounded-full ring-2 ring-white overflow-hidden bg-slate-200 shadow-sm">
                    <Image
                      src="/testimonial/3.jpg"
                      alt="Client"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="relative inline-block h-10 w-10 rounded-full ring-2 ring-white overflow-hidden bg-slate-200 shadow-sm">
                    <Image
                      src="/testimonial/4.jpg"
                      alt="Client"
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>

                {/* Rating details */}
                <div>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                    ))}
                    <span className="ml-1 text-xs font-black text-[#1F1A3A]">4.9 / 5.0</span>
                  </div>
                  <div className="text-[11px] font-semibold text-slate-500">
                    Trusted by 2,130+ Verified MSMEs & Startups
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                {/* Primary Button: Scroll to Video Testimonials */}
                <button
                  type="button"
                  onClick={() => scrollToSection("client-video-testimonials")}
                  className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-orange-500 via-orange-600 to-amber-600 px-6 py-3.5 text-xs sm:text-sm font-bold text-white shadow-lg shadow-orange-500/25 hover:shadow-orange-500/40 hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer"
                >
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white text-[#EA580C]">
                    <Play className="h-2.5 w-2.5 fill-current ml-0.5" />
                  </span>
                  <span>Watch Client Videos</span>
                </button>

                {/* Secondary Button: Read Reviews */}
                <button
                  type="button"
                  onClick={() => scrollToSection("client-reviews")}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-white border border-[#ebdcd0] px-6 py-3.5 text-xs sm:text-sm font-bold text-slate-800 shadow-xs hover:border-orange-300 hover:text-orange-600 hover:bg-orange-50/40 hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer"
                >
                  <span>Read Client Reviews</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Right Visual Frame Column */}
            <div className="lg:col-span-6 flex justify-center lg:justify-end">
              <div className="relative w-full max-w-[550px]">
                {/* Main Image Showcase Frame */}
                <div className="relative w-full aspect-[16/11] rounded-[32px] overflow-hidden shadow-2xl border-4 border-white bg-slate-900 group">
                  <Image
                    src="/images/success-hero-growth.jpg"
                    alt="Successful Indian founders reviewing business growth with Growthora Advisory"
                    fill
                    priority
                    className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 550px"
                  />

                  {/* Clean Vignette overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />

                  {/* Top-Left Floating Metric Card */}
                  {/* <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="absolute top-4 left-4 flex items-center gap-2.5 rounded-2xl bg-white/95 backdrop-blur-md px-3.5 py-2.5 shadow-xl border border-white/80"
                  >
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-100 text-[#EA580C] shadow-xs">
                      <TrendingUp className="h-4.5 w-4.5" />
                    </div>
                    <div>
                      <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                        Capital Secured
                      </div>
                      <div className="text-xs sm:text-sm font-extrabold text-[#1F1A3A]">
                        ₹190 Cr+ Facilitated
                      </div>
                    </div>
                  </motion.div> */}

                  {/* Bottom-Right Floating Verified Badge */}
                  {/* <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="absolute bottom-4 right-4 flex items-center gap-2.5 rounded-2xl bg-black/75 backdrop-blur-md px-3.5 py-2.5 shadow-xl border border-white/20 text-white"
                  >
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                      <ShieldCheck className="h-4.5 w-4.5" />
                    </div>
                    <div>
                      <div className="text-[10px] font-bold text-slate-300">Approval Rate</div>
                      <div className="text-xs sm:text-sm font-extrabold text-white">
                        97% Success Rate
                      </div>
                    </div>
                  </motion.div> */}

                  {/* Bottom-Left Quick Play CTA Pill */}
                  <button
                    type="button"
                    onClick={() => scrollToSection("client-video-testimonials")}
                    className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full bg-white/95 backdrop-blur-md px-3.5 py-2 shadow-xl border border-white/80 text-[#1F1A3A] hover:bg-orange-600 hover:text-white transition-all cursor-pointer group/btn"
                  >
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-orange-600 text-white group-hover/btn:bg-white group-hover/btn:text-orange-600 transition-colors">
                      <Play className="h-3 w-3 fill-current ml-0.5" />
                    </span>
                    <span className="text-xs font-extrabold">Watch Client Stories</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* 5-Metric Trust Strip */}
          <div className="mt-14 pt-8 border-t border-[#ebdcd0]">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-6">
              {STATS_DATA.map((st, i) => {
                const IconComp = st.icon;
                return (
                  <div
                    key={i}
                    className="flex items-center gap-3 rounded-2xl bg-white/85 backdrop-blur-md p-3.5 border border-[#ebdcd0] shadow-xs hover:border-orange-300 hover:shadow-md hover:-translate-y-0.5 transition-all"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-[#EA580C] border border-orange-100">
                      <IconComp className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="font-display text-base sm:text-lg font-black text-[#1F1A3A] leading-tight">
                        {st.value}
                      </div>
                      <div className="text-[11px] font-medium text-slate-500 truncate mt-0.5">
                        {st.label}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Video Modal Component */}
      <VideoModal
        isOpen={isVideoModalOpen}
        onClose={() => setIsVideoModalOpen(false)}
        title="Growthora Client Success Stories Compilation"
        company="Multiple Enterprises"
        category="All Sectors"
        fundingAmount="₹190 Cr+ Total"
      />
    </>
  );
}
