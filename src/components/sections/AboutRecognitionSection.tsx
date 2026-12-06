"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import {
  Award,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Volume2,
  VolumeX,
  Play,
  Pause,
  Maximize2,
  ShieldCheck,
  CheckCircle2,
  Building2,
  Users
} from "lucide-react";

interface AwardSlide {
  src: string;
  title: string;
  subtitle: string;
  year: string;
  description: string;
  badge: string;
}

const RECOGNITION_SLIDES: AwardSlide[] = [
  {
    src: "/recognition/award.jpeg",
    title: "Global Business Leader Award",
    subtitle: "Excellence in Enterprise Advisory & Capital Acceleration",
    year: "2026",
    badge: "International Honour",
    description:
      "Awarded in recognition of Growthora's comprehensive business advisory model, accelerating startup funding access, statutory compliance, and corporate structuring for Indian founders.",
  },
  {
    src: "/recognition/award2.jpg",
    title: "Rashtriya Udyog Ratna Puraskar",
    subtitle: "National Award for MSME Ecosystem Empowerment",
    year: "2026",
    badge: "National Award",
    description:
      "Bestowed for pioneering efforts in assisting MSMEs with government capital subsidies, CGTMSE credit schemes, and industrial quality certifications across Bharat.",
  },
  {
    src: "/recognition/recog.jpeg",
    title: "National Dialogue on Startup Ecosystem",
    subtitle: "Meeting with Faimly of Dr. Ram Manohar Lohia",
    year: "Leadership",
    badge: "Ecosystem Dialogue",
    description:
      "A high-level deliberation on strengthening grassroots entrepreneurship, rural-to-urban MSME scaling, and creating sustainable employment under the Make in India initiative.",
  },
  {
    src: "/recognition/img_4.png",
    title: "State Government Commendation",
    subtitle: "Recognised by Hon'ble Deputy Chief Minister",
    year: "Commendation",
    badge: "State Honour",
    description:
      "Growthora's advisory impact and technology-driven compliance ecosystem commended by state leadership for boosting local industries and investment readiness.",
  },
];

const LOGOS = [
  { src: "/logos/msme.png", label: "MSME Ministry", sub: "Registered" },
  { src: "/logos/startup-india.jpg", label: "Startup India", sub: "DPIIT Partner" },
  { src: "/logos/iso.jpg", label: "ISO 9001:2015", sub: "Certified Systems" },
  { src: "/logos/digital-india.jpg", label: "Digital India", sub: "Compliant" },
  { src: "/logos/gem.jpg", label: "GeM Portal", sub: "Verified" },
];

export function
  AboutRecognitionSection() {
  // Carousel State
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isCarouselHovered, setIsCarouselHovered] = useState(false);

  // Video State
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const videoContainerRef = useRef<HTMLDivElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [videoInView, setVideoInView] = useState(false);

  // Auto-slide carousel
  useEffect(() => {
    if (isCarouselHovered) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % RECOGNITION_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [isCarouselHovered]);

  const handleNext = () =>
    setCurrentSlide((prev) => (prev + 1) % RECOGNITION_SLIDES.length);
  const handlePrev = () =>
    setCurrentSlide((prev) => (prev - 1 + RECOGNITION_SLIDES.length) % RECOGNITION_SLIDES.length);

  // IntersectionObserver for auto-playing video when in viewport
  useEffect(() => {
    const target = videoContainerRef.current;
    if (!target) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.35) {
            setVideoInView(true);
            if (videoRef.current) {
              videoRef.current
                .play()
                .then(() => setIsPlaying(true))
                .catch(() => {
                  // Fallback for browsers requiring initial user gesture if unmuted
                });
            }
          } else {
            setVideoInView(false);
            if (videoRef.current) {
              videoRef.current.pause();
              setIsPlaying(false);
            }
          }
        });
      },
      {
        threshold: [0, 0.35, 0.7],
      }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  const togglePlay = (e?: React.MouseEvent) => {
    if (e) {
      e.stopPropagation();
    }
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play().then(() => setIsPlaying(true)).catch(() => { });
    }
  };

  const toggleMute = (e?: React.MouseEvent) => {
    if (e) {
      e.stopPropagation();
      e.preventDefault();
    }
    if (!videoRef.current) return;
    const nextMuted = !isMuted;
    videoRef.current.muted = nextMuted;
    if (!nextMuted) {
      videoRef.current.volume = 1.0;
      if (videoRef.current.paused) {
        videoRef.current.play().then(() => setIsPlaying(true)).catch(() => { });
      }
    }
    setIsMuted(nextMuted);
  };

  // Sync muted and volume state directly on DOM video element
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = isMuted;
      if (!isMuted) {
        videoRef.current.volume = 1.0;
      }
    }
  }, [isMuted]);

  const activeAward = RECOGNITION_SLIDES[currentSlide];

  return (
    <section className="relative py-20 sm:py-28 bg-[#FCFAF7] border-y border-orange-100/80 overflow-hidden">
      {/* Background Graphic Watermark */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <Image
          src="/images/recognition-bg.jpg"
          alt="Abstract background"
          fill
          className="object-cover opacity-40 mix-blend-multiply"
        />
        <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-orange-200/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-10 w-[400px] h-[400px] bg-amber-200/15 rounded-full blur-3xl" />
      </div>

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-14 sm:mb-18">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-orange-200/90 text-[#F0631E] text-xs font-bold uppercase tracking-widest shadow-xs mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#F0631E] animate-pulse" />
            <span>Honours, Awards &amp; Recognitions</span>
          </div>

          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-black text-[#0D1836] tracking-tight leading-[1.12] mb-5">
            Recognised for Fueling India’s{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 via-[#F0631E] to-amber-500">
              MSME &amp; Startup Growth.
            </span>
          </h2>

          <p className="text-slate-600 text-base sm:text-lg leading-relaxed font-normal">
            From national puraskars to state government commendations, Growthora is honoured for building a trusted, high-speed growth highway for entrepreneurs across India.
          </p>
        </div>

        {/* Main 2-Column Split: Video (Left) + Awards Slider (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch mb-16 scale-[0.9]">

          {/* ─── LEFT COLUMN: VIEWPORT AUTO-PLAY VIDEO CARD (EXPANDED HEIGHT) ─── */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div
              ref={videoContainerRef}
              className="relative w-full flex-1 min-h-[460px] sm:min-h-[520px] lg:min-h-[580px] bg-slate-950 rounded-3xl overflow-hidden shadow-2xl border-4 border-white group flex flex-col justify-between"
            >
              {/* HTML5 Video Element (Auto-played via IntersectionObserver) */}
              <video
                ref={videoRef}
                src="/recognition/growthora-award-video.mp4"
                poster="/recognition/award.webp"
                muted={isMuted}
                loop
                playsInline
                preload="none"
                className="absolute inset-0 w-full h-full object-cover z-0 transition-transform duration-700 group-hover:scale-105"
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
              />

              {/* Video Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/50 pointer-events-none z-10" />

              {/* Center Play/Pause Background Click Area */}
              <div
                onClick={(e) => togglePlay(e)}
                className="absolute inset-0 flex items-center justify-center cursor-pointer z-15"
                aria-label={isPlaying ? "Pause video" : "Play video"}
              >
                {!isPlaying && (
                  <div className="w-18 h-18 sm:w-20 sm:h-20 rounded-full bg-orange-600/90 hover:bg-orange-600 text-white flex items-center justify-center shadow-2xl backdrop-blur-sm transition-transform duration-300 hover:scale-110 border-2 border-white/50 z-20">
                    <Play className="w-8 h-8 fill-current ml-1 text-white" />
                  </div>
                )}
              </div>

              {/* Top Badge Overlay (Higher z-index so click on mute button is never intercepted) */}
              <div className="relative top-0 left-0 right-0 p-5 sm:p-6 flex items-center justify-between z-30 pointer-events-auto">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/70 backdrop-blur-md border border-white/20 text-white text-xs font-bold tracking-wide shadow-md">
                  <span className={`w-2.5 h-2.5 rounded-full ${isPlaying ? "bg-emerald-400 animate-ping" : "bg-orange-400"}`} />
                  <span>{isPlaying ? "Live" : "Award Ceremony Video"}</span>
                </div>

                {/* Sound Toggle Button with Animated Audio Waves */}
                <button
                  type="button"
                  onClick={(e) => toggleMute(e)}
                  aria-label={isMuted ? "Unmute video" : "Mute video"}
                  title={isMuted ? "Click to play sound" : "Mute audio"}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full backdrop-blur-md border transition-all duration-200 shadow-xl cursor-pointer ${isMuted
                    ? "bg-black/75 border-white/30 text-white hover:bg-orange-600 hover:border-orange-500"
                    : "bg-emerald-600 border-emerald-400/50 text-white hover:bg-emerald-700"
                    }`}
                >
                  {isMuted ? (
                    <>
                      <VolumeX className="w-4 h-4 text-orange-400" />
                      <span className="text-xs font-bold">Sound Off</span>
                    </>
                  ) : (
                    <>
                      <Volume2 className="w-4 h-4 text-white" />
                      <span className="text-xs font-bold">Sound On</span>
                      <span className="flex items-center gap-0.5 ml-0.5">
                        <span className="w-1 h-3 bg-white rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                        <span className="w-1 h-4 bg-white rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                        <span className="w-1 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                      </span>
                    </>
                  )}
                </button>
              </div>

              {/* Bottom Video Narrative Overlay */}
              <div className="relative bottom-0 left-0 right-0 p-6 sm:p-7 z-30 pointer-events-auto flex items-center justify-between">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/20 backdrop-blur-sm border border-orange-400/30 text-orange-300 text-xs font-bold uppercase tracking-wider pointer-events-none">
                  <ShieldCheck className="w-4 h-4 text-orange-400" />
                  <span>Award Ceremony &amp; Recognition Moment</span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={(e) => togglePlay(e)}
                    className="p-2 rounded-full bg-black/60 hover:bg-white/20 text-white border border-white/20 backdrop-blur-md transition-colors"
                    aria-label={isPlaying ? "Pause video" : "Play video"}
                  >
                    {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
                  </button>
                </div>
              </div>
            </div>

            {/* Video Footer Caption with Clickable Sound Toggle */}
            <div className="mt-3.5 flex items-center justify-between text-xs text-slate-500 px-2 font-medium">
              {/* <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                <span>Auto-plays seamlessly when scrolled into view</span>
              </span> */}
              <button
                type="button"
                onClick={(e) => toggleMute(e)}
                className="text-[#F0631E] hover:text-orange-700 font-bold underline underline-offset-2 cursor-pointer transition-colors"
              >
                {isMuted ? "🔊 Click to Unmute Voice" : "🔇 Click to Mute Voice"}
              </button>
            </div>
          </div>

          {/* ─── RIGHT COLUMN: INTERACTIVE AWARDS CAROUSEL SHOWCASE ─── */}
          <div
            className="lg:col-span-6 flex flex-col justify-between"
            onMouseEnter={() => setIsCarouselHovered(true)}
            onMouseLeave={() => setIsCarouselHovered(false)}
          >
            {/* Award Photo & Content Card */}
            <div className="relative bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-orange-200/90 overflow-hidden h-full flex flex-col justify-between">

              {/* Decorative Corner Glow */}
              <div className="absolute top-0 right-0 w-36 h-36 bg-orange-500/10 rounded-full blur-2xl pointer-events-none" />

              {/* Header inside Card */}
              <div className="flex items-center justify-between gap-3 mb-5">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-50 border border-orange-200 text-[#F0631E] text-xs font-bold uppercase tracking-wider">
                  <Award className="w-3.5 h-3.5 text-[#F0631E]" />
                  <span>{activeAward.badge}</span>
                </span>
                <span className="text-xs font-extrabold text-slate-400 bg-slate-100 px-2.5 py-1 rounded-md">
                  {activeAward.year}
                </span>
              </div>

              {/* Image Frame */}
              <div className="relative w-full aspect-[4/3] sm:aspect-[16/12] rounded-2xl overflow-hidden bg-slate-900/5 border-2 border-slate-100 mb-6 shadow-inner flex items-center justify-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeAward.src}
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.01 }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={activeAward.src}
                      alt={activeAward.title}
                      fill
                      className="object-cover object-top sm:object-center p-1 rounded-2xl"
                      sizes="(max-width: 768px) 100vw, 50vw"
                      priority
                    />
                  </motion.div>
                </AnimatePresence>

                {/* Left/Right Floating Navigation */}
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous award slide"
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/95 text-slate-800 hover:bg-[#F0631E] hover:text-white flex items-center justify-center shadow-lg transition-all duration-200 hover:scale-105 border border-slate-200 focus:outline-none z-10"
                >
                  <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" strokeWidth={2.5} />
                </button>

                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next award slide"
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/95 text-slate-800 hover:bg-[#F0631E] hover:text-white flex items-center justify-center shadow-lg transition-all duration-200 hover:scale-105 border border-slate-200 focus:outline-none z-10"
                >
                  <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" strokeWidth={2.5} />
                </button>
              </div>

              {/* Award Details Text */}
              <div className="min-h-[110px]">
                <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#0D1836] mb-1 leading-snug">
                  {activeAward.title}
                </h3>
                <p className="text-sm font-semibold text-[#F0631E] mb-2.5">
                  {activeAward.subtitle}
                </p>
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                  {activeAward.description}
                </p>
              </div>

              {/* Thumbnail Selector Strip & Indicators */}
              <div className="flex items-center justify-between pt-5 mt-5 border-t border-slate-100">
                <div className="flex items-center gap-2">
                  {RECOGNITION_SLIDES.map((slide, idx) => (
                    <button
                      key={slide.src}
                      type="button"
                      onClick={() => setCurrentSlide(idx)}
                      aria-label={`Go to slide ${idx + 1}`}
                      className={`h-2 rounded-full transition-all duration-300 ${idx === currentSlide
                        ? "w-8 bg-[#F0631E]"
                        : "w-2 bg-orange-200 hover:bg-orange-300"
                        }`}
                    />
                  ))}
                </div>

                <div className="text-xs font-bold text-slate-500">
                  <span className="text-[#F0631E] font-extrabold">{currentSlide + 1}</span> of{" "}
                  {RECOGNITION_SLIDES.length}
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* ─── BOTTOM TRUST LOGO & ACCREDITATION STRIP ─── */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200/80">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">

            {/* Left label */}
            <div className="lg:col-span-4 flex items-center gap-3.5 border-b lg:border-b-0 lg:border-r border-slate-100 pb-4 lg:pb-0 lg:pr-6">
              <div className="w-12 h-12 rounded-2xl bg-orange-50 border border-orange-200 flex items-center justify-center shrink-0 text-[#F0631E]">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-heading font-bold text-slate-900 text-sm sm:text-base">
                  Accredited &amp; Recognized
                </h4>
                <p className="text-xs text-slate-500">
                  Government schemes, certifications &amp; startup frameworks
                </p>
              </div>
            </div>

            {/* Right Logos Row */}
            <div className="lg:col-span-8 flex flex-wrap items-center justify-between gap-4 sm:gap-6">
              {LOGOS.map((logo, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-2.5 p-2 rounded-xl hover:bg-orange-50/50 transition-colors"
                >
                  <div className="relative w-10 h-10 rounded-lg overflow-hidden border border-slate-200 bg-white p-1 shrink-0">
                    <Image
                      src={logo.src}
                      alt={logo.label}
                      fill
                      className="object-contain p-0.5"
                    />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-slate-800 block">
                      {logo.label}
                    </span>
                    <span className="text-[10.5px] font-medium text-emerald-600 block">
                      ✓ {logo.sub}
                    </span>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
