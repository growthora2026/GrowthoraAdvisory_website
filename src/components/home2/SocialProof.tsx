"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Star, Play, ArrowRight, ArrowLeft, Sparkles } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export function SocialProof() {
  const reels = [
    {
 id: 1,
      title: "Livestock Business Start Karna Hai? ",
      videoUrl: "/images/instagram/livestock.mp4",
      thumbnail: "/images/instagram/livestock.jpg"
    },
    {
      id: 2,
      title: "RKVY-RAFTAAR",
      videoUrl: "/images/instagram/agriculture-related.mp4",
      thumbnail: "/images/instagram/agriculture-related.webp"
    },{
      id: 3,
      title: "Gujarat",
      videoUrl: "/images/instagram/gujrat.mp4",
      thumbnail: "/images/instagram/gujrat.webp"
    },{
      id: 4,
      title: "3 Business Ideas",
      videoUrl: "/images/instagram/3 Business Ideas.mp4",
      thumbnail: "/images/instagram/3 Business Ideas.webp"
    },

    {
      id:5,
      title: "Mudra Loan",
      videoUrl: "/images/instagram/Business chhota ho ya growth stage par ho.mp4",
      thumbnail: "/images/instagram/Business chhota ho ya growth stage par ho.jpg"
    },
    {
      id: 6,
      title: "Company register",
      videoUrl: "/images/instagram/Company register karna beginning hai.mp4",
      thumbnail: "/images/instagram/Company register karna beginning hai.jpg"
    },
    {
      id: 7,
      title: "Nidhi Pryash 2.O",
      videoUrl: "/images/instagram/Nidhi.mp4",
      thumbnail: "/images/instagram/Nidhi.jpg"
    },
    {
      id: 8,
      title: "Women entrepreneurs SCHEME",
      videoUrl: "/images/instagram/Women entrepreneurs ke liye business funding.mp4",
      thumbnail: "/images/instagram/Women entrepreneurs ke liye business funding.jpg"
    }, {
      id: 9,
      title: "MSME Payment 45 days",
      videoUrl: "/images/instagram/MSME PAYMENT 45 DAYS SE ZYADA DELAY Know this before you keep following up.If you are a Micro.mp4",
      thumbnail: "/images/instagram/MSME PAYMENT 45 DAYS SE ZYADA DELAY Know this before you keep following up.If you are a Micro.jpg"
    },
    {
      id: 10,
      title: "PMEGP SCHEME",
      videoUrl: "/images/instagram/pmegp.mp4",
      thumbnail: "/images/instagram/pmegp.png"
    },
    {
      id: 11,
      title: "DPIIT Recognition Benefits",
      videoUrl: "/images/instagram/dpiit_recognition.mp4",
      thumbnail: "/images/instagram/dppit.png"
    },
    {
      id: 12,
      title: "₹1 Lakh Crore RDI Fund",
      videoUrl: "/images/instagram/rdi_fund.mp4",
      thumbnail: "/images/instagram/rdi.png"
    },
    {
      id:13,
      title: "That's the power of ZED Certification for MSMEs.",
      videoUrl: "/images/instagram/zed.mp4",
      thumbnail: "/images/instagram/zed.png"
    },
    {
      id: 14,
      title: "Startup India Recognition",
      videoUrl: "/images/instagram/Startup India Recognition.mp4",
      thumbnail: "/images/instagram/startup.png"
    },
    {
      id:15,
      title: "Top 3 Government Schemes for Businesses",
      videoUrl: "/images/instagram/3_govt_schemes.mp4",
      thumbnail: "/images/instagram/3govtschemes.png"
    },
  ];

  const reviewsList = [
    {
      name: "Vihaan Singh",
      text: "Excellent service! I hired this company for a project and they did a fantastic job. The work was completely successful and completed well ahead of the deadline. Highly recommended!",
      image: "https://lh3.googleusercontent.com/a/ACg8ocKUzZLiNuQXmU3E9Yc70AqgozASxvTvktghJ5AcZx-h3m0sDw=w90-h90-p-rp-mo-br100"
    },
    {
      name: "Pooja Shantav",
      text: "I had a great experience with Growthora Advisory Private Limited. The team is professional, supportive, and always ready to guide clients properly. Their services are explained clearly and the overall experience is smooth and satisfactory. Highly recommended for their professional approach and helpful team!",
      image: "https://lh3.googleusercontent.com/a/ACg8ocLa95hO-Z3YQZc1SDhmlv71VIhbPAtVBedBWY9awtu45BklBg=w90-h90-p-rp-mo-br100"
    },
    {
      name: "Hiren Damani",
      text: "Great business advisor, very transparent very honest",
      image: "https://lh3.googleusercontent.com/a-/ALV-UjWh_xS2xN3179RbstJ0vyi-b-GnnUjlrlb8YbWgNQvucj6p52Nm=w90-h90-p-rp-mo-br100"
    },
    {
      name: "Bharat Sewag",
      text: "SPEED FAST TRACK WORK, 100% TRANSPARENCY",
      image: "https://lh3.googleusercontent.com/a-/ALV-UjUWdobc9i9wIN1nM2XpEkG-zHOjZdhUoAIX8BExoCruwK-eEXN65Q=w90-h90-p-rp-mo-br100"
    }
  ];

  const [currentReview, setCurrentReview] = useState(0);
  const [playingReelId, setPlayingReelId] = useState<number | null>(null);
  const [activeReelIndex, setActiveReelIndex] = useState(0);
  const reelsRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentReview((prev) => (prev + 1) % reviewsList.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const handleNext = () => setCurrentReview((prev) => (prev + 1) % reviewsList.length);
  const handlePrev = () => setCurrentReview((prev) => (prev - 1 + reviewsList.length) % reviewsList.length);

  const handlePlay = (id: number) => {
    setPlayingReelId(id);
  };

  const scrollReels = (direction: "prev" | "next") => {
    if (!reelsRef.current) return;
    const container = reelsRef.current;
    const cardWidth = container.firstElementChild ? (container.firstElementChild as HTMLElement).offsetWidth + 24 : 330;
    const scrollAmount = direction === "next" ? cardWidth : -cardWidth;
    container.scrollBy({ left: scrollAmount, behavior: "smooth" });
  };

  const scrollToReel = (index: number) => {
    if (!reelsRef.current) return;
    const container = reelsRef.current;
    const cardWidth = container.firstElementChild ? (container.firstElementChild as HTMLElement).offsetWidth + 24 : 330;
    container.scrollTo({ left: index * cardWidth, behavior: "smooth" });
    setActiveReelIndex(index);
  };

  const handleReelsScroll = () => {
    if (!reelsRef.current) return;
    const container = reelsRef.current;
    const cardWidth = container.firstElementChild ? (container.firstElementChild as HTMLElement).offsetWidth + 24 : 330;
    const newIndex = Math.round(container.scrollLeft / cardWidth);
    setActiveReelIndex(Math.min(Math.max(newIndex, 0), reels.length - 1));
  };

  return (
    <section className="pt-16 pb-8 lg:py-24 bg-white relative overflow-hidden">
      <div className="container px-4 mx-auto max-w-7xl relative z-10">

        {/* Section 1: Google Reviews */}
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-8 items-center mb-24">

          {/* Left Text Block */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full lg:w-1/3 flex flex-col"
          >
            <div className="flex items-center gap-2 mb-4">
              <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
              </svg>
              <span className="font-bold text-orange-500 text-xs tracking-wider uppercase">GOOGLE REVIEWS</span>
            </div>

            <h2 className="text-3xl md:text-4xl font-bold text-[#0D1836] tracking-tight leading-tight mb-4">
              Rated <span className="text-orange-500">4.9/5</span> by 180+ Verified Clients
            </h2>

            <p className="text-slate-500 text-sm md:text-base leading-relaxed mb-8">
              Real stories from real businesses that have grown with Growthora.
            </p>

            <div className="flex items-center gap-3">
              <svg className="w-8 h-8 shrink-0" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
              </svg>
              <div className="font-bold text-[#0D1836] text-xl">4.9/5</div>
              <div className="flex gap-0.5 ml-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="w-5 h-5 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <div className="text-xs text-slate-500 font-medium ml-2">180+ Verified Reviews</div>
            </div>

            {/* Success Stories Button */}
            <div className="mt-7 pt-5 border-t border-slate-100 flex items-center">
              <Link
                href="/success-stories"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-5 py-2.5 text-xs font-bold text-white shadow-md shadow-orange-500/20 hover:shadow-lg hover:shadow-orange-500/30 hover:-translate-y-0.5 transition-all"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Watch Success Stories &amp; Case Studies</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </motion.div>

          {/* Right Carousel Block */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full lg:w-2/3 relative"
          >
            <div className="flex items-center gap-4">
              <div onClick={handlePrev} className="hidden sm:flex w-10 h-10 rounded-full bg-white border border-slate-200 items-center justify-center text-slate-400 hover:text-slate-900 cursor-pointer shadow-sm shrink-0 transition-colors">
                <ArrowLeft className="w-5 h-5" />
              </div>

              <div className="flex-grow bg-white rounded-2xl p-6 md:p-10 border border-slate-100 shadow-[0_4px_30px_rgb(0,0,0,0.04)] relative overflow-hidden max-h-[300px] min-h-[300px] h-[220px] sm:min-h-[300px] md:min-h-[280px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentReview}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                    className="absolute inset-0 p-6 md:p-10 flex flex-col justify-center"
                  >
                    <div className="flex gap-1 mb-4">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star key={star} className="w-5 h-5 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <p className="text-slate-700 text-lg md:text-base leading-relaxed mb-6 line-clamp-3">
                      "{reviewsList[currentReview].text}"
                    </p>
                    <div className="flex items-center gap-3 mt-2">
                      <div className="w-12 h-12 rounded-full overflow-hidden relative shrink-0">
                        <Image src={reviewsList[currentReview].image} alt={reviewsList[currentReview].name} fill className="object-cover" />
                      </div>
                      <div>
                        <div className="font-bold text-slate-900">{reviewsList[currentReview].name}</div>
                        <div className="text-xs text-slate-500">Google Review</div>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div onClick={handleNext} className="hidden sm:flex w-10 h-10 rounded-full bg-white border border-slate-200 items-center justify-center text-slate-400 hover:text-slate-900 cursor-pointer shadow-sm shrink-0 transition-colors">
                <ArrowRight className="w-5 h-5" />
              </div>
            </div>

            {/* Dots */}
            <div className="flex justify-center gap-2 mt-6">
              {reviewsList.map((_, idx) => (
                <span
                  key={idx}
                  onClick={() => setCurrentReview(idx)}
                  className={`w-2.5 h-2.5 rounded-full cursor-pointer transition-colors ${currentReview === idx ? 'bg-orange-500' : 'bg-slate-200 hover:bg-slate-300'}`}
                ></span>
              ))}
            </div>
          </motion.div>
        </div>


        {/* Section 2: Instagram Reels Carousel Slider */}
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-center pt-10 border-t border-slate-100">

          {/* Left Text Block */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full lg:w-[32%] xl:w-[30%] flex flex-col shrink-0 relative"
          >
            <div className="relative rounded-3xl bg-gradient-to-br from-slate-50/90 via-white to-orange-50/40 border border-slate-200/80 p-6 sm:p-8 shadow-md shadow-slate-900/[0.03] overflow-hidden">
              {/* Decorative subtle ambient mesh glow */}
              <div className="absolute -top-16 -right-16 w-36 h-36 bg-gradient-to-br from-pink-500/15 via-purple-500/10 to-transparent rounded-full blur-2xl pointer-events-none" />
              <div className="absolute -bottom-16 -left-16 w-36 h-36 bg-gradient-to-tr from-orange-500/15 via-amber-500/10 to-transparent rounded-full blur-2xl pointer-events-none" />

              {/* Instagram Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-orange-500/10 via-pink-500/10 to-purple-500/10 border border-pink-200/70 shadow-xs mb-4 w-fit">
                <div className="w-4 h-4 rounded-md bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] flex items-center justify-center shrink-0">
                  <svg className="w-2.5 h-2.5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                  </svg>
                </div>
                <span className="font-bold text-[11px] tracking-wider uppercase text-transparent bg-clip-text bg-gradient-to-r from-orange-600 via-pink-600 to-purple-600">
                  GROWTHORA ON INSTAGRAM
                </span>
              </div>

              {/* Title */}
              <h2 className="text-3xl sm:text-[2.1rem] font-black text-[#0D1836] tracking-tight leading-[1.15] mb-3">
                Insights That<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E64A19] via-[#DD2A7B] to-[#8134AF]">
                  Drive Growth
                </span>
              </h2>

              {/* Description */}
              <p className="text-slate-500 text-sm leading-relaxed mb-6">
                Short videos, expert tips, and government scheme insights to scale your business.
              </p>

              {/* Action Buttons: Quick Enquiry & Instagram */}
              <div className="flex flex-col gap-2.5">
                {/* Primary Quick Enquiry CTA */}
                <button
                  type="button"
                  onClick={() => {
                    window.dispatchEvent(new CustomEvent("open-contact-popup"));
                  }}
                  className="group relative inline-flex w-full items-center justify-center gap-2.5 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-[#E64A19] via-[#D84315] to-[#BF360C] text-white font-bold text-sm shadow-lg shadow-orange-600/25 hover:shadow-xl hover:shadow-orange-600/40 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 cursor-pointer"
                >
                  <Sparkles className="w-4 h-4 text-amber-300 shrink-0" />
                  <span>Quick Enquiry</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1 shrink-0" />
                </button>

                {/* Secondary Instagram CTA */}
                <a
                  href="https://instagram.com/growthora_advisory"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative inline-flex w-full items-center justify-center gap-2 px-5 py-2.5 rounded-2xl bg-white border border-slate-200 hover:border-pink-300 text-slate-700 hover:text-[#DD2A7B] font-bold text-xs shadow-xs hover:shadow-sm hover:scale-[1.01] active:scale-[0.98] transition-all duration-200 cursor-pointer"
                >
                  <div className="w-4 h-4 rounded-md bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] flex items-center justify-center shrink-0">
                    <svg className="w-2.5 h-2.5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8">
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                    </svg>
                  </div>
                  <span>Follow on Instagram</span>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#DD2A7B] group-hover:translate-x-0.5 transition-all" />
                </a>
              </div>

              {/* Desktop Carousel Controls */}
              <div className="hidden lg:flex items-center justify-between pt-6 mt-6 border-t border-slate-200/70">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => scrollReels("prev")}
                    aria-label="Previous Reel"
                    className="w-11 h-11 rounded-2xl bg-white border border-slate-200/90 flex items-center justify-center text-slate-700 hover:text-white hover:bg-gradient-to-r hover:from-orange-500 hover:to-pink-500 hover:border-transparent transition-all shadow-xs active:scale-95 cursor-pointer"
                  >
                    <ArrowLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollReels("next")}
                    aria-label="Next Reel"
                    className="w-11 h-11 rounded-2xl bg-white border border-slate-200/90 flex items-center justify-center text-slate-700 hover:text-white hover:bg-gradient-to-r hover:from-orange-500 hover:to-pink-500 hover:border-transparent transition-all shadow-xs active:scale-95 cursor-pointer"
                  >
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </div>

                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-100/90 border border-slate-200/70 text-xs font-black text-[#0D1836]">
                  <span className="text-orange-600">{String(activeReelIndex + 1).padStart(2, "0")}</span>
                  <span className="text-slate-300">/</span>
                  <span className="text-slate-400">{String(reels.length).padStart(2, "0")}</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Video Slider Container */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full lg:w-[68%] xl:w-[70%] relative overflow-hidden"
          >
            {/* Scrollable Reels Track (Single Row Slider) */}
            <div
              ref={reelsRef}
              onScroll={handleReelsScroll}
              className="flex flex-nowrap gap-4 md:gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-4 hide-scrollbar -mx-4 px-4 md:mx-0 md:px-0"
              style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            >
              {reels.map((reel) => (
                <div
                  key={reel.id}
                  className="relative w-[82vw] sm:w-[48vw] md:w-[280px] lg:w-[310px] shrink-0 aspect-[9/16] bg-slate-900 rounded-2xl overflow-hidden shadow-md border border-slate-100 group snap-start transition-all hover:shadow-xl hover:-translate-y-1 duration-300"
                >
                  {/* Top-left Profile Info */}
                  <div className="absolute top-0 inset-x-0 p-4 bg-gradient-to-b from-black/70 via-black/30 to-transparent flex items-center gap-2 z-10 pointer-events-none transition-opacity duration-300">
                    <div className="w-8 h-8 rounded-full overflow-hidden bg-white shrink-0 border border-white/30 flex items-center justify-center shadow-xs">
                      <Image src="/logo-mark.png" alt="Growthora Advisory" width={22} height={22} className="object-contain" />
                    </div>
                    <span className="text-white text-xs font-bold tracking-wide drop-shadow-md">growthora_advisory</span>
                  </div>

                  {playingReelId === reel.id ? (
                    <video
                      src={reel.videoUrl}
                      autoPlay
                      controls
                      playsInline
                      className="w-full h-full object-cover relative z-0"
                    />
                  ) : (
                    <>
                      <Image
                        src={reel.thumbnail.trim()}
                        alt={reel.title}
                        fill
                        loading="lazy"
                        sizes="(max-width: 640px) 82vw, (max-width: 768px) 48vw, 310px"
                        className="object-cover opacity-95 group-hover:scale-105 transition-transform duration-700"
                      />

                      {/* Play Button Overlay */}
                      <div
                        className="absolute inset-0 flex items-center justify-center cursor-pointer z-10 bg-black/15 group-hover:bg-black/25 transition-colors"
                        onClick={() => handlePlay(reel.id)}
                      >
                        <div className="w-14 h-14 bg-white/95 backdrop-blur-md rounded-full flex items-center justify-center shadow-xl group-hover:bg-white group-hover:scale-110 transition-all duration-300 border border-white/50">
                          <Play className="w-6 h-6 text-orange-600 fill-orange-600 ml-1" />
                        </div>
                      </div>

                      {/* Bottom Title Bar */}
                      <div className="absolute bottom-0 inset-x-0 p-5 bg-gradient-to-t from-black/90 via-black/50 to-transparent z-10 pointer-events-none">
                        <h4 className="font-bold text-white text-sm md:text-base leading-snug drop-shadow-md line-clamp-2">
                          {reel.title}
                        </h4>
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>

            {/* Mobile / Tablet Controls Bar */}
            <div className="flex lg:hidden items-center justify-between mt-4 px-2">
              <div className="flex gap-1.5">
                {reels.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => scrollToReel(idx)}
                    aria-label={`Go to reel ${idx + 1}`}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${activeReelIndex === idx ? "w-6 bg-orange-500" : "w-2 bg-slate-200"
                      }`}
                  />
                ))}
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => scrollReels("prev")}
                  aria-label="Previous"
                  className="w-9 h-9 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-600 shadow-xs cursor-pointer active:scale-95"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollReels("next")}
                  aria-label="Next"
                  className="w-9 h-9 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-600 shadow-xs cursor-pointer active:scale-95"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Desktop Dots Navigation */}
            <div className="hidden lg:flex justify-center gap-2 mt-6">
              {reels.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => scrollToReel(idx)}
                  aria-label={`Go to reel ${idx + 1}`}
                  className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${activeReelIndex === idx
                    ? "w-8 bg-gradient-to-r from-orange-500 to-amber-500"
                    : "w-2.5 bg-slate-200 hover:bg-slate-300"
                    }`}
                />
              ))}
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
