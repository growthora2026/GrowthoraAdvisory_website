"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { TESTIMONIALS } from "@/lib/site";

const ease = [0.165, 0.84, 0.44, 1] as const;

const AWARD_SLIDES = [
  {
    src: "/recognition/award.jpeg",
    alt: "Growthora receiving the Global Business Leader Award 2026",
    caption: (
      <>
        Recognized with the{" "}
        <span className="font-semibold text-brass-400">Global Business Leader Award 2026</span>{" "}
        for strengthening India&rsquo;s Startup &amp; MSME ecosystem.
      </>
    ),
  },
  {
    src: "/recognition/award2.jpg",
    alt: "Growthora receiving the Rashtriya Udyog Ratna Puraskar 2026",
    caption: (
      <>
        Honored with the{" "}
        <span className="font-semibold text-brass-400">Rashtriya Udyog Ratna Puraskar 2026</span>{" "}
        — empowering entrepreneurs in line with Make in India.
      </>
    ),
  },
  {
    src: "/recognition/recog.jpeg",
    alt: "Growthora leadership meeting the Faimly of Dr. Ram Manohar Lohia",
    caption: (
      <>
        A meaningful interaction with the Faimly of{" "}
        <span className="font-semibold text-brass-400">Dr. Ram Manohar Lohia</span>{" "}
        — reinforcing our commitment to Atmanirbhar Bharat.
      </>
    ),
  },
  {
    src: "/recognition/img_4.png",
    alt: "Growthora award recognition 2026",
    caption: (
      <>
        Proud recipients of national recognition for{" "}
        <span className="font-semibold text-brass-400">excellence in business advisory</span>{" "}
        and MSME development.
      </>
    ),
  },
] satisfies { src: string; alt: string; caption: React.ReactNode }[];

const AWARD_SLIDE_MS = 4500;

// Auto-fading awards card for the hero's right column. Sized off the
// viewport (not the left column's text height) so it reads as a real
// showcase on any screen, and the caption box measures itself so a long
// caption never clips or forces a page scroll.
function HeroAwards() {
  const [index, setIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();
  const [captionHeight, setCaptionHeight] = useState<number | undefined>(undefined);
  const captionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % AWARD_SLIDES.length), AWARD_SLIDE_MS);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const el = captionRef.current;
    if (!el) return;
    const observer = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (entry) setCaptionHeight(entry.contentRect.height);
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const active = AWARD_SLIDES[index];

  return (
    <div className="flex h-full w-full flex-col items-center gap-6">
      <div
        className="relative w-full overflow-hidden rounded-2xl border"
        style={{
          height: "clamp(320px, 40vh, 460px)",
          borderColor: "color-mix(in oklch, var(--color-brass-500) 35%, transparent)",
          background: "oklch(0.14 0.05 315)",
          boxShadow: "0 8px 48px oklch(0.10 0.04 315 / 0.6)",
        }}
      >
        {AWARD_SLIDES.map((slide, i) => (
          <div
            key={slide.src}
            className="absolute inset-0 transition-opacity duration-700"
            style={{ opacity: i === index ? 1 : 0 }}
          >
            {/* Blurred fill keeps portrait shots from letterboxing dark. */}
            <Image
              src={slide.src}
              alt=""
              aria-hidden
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="scale-110 object-cover opacity-70 blur-xl"
              draggable={false}
            />
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-contain p-3"
              priority={i === 0}
              draggable={false}
            />
          </div>
        ))}
      </div>

      <motion.div
        animate={{ height: captionHeight ?? "auto" }}
        transition={{ duration: 0.35, ease }}
        className="w-full max-w-[420px] overflow-hidden"
      >
        <div ref={captionRef}>
          <motion.p
            key={active.src}
            initial={shouldReduceMotion ? undefined : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease }}
            className="text-center text-[0.9rem] leading-[1.6] text-[#F5EDD8]/70"
          >
            {active.caption}
          </motion.p>
        </div>
      </motion.div>

      <div className="flex items-center gap-2">
        {AWARD_SLIDES.map((slide, i) => (
          <button
            key={slide.src}
            type="button"
            aria-label={`Show award photo ${i + 1}`}
            aria-current={i === index}
            onClick={() => setIndex(i)}
            className="h-1.5 cursor-pointer rounded-full transition-all duration-300"
            style={{
              width: i === index ? 20 : 7,
              background: i === index ? "var(--color-brass-400)" : "rgba(245,237,216,0.28)",
            }}
          />
        ))}
      </div>
    </div>
  );
}

const GRAIN = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.78' numOctaves='4' seed='8' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='180' height='180' filter='url(%23g)'/%3E%3C/svg%3E")`;

export function HomeHero() {
  const reduced = useReducedMotion();

  const reveal = (delay: number, y = 24) =>
    reduced
      ? {}
      : {
        initial: { opacity: 0, y },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.82, delay, ease },
      };

  return (
    <section
      id="hero-section"
      aria-label="Hero"
      className="relative flex min-h-[100svh] flex-col overflow-hidden"
      style={{
        background:
          "linear-gradient(130deg, oklch(0.19 0.068 52) 0%, oklch(0.17 0.072 315) 52%, oklch(0.12 0.042 315) 100%)",
      }}
    >
      {/* Warm amber glow - left */}
      <div
        aria-hidden
        className="pointer-events-none absolute"
        style={{
          top: "-15%",
          left: "-8%",
          width: "75%",
          height: "130%",
          background:
            "radial-gradient(ellipse at 40% 45%, oklch(0.62 0.14 52 / 0.52) 0%, oklch(0.45 0.12 52 / 0.18) 45%, transparent 70%)",
        }}
      />

      {/* Plum glow - bottom right. blur-[100px] is GPU-heavy; desktop only. */}
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-32 -right-20 hidden h-[480px] w-[480px] rounded-full blur-[100px] md:block"
        style={{ background: "oklch(0.30 0.11 315 / 0.55)" }}
      />

      {/* Film grain - feTurbulence noise is expensive to rasterize; desktop only. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 hidden md:block"
        style={{
          backgroundImage: GRAIN,
          backgroundRepeat: "repeat",
          backgroundSize: "180px 180px",
          opacity: 0.24,
          mixBlendMode: "overlay",
        }}
      />

      {/* Vignette */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 90% 80% at 38% 48%, transparent 30%, oklch(0.10 0.04 315 / 0.55) 100%)",
        }}
      />

      {/* ── Content ── */}
      <div className="relative mx-auto flex w-full max-w-[1320px] flex-1 items-start px-5 sm:px-8 lg:items-center lg:px-10 lg:pt-[92px]">
        <div className="grid w-full gap-6 pt-24 pb-8 sm:gap-8 sm:pt-32 lg:grid-cols-[minmax(0,780px)_minmax(0,1fr)] lg:items-stretch lg:gap-12 lg:pt-0 lg:pb-0">

          {/* ── Left ── */}
          <div className="flex flex-col gap-7">

            {/* Eyebrow badge */}
            <motion.div {...reveal(0.4)} className="flex items-center gap-3">
              <span
                className="inline-flex items-center gap-2 rounded-full px-3.5 py-1.5"
                style={{
                  background: "oklch(0.72 0.14 52 / 0.12)",
                  border: "1px solid oklch(0.72 0.14 52 / 0.30)",
                }}
              >
                <span
                  className="inline-block h-1.5 w-1.5 rounded-full"
                  style={{ background: "oklch(0.72 0.14 52)" }}
                />
                <span className="text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-brass-400">
                  <span className="sm:hidden">MSME &amp; Startup Advisory</span>
                  <span className="hidden sm:inline">Business consulting · Indian MSMEs &amp; Startups</span>
                </span>
              </span>
            </motion.div>

            <motion.h1
              {...reveal(0.55, 28)}
              className="font-display font-bold leading-[0.92] tracking-[-0.04em] text-[#F5EDD8]"
              style={{ fontSize: "clamp(3rem, 5.8vw, 6rem)" }}
            >
              Fund. Build.{" "}
              <em className="not-italic text-brass-400">Scale.</em>
            </motion.h1>

            <motion.p
              {...reveal(0.66)}
              className="max-w-[48ch] text-[1.15rem] font-semibold leading-[1.4] text-[#F5EDD8] sm:text-[1.3rem]"
            >
              India&apos;s Growth Partner for Startups &amp; MSMEs.
            </motion.p>

            <motion.p
              {...reveal(0.72)}
              className="max-w-[48ch] text-[1rem] leading-[1.6] text-[#F5EDD8]/72 sm:leading-[1.72] sm:text-[1.05rem]"
            >
              From business registration and government grants to funding,
              compliance, digital marketing, branding, and business
              expansion - we help entrepreneurs build businesses that are
              investment-ready and growth-focused.
            </motion.p>

            <motion.p
              {...reveal(0.78)}
              className="text-[0.95rem] font-semibold text-brass-400"
            >
              One Partner. Every Business Solution.
            </motion.p>

            <motion.div
              {...reveal(0.86)}
              className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4"
            >
              <Link
                href="/book-a-consultation"
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#F5EDD8] px-7 py-3.5 text-[0.95rem] font-semibold text-evergreen-900 shadow-[0_2px_20px_oklch(0.72_0.14_52_/_0.30)] transition-all duration-200 hover:-translate-y-[2px] hover:bg-brass-400 hover:text-[#F5EDD8] hover:shadow-[0_6px_28px_oklch(0.72_0.14_52_/_0.40)] active:scale-[0.97] sm:w-auto"
              >
                🚀 Book a Free Consultation
              </Link>
              <Link
                href="/contact"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#F5EDD8]/22 px-5 py-2.5 text-[0.875rem] font-semibold text-[#F5EDD8] backdrop-blur-sm transition-all duration-200 hover:border-[#F5EDD8]/40 hover:bg-[#F5EDD8]/[0.08] active:scale-[0.97] sm:w-auto sm:px-7 sm:py-3.5 sm:text-[0.95rem]"
              >
                📞 Talk to an Expert
              </Link>
            </motion.div>

          </div>

          {/* ── Right: awards showcase (desktop only) ── */}
          <motion.div {...reveal(1.0)} className="hidden lg:flex lg:flex-col">
            <HeroAwards />
          </motion.div>
        </div>
      </div>

      {/* ── Disclaimer ticker ── */}
      <div
        className="relative shrink-0 overflow-hidden border-t border-white/[0.07] bg-black/[0.22] py-3.5"
        aria-hidden="true"
      >
        <div className="ticker-track flex w-max items-center">
          {Array.from({ length: 4 }).map((_, i) => (
            <span key={i} className="flex shrink-0 items-center">
              {["CAP TABLES", "GROWTH PLANNING", "STRATEGY", "FUNDRAISING", "PITCH DECKS", "FINANCIAL MODELS", "LEGAL STRUCTURING", "INVESTOR MAPPING", "DUE DILIGENCE", "TERM SHEETS"].map((word) => (
                <span key={word} className="flex shrink-0 items-center">
                  <span className="px-7 text-[0.72rem] font-semibold tracking-[0.14em] text-[#F1E9DF]/50">{word}</span>
                  <span className="inline-block h-[3px] w-[3px] shrink-0 rounded-full bg-brass-400/40" />
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
