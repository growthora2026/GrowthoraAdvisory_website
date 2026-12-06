"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import {
  Play,
  ChevronLeft,
  ChevronRight,
  Quote,
  ArrowRight,
  Building2,
  TrendingUp,
  Clock,
  CheckCircle2,
} from "lucide-react";
import { VideoModal } from "./VideoModal";

const FEATURED_STORIES = [
  {
    id: "01",
    company: "Meridian Textiles",
    founder: "Priya Raghavan",
    founderRole: "Founder, Meridian Textiles · Coimbatore",
    industry: "Textiles",
    scheme: "CGTMSE",
    quote:
      "Growthora mapped us to CGTMSE in a week and handled every filing. We had ₹40 lakh in collateral-free working capital inside two months.",
    tagline: "Collateral-Free Capital",
    duration: "03:15",
    fundingReceived: "₹40 Lakhs",
    businessGrowth: "2.8x",
    ongoingSupport: "2 Years",
    image: "/images/consultation-setup.jpg",
    videoUrl: "/videos/priya-raghavan-meridian-textiles.mp4",
  },
  {
    id: "02",
    company: "Forge Robotics",
    founder: "Arjun Mehta",
    founderRole: "Co-founder, Forge Robotics · Ahmedabad",
    industry: "DeepTech / Robotics",
    scheme: "Startup India & Grants",
    quote:
      "Udyam, GST, and Startup India recognition - done correctly, the first time. The assessment told us exactly which grants we qualified for.",
    tagline: "Innovation to Scale",
    duration: "02:48",
    fundingReceived: "₹50 Lakhs",
    businessGrowth: "3.5x",
    ongoingSupport: "1.5 Years",
    image: "/images/consultation-hero-graphic.jpg",
    videoUrl: "/videos/arjun-mehta-forge-robotics.mp4",
  },
];

export function FeaturedStorySection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);

  const current = FEATURED_STORIES[currentIndex];

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? FEATURED_STORIES.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === FEATURED_STORIES.length - 1 ? 0 : prev + 1));
  };

  return (
    <>
      <section className="relative overflow-hidden bg-[#FAF6F0] py-16 lg:py-24 border-b border-[#ebdcd0]">
        <div className="relative mx-auto max-w-[1340px] px-6">
          {/* Section Header with Slider Navigation */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-[#EA580C] mb-2">
                <span className="h-0.5 w-5 bg-[#EA580C]" />
                <span>Featured Success Story</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#1F1A3A] tracking-tight">
                Featured Case Study
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-slate-500 font-medium">
                A closer look at how we helped a business overcome challenges and achieve remarkable growth.
              </p>
            </div>

            {/* Slider Controls */}
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs font-bold text-slate-500">
                {String(currentIndex + 1).padStart(2, "0")} / {String(FEATURED_STORIES.length).padStart(2, "0")}
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handlePrev}
                  className="flex h-9 w-9 items-center justify-center rounded-xl bg-white border border-[#ebdcd0] text-slate-700 shadow-xs hover:bg-orange-50 hover:text-orange-600 hover:border-orange-300 transition-all cursor-pointer"
                  aria-label="Previous story"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="flex h-9 w-9 items-center justify-center rounded-xl bg-white border border-[#ebdcd0] text-slate-700 shadow-xs hover:bg-orange-50 hover:text-orange-600 hover:border-orange-300 transition-all cursor-pointer"
                  aria-label="Next story"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Featured Story Main Card */}
          <div
            key={current.id}
            className="overflow-hidden rounded-3xl bg-white border border-[#ebdcd0] shadow-lg p-6 sm:p-8 lg:p-10 transition-all duration-300"
          >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                {/* Left: Video Thumbnail Preview Frame */}
                <div className="lg:col-span-5">
                  <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-md bg-slate-900 group">
                    <Image
                      src={current.image}
                      alt={current.company}
                      fill
                      className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 768px) 100vw, 450px"
                    />

                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/20" />

                    {/* Top-Right Script Tag */}
                    <div className="absolute top-4 right-4 italic font-serif text-sm font-bold text-amber-300 drop-shadow-md">
                      {current.tagline}
                    </div>

                    {/* Center Big Play Button */}
                    <button
                      type="button"
                      onClick={() => setIsVideoModalOpen(true)}
                      className="absolute inset-0 m-auto flex h-16 w-16 items-center justify-center rounded-full bg-orange-600/90 text-white shadow-2xl backdrop-blur-xs group-hover:scale-110 group-hover:bg-orange-500 transition-all cursor-pointer"
                      aria-label="Play video"
                    >
                      <Play className="h-7 w-7 fill-current ml-1" />
                    </button>

                    {/* Bottom Info Strip on Video */}
                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white text-xs">
                      <div>
                        <div className="font-bold text-sm leading-tight">
                          {current.company}
                        </div>
                        <div className="text-[10px] text-slate-300">
                          {current.industry} Industry
                        </div>
                      </div>
                      <div className="px-2.5 py-1 rounded-md bg-black/60 backdrop-blur-md text-[11px] font-mono font-bold">
                        {current.duration}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Middle: Founder Quote & Details */}
                <div className="lg:col-span-4 space-y-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-orange-100 text-[#EA580C]">
                    <Quote className="h-5 w-5" />
                  </div>

                  <blockquote className="font-display text-base sm:text-lg font-semibold text-[#1F1A3A] leading-relaxed">
                    &ldquo;{current.quote}&rdquo;
                  </blockquote>

                  <div>
                    <div className="text-sm font-bold text-slate-900">
                      &mdash; {current.founder}
                    </div>
                    <div className="text-xs text-slate-500">
                      {current.founderRole}
                    </div>
                  </div>

                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => setIsVideoModalOpen(true)}
                      className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-amber-600 px-5 py-3 text-xs sm:text-sm font-bold text-white shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all cursor-pointer"
                    >
                      <span>Watch Full Story</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {/* Right: Company Badge & Impact Metrics */}
                <div className="lg:col-span-3 rounded-2xl bg-[#FAF6F0] p-5 sm:p-6 border border-[#ebdcd0] space-y-5">
                  <div className="flex items-center gap-3 border-b border-[#ebdcd0] pb-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white shadow-xs text-orange-600 font-black text-sm">
                      <Building2 className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-[#1F1A3A] leading-tight">
                        {current.company}
                      </div>
                      <div className="mt-1 flex flex-wrap gap-1.5">
                        <span className="px-2 py-0.5 rounded-md text-[9px] font-bold bg-white text-slate-700 border border-slate-200">
                          {current.industry}
                        </span>
                        <span className="px-2 py-0.5 rounded-md text-[9px] font-bold bg-orange-100 text-orange-700 border border-orange-200">
                          {current.scheme}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Impact 3 Metric Grid */}
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                      Impact
                    </div>
                    <div className="space-y-3">
                      <div>
                        <div className="font-display text-xl font-extrabold text-[#EA580C]">
                          {current.fundingReceived}
                        </div>
                        <div className="text-[11px] font-medium text-slate-500">
                          Funding Received
                        </div>
                      </div>
                      <div>
                        <div className="font-display text-xl font-extrabold text-[#1F1A3A]">
                          {current.businessGrowth}
                        </div>
                        <div className="text-[11px] font-medium text-slate-500">
                          Business Growth
                        </div>
                      </div>
                      <div>
                        <div className="font-display text-base font-extrabold text-slate-800">
                          {current.ongoingSupport}
                        </div>
                        <div className="text-[11px] font-medium text-slate-500">
                          Ongoing Support
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
        </div>
      </section>

      {/* Video Modal */}
      <VideoModal
        isOpen={isVideoModalOpen}
        onClose={() => setIsVideoModalOpen(false)}
        videoUrl={current.videoUrl}
        title={current.company}
        company={current.founderRole}
        category={current.industry}
        fundingAmount={current.fundingReceived}
      />
    </>
  );
}
