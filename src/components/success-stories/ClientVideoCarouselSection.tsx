"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import {
  Play,
  ChevronLeft,
  ChevronRight,
  Star,
  ShieldCheck,
  Sparkles,
  X,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

export interface ClientVideoTestimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  category: string;
  quote: string;
  thumbnail: string;
  videoUrl: string;
  rating: number;
  highlightTag?: string;
}

export const CLIENT_TESTIMONIALS: ClientVideoTestimonial[] = [
  {
    id: "1",
    name: "Web Gurumantra",
    role: "Founder & Leadership",
    company: "Web Gurumantra Company",
    category: "Digital & IT Services",
    quote:
      "A highly dependable partner for business registrations, government subsidies, and scaling capital. Exceptional responsiveness and guidance.",
    thumbnail: "/testimonial/4.jpg",
    videoUrl: "/testimonial/4.mp4",
    rating: 5,
    highlightTag: "Business Setup & Funding",
  },
  {
    id: "2",
    name: "Pragnesh",
    role: "Founder",
    company: "Shikhodiya Technology",
    category: "Tech MSME & Subsidies",
    quote:
      "Growthora guided us step-by-step through technology enterprise certifications, MSME benefits, and business financing with full transparency.",
    thumbnail: "/testimonial/3.jpg",
    videoUrl: "/testimonial/3.mp4",
    rating: 5,
    highlightTag: "5-Star Rated Service",
  },
  {
    id: "3",
    name: "Yoshita Saxena",
    role: "President",
    company: "Kastha Foundation",
    category: "Institutional Grants & NGO",
    quote:
      "Growthora helped Kastha Foundation navigate institutional support, grants, and compliance with utmost professionalism and speed.",
    thumbnail: "/testimonial/2.jpg",
    videoUrl: "/testimonial/2.mp4",
    rating: 5,
    highlightTag: "Institutional Grants",
  },
  {
    id: "4",
    name: "Raj Shekhar",
    role: "Founder & Entrepreneur",
    company: "Strategic Scaling",
    category: "Business Growth & Scale",
    quote:
      "Working with Growthora has been a game-changer for our business. Their strategic insights, professional approach and genuine commitment towards our growth have helped us scale with confidence.",
    thumbnail: "/testimonial/1.jpg",
    videoUrl: "/testimonial/1.mp4",
    rating: 5,
    highlightTag: "Growth & Impact",
  },
  {
    id: "5",
    name: "",
    role: "",
    company: "",
    category: "DSE & DPIT",
    quote: "",
    thumbnail: "/testimonial/5.webp",
    videoUrl: "/testimonial/5.mp4",
    rating: 5,
    highlightTag: "",
  },
  {
    id: "6",
    name: "Gayatri",
    role: "",
    company: "",
    category: "Startup India and Udhaym Certificate",
    quote: "",
    thumbnail: "/testimonial/6.webp",
    videoUrl: "/testimonial/6.mp4",
    rating: 5,
    highlightTag: "Certificate",
  },
  {
    id: "7",
    name: "Gayatri",
    role: "",
    company: "",
    category: "DPI Certificate",
    quote: "",
    thumbnail: "/testimonial/7.webp",
    videoUrl: "/testimonial/7.mp4",
    rating: 5,
    highlightTag: "Certificate",
  },
  {
    id: "8",
    name: "",
    role: "",
    company: "",
    category: "startup & DPI Certificate",
    quote: "",
    thumbnail: "/testimonial/8.webp",
    videoUrl: "/testimonial/8.mp4",
    rating: 5,
    highlightTag: "Certificate",
  },
  {
    id: "9",
    name: "",
    role: "",
    company: "",
    category: "startup india Certificate",
    quote: "",
    thumbnail: "/testimonial/9.png",
    videoUrl: "/testimonial/9.mp4",
    rating: 5,
    highlightTag: "Certificate",
  },
  {
    id: "10",
    name: "Sakshi",
    role: "Founder",
    company: "Unventa International Private Limited",
    category: "Startup India and Udhaym Certificate",
    quote: "",
    thumbnail: "/testimonial/10.webp",
    videoUrl: "/testimonial/10.mp4",
    rating: 5,
    highlightTag: "Certificate",
  },
  {
    id: "11",
    name: "",
    role: "",
    company: "Avanta International Private Limited",
    category: "Certificate",
    quote: "",
    thumbnail: "/testimonial/11.webp",
    videoUrl: "/testimonial/11.mov",
    rating: 5,
    highlightTag: "Certificate",
  },
  {
    id: "12",
    name: "",
    role: "",
    company: "",
    category: "Certificate",
    quote: "",
    thumbnail: "/testimonial/12.png",
    videoUrl: "/testimonial/12.mov",
    rating: 5,
    highlightTag: "Certificate",
  },
  {
    id: "13",
    name: "Divya",
    role: "",
    company: "",
    category: "Startup India Certificate",
    quote: "",
    thumbnail: "/testimonial/13.png",
    videoUrl: "/testimonial/13.mov",
    rating: 5,
    highlightTag: "Certificate",
  },
  {
    id: "14",
    name: "Prashant Kumar",
    role: "",
    company: "Veneto Pvt Ltd",
    category: "Certificate",
    quote: "",
    thumbnail: "/testimonial/14.png",
    videoUrl: "/testimonial/14.mov",
    rating: 5,
    highlightTag: "Certificate",
  },
  {
    id: "15",
    name: "",
    role: "",
    company: "",
    category: "Startup India Certificate",
    quote: "",
    thumbnail: "/testimonial/15.png",
    videoUrl: "/testimonial/15.mov",
    rating: 5,
    highlightTag: "Certificate",
  },
{
    id: "16",
    name: "Sunil patil",
    role: "",
    company: "Ricora Projects LLP",
    category: "Startup India Certificate",
    quote: "",
    thumbnail: "/testimonial/16.png",
    videoUrl: "/testimonial/16.mov",
    rating: 5,
    highlightTag: "Certificate",
},
  {
    id: "17",
    name: "Sahil Arun",
    role: "",
    company: "saras smart commerce",
    category: "Startup India and Udhaym Certificate",
    quote: "",
    thumbnail: "/testimonial/17.png",
    videoUrl: "/testimonial/17.mov",
    rating: 5,
    highlightTag: ""
  },
  {
    id: "18",
    name: "",
    role: "",
    company: "",
    category: "Client Testimonial",
    quote: "",
    thumbnail: "/testimonial/18.webp",
    videoUrl: "/testimonial/18.mp4",
    rating: 5,
    highlightTag: ""
  },
];

export function ClientVideoCarouselSection() {
  const mobileScrollRef = useRef<HTMLDivElement>(null);
  const [playingVideoId, setPlayingVideoId] = useState<string | null>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);

  // Latest first from CLIENT_TESTIMONIALS
  const reversedList = [...CLIENT_TESTIMONIALS].reverse();
  const totalSteps = reversedList.length;

  // Check scroll position to update arrow states & active indicator for mobile carousel
  const updateScrollState = () => {
    const ref = mobileScrollRef.current;
    if (!ref) return;
    const { scrollLeft, scrollWidth, clientWidth } = ref;
    const maxScroll = Math.max(0, scrollWidth - clientWidth);

    setCanScrollLeft(scrollLeft > 10);
    setCanScrollRight(scrollLeft < maxScroll - 10);

    const steps = reversedList.length;

    if (scrollLeft <= 10) {
      setActiveIndex(0);
    } else if (scrollLeft >= maxScroll - 10) {
      setActiveIndex(steps - 1);
    } else {
      const firstCol = ref.firstElementChild as HTMLElement;
      if (firstCol) {
        const colWidth = firstCol.offsetWidth + 24; // column width + gap
        const index = Math.round(scrollLeft / colWidth);
        setActiveIndex(Math.min(Math.max(index, 0), steps - 1));
      }
    }
  };

  useEffect(() => {
    updateScrollState();
    const handleResize = () => updateScrollState();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [reversedList.length]);

  const handleScroll = (dir: "left" | "right") => {
    const ref = mobileScrollRef.current;
    if (!ref) return;

    const { scrollLeft, scrollWidth, clientWidth } = ref;
    const maxScroll = Math.max(0, scrollWidth - clientWidth);

    // Stop and prevent scrolling past boundaries
    if (dir === "right" && scrollLeft >= maxScroll - 5) return;
    if (dir === "left" && scrollLeft <= 5) return;

    const firstCol = ref.firstElementChild as HTMLElement;
    const step = firstCol ? firstCol.offsetWidth + 24 : 320;
    const targetScroll = dir === "left" ? -step : step;
    ref.scrollBy({ left: targetScroll, behavior: "smooth" });
  };

  const scrollToIndex = (index: number) => {
    const ref = mobileScrollRef.current;
    if (!ref) return;
    const firstCol = ref.firstElementChild as HTMLElement;
    const step = firstCol ? firstCol.offsetWidth + 24 : 320;
    const maxScroll = Math.max(0, ref.scrollWidth - ref.clientWidth);
    const target = Math.min(Math.max(0, index * step), maxScroll);
    ref.scrollTo({ left: target, behavior: "smooth" });
    setActiveIndex(index);
  };

  // Reusable card renderer
  const renderCard = (
    item: ClientVideoTestimonial,
    cardKey: string,
    isPriority: boolean
  ) => {
    const isPlaying = playingVideoId === cardKey;

    return (
      <motion.div
        key={cardKey}
        whileHover={!isPlaying ? { y: -8 } : undefined}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className="group relative h-full w-full overflow-hidden rounded-3xl bg-slate-900 border border-[#ebdcd0] shadow-md hover:shadow-2xl hover:border-orange-400/80 transition-all duration-300"
      >
        {isPlaying ? (
          /* INLINE VIDEO PLAYER (Plays directly inside the card) */
          <div className="relative w-full h-full bg-black flex items-center justify-center">
            <video
              src={item.videoUrl}
              poster={item.thumbnail}
              autoPlay
              controls
              playsInline
              className="w-full h-full object-cover bg-black"
            />

            {/* Close / Return to Poster Button */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setPlayingVideoId(null);
              }}
              className="absolute top-3 right-3 z-30 flex h-8 w-8 items-center justify-center rounded-full bg-black/80 text-white hover:bg-orange-600 transition-colors cursor-pointer shadow-lg border border-white/20"
              title="Close video"
              aria-label="Close video"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        ) : (
          /* POSTER / THUMBNAIL VIEW (Click to play inline) */
          <div
            onClick={() => setPlayingVideoId(cardKey)}
            className="relative w-full h-full cursor-pointer"
          >
            {/* Poster Image */}
            <Image
              src={item.thumbnail}
              alt={item.name || "Client testimonial"}
              fill
              className="object-cover object-top group-hover:scale-108 transition-transform duration-700 ease-out"
              sizes="(max-width: 640px) 85vw, (max-width: 1024px) 50vw, 33vw"
              priority={isPriority}
            />

            {/* Vignette Overlays for Contrast */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-black/30 group-hover:from-black/95 group-hover:via-black/50 transition-colors" />

            {/* Top Overlay Strip: Category & Rating */}
            <div className="absolute top-4 inset-x-4 flex items-center justify-between z-10 pointer-events-none">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-white text-[11px] font-bold border border-white/20 shadow-xs">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                <span>{item.category}</span>
              </span>

              {/* 5 Stars */}
              <div className="flex items-center gap-0.5 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/20">
                {[...Array(item.rating)].map((_, i) => (
                  <Star key={i} className="h-3 w-3 fill-amber-400 text-amber-400" />
                ))}
              </div>
            </div>

            {/* Center Floating Compact Play Button */}
            <div className="absolute inset-0 m-auto flex items-center justify-center z-10 pointer-events-none">
              <div className="relative flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-orange-600/90 text-white shadow-xl backdrop-blur-sm group-hover:scale-115 group-hover:bg-orange-500 transition-all duration-300 border border-white/50">
                <Play className="h-5 w-5 fill-current ml-0.5 text-white" />
              </div>
            </div>

            {/* Bottom Information Card Overlay */}
            <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6 z-10 flex flex-col justify-end text-white pointer-events-none">
              {/* Highlight Tag */}
              {item.highlightTag && (
                <div className="mb-2">
                  <span className="inline-block px-2.5 py-0.5 rounded-md bg-orange-500/80 backdrop-blur-md text-[10px] font-extrabold uppercase tracking-wider text-white">
                    {item.highlightTag}
                  </span>
                </div>
              )}

              {/* Founder / Client Name */}
              <h3 className="font-display text-lg sm:text-xl font-extrabold text-white group-hover:text-amber-300 transition-colors drop-shadow-sm flex items-center gap-2">
                <span>{item.name}</span>
              </h3>

              {/* Role / Organization */}
              {item.role || item.company ? (
                <p className="text-xs sm:text-sm font-medium text-slate-300 mt-0.5 truncate drop-shadow-xs">
                  {item.role} {item.company ? `· ${item.company}` : ""}
                </p>
              ) : null}

              {/* Brief Quote preview */}
              {item.quote ? (
                <p className="mt-2 text-xs text-slate-300/90 line-clamp-2 italic leading-relaxed">
                  &ldquo;{item.quote}&rdquo;
                </p>
              ) : null}

              {/* Play Action Row */}
              <div className="mt-3 pt-3 border-t border-white/15 flex items-center justify-between text-xs font-bold text-orange-400 group-hover:text-orange-300 transition-colors">
                <span className="flex items-center gap-1.5">
                  <Play className="h-3.5 w-3.5 fill-current" />
                  Play Video
                </span>
                <span className="flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  Watch Here <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </div>
          </div>
        )}
      </motion.div>
    );
  };

  // CTA Card rendered in empty row slot to maintain uniform 2-row layout without duplicates
  const renderCtaCard = () => (
    <div className="relative h-full w-full overflow-hidden rounded-3xl bg-gradient-to-br from-[#0D1836] via-[#16254F] to-[#0A0F1D] border border-orange-500/30 p-6 flex flex-col justify-between text-white shadow-md hover:shadow-2xl hover:border-orange-400 transition-all duration-300">
      <div className="relative z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/20 border border-orange-500/40 text-orange-400 text-xs font-bold mb-3 shadow-xs">
          <Sparkles className="w-3.5 h-3.5 text-orange-400" />
          <span>Your Story Next</span>
        </div>
        <h3 className="font-display text-xl font-extrabold text-white leading-snug">
          Ready to Scale Your Enterprise?
        </h3>
        <p className="text-xs text-slate-300 mt-2.5 leading-relaxed">
          Unlock government grants, subsidies & collateral-free loans up to ₹5 Crore with Growthora Advisory.
        </p>
        <div className="mt-4 space-y-2">
          <div className="flex items-center gap-2 text-xs text-slate-200">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <span>Free 30-min Scheme Eligibility Audit</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-200">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <span>Zero Collateral MSME Guidance</span>
          </div>
        </div>
      </div>

      <div className="relative z-10 mt-4 pt-3 border-t border-white/10">
        <Link
          href="/book-a-consultation"
          className="inline-flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-gradient-to-r from-[#EA580C] to-amber-600 text-white font-bold text-xs uppercase tracking-wider hover:from-orange-600 hover:to-amber-500 transition-all shadow-lg hover:shadow-orange-500/25 active:scale-98"
        >
          <span>Book Free Consultation</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );

  return (
    <section
      id="client-video-testimonials"
      className="relative overflow-hidden bg-gradient-to-b from-[#FAF5EE] via-[#FFFDF9] to-[#FAF5EE] py-16 lg:py-24 border-b border-[#ebdcd0]"
    >
      {/* Subtle decorative background glow circles */}
      <div className="absolute top-10 left-1/4 -z-10 h-96 w-96 rounded-full bg-orange-200/30 blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 -z-10 h-96 w-96 rounded-full bg-amber-200/25 blur-3xl pointer-events-none" />

      <div className="mx-auto max-w-[1340px] px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 rounded-full bg-orange-50 border border-orange-200/80 px-3.5 py-1 text-xs font-extrabold uppercase tracking-widest text-[#EA580C] mb-3 shadow-xs">
              <Sparkles className="h-3.5 w-3.5 text-[#EA580C]" />
              <span>Client Video Stories</span>
            </div>

            {/* Title */}
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#1F1A3A] tracking-tight leading-tight">
              Watch Real Founders Share Their{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#EA580C] to-amber-600">
                Growth Journey
              </span>
            </h2>

            {/* Subtitle */}
            <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
              Hear directly from business owners, entrepreneurs, and institutions who unlocked
              subsidies, secured government funding, and scaled with Growthora Advisory.
            </p>
          </div>

          {/* Slider Navigation & Counter Controls (Mobile/Tablet Only) */}
          <div className="flex lg:hidden items-center gap-4 self-start md:self-end shrink-0">
            {/* Indicator */}
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-[#ebdcd0] text-xs font-bold text-slate-600 shadow-xs">
              <span className="text-[#EA580C]">
                {String(activeIndex + 1).padStart(2, "0")}
              </span>
              <span className="text-slate-300">/</span>
              <span>{String(totalSteps).padStart(2, "0")}</span>
            </div>

            {/* Prev / Next Buttons */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleScroll("left")}
                disabled={!canScrollLeft}
                className={`flex h-11 w-11 items-center justify-center rounded-2xl border transition-all duration-200 cursor-pointer ${canScrollLeft
                  ? "bg-white border-[#ebdcd0] text-slate-800 shadow-sm hover:bg-orange-500 hover:text-white hover:border-orange-500 hover:shadow-md hover:scale-105 active:scale-95"
                  : "bg-slate-100/70 border-slate-200 text-slate-400 cursor-not-allowed opacity-60"
                  }`}
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <button
                type="button"
                onClick={() => handleScroll("right")}
                disabled={!canScrollRight}
                className={`flex h-11 w-11 items-center justify-center rounded-2xl border transition-all duration-200 cursor-pointer ${canScrollRight
                  ? "bg-white border-[#ebdcd0] text-slate-800 shadow-sm hover:bg-orange-500 hover:text-white hover:border-orange-500 hover:shadow-md hover:scale-105 active:scale-95"
                  : "bg-slate-100/70 border-slate-200 text-slate-400 cursor-not-allowed opacity-60"
                  }`}
                aria-label="Next testimonial"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Desktop View: Clean Responsive 3-Column Grid (All testimonials visible without carousel) */}
        <div className="hidden lg:grid grid-cols-3 gap-6">
          {reversedList.map((item, idx) => (
            <div key={`desk-${item.id}-${idx}`} className="w-full aspect-[9/13.5]">
              {renderCard(item, `desk-${item.id}-${idx}`, idx < 6)}
            </div>
          ))}

          {/* Symmetrical CTA Card to complete 4x3 grid */}
          <div className="w-full aspect-[9/13.5]">
            {renderCtaCard()}
          </div>
        </div>

        {/* Mobile View: Single Carousel (array.length down to 1 for latest first) */}
        <div
          ref={mobileScrollRef}
          onScroll={updateScrollState}
          className="flex lg:hidden gap-6 overflow-x-auto pb-6 pt-2 snap-x snap-mandatory scroll-smooth hide-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {reversedList.map((item, idx) => (
            <div
              key={`mob-${item.id}-${idx}`}
              className="shrink-0 snap-start w-[85vw] sm:w-[calc(50%-12px)] aspect-[9/14]"
            >
              {renderCard(item, `mob-${item.id}-${idx}`, idx < 3)}
            </div>
          ))}
        </div>

        {/* Dots Indicator & Navigation (Mobile/Tablet Only) */}
        <div className="flex lg:hidden items-center justify-center gap-2 mt-6">
          {[...Array(totalSteps)].map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => scrollToIndex(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${activeIndex === idx ? "w-8 bg-[#EA580C]" : "w-2.5 bg-slate-300 hover:bg-slate-400"
                }`}
            />
          ))}
        </div>

        {/* Trust Highlights Strip Under Carousel */}
        <div className="mt-12 rounded-2xl bg-white border border-[#ebdcd0] p-4 sm:p-6 shadow-xs flex flex-wrap items-center justify-around gap-4 text-center">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-[#EA580C]">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div className="text-left">
              <div className="text-xs sm:text-sm font-extrabold text-[#1F1A3A]">
                100% Genuine Clients
              </div>
              <div className="text-[11px] text-slate-500">Verified MSMEs & Founders</div>
            </div>
          </div>

          <div className="hidden sm:block h-8 w-[1px] bg-slate-200" />

          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
              <CheckCircle2 className="h-5 w-5" />
            </div>
            <div className="text-left">
              <div className="text-xs sm:text-sm font-extrabold text-[#1F1A3A]">
                Measurable Impact
              </div>
              <div className="text-[11px] text-slate-500">Working Capital & Grants Secured</div>
            </div>
          </div>

          <div className="hidden sm:block h-8 w-[1px] bg-slate-200" />

          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
              <Star className="h-5 w-5 fill-current" />
            </div>
            <div className="text-left">
              <div className="text-xs sm:text-sm font-extrabold text-[#1F1A3A]">
                4.9/5 Client Rating
              </div>
              <div className="text-[11px] text-slate-500">Rated across 180+ Reviews</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
