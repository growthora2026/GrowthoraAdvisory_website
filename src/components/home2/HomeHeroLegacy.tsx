// "use client";

// import { motion } from "motion/react";
// import { ArrowRight, Zap, Sparkles } from "lucide-react";
// import Link from "next/link";
// import Image from "next/image";

// export function HeroSection() {
//   const containerVariants = {
//     hidden: { opacity: 0 },
//     visible: {
//       opacity: 1,
//       transition: {
//         staggerChildren: 0.1,
//         delayChildren: 0.1,
//       }
//     }
//   };

//   const itemVariants = {
//     hidden: { opacity: 0, y: 30 },
//     visible: {
//       opacity: 1,
//       y: 0,
//       transition: { type: "spring", stiffness: 100, damping: 20 }
//     }
//   };

//   return (
//     <section className="relative min-h-screen pt-28 pb-16 lg:pt-32 lg:pb-0 overflow-hidden bg-white lg:flex lg:items-center">
//       {/* Dynamic Animated Background */}
//       <div className="absolute inset-0 bg-gradient-to-br from-blue-50/90 via-orange-50/20 to-white -z-10 w-full" />
//       <motion.div
//         animate={{
//           scale: [1, 1.2, 1],
//           opacity: [0.3, 0.5, 0.3],
//         }}
//         transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
//         className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-orange-400/10 rounded-full blur-[120px] -z-10"
//       />
//       <motion.div
//         animate={{
//           scale: [1, 1.1, 1],
//           opacity: [0.3, 0.4, 0.3],
//         }}
//         transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
//         className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-blue-400/10 rounded-full blur-[100px] -z-10"
//       />

//       {/* Right side image background for desktop */}
//       <motion.div
//         initial={{ opacity: 0, x: 50 }}
//         animate={{ opacity: 1, x: 0 }}
//         transition={{ duration: 1, ease: "easeOut" }}
//         className="hidden lg:block absolute top-0 right-0 w-[55%] h-full z-0 overflow-hidden"
//       >
//         <motion.div
//           animate={{
//             y: [-10, 10, -10],
//             scale: [1, 1.02, 1]
//           }}
//           transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
//           className="relative w-full h-full"
//         >
//           <Image
//             src="/images/hero-new.jpg"
//             alt="Professional consultants"
//             fill
//             className="object-cover object-left"
//             priority
//           />
//           {/* Enhanced Gradient mask to blend the image deeply into the white background on the left */}
//           <div className="absolute inset-y-0 left-0 bg-gradient-to-r from-white via-white/80 to-transparent w-1/2 md:w-[400px] xl:w-[600px] z-10" />
//         </motion.div>
//       </motion.div>

//       <div className="container px-4 mx-auto max-w-[1400px] relative z-10">

//         {/* Floating Badge (Top Right) */}
//         <motion.div
//           initial={{ opacity: 0, scale: 0.8, y: 20 }}
//           animate={{ opacity: 1, scale: 1, y: 0 }}
//           transition={{ duration: 0.8, delay: 0.8, type: "spring", bounce: 0.5 }}
//           className="hidden xl:block absolute top-24 right-32 z-20"
//         >
//           <motion.div
//             animate={{ y: [0, -8, 0] }}
//             transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
//             className="flex items-center gap-4 bg-white/70 backdrop-blur-md border border-white shadow-[0_12px_40px_rgba(0,0,0,0.08)] px-6 py-4 rounded-2xl relative"
//           >
//             {/* Decorative Glow */}
//             <div className="absolute -inset-0.5 bg-gradient-to-r from-orange-400 to-amber-300 rounded-2xl opacity-20 blur-sm -z-10" />

//             <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-orange-500 to-amber-500 flex items-center justify-center shadow-[0_4px_12px_rgba(249,115,22,0.4)] shrink-0">
//               <Sparkles className="w-6 h-6 text-white" />
//             </div>
//             <div>
//               <div className="text-[#0D1836] font-bold text-base tracking-wide leading-tight">Your Growth</div>
//               <div className="text-orange-600 font-bold text-sm leading-tight">Is Our Priority</div>
//             </div>
//           </motion.div>
//         </motion.div>

//         <div className="flex flex-col lg:flex-row items-center gap-4 lg:gap-16 relative">

//           {/* Left Text Content */}
//           <motion.div
//             variants={containerVariants}
//             initial="hidden"
//             animate="visible"
//             className="flex-1 w-full lg:max-w-[60%] text-center lg:text-left pt-8 lg:pt-10"
//           >
//             <motion.div variants={itemVariants} className="relative inline-block mb-6 lg:mb-8 group">
//               <motion.div
//                 animate={{ opacity: [0.5, 0.8, 0.5], scale: [1, 1.05, 1] }}
//                 transition={{ duration: 2, repeat: Infinity }}
//                 className="absolute inset-0 bg-orange-400/20 rounded-full blur-md"
//               />
//               <div className="relative inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-[#0D1836] font-bold text-xs shadow-[0_4px_20px_rgba(0,0,0,0.06)] border border-slate-100 uppercase tracking-wide">
//                 <Sparkles className="w-3.5 h-3.5 text-orange-500" />
//                 <span>India's #1 MSME Growth Partner</span>
//               </div>
//             </motion.div>

//             <motion.h1
//               variants={itemVariants}
//               className="text-4xl md:text-5xl lg:text-5xl xl:text-[3.5rem] font-bold tracking-tight text-[#0D1836] leading-[1.1] mb-6"
//             >
//               The One Stop Growth Partner<br className="hidden md:block" /> For <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-500">Every Stage</span> Of Business.
//             </motion.h1>

//             <motion.p
//               variants={itemVariants}
//               className="text-lg text-slate-500 mb-8 lg:mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed"
//             >
//               From incorporation to IPO, we provide end-to-end support<br className="hidden lg:block" /> to help your business start, grow, and scale beautifully.
//             </motion.p>

//             {/* Feature Icons - 4 inline */}
//             <motion.div
//               variants={itemVariants}
//               className="flex flex-wrap items-center justify-center lg:justify-start gap-x-6 lg:gap-x-8 gap-y-4 lg:gap-y-6 mb-8 lg:mb-12"
//             >
//               {[
//                 { title: "Expert Guidance", subtitle: "10+ Years Exp", path: "M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" },
//                 { title: "End-to-End", subtitle: "Start to Scale", path: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" },
//                 { title: "Transparent", subtitle: "No Hidden Costs", path: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" },
//                 { title: "Reliable", subtitle: "On-Time Delivery", path: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" }
//               ].map((feat, i) => (
//                 <div key={i} className="flex items-center gap-3 group">
//                   <div className="w-10 h-10 rounded-full border-2 border-orange-100 bg-orange-50/50 flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:bg-orange-100 transition-all duration-300">
//                     <svg className="w-5 h-5 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d={feat.path} /></svg>
//                   </div>
//                   <div className="text-left">
//                     <div className="text-xs font-bold text-[#0D1836] leading-tight">{feat.title}</div>
//                     <div className="text-[10px] text-slate-500 leading-tight">{feat.subtitle}</div>
//                   </div>
//                 </div>
//               ))}
//             </motion.div>

//             {/* CTA Buttons */}
//             <motion.div
//               variants={itemVariants}
//               className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start mb-10 lg:mb-14"
//             >
//               <Link
//                 href="/book-a-consultation"
//                 className="group relative px-8 py-4 bg-gradient-to-r from-orange-500 to-amber-500 text-white rounded-xl font-bold shadow-[0_8px_20px_rgba(249,115,22,0.3)] hover:shadow-[0_12px_25px_rgba(249,115,22,0.5)] hover:-translate-y-1 transition-all flex items-center justify-center gap-2 w-full sm:w-auto text-sm"
//               >
//                 <span>Book A Free Consultation</span>
//                 <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
//               </Link>

//               <Link
//                 href="/services"
//                 className="px-8 py-4 bg-white text-[#0D1836] rounded-xl font-bold shadow-sm border border-slate-200 hover:border-slate-300 hover:bg-slate-50 hover:-translate-y-1 transition-all flex items-center justify-center gap-2 w-full sm:w-auto text-sm group"
//               >
//                 Explore Services
//                 <ArrowRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 transition-transform" />
//               </Link>
//             </motion.div>

//             {/* Social Proof */}
//             <motion.div
//               variants={itemVariants}
//               className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 p-4 rounded-2xl bg-slate-50/50 border border-slate-100 inline-flex shadow-sm mb-4 lg:mb-0"
//             >
//               <div className="flex -space-x-3">
//                 {[
//                   "https://lh3.googleusercontent.com/a-/ALV-UjWh_xS2xN3179RbstJ0vyi-b-GnnUjlrlb8YbWgNQvucj6p52Nm=w90-h90-p-rp-mo-br100",
//                   "https://lh3.googleusercontent.com/a-/ALV-UjUWdobc9i9wIN1nM2XpEkG-zHOjZdhUoAIX8BExoCruwK-eEXN65Q=w90-h90-p-rp-mo-br100",
//                   "https://lh3.googleusercontent.com/a-/ALV-UjUeTgL1jVWlh2NBS-IVy2Wo5WNL8jB5-VnkFAgNF52UdP_5G0LE=w90-h90-p-rp-mo-br100",
//                   "https://lh3.googleusercontent.com/a-/ALV-UjVHzilo6bXCvKcI_BlwBzb057S0F6RrWmobr6sGZhXO6UKK4k8=w90-h90-p-rp-mo-br100"
//                 ].map((src, i) => (
//                   <div key={i} className="w-10 h-10 rounded-full border-2 border-white overflow-hidden bg-slate-200 relative flex items-center justify-center shadow-sm z-10 hover:z-20 hover:-translate-y-1 transition-transform cursor-pointer">
//                     <img src={src} alt={`User ${i + 1}`} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
//                   </div>
//                 ))}
//               </div>
//               <div className="text-center sm:text-left">
//                 <div className="text-xs font-bold text-[#0D1836] mb-0.5">Trusted by 5,000+ businesses</div>
//                 <div className="flex items-center justify-center sm:justify-start gap-1">
//                   <div className="flex gap-0.5">
//                     {[1, 2, 3, 4, 5].map((i) => (
//                       <svg key={i} className="w-3.5 h-3.5 text-[#FACC15] fill-[#FACC15]" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
//                     ))}
//                   </div>
//                   <span className="text-[10px] font-bold text-slate-500 ml-1 uppercase tracking-wider">4.9/5 Google</span>
//                 </div>
//               </div>
//             </motion.div>
//           </motion.div>

//           {/* Mobile Image (Visible only on small screens) */}
//           <motion.div
//             initial={{ opacity: 0, scale: 0.9 }}
//             whileInView={{ opacity: 1, scale: 1 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.8, type: "spring" }}
//             className="block lg:hidden w-full relative aspect-square rounded-[2rem] overflow-hidden mt-4 shadow-2xl"
//           >
//             <Image
//               src="/images/hero-new.jpg"
//               alt="Professional consultants"
//               fill
//               className="object-cover"
//               priority
//             />
//           </motion.div>
//         </div>
//       </div>

//       {/* Recognized By Strip - Floating at bottom right on desktop */}
//       <motion.div
//         initial={{ opacity: 0, y: 30 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.8, delay: 1, type: "spring", bounce: 0.4 }}
//         className="relative lg:absolute lg:bottom-12 lg:right-12 xl:right-24 z-30 mt-12 lg:mt-0 px-4 lg:px-0"
//       >
//         <motion.div
//           animate={{ y: [0, -5, 0] }}
//           transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
//           className="bg-white/90 backdrop-blur-xl rounded-2xl p-4 lg:p-5 shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-slate-100 flex items-center gap-6 max-w-xl mx-auto overflow-hidden relative"
//         >
//           <div className="text-sm font-bold text-[#0D1836] whitespace-nowrap px-2 flex items-center gap-2 relative z-10 bg-white/50 backdrop-blur-sm rounded-r-lg">
//             <Sparkles className="w-4 h-4 text-orange-500 shrink-0" /> <span className="hidden sm:inline-block">Recognized By</span>
//           </div>

//           <div className="overflow-hidden relative mask-image-fade w-[220px] sm:w-[350px] md:w-[450px] lg:w-[600px] shrink-0">
//             <motion.div
//               animate={{ x: ["0%", "-50%"] }}
//               transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
//               className="flex items-center gap-8 w-max opacity-80 hover:opacity-100 transition-opacity"
//             >
//               {[...Array(2)].map((_, i) => (
//                 <div key={i} className="flex items-center gap-8">
//                   <img src="/logos/startup-india.jpg" alt="Startup India" className="h-10 md:h-12 object-contain hover:scale-105 transition-transform mix-blend-multiply rounded-[10px]" />
//                   <img src="/logos/msme.png" alt="MSME" className="h-10 md:h-12 object-contain hover:scale-105 transition-transform mix-blend-multiply rounded-[10px]" />
//                   <img src="/logos/gem.jpg" alt="GeM" className="h-10 md:h-12 object-contain hover:scale-105 transition-transform mix-blend-multiply rounded-[10px]" />
//                   <img src="/logos/iso.jpg" alt="ISO 9001:2015" className="h-10 md:h-12 object-contain hover:scale-105 transition-transform mix-blend-multiply rounded-[10px]" />
//                   <img src="/logos/digital-india.jpg" alt="Digital India" className="h-10 md:h-12 object-contain hover:scale-105 transition-transform mix-blend-multiply rounded-[10px]" />
//                 </div>
//               ))}
//             </motion.div>

//             {/* Fade edges */}
//             <div className="absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-white to-transparent pointer-events-none" />
//             <div className="absolute inset-y-0 left-0 w-6 bg-gradient-to-r from-white to-transparent pointer-events-none z-10" />
//           </div>
//         </motion.div>
//       </motion.div>
//     </section>
//   );
// }






//sept 16





"use client";

import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import Image from "next/image";

/**
 * Drop your real files into /public/myhero/ using these exact names —
 * or just edit the paths below to point wherever you like.
 *
 *   quad[0..3]   -> the 4 images shown in slide 1 (25% / 25% / 25% / 25%)
 *   video.mp4    -> the slide 2 background video (webm is an optional 2nd
 *                    source for older browsers — delete that line if you
 *                    only have one file)
 *   video.poster -> still frame shown before the video loads
 *   trio[0..2]   -> the 3 images shown in slide 3
 *   logo         -> shown briefly during every slide transition
 */
const HERO_ASSETS = {
  quad: [
    "/myhero/msmeregistration (4).webp",
    "/myhero/msmeregistration (2).webp",
    "/myhero/msmeregistration (1).webp",
    "/myhero/msmeregistration (3).webp",
  ],
  video: {
    mp4: "/myhero/msmeregistration.mp4",
    poster: "/myhero/msmeregistration (2).webp",
  },
  trio: [
    "/myhero/udyamcertificate (1).webp",
    "/myhero/udyamcertificate (2).webp",
    "/myhero/udyamcertificate (3).webp",
  ],
  logo: "/logo.webp",
};

// How long each slide stays up, in ms. Slide 1 gets extra time so the
// 2s-hold, flip, then slogan-reveal choreography has room to breathe.
const DURATIONS = [6600, 99999, 2000];

// How long the logo "bridge" covers the gap between slides, in ms.
const LOGO_HOLD_MS = 800;

const SLIDE_COPY = {
  video: {
    heading: "Built For Every Stage Of Growth",
    subheading:
      "From incorporation to IPO — see how we move businesses forward.",
  },
  trio: {
    heading: "5,000+ Businesses. One Growth Partner.",
    subheading: "Funding, compliance, and strategy — handled end to end.",
  },
};

export function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [showLogoBridge, setShowLogoBridge] = useState(false);
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isPaused) return;
    const timer = setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % DURATIONS.length);
    }, DURATIONS[activeIndex]);
    return () => clearTimeout(timer);
  }, [activeIndex, isPaused]);

  // Cover slide changes with a branded logo flash (skip on first render to protect LCP)
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    setShowLogoBridge(true);
    const timer = setTimeout(() => setShowLogoBridge(false), LOGO_HOLD_MS);
    return () => clearTimeout(timer);
  }, [activeIndex]);

  const goTo = (index: number) => setActiveIndex(index);
  const goPrev = () =>
    setActiveIndex((prev) => (prev - 1 + DURATIONS.length) % DURATIONS.length);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % DURATIONS.length);

  return (
    <section
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative w-full h-[92vh] min-h-[560px] max-h-[900px] overflow-hidden bg-[#0D1836]"
    >
      <AnimatePresence mode="wait">
        {activeIndex === 0 && (
          <motion.div
            key="slide-quad"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            <QuadFlipSlide images={HERO_ASSETS.quad} />
          </motion.div>
        )}

        {activeIndex === 1 && (
          <motion.div
            key="slide-video"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            <VideoSlide
              mp4={HERO_ASSETS.video.mp4}
              poster={HERO_ASSETS.video.poster}
              heading={SLIDE_COPY.video.heading}
              subheading={SLIDE_COPY.video.subheading}
              onEnded={goNext}
            />
          </motion.div>
        )}

        {activeIndex === 2 && (
          <motion.div
            key="slide-trio"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            <TrioSlide
              images={HERO_ASSETS.trio}
              heading={SLIDE_COPY.trio.heading}
              subheading={SLIDE_COPY.trio.subheading}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Logo bridge — fills the crossfade gap between slides so it never looks blank */}
      <AnimatePresence>
        {showLogoBridge && (
          <motion.div
            key="logo-bridge"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="absolute inset-0 z-30 flex items-center justify-center bg-[white]/5 backdrop-blur-sm"
          >
            <div className="absolute w-72 h-72 bg-orange-400/20 rounded-full blur-[90px]" />
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="relative"
            >
              <Image
                src={HERO_ASSETS.logo}
                alt="Growthora"
                width={160}
                height={160}
                className="w-120 sm:w-128 h-auto drop-shadow-[0_0_40px_rgba(249,115,22,0.5)]"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Recognized By — stays visible across every slide, bottom of the hero */}
      <RecognizedByStrip />

      {/* Nav arrows */}
      <button
        aria-label="Previous slide"
        onClick={goPrev}
        className="hidden md:flex absolute left-5 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 items-center justify-center text-white transition-colors"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        aria-label="Next slide"
        onClick={goNext}
        className="hidden md:flex absolute right-5 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 items-center justify-center text-white transition-colors"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Story-style progress indicators */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 w-[70%] max-w-xs">
        {DURATIONS.map((duration, i) => (
          <button
            key={i}
            aria-label={`Go to slide ${i + 1}`}
            onClick={() => goTo(i)}
            className="py-3 flex-1 flex items-center cursor-pointer focus:outline-none"
          >
            <div className="h-[3px] w-full rounded-full bg-white/25 overflow-hidden">
              {i < activeIndex && <div className="h-full w-full bg-white" />}
              {i === activeIndex && (
                <motion.div
                  className="h-full bg-white"
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: duration / 1000, ease: "linear" }}
                />
              )}
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------------- */
/* Recognized By — persistent strip, bottom of every slide                */
/* ---------------------------------------------------------------------- */

function RecognizedByStrip() {
  return (
    <div className="absolute bottom-[88px] sm:bottom-24 left-1/2 -translate-x-1/2 z-20 w-[92%] max-w-2xl px-2">
      <div className="bg-white/90 backdrop-blur-xl rounded-2xl px-4 py-3 sm:px-5 sm:py-3.5 shadow-[0_20px_50px_rgba(0,0,0,0.25)] border border-white/40 flex items-center gap-4 overflow-hidden">
        <div className="text-xs sm:text-sm font-bold text-[#0D1836] whitespace-nowrap flex items-center gap-1.5 shrink-0">
          <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-orange-500" />
          <span className="hidden sm:inline">Recognized By</span>
        </div>
        <div className="overflow-hidden relative flex-1 min-w-0">
          {/* Hardware-accelerated CSS marquee with 0ms CPU blocking time */}
          <div className="animate-marquee-50 flex items-center gap-6 w-max opacity-80">
            {[...Array(2)].map((_, i) => (
              <div key={i} className="flex items-center gap-6">
                <Image src="/logos/startup-india.webp" alt="Startup India" width={84} height={32} className="h-7 sm:h-9 w-auto object-contain mix-blend-multiply rounded-[6px]" />
                <Image src="/logos/msme.webp" alt="MSME" width={84} height={32} className="h-7 sm:h-9 w-auto object-contain mix-blend-multiply rounded-[6px]" />
                <Image src="/logos/gem.webp" alt="GeM" width={84} height={32} className="h-7 sm:h-9 w-auto object-contain mix-blend-multiply rounded-[6px]" />
                <Image src="/logos/iso.webp" alt="ISO 9001:2015" width={84} height={32} className="h-7 sm:h-9 w-auto object-contain mix-blend-multiply rounded-[6px]" />
                <Image src="/logos/digital-india.webp" alt="Digital India" width={84} height={32} className="h-7 sm:h-9 w-auto object-contain mix-blend-multiply rounded-[6px]" />
              </div>
            ))}
          </div>
          <div className="absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-white to-transparent pointer-events-none" />
          <div className="absolute inset-y-0 left-0 w-6 bg-gradient-to-r from-white to-transparent pointer-events-none z-10" />
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------------- */
/* Slide 1 — 4 equal images, flip once, with immediate LCP heading        */
/* ---------------------------------------------------------------------- */

const FLIP_TRIGGER_MS = 2400;
const FLIP_DURATION_MS = 900;
const FLIP_STAGGER_MS = 120;

function QuadFlipSlide({ images }: { images: string[] }) {
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) return;

    const flipTimer = setTimeout(() => setFlipped(true), FLIP_TRIGGER_MS);
    return () => clearTimeout(flipTimer);
  }, []);

  return (
    <div className="relative w-full h-full">
      <div className="grid grid-cols-2 md:grid-cols-4 w-full h-full">
        {images.map((src, i) => (
          <div key={src} className="relative w-full h-full [perspective:1400px]">
            <motion.div
              className="relative w-full h-full [transform-style:preserve-3d]"
              animate={{ rotateY: flipped ? 180 : 0 }}
              transition={{
                duration: FLIP_DURATION_MS / 1000,
                delay: (i * FLIP_STAGGER_MS) / 1000,
                ease: [0.45, 0, 0.15, 1],
              }}
            >
              {/* Front face */}
              <div className="absolute inset-0 [backface-visibility:hidden]">
                <Image
                  src={src}
                  alt="MSME Registration with Growthora"
                  fill
                  sizes="(min-width: 768px) 25vw, 50vw"
                  className="object-cover"
                  priority={i < 2}
                  fetchPriority={i === 0 ? "high" : "auto"}
                />
              </div>

              {/* Back face — same image, brand-tinted, revealed by the flip */}
              <div className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)]">
                <Image
                  src={src}
                  alt=""
                  fill
                  sizes="(min-width: 768px) 25vw, 50vw"
                  className="object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-orange-500/70 via-[#0D1836]/70 to-amber-500/60 mix-blend-multiply" />
                <div className="absolute inset-0 bg-[#0D1836]/15" />
              </div>
            </motion.div>
          </div>
        ))}
      </div>

      {/* Slogan & Heading — immediately visible in DOM to achieve <1s LCP score */}
      <div className="absolute inset-0 z-10 flex items-center justify-center px-6 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(13,24,54,0.25),rgba(13,24,54,0.6)_60%,rgba(13,24,54,0.85))]" />
        <div className="relative text-center max-w-3xl pointer-events-auto">
          <h1 className="text-2xl sm:text-3xl md:text-5xl lg:text-4xl font-bold text-white leading-tight mb-4 drop-shadow-[0_4px_30px_rgba(0,0,0,0.5)]">
            The One Stop Growth Partner
            <br className="hidden sm:block" /> For{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-300">
              Every Stage
            </span>{" "}
            Of Business.
          </h1>
          <p className="text-white/90 text-sm sm:text-base md:text-lg max-w-2xl mx-auto drop-shadow-md">
            From incorporation to IPO, we provide end-to-end support to
            help your business start, grow, and scale beautifully.
          </p>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------------- */
/* Slide 2 — full-bleed video, headline dead-center                       */
/* ---------------------------------------------------------------------- */

function VideoSlide({
  mp4,
  poster,
  heading,
  subheading,
  onEnded,
}: {
  mp4: string;
  poster?: string;
  heading: string;
  subheading: string;
  onEnded: () => void;
}) {
  return (
    <div className="relative w-full h-full">
      <video
        className="absolute inset-0 w-full h-full object-cover"
        autoPlay
        muted
        playsInline
        preload="none"
        poster={poster}
        onEnded={onEnded}
        onError={onEnded}
      >
        <source src={mp4} type="video/mp4" />
      </video>

      <div className="absolute inset-0 bg-gradient-to-b from-[#0D1836]/55 via-[#0D1836]/30 to-[#0D1836]/60" />

      <div className="absolute inset-0 flex items-center justify-center px-6">
        <div className="text-center max-w-3xl">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-3xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-4 drop-shadow-[0_4px_24px_rgba(0,0,0,0.4)]"
          >
            {heading}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="text-base md:text-lg text-white/80"
          >
            {subheading}
          </motion.p>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------------- */
/* Slide 3 — 3 images side by side, bright glowing text dead-center       */
/* ---------------------------------------------------------------------- */

function TrioSlide({
  images,
  heading,
  subheading,
}: {
  images: string[];
  heading: string;
  subheading: string;
}) {
  return (
    <div className="relative w-full h-full flex">
      {images.map((src, i) => (
        <div key={src} className="relative h-full flex-1">
          <Image
            src={src}
            alt=""
            fill
            sizes="34vw"
            className="object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-[#0D1836]/40" />
        </div>
      ))}

      <div className="absolute inset-0 flex items-center justify-center px-6">
        <div className="absolute w-[420px] h-[420px] bg-orange-400/30 rounded-full blur-[110px]" />
        <div className="relative text-center max-w-2xl">
          <motion.h2
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-3xl md:text-5xl lg:text-6xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-white via-amber-200 to-orange-300 drop-shadow-[0_0_30px_rgba(251,191,36,0.45)]"
          >
            {heading}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="text-white/85 text-base md:text-lg"
          >
            {subheading}
          </motion.p>
        </div>
      </div>
    </div>
  );
}

export { HeroSection as HomeHeroLegacy };