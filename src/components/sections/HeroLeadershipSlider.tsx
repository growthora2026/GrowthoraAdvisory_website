"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Sparkles } from "lucide-react";

interface Leader {
  name: string;
  title: string;
  image: string;
  linkedin: string;
  quote: string;
  tagline: string;
}

const LEADERS: Leader[] = [
  {
    name: "Nikhil Sankhala",
    title: "Founder & CEO",
    image: "/images/team/nikhil-sankhala.jpeg",
    linkedin: "https://www.linkedin.com/in/nikhil-sankhala-342a75122/",
    quote:
      "We believe every startup and MSME deserves the right partner to grow. Our mission is to turn ideas into successful businesses through expert guidance, strategic solutions, and long-term support.",
    tagline: "Your Vision. Our Strategy. Limitless Growth.",
  },
  {
    name: "Shashank Singh",
    title: "Director — Strategy",
    image: "/images/team/shashank-singh.jpg",
    linkedin: "https://www.linkedin.com/in/shashank-chauhan-aabc/",
    quote:
      "We believe every MSME deserves the right support to grow, innovate, and succeed. At Growthora, we are committed to empowering businesses with expert guidance, strategic solutions, and sustainable growth.",
    tagline: "Strength in Structure. Confidence in Growth.",
  },
  {
    name: "Raval Kunal",
    title: "Director — Technology",
    image: "/images/team/raval-kunal.jpg",
    linkedin: "https://www.linkedin.com/company/growthora-advisory-private-limited/",
    quote:
      "Building the digital infrastructure and automated systems that make statutory compliance, advisory, and documentation faster, smoother, and scalable for every entrepreneur.",
    tagline: "Speed in Execution. Precision in Systems.",
  },
];

const CAROUSEL_INTERVAL_MS = 4500;

function LinkedInIcon({ className = "w-3.5 h-3.5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="currentColor" aria-hidden>
      <circle cx="2.5" cy="2.5" r="2" />
      <rect x="1" y="7" width="3" height="12" rx="0.8" />
      <path d="M7 7h3v1.6C10.7 7.6 11.8 7 13.5 7 16.5 7 18 8.7 18 12v7h-3v-6c0-1.8-.6-2.5-2-2.5s-2.5 1-2.5 2.5V19H7V7z" />
    </svg>
  );
}

export function HeroLeadershipSlider() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [quoteHeight, setQuoteHeight] = useState<number | undefined>(undefined);
  const shouldReduceMotion = useReducedMotion();
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const quoteContentRef = useRef<HTMLDivElement>(null);

  // Auto-slide interval when not hovered
  useEffect(() => {
    if (hoveredIndex !== null) return;
    timerRef.current = setInterval(() => {
      setCarouselIndex((prev) => (prev + 1) % LEADERS.length);
    }, CAROUSEL_INTERVAL_MS);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [hoveredIndex]);

  // Adjust container height dynamically for smooth quote transition
  useEffect(() => {
    const el = quoteContentRef.current;
    if (!el) return;
    const observer = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (entry) setQuoteHeight(entry.contentRect.height);
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const activeIndex = hoveredIndex ?? carouselIndex;
  const active = LEADERS[activeIndex];

  return (
    <div className="w-full relative">

      {/* 3 Leadership Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-12">
        {LEADERS.map((leader, i) => {
          const isActive = activeIndex === i;
          return (
            <motion.div
              key={leader.name}
              onMouseEnter={() => setHoveredIndex(i)}
              onMouseLeave={() => setHoveredIndex(null)}
              onClick={() => {
                setHoveredIndex(null);
                setCarouselIndex(i);
              }}
              whileHover={{ y: -6 }}
              animate={{
                y: isActive ? -4 : 0,
                scale: isActive ? 1.015 : 1,
              }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className={`cursor-pointer relative rounded-3xl bg-white p-4 transition-all duration-300 flex flex-col justify-between overflow-hidden ${isActive
                  ? "border-2 border-[#FF5722] shadow-[0_16px_40px_rgba(255,87,34,0.18)]"
                  : "border border-slate-200/90 shadow-[0_4px_20px_rgba(0,0,0,0.04)] hover:border-slate-300 hover:shadow-lg opacity-85 hover:opacity-100"
                }`}
            >
              {/* Active Progress Top Bar */}
              {isActive && hoveredIndex === null && (
                <motion.div
                  key={`bar-${carouselIndex}`}
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: CAROUSEL_INTERVAL_MS / 1000, ease: "linear" }}
                  className="absolute top-0 left-0 h-1 bg-gradient-to-r from-orange-500 to-amber-500 z-20"
                />
              )}

              {/* Active Glowing Indicator Pill */}
              <div
                className={`absolute top-3.5 right-3.5 z-20 px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider transition-all duration-300 flex items-center gap-1 shadow-sm ${isActive
                    ? "bg-gradient-to-r from-[#FF5722] to-amber-500 text-white opacity-100 scale-100"
                    : "opacity-0 scale-90 pointer-events-none"
                  }`}
              >
                <Sparkles className="w-2.5 h-2.5" />
                <span>Active</span>
              </div>

              {/* Portrait Image Container */}
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden mb-4 bg-slate-100 shadow-inner group">
                <Image
                  src={leader.image}
                  alt={leader.name}
                  fill
                  className={`object-cover object-top transition-transform duration-700 ease-out ${isActive ? "scale-108" : "scale-100 group-hover:scale-105"
                    }`}
                />
                <div
                  className={`absolute inset-0 bg-gradient-to-t from-slate-900/35 via-transparent to-transparent transition-opacity duration-300 ${isActive ? "opacity-100" : "opacity-0 group-hover:opacity-60"
                    }`}
                />
              </div>

              {/* Info & LinkedIn Bar */}
              <div className="flex items-center justify-between gap-3 px-1.5 py-0.5">
                <div>
                  <h3 className="text-base font-black text-slate-900 leading-tight tracking-tight">
                    {leader.name}
                  </h3>
                  <p className="text-xs text-[#FF5722] font-bold mt-0.5 tracking-tight">
                    {leader.title}
                  </p>
                </div>

                {/* <a
                  href={leader.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className={`w-8 h-8 rounded-xl flex items-center justify-center transition-all duration-200 shrink-0 shadow-sm ${isActive
                      ? "bg-[#0A66C2] text-white hover:bg-[#004182]"
                      : "bg-slate-50 hover:bg-[#0A66C2]/10 border border-slate-200 text-slate-600 hover:text-[#0A66C2]"
                    }`}
                  aria-label={`${leader.name} on LinkedIn`}
                >
                  <LinkedInIcon className="w-4 h-4" />
                </a> */}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Dynamic Animated Glassmorphic Quote Box */}
      <div className="max-w-4xl mx-auto">
        <div className="relative rounded-3xl bg-gradient-to-b from-white/95 via-orange-50/25 to-white/95 border border-orange-200/70 shadow-[0_12px_35px_rgba(255,87,34,0.06)] p-7 sm:p-10 backdrop-blur-md overflow-hidden text-center flex flex-col items-center">

          {/* Subtle Ambient Glow */}
          <div className="absolute top-0 right-1/4 w-48 h-48 bg-orange-200/30 rounded-full blur-3xl pointer-events-none -z-10" />

          {/* Animated Floating Quote Mark */}
          <motion.span
            animate={{ y: [0, -3, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            aria-hidden
            className="text-5xl font-serif text-[#FF5722] leading-none block mb-1 select-none drop-shadow-sm"
          >
            &ldquo;
          </motion.span>

          {/* Smooth Text Switcher */}
          <motion.div
            animate={{ height: quoteHeight ?? "auto" }}
            transition={{ duration: 0.35, ease: [0.165, 0.84, 0.44, 1] }}
            className="w-full overflow-hidden"
          >
            <div ref={quoteContentRef} className="pb-1">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIndex}
                  initial={shouldReduceMotion ? undefined : { opacity: 0, y: 12, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0, y: -12, scale: 0.98 }}
                  transition={{ duration: 0.38, ease: [0.165, 0.84, 0.44, 1] }}
                >
                  <p className="text-slate-900 text-base sm:text-lg lg:text-[1.25rem] font-bold leading-relaxed italic mb-4 max-w-2xl mx-auto">
                    {active.quote}
                  </p>

                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-100/70 border border-orange-200/80 mb-3 shadow-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FF5722] animate-pulse" />
                    <span className="text-xs sm:text-[13px] font-bold uppercase tracking-wider text-[#FF5722]">
                      {active.tagline}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm font-semibold text-slate-500">
                    <span className="text-slate-800 font-bold">{active.name}</span> &middot; {active.title}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Position Navigation Pill Indicators with Animation */}
          <div className="mt-5 flex items-center justify-center gap-2.5">
            {LEADERS.map((leader, i) => {
              const isCurr = activeIndex === i;
              return (
                <button
                  key={leader.name}
                  type="button"
                  onClick={() => {
                    setHoveredIndex(null);
                    setCarouselIndex(i);
                  }}
                  aria-label={`Show quote from ${leader.name}`}
                  className="group relative focus:outline-none py-1.5 px-1 cursor-pointer"
                >
                  <motion.div
                    animate={{
                      width: isCurr ? "2.25rem" : "0.6rem",
                      backgroundColor: isCurr ? "#FF5722" : "rgba(203, 213, 225, 0.9)",
                    }}
                    transition={{ duration: 0.35, ease: "easeOut" }}
                    className="h-2 rounded-full shadow-sm"
                  />
                </button>
              );
            })}
          </div>

        </div>
      </div>

    </div>
  );
}
