"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

type Member = {
  name: string;
  title: string;
  image: string;
  linkedin: string;
  objectPosition?: string;
  quote: string;
  tagline: string;
};

const MEMBERS: Member[] = [
  {
    name: "Nikhil Sankhala",
    title: "Founder",
    image: "/images/team/nikhil-sankhala.jpeg",
    linkedin: "https://www.linkedin.com/in/nikhil-sankhala-342a75122/",
    objectPosition: "center 35%",
    quote:
      "We believe every startup and MSME deserves the right partner to grow. Our mission is to turn ideas into successful businesses through expert guidance, strategic solutions, and long-term support.",
    tagline: "Your Vision. Our Strategy. Limitless Growth.",
  },
  {
    name: "Shashank Singh",
    title: "Director",
    image: "/images/team/shashank-singh.jpg",
    linkedin: "https://www.linkedin.com/in/shashank-chauhan-aabc/",
    quote:
      "We believe every MSME deserves the right support to grow, innovate, and succeed. At Growthora, we are committed to empowering businesses with expert guidance, strategic solutions, and sustainable growth.",
    tagline: "Strength in Structure. Confidence in Growth.",
  },
  {
    name: "Raval Kunal",
    title: "Director ",
    image: "/images/team/raval-kunal.png",
    linkedin: "https://www.linkedin.com/company/growthora-advisory-private-limited/",
    quote:
      "Building the digital infrastructure and automated systems that make statutory compliance, advisory, and documentation faster, smoother, and scalable for every entrepreneur.",
    tagline: "Speed in Execution. Precision in Systems.",
  },
];

const CAROUSEL_INTERVAL_MS = 4500;

export function TeamSection() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [quoteHeight, setQuoteHeight] = useState<number | undefined>(undefined);
  const shouldReduceMotion = useReducedMotion();
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const quoteContentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (hoveredIndex !== null) return;
    timerRef.current = setInterval(() => {
      setCarouselIndex((i) => (i + 1) % MEMBERS.length);
    }, CAROUSEL_INTERVAL_MS);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [hoveredIndex]);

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
  const active = MEMBERS[activeIndex];
  const isAutoplaying = hoveredIndex === null;

  return (
    <>
      {/* Team Cards */}
      <div className="mt-12 grid w-full grid-cols-1 gap-4 sm:grid-cols-2 md:mx-auto md:max-w-[560px] flex-1 md:mt-auto md:pt-12">
        {MEMBERS.map((member, i) => (
          <div
            key={member.name}
            className="opacity-100 translate-y-0 transition-all duration-300"
            style={{
              animation: shouldReduceMotion ? undefined : `about-team-in 0.6s cubic-bezier(0.165,0.84,0.44,1) ${200 + i * 80}ms both`,
            }}
          >
            <div
              onMouseEnter={() => setHoveredIndex(i)}
              onMouseLeave={() => setHoveredIndex(null)}
              onFocus={() => setHoveredIndex(i)}
              onBlur={() => setHoveredIndex(null)}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.05] transition-all duration-300 hover:border-white/20 hover:shadow-[0_8px_32px_-8px_rgba(0,0,0,0.5)]"
              style={{
                height: "clamp(240px, 28vw, 340px)",
                opacity: hoveredIndex === null || hoveredIndex === i ? 1 : 0.55,
              }}
            >
              {/* Portrait - full card */}
              <Image
                src={member.image}
                alt={`Photo of ${member.name}`}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                style={{ objectPosition: member.objectPosition ?? "center 15%" }}
              />
              {/* Hover overlay card */}
              <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-3 rounded-xl bg-[#F5EDD8] px-4 py-3 opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                <div>
                  <p className="font-display text-[0.95rem] font-semibold leading-tight text-ink">
                    {member.name}
                  </p>
                  <p className="mt-0.5 text-[0.68rem] font-semibold tracking-[0.08em] uppercase text-[oklch(0.62_0.14_52)]">
                    {member.title}
                  </p>
                </div>
                <a
                  href={member.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${member.name} on LinkedIn`}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0A66C2] transition-opacity hover:opacity-85"
                >
                  <svg width="18" height="18" viewBox="0 0 20 20" fill="white" aria-hidden>
                    <circle cx="2.5" cy="2.5" r="2" />
                    <rect x="1" y="7" width="3" height="12" rx="0.8" />
                    <path d="M7 7h3v1.6C10.7 7.6 11.8 7 13.5 7 16.5 7 18 8.7 18 12v7h-3v-6c0-1.8-.6-2.5-2-2.5s-2.5 1-2.5 2.5V19H7V7z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
      <style>{`@keyframes about-team-in { from { opacity: 0; transform: translateY(16px) scale(0.98); } to { opacity: 1; transform: translateY(0) scale(1); } }`}</style>

      {/* Quote panel - hover shows the person's quote; idle autoplays through all three */}
      <div className="mt-10 md:mt-14 flex flex-col items-center text-center px-2">
        <span
          aria-hidden
          className="font-display text-[2.75rem] leading-none text-[oklch(0.72_0.13_52)]/50 select-none"
        >
          &ldquo;
        </span>
        <motion.div
          animate={{ height: quoteHeight ?? "auto" }}
          transition={{ duration: 0.4, ease: [0.165, 0.84, 0.44, 1] }}
          className="w-full max-w-[680px] overflow-hidden"
        >
          <div ref={quoteContentRef}>
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={shouldReduceMotion ? undefined : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: 0.45, ease: [0.165, 0.84, 0.44, 1] }}
              >
                <p className="font-display text-[1.05rem] md:text-[1.15rem] font-medium leading-[1.6] text-[#F5EDD8]/90">
                  {active.quote}
                </p>
                <p className="mt-3 text-[0.78rem] font-semibold tracking-[0.06em] uppercase text-[oklch(0.72_0.13_52)]">
                  {active.tagline}
                </p>
                <p className="mt-4 text-[0.82rem] text-[#F5EDD8]/55">
                  {active.name} &middot; {active.title}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Position indicators */}
        <div className="mt-2 flex items-center gap-2">
          {MEMBERS.map((member, i) => (
            <span
              key={member.name}
              aria-hidden
              className="h-1.5 rounded-full transition-all duration-300"
              style={{
                width: activeIndex === i ? "1.5rem" : "0.375rem",
                backgroundColor:
                  activeIndex === i ? "oklch(0.72 0.13 52)" : "rgba(245,237,216,0.25)",
              }}
            />
          ))}
        </div>
        <span className="sr-only" role="status" aria-live="polite">
          {isAutoplaying ? `Showing quote from ${active.name}` : `${active.name}'s quote`}
        </span>
      </div>
    </>
  );
}
