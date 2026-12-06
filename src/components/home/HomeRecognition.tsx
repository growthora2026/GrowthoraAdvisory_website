"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Reveal } from "@/components/Reveal";

const SLIDE_MS = 5500;
const WHEEL_COOLDOWN_MS = 550;
const DRAG_THRESHOLD_RATIO = 0.15;
const CLICK_THRESHOLD_PX = 6;
const TRANSITION = "transform 550ms var(--ease-out-quart), opacity 550ms var(--ease-out-quart)";

// Award / award2 share the same recognition statement.
const AWARD_CAPTION =
  "Growthora Advisory Private Limited is proud to be recognized with the Global Business Leader Award 2026 and the Rashtriya Udyog Ratna Puraskar 2026 for strengthening India's Startup and MSME ecosystem - empowering entrepreneurs in line with the goals of Make in India.";

type Caption = { title?: string; body: string; tagline?: string };

const SLIDES: { src: string; alt: string; caption: Caption }[] = [
  {
    src: "/recognition/award.jpeg",
    alt: "Growthora receiving the Global Business Leader Award 2026",
    caption: { body: AWARD_CAPTION },
  },
  {
    src: "/recognition/award2.jpg",
    alt: "Growthora receiving the Rashtriya Udyog Ratna Puraskar 2026",
    caption: { body: AWARD_CAPTION },
  },
  {
    src: "/recognition/recog.jpeg",
    alt: "Growthora leadership meeting the Faimly of Dr. Ram Manohar Lohia",
    caption: {
      body: "A meaningful interaction with the Faimly of Dr. Ram Manohar Lohia reinforces our commitment to empowering entrepreneurs and contributing to Make in India and Atmanirbhar Bharat.",
    },
  },
  {
    src: "/recognition/img_4.png",
    alt: "Growthora recognised by Hon'ble Deputy Chief Minister Shri Brajesh Pathak",
    caption: {
      body: "An honour to have Growthora recognised by Hon'ble Deputy Chief Minister Shri Brajesh Pathak. This recognition strengthens our commitment to supporting startups and MSMEs with funding, compliance, business strategy, and sustainable growth solutions.",
      tagline: "Building Businesses. Creating Impact.",
    },
  },
];

const LEN = SLIDES.length;

// Left-column narrative - the section's main statement.
const INTRO_PARAS = [
  "At Growthora, we are committed to helping startups and MSMEs grow through strategic consulting, business development, investment readiness, and market expansion.",
  "Our leadership had the privilege of meeting the Faimly of Ram Manohar Lohia, where we discussed strengthening India's startup ecosystem, supporting entrepreneurs, and creating sustainable opportunities for innovation and growth.",
  "Inspired by the vision of a self-reliant India and aligned with the objectives of Make in India, Growthora is dedicated to empowering businesses, generating employment, and contributing to India's economic progress.",
];
const MISSION = "Our Mission: Empowering Entrepreneurs. Strengthening MSMEs. Building the Future of India. 🇮🇳";

function offsetFor(i: number, index: number) {
  let offset = i - index;
  if (offset > LEN / 2) offset -= LEN;
  if (offset < -LEN / 2) offset += LEN;
  return offset;
}

function ChevronIcon({ direction }: { direction: "left" | "right" }) {
  return (
    <svg width="18" height="18" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d={direction === "left" ? "M10 3L5 8L10 13" : "M6 3L11 8L6 13"}
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function HomeRecognition() {
  return (
    <section className="flex min-h-[100svh] items-center bg-evergreen-900 text-white lg:min-h-screen">
      <div className="mx-auto grid w-full max-w-[1280px] items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_1.05fr] lg:gap-16 lg:py-20">

        {/* Left - the narrative. Static: never re-renders on slide change. */}
        <Reveal>
          <div>
            <span className="inline-flex items-center gap-2 text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-brass-400">
              <span className="h-px w-7 bg-brass-500" />
              Our Recognitions
            </span>

            <h2
              className="mt-5 font-display font-bold leading-[1.05] tracking-[-0.035em] text-[#F1E9DF] text-balance"
              style={{ fontSize: "clamp(1.9rem, 3.4vw, 3rem)" }}
            >
              Empowering India&rsquo;s Startup &amp; MSME Ecosystem
            </h2>

            <div className="mt-5 space-y-3.5">
              {INTRO_PARAS.map((p) => (
                <p key={p} className="text-[0.95rem] leading-[1.6] text-evergreen-100/70">
                  {p}
                </p>
              ))}
            </div>

            <p className="mt-5 font-display text-[1.02rem] font-semibold leading-[1.4] text-brass-400">
              {MISSION}
            </p>
          </div>
        </Reveal>

        {/* Right - carousel + synced caption */}
        <RecognitionCarousel />
      </div>
    </section>
  );
}

// Owns `index`: the caption below it re-renders on slide change, but the
// narrative in the parent stays put.
function RecognitionCarousel() {
  const [index, setIndex] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const lastWheelRef = useRef(0);
  const dragRef = useRef({ active: false, startX: 0, dx: 0, startOffset: 0 });

  const restartAutoplay = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => setIndex((i) => (i + 1) % LEN), SLIDE_MS);
  };

  useEffect(() => {
    restartAutoplay();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const go = (delta: number) => {
    setIndex((i) => (i + delta + LEN) % LEN);
    restartAutoplay();
  };

  const goTo = (i: number) => {
    setIndex(i);
    restartAutoplay();
  };

  // Drag + tap resolved imperatively so the component only re-renders when the
  // slide actually changes - stops the "whole block flashes" glitch mid-gesture.
  const onPointerDown = (e: React.PointerEvent) => {
    const slideEl = (e.target as HTMLElement).closest<HTMLElement>("[data-offset]");
    dragRef.current = {
      active: true,
      startX: e.clientX,
      dx: 0,
      startOffset: slideEl ? Number(slideEl.dataset.offset) : 0,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
    if (timerRef.current) clearInterval(timerRef.current);
    if (trackRef.current) trackRef.current.style.cursor = "grabbing";
    slideRefs.current.forEach((el) => {
      if (el) el.style.transition = "none";
    });
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragRef.current.active || !trackRef.current) return;
    const dx = e.clientX - dragRef.current.startX;
    dragRef.current.dx = dx;
    const width = trackRef.current.offsetWidth || 1;
    trackRef.current.style.setProperty("--drag", `${(dx / width) * 100}%`);
  };

  const endDrag = () => {
    if (!dragRef.current.active) return;
    const width = trackRef.current?.offsetWidth ?? 1;
    const { dx, startOffset } = dragRef.current;
    dragRef.current.active = false;

    slideRefs.current.forEach((el) => {
      if (el) el.style.transition = TRANSITION;
    });
    trackRef.current?.style.setProperty("--drag", "0%");
    if (trackRef.current) trackRef.current.style.cursor = "grab";

    if (Math.abs(dx) < CLICK_THRESHOLD_PX) {
      if (startOffset !== 0) go(startOffset > 0 ? 1 : -1);
      else restartAutoplay();
    } else if (dx > width * DRAG_THRESHOLD_RATIO) {
      go(-1);
    } else if (dx < -width * DRAG_THRESHOLD_RATIO) {
      go(1);
    } else {
      restartAutoplay();
    }
  };

  const onWheel = (e: React.WheelEvent) => {
    const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    if (Math.abs(delta) < 24) return;
    const now = Date.now();
    if (now - lastWheelRef.current < WHEEL_COOLDOWN_MS) return;
    lastWheelRef.current = now;
    go(delta > 0 ? 1 : -1);
  };

  const caption = SLIDES[index].caption;

  return (
    <div className="flex flex-col">
      {/* Image stage */}
      <div className="relative flex items-center justify-center">
        <button
          type="button"
          aria-label="Previous recognition photo"
          onClick={() => go(-1)}
          className="absolute left-0 z-40 flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white/70 backdrop-blur-sm transition-colors duration-200 hover:border-brass-400/50 hover:text-brass-400 sm:h-11 sm:w-11 lg:-left-3"
        >
          <ChevronIcon direction="left" />
        </button>

        {/* Mask wrapper - fades the peeking edges instead of hard-clipping. */}
        <div
          className="relative w-full max-w-[560px] overflow-hidden"
          style={{
            maskImage: "linear-gradient(to right, transparent, black 9%, black 91%, transparent)",
            WebkitMaskImage: "linear-gradient(to right, transparent, black 9%, black 91%, transparent)",
          }}
        >
          <div
            ref={trackRef}
            className="relative h-[240px] w-full touch-pan-y select-none sm:h-[320px] lg:h-[380px]"
            style={{ cursor: "grab", ["--drag" as string]: "0%" }}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={endDrag}
            onPointerLeave={endDrag}
            onPointerCancel={endDrag}
            onWheel={onWheel}
          >
            {SLIDES.map((slide, i) => {
              const offset = offsetFor(i, index);
              const isCenter = offset === 0;
              const abs = Math.abs(offset);

              return (
                <div
                  key={slide.src}
                  data-offset={offset}
                  ref={(el) => {
                    slideRefs.current[i] = el;
                  }}
                  className="absolute left-1/2 top-1/2 w-[80%] overflow-hidden rounded-2xl border bg-evergreen-900 sm:w-[76%]"
                  style={{
                    aspectRatio: "16/10",
                    transform: `translate(-50%, -50%) translateX(calc(${offset * 84}% + var(--drag, 0%))) scale(${isCenter ? 1 : 0.84})`,
                    opacity: abs > 1 ? 0 : isCenter ? 1 : 0.62,
                    zIndex: isCenter ? 30 : 10 - abs,
                    borderColor: isCenter ? "color-mix(in oklch, var(--color-brass-500) 35%, transparent)" : "transparent",
                    cursor: isCenter ? "grab" : "pointer",
                    transition: TRANSITION,
                  }}
                >
                  {/* Blurred fill so the full photo is always visible - never cropped.
                      Higher opacity keeps portrait photos from reading as a dark letterbox. */}
                  <Image
                    src={slide.src}
                    alt=""
                    aria-hidden
                    fill
                    sizes="(max-width: 768px) 70vw, 460px"
                    className="scale-110 object-cover opacity-70 blur-xl"
                    draggable={false}
                  />
                  <Image
                    src={slide.src}
                    alt={slide.alt}
                    fill
                    sizes="(max-width: 768px) 70vw, 460px"
                    className="object-contain"
                    priority={i === 0}
                    draggable={false}
                  />
                  {/* Darken side cards without the GPU cost of filter(). Kept light so the
                      peeking neighbours read as image previews, not empty panels. */}
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 bg-evergreen-900 transition-opacity"
                    style={{ opacity: isCenter ? 0 : 0.34, transitionDuration: "550ms" }}
                  />
                </div>
              );
            })}
          </div>
        </div>

        <button
          type="button"
          aria-label="Next recognition photo"
          onClick={() => go(1)}
          className="absolute right-0 z-40 flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white/70 backdrop-blur-sm transition-colors duration-200 hover:border-brass-400/50 hover:text-brass-400 sm:h-11 sm:w-11 lg:-right-3"
        >
          <ChevronIcon direction="right" />
        </button>
      </div>

      {/* Synced caption - remounts on index change to replay the upward fade. */}
      <div className="mt-6 flex min-h-[150px] flex-col justify-start px-1 text-center sm:min-h-[140px] lg:min-h-[128px]">
        <div key={index} className="recog-caption">
          {caption.title && (
            <p className="font-display text-[1.15rem] font-semibold leading-tight text-[#F1E9DF]">
              {caption.title}
            </p>
          )}
          <p className={`text-[0.95rem] leading-[1.6] text-evergreen-100/75 ${caption.title ? "mt-2" : ""}`}>
            {caption.body}
          </p>
          {caption.tagline && (
            <p className="mt-2 text-[0.9rem] font-semibold italic text-brass-400">
              {caption.tagline}
            </p>
          )}
        </div>
      </div>

      {/* Dots */}
      <div className="mt-5 flex items-center justify-center gap-2">
        {SLIDES.map((slide, i) => {
          const isActive = i === index;
          return (
            <button
              key={slide.src}
              type="button"
              aria-label={`Go to recognition ${i + 1}`}
              aria-current={isActive}
              onClick={() => goTo(i)}
              className="h-2 rounded-full transition-all duration-300"
              style={{
                width: isActive ? 22 : 8,
                background: isActive ? "var(--color-brass-400)" : "rgba(241,233,223,0.28)",
              }}
            />
          );
        })}
      </div>
    </div>
  );
}
