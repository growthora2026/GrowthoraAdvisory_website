"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { Play, ChevronLeft, ChevronRight, ArrowRight, Sparkles } from "lucide-react";
import { VideoModal } from "./VideoModal";

interface StoryCard {
  id: string;
  title: string;
  category: string;
  duration: string;
  funding: string;
  image: string;
  videoUrl?: string;
}

const STORIES: StoryCard[] = [
  {
    id: "1",
    title: "Meridian Textiles (Priya Raghavan)",
    category: "Textiles · CGTMSE",
    duration: "03:15",
    funding: "₹40 Lakhs",
    image: "/images/consultation-setup.jpg",
    videoUrl: "/videos/priya-raghavan-meridian-textiles.mp4",
  },
  {
    id: "2",
    title: "Forge Robotics (Arjun Mehta)",
    category: "DeepTech · Startup India",
    duration: "02:48",
    funding: "₹50 Lakhs",
    image: "/images/consultation-hero-graphic.jpg",
    videoUrl: "/videos/arjun-mehta-forge-robotics.mp4",
  },
  {
    id: "3",
    title: "TechMudra Solutions (Rajat Agarwal)",
    category: "Technology · MSME Funding",
    duration: "03:40",
    funding: "₹60 Lakhs",
    image: "/images/contact-hero-msme.jpg",
  },
  {
    id: "4",
    title: "GreenTech Innovations (Anjali Verma)",
    category: "CleanTech · Subsidies",
    duration: "03:12",
    funding: "₹35 Lakhs",
    image: "/images/consultation-setup.jpg",
  },
  {
    id: "5",
    title: "BuildEasy Infra (Sandeep Rao)",
    category: "Infrastructure · PMEGP",
    duration: "03:05",
    funding: "₹50 Lakhs",
    image: "/images/consultation-hero-graphic.jpg",
  },
  {
    id: "6",
    title: "HealthPlus Solutions (Meera Iyer)",
    category: "Healthcare · MSME Registration",
    duration: "04:05",
    funding: "₹25 Lakhs",
    image: "/images/contact-hero-msme.jpg",
  },
];

export function MoreStoriesSection() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [selectedStory, setSelectedStory] = useState<StoryCard | null>(null);

  const handleScroll = (dir: "left" | "right") => {
    if (!scrollRef.current) return;
    const scrollAmount = dir === "left" ? -340 : 340;
    scrollRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
  };

  return (
    <>
      <section className="relative overflow-hidden bg-[#FAF5EE] py-16 lg:py-24 border-b border-[#ebdcd0]">
        <div className="mx-auto max-w-[1340px] px-6">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-[#EA580C] mb-2">
                <span className="h-0.5 w-5 bg-[#EA580C]" />
                <span>More Success Stories</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#1F1A3A] tracking-tight">
                Real Founders. Real Results.
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-slate-500 font-medium">
                Stories of businesses across India who turned opportunities into achievements with Growthora.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <Link
                href="#all-stories"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#EA580C] hover:text-orange-700 transition-colors"
              >
                <span>View All Stories</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => handleScroll("left")}
                  className="flex h-9 w-9 items-center justify-center rounded-xl bg-white border border-[#ebdcd0] text-slate-700 shadow-xs hover:bg-orange-50 hover:text-orange-600 hover:border-orange-300 transition-all cursor-pointer"
                  aria-label="Scroll left"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleScroll("right")}
                  className="flex h-9 w-9 items-center justify-center rounded-xl bg-white border border-[#ebdcd0] text-slate-700 shadow-xs hover:bg-orange-50 hover:text-orange-600 hover:border-orange-300 transition-all cursor-pointer"
                  aria-label="Scroll right"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Video Cards Grid / Carousel */}
          <div
            ref={scrollRef}
            className="flex gap-5 overflow-x-auto pb-4 pt-1 snap-x scrollbar-none"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {STORIES.map((story) => (
              <motion.div
                key={story.id}
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 350, damping: 22 }}
                onClick={() => setSelectedStory(story)}
                className="w-[280px] sm:w-[310px] shrink-0 snap-start overflow-hidden rounded-2xl bg-white border border-[#ebdcd0] shadow-sm hover:shadow-xl hover:border-orange-300 transition-all cursor-pointer group"
              >
                {/* Thumbnail Frame */}
                <div className="relative aspect-[16/10] w-full bg-slate-900 overflow-hidden">
                  <Image
                    src={story.image}
                    alt={story.title}
                    fill
                    className="object-cover object-center group-hover:scale-108 transition-transform duration-500"
                    sizes="310px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                  {/* Play Button Overlay */}
                  <div className="absolute inset-0 m-auto flex h-12 w-12 items-center justify-center rounded-full bg-orange-600/90 text-white shadow-lg backdrop-blur-xs group-hover:scale-115 group-hover:bg-orange-500 transition-all">
                    <Play className="h-5 w-5 fill-current ml-0.5" />
                  </div>

                  {/* Duration Tag */}
                  <div className="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded-md bg-black/70 backdrop-blur-md text-[10px] font-mono font-bold text-white">
                    {story.duration}
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-4 space-y-2.5">
                  <div>
                    <h3 className="font-display text-sm font-bold text-[#1F1A3A] group-hover:text-orange-600 transition-colors truncate">
                      {story.title}
                    </h3>
                    <div className="text-[11px] font-medium text-slate-500 mt-0.5">
                      {story.category}
                    </div>
                  </div>

                  <div className="pt-1 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1 rounded-lg bg-orange-50 px-2.5 py-1 text-[11px] font-bold text-[#EA580C] border border-orange-200/80">
                      <span>{story.funding}</span>
                    </span>
                    <span className="text-[11px] font-bold text-slate-400 group-hover:text-orange-600 group-hover:translate-x-1 transition-all">
                      Watch →
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Video Modal */}
      {selectedStory && (
        <VideoModal
          isOpen={!!selectedStory}
          onClose={() => setSelectedStory(null)}
          videoUrl={selectedStory.videoUrl}
          title={selectedStory.title}
          category={selectedStory.category}
          fundingAmount={selectedStory.funding}
        />
      )}
    </>
  );
}
