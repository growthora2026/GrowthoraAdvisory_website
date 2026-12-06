"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Sparkles,
  Award,
  TrendingUp,
  ArrowRight,
  Quote
} from "lucide-react";

// Clean Landmark SVG icon for Historic Legacy
function LandmarkIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M10 18v-7" />
      <path d="M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z" />
      <path d="M14 18v-7" />
      <path d="M18 18v-7" />
      <path d="M3 22h18" />
      <path d="M6 18v-7" />
    </svg>
  );
}

export function BrandAmbassadorVideoSection() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTimeStr, setCurrentTimeStr] = useState("0:00");
  const [durationStr, setDurationStr] = useState("0:00");
  const [showControls, setShowControls] = useState(true);
  const hideTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Format seconds to mm:ss
  const formatTime = (seconds: number) => {
    if (isNaN(seconds)) return "0:00";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  // Auto-play with Sound ON immediately on mount and via IntersectionObserver
  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;

    let isVisible = true;

    const playWithSound = () => {
      if (!vid) return;
      vid.muted = false;
      vid.volume = 1.0;
      vid
        .play()
        .then(() => {
          setIsPlaying(true);
          setIsMuted(false);
        })
        .catch(() => {
          // If browser strictly blocks unmuted autoplay without prior interaction, start playing and unmute on first interaction
          vid.muted = true;
          vid
            .play()
            .then(() => {
              setIsPlaying(true);
              setIsMuted(true);
            })
            .catch(() => { });
        });
    };

    // Try playing with sound right away
    playWithSound();

    const stopVideo = () => {
      if (!vid) return;
      vid.pause();
      setIsPlaying(false);
    };

    const target = containerRef.current;
    let observer: IntersectionObserver | null = null;

    if (target) {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && entry.intersectionRatio >= 0.2) {
              isVisible = true;
              playWithSound();
            } else if (!entry.isIntersecting || entry.intersectionRatio < 0.1) {
              isVisible = false;
              stopVideo();
            }
          });
        },
        { threshold: [0, 0.1, 0.2, 0.5] }
      );
      observer.observe(target);
    }

    // Unmute immediately on any user gesture if browser initially enforced muted state
    const handleUserGestureToUnmute = () => {
      if (videoRef.current) {
        videoRef.current.muted = false;
        videoRef.current.volume = 1.0;
        setIsMuted(false);
        if (videoRef.current.paused) {
          videoRef.current.play().then(() => setIsPlaying(true)).catch(() => { });
        }
      }
    };

    window.addEventListener("pointerdown", handleUserGestureToUnmute, { passive: true });
    window.addEventListener("touchstart", handleUserGestureToUnmute, { passive: true });
    window.addEventListener("scroll", handleUserGestureToUnmute, { passive: true });
    window.addEventListener("keydown", handleUserGestureToUnmute, { passive: true });

    return () => {
      if (observer) observer.disconnect();
      window.removeEventListener("pointerdown", handleUserGestureToUnmute);
      window.removeEventListener("touchstart", handleUserGestureToUnmute);
      window.removeEventListener("scroll", handleUserGestureToUnmute);
      window.removeEventListener("keydown", handleUserGestureToUnmute);
    };
  }, []);

  // Update progress bar
  const handleTimeUpdate = () => {
    if (!videoRef.current) return;
    const current = videoRef.current.currentTime;
    const dur = videoRef.current.duration;
    if (dur > 0) {
      setProgress((current / dur) * 100);
      setCurrentTimeStr(formatTime(current));
    }
  };

  const handleLoadedMetadata = () => {
    if (!videoRef.current) return;
    setDurationStr(formatTime(videoRef.current.duration));
  };

  const togglePlay = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.muted = isMuted;
      videoRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => { });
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

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!videoRef.current) return;
    const seekTime = (parseFloat(e.target.value) / 100) * videoRef.current.duration;
    videoRef.current.currentTime = seekTime;
    setProgress(parseFloat(e.target.value));
  };

  const toggleFullScreen = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().catch(() => { });
    } else {
      document.exitFullscreen().catch(() => { });
    }
  };

  const handleMouseMove = () => {
    setShowControls(true);
    if (hideTimeoutRef.current) clearTimeout(hideTimeoutRef.current);
    hideTimeoutRef.current = setTimeout(() => {
      if (isPlaying) {
        setShowControls(false);
      }
    }, 2800);
  };

  return (
    <section className="relative pt-14 sm:pt-14 lg:pt-18 pb-16 sm:pb-20 bg-gradient-to-b from-[#FFFDFB] via-[#FFF8F2] to-[#FFFFFF] border-b border-orange-100/90 overflow-hidden">
      {/* Decorative Background Lighting */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-orange-200/25 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-0 left-10 w-96 h-96 bg-amber-100/30 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="w-full relative z-10">

        {/* ─── 1. FULL WIDTH EDGE-TO-EDGE VIDEO (0 LEFT/RIGHT MARGIN & PADDING) ─── */}
        <div className="w-full px-0 mx-0 mb-10 sm:mb-14">
          <div
            ref={containerRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={() => isPlaying && setShowControls(false)}
            className="relative max-w-7xl mt-4 mx-auto w-full  bg-transparent aspect-[16/9] sm:aspect-[16/8] md:aspect-[19/8] min-h-[300px] sm:min-h-[440px] md:min-h-[520px] lg:min-h-[600px] overflow-hidden bg-transparent  rounded-none  group"
          >
            {/* Schema.org VideoObject Structured Data for SEO & Accessibility */}
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{
                __html: JSON.stringify({
                  "@context": "https://schema.org",
                  "@type": "VideoObject",
                  "name": "A Legacy That Inspires. A Vision That Builds. — Growthora & The Lohia Family",
                  "description":
                    "A powerful conversation with the family of Dr. Ram Manohar Lohia’s brother, welcoming the Lohia Family as Brand Ambassadors of Growthora Advisory.",
                  "thumbnailUrl": "https://growthoraadvisory.com/growthora_hero_ecosystem.jpg",
                  "uploadDate": "2026-09-20T15:00:00+05:30",
                  "contentUrl": "https://growthoraadvisory.com/video/intro-video.mp4",
                  "embedUrl": "https://growthoraadvisory.com/about",
                  "publisher": {
                    "@type": "Organization",
                    "name": "Growthora Advisory Private Limited",
                    "logo": {
                      "@type": "ImageObject",
                      "url": "https://growthoraadvisory.com/logo.png"
                    }
                  }
                }),
              }}
            />

            {/* HTML5 Video Element with Continuous Autoplay & Loop */}
            <video
              ref={videoRef}
              src="/video/intro-video.mp4"
              muted={isMuted}
              autoPlay
              loop
              playsInline
              preload="none"
              aria-label="Growthora Founder Nikhil Sankhala in conversation with the family of Dr. Ram Manohar Lohia’s brother"
              title="A Legacy That Inspires. A Vision That Builds. — Growthora Welcoming the Lohia Family as Brand Ambassadors"
              aria-describedby="brand-video-description"
              className="w-full h-full object-cover z-0 pointer-events-none md:rounded-xl overflow-hidden bg-transparent"
            >
              <p id="brand-video-description" className="sr-only">
                A powerful conversation with the family of Dr. Ram Manohar Lohia’s brother, bringing together a remarkable legacy, enduring values, and a vision for a stronger India. Nikhil Sankhala, Founder &amp; CEO of Growthora, brings this legacy into a new era by welcoming the Lohia Family as Brand Ambassadors of Growthora.
              </p>
              Your browser does not support the video tag. Watch Nikhil Sankhala, Founder &amp; CEO of Growthora, welcome the Lohia Family as Brand Ambassadors.
            </video>

            {/* Screen Reader Video Description */}
            <span id="brand-video-description" className="sr-only">
              A powerful conversation with the family of Dr. Ram Manohar Lohia’s brother, bringing together a remarkable legacy, enduring values, and a vision for a stronger India. Nikhil Sankhala, Founder &amp; CEO of Growthora, brings this legacy into a new era by welcoming the Lohia Family as Brand Ambassadors of Growthora.
            </span>

            {/* Subtle Sound Status Indicator at Bottom Right */}
            {/* `<div className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6 z-20">
              <button
                type="button"
                onClick={(e) => toggleMute(e)}
                aria-label={isMuted ? "Unmute sound" : "Mute sound"}
                className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full backdrop-blur-md border transition-all duration-200 shadow-md cursor-pointer ${isMuted
                  ? "bg-black/70 border-white/30 text-white hover:bg-[#FF5722] hover:border-[#FF5722]"
                  : "bg-emerald-600/90 border-emerald-400/60 text-white hover:bg-emerald-700"
                  }`}
              >
                {isMuted ? (
                  <>
                    <VolumeX className="w-4 h-4 text-orange-400" />
                    <span className="text-xs font-bold">Unmute Sound</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="w-4 h-4 text-white" />
                    <span className="text-xs font-bold">Sound ON</span>
                  </>
                )}
              </button>
            </div>` */}
          </div>

          {/* Video Subtitle Strip */}
          {/* <div className="mt-3 flex items-center justify-between text-xs text-slate-500 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
            <span className="flex items-center gap-1.5 font-medium">
              <span className="w-2 h-2 rounded-full bg-orange-500" />
              <span>Historic interaction with the Lohia Family &amp; Growthora Leadership</span>
            </span>
            <button
              type="button"
              onClick={(e) => toggleMute(e)}
              className="text-[#FF5722] hover:text-[#E64A19] font-bold underline underline-offset-2 cursor-pointer transition-colors"
            >
              {isMuted ? "🔊 Sound Off — Click to Turn On" : "🔇 Sound is On — Click to Mute"}
            </button>
          </div> */}
        </div>

        {/* ─── 2. HERO SECTION CONTENT (DIRECTLY UNDER VIDEO - 2 COLUMN SPLIT) ─── */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-white border border-orange-100/90 p-6 sm:p-10 lg:p-12 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 w-80 h-80 bg-orange-50/70 rounded-full blur-3xl pointer-events-none -z-0" />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">

              {/* Left Column: Heading and Short Description */}
              <div className="lg:col-span-6 flex flex-col items-start text-left">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-50 border border-orange-200/90 text-[#FF5722] text-xs font-bold uppercase tracking-wider mb-4 shadow-xs">
                  <Sparkles className="w-3.5 h-3.5 text-[#FF5722]" />
                  <span>Brand Ambassador &amp; Historic Legacy</span>
                </div>

                <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-black text-[#0F172A] tracking-tight leading-[1.15] mb-4">
                  A Legacy That Inspires. <br className="hidden sm:inline" />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF5722] via-orange-600 to-amber-600">
                    A Vision That Builds.
                  </span>
                </h1>

                <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-medium mb-5">
                  Honouring the enduring ideals of national empowerment, connecting timeless wisdom with India’s next generation of entrepreneurs and MSME builders.
                </p>

                <p className="border-l-4 border-orange-500 pl-4 py-2 bg-orange-50/50 rounded-r-xl text-slate-700 text-sm sm:text-[0.95rem] font-normal leading-relaxed">
                  A powerful conversation with the family of Dr. Ram Manohar Lohia’s brother, bringing together a remarkable legacy, enduring values, and a vision for a stronger India.
                </p>
              </div>

              {/* Right Column: Detailed Narrative, Highlights & CTA */}
              <div className="lg:col-span-6 flex flex-col items-start lg:pl-2">
                <div className="space-y-3.5 text-slate-700 text-sm sm:text-[0.95rem] leading-relaxed font-normal mb-6">
                  <p>
                    <strong className="text-slate-900 font-bold">Nikhil Sankhala</strong>, Founder &amp; CEO of Growthora, brings this legacy into a new era by welcoming the Lohia Family as Brand Ambassadors of Growthora.
                  </p>

                  <p className="text-slate-600 font-medium">
                    Together, they explore entrepreneurship, MSMEs, opportunity, and nation-building — connecting the wisdom of the past with the ambition of India’s future.
                  </p>
                </div>

                {/* 3 Quick Highlight Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full mb-6">
                  <div className="flex items-center gap-3 p-3 rounded-2xl bg-[#FAFAFA] border border-slate-100">
                    <div className="w-9 h-9 rounded-xl bg-orange-50 border border-orange-100 flex items-center justify-center text-[#FF5722] shrink-0">
                      <LandmarkIcon className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-[11px] font-bold text-slate-900 uppercase tracking-wide">Historic Legacy</h4>
                      <p className="text-[11px] text-slate-500">Dr. Ram Manohar Lohia’s Family</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-3 rounded-2xl bg-[#FAFAFA] border border-slate-100">
                    <div className="w-9 h-9 rounded-xl bg-orange-50 border border-orange-100 flex items-center justify-center text-[#FF5722] shrink-0">
                      <Award className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-[11px] font-bold text-slate-900 uppercase tracking-wide">Brand Ambassador</h4>
                      <p className="text-[11px] text-slate-500">Welcoming Lohia Family</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-3 rounded-2xl bg-[#FAFAFA] border border-slate-100">
                    <div className="w-9 h-9 rounded-xl bg-orange-50 border border-orange-100 flex items-center justify-center text-[#FF5722] shrink-0">
                      <TrendingUp className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-[11px] font-bold text-slate-900 uppercase tracking-wide">Nation Building</h4>
                      <p className="text-[11px] text-slate-500">MSMEs &amp; Entrepreneurship</p>
                    </div>
                  </div>
                </div>

                {/* Summary Quote & Action Button Banner */}
                <div className="w-full rounded-2xl bg-orange-50/70 border border-orange-200/80 p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="flex items-start sm:items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-white border border-orange-200 flex items-center justify-center text-[#FF5722] shrink-0 shadow-xs">
                      <Quote className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs sm:text-sm font-bold text-slate-900 italic">
                        “Connecting the wisdom of the past with the ambition of India’s future.”
                      </p>
                      <p className="text-[11px] text-slate-500 mt-0.5">
                        Growthora Advisory in association with the Lohia Family
                      </p>
                    </div>
                  </div>

                  <Link
                    href="/book-a-consultation"
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#FF5722] hover:bg-[#E64A19] text-white text-xs font-bold shadow-md hover:shadow-lg transition-all active:scale-95 shrink-0 w-full sm:w-auto"
                  >
                    <span>Partner With Us</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>

              </div>

            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

export default BrandAmbassadorVideoSection;
