"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { Compass, Map, ShieldCheck, Sparkles, TrendingUp, Award } from "lucide-react";

export function ConsultationHero() {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  // 3D Tilt physics
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 220, damping: 25 });
  const mouseYSpring = useSpring(y, { stiffness: 220, damping: 25 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["12deg", "-12deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-12deg", "12deg"]);
  const glareX = useTransform(mouseXSpring, [-0.5, 0.5], ["0%", "100%"]);
  const glareY = useTransform(mouseYSpring, [-0.5, 0.5], ["0%", "100%"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    x.set(0);
    y.set(0);
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-[#FAF5EE] via-[#FFFDF9] to-[#FAF4EC] pt-28 sm:pt-32 lg:pt-36 pb-14 lg:pb-20 border-b border-[#ebdcd0]">
      {/* 3D Animated Ambient Background Orbs */}
      <motion.div
        animate={{
          x: [0, 30, -20, 0],
          y: [0, -35, 15, 0],
          scale: [1, 1.15, 0.95, 1],
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -top-24 right-1/4 w-[550px] h-[550px] bg-gradient-to-br from-orange-300/30 via-amber-200/25 to-rose-200/20 blur-[130px] rounded-full"
      />
      <motion.div
        animate={{
          x: [0, -25, 20, 0],
          y: [0, 25, -20, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="pointer-events-none absolute bottom-[-50px] left-10 w-[450px] h-[450px] bg-gradient-to-tr from-amber-300/25 via-orange-200/20 to-transparent blur-[110px] rounded-full"
      />

      {/* Floating 3D Micro-Gems */}
      <motion.div
        animate={{ y: [-8, 8, -8], rotate: [0, 15, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none hidden xl:flex absolute top-36 left-12 h-10 w-10 items-center justify-center rounded-2xl bg-white/80 backdrop-blur-md border border-white/60 shadow-lg text-orange-500"
      >
        <Sparkles className="h-5 w-5" />
      </motion.div>

      <motion.div
        animate={{ y: [8, -8, 8], rotate: [0, -15, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        className="pointer-events-none hidden xl:flex absolute bottom-20 right-16 h-12 w-12 items-center justify-center rounded-2xl bg-white/80 backdrop-blur-md border border-white/60 shadow-xl text-amber-600"
      >
        <TrendingUp className="h-6 w-6" />
      </motion.div>

      <div className="relative mx-auto max-w-[1340px] px-6">
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex items-center gap-2 text-xs font-medium text-slate-400">
            <li>
              <Link href="/" className="hover:text-orange-600 transition-colors">
                Home
              </Link>
            </li>
            <li>/</li>
            <li className="text-slate-700 font-semibold">Book a Consultation</li>
          </ol>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column: Headings & 3 Value Badges with 3D Depth */}
          <div className="lg:col-span-7 z-10">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-[#EA580C] mb-3"
            >
              <span className="h-0.5 w-6 bg-gradient-to-r from-[#EA580C] to-amber-500 rounded-full" />
              <span>GET EXPERT GUIDANCE</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display text-[clamp(2.1rem,3.8vw,3.35rem)] font-extrabold text-[#1F1A3A] leading-[1.12] tracking-tight"
            >
              Talk to an Advisor Before{" "}
              <span className="block mt-1">
                Time Gets Spent on{" "}
                <span className="bg-gradient-to-r from-[#EA580C] via-orange-600 to-amber-600 bg-clip-text text-transparent">
                  the Wrong Route.
                </span>
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-5 text-sm sm:text-base text-slate-600 font-normal leading-relaxed max-w-xl"
            >
              Use the consultation to confirm the route, the documents, and the likely effort before committing the team to execution.
            </motion.p>

            {/* 3 Horizontal Benefit Badges with 3D Hover Lift */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3.5 max-w-xl"
            >
              {/* Badge 1 */}
              <motion.div
                whileHover={{ y: -5, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 350, damping: 20 }}
                className="flex items-center gap-3 rounded-2xl bg-white/95 backdrop-blur-md p-3.5 border border-[#ebdcd0] shadow-[0_4px_20px_-4px_rgba(0,0,0,0.06)] hover:shadow-[0_12px_25px_-4px_rgba(234,88,12,0.18)] hover:border-orange-300 transition-all cursor-default"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-orange-100 to-amber-100 text-[#EA580C] shadow-inner">
                  <Compass className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-[#1F1A3A] leading-tight">
                    Expert Guidance
                  </div>
                  <div className="text-[11px] text-slate-500 mt-0.5 truncate">
                    From Idea to Execution
                  </div>
                </div>
              </motion.div>

              {/* Badge 2 */}
              <motion.div
                whileHover={{ y: -5, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 350, damping: 20 }}
                className="flex items-center gap-3 rounded-2xl bg-white/95 backdrop-blur-md p-3.5 border border-[#ebdcd0] shadow-[0_4px_20px_-4px_rgba(0,0,0,0.06)] hover:shadow-[0_12px_25px_-4px_rgba(234,88,12,0.18)] hover:border-orange-300 transition-all cursor-default"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-orange-100 to-amber-100 text-[#EA580C] shadow-inner">
                  <Map className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-[#1F1A3A] leading-tight">
                    Personalised Roadmap
                  </div>
                  <div className="text-[11px] text-slate-500 mt-0.5 truncate">
                    As per your business goals
                  </div>
                </div>
              </motion.div>

              {/* Badge 3 */}
              <motion.div
                whileHover={{ y: -5, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 350, damping: 20 }}
                className="flex items-center gap-3 rounded-2xl bg-white/95 backdrop-blur-md p-3.5 border border-[#ebdcd0] shadow-[0_4px_20px_-4px_rgba(0,0,0,0.06)] hover:shadow-[0_12px_25px_-4px_rgba(234,88,12,0.18)] hover:border-orange-300 transition-all cursor-default"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-orange-100 to-amber-100 text-[#EA580C] shadow-inner">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-[#1F1A3A] leading-tight">
                    Confidential Discussion
                  </div>
                  <div className="text-[11px] text-slate-500 mt-0.5 truncate">
                    Your information is safe
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>

          {/* Right Column: 3D Interactive Tilt Showcase */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end [perspective:1200px]">
            <motion.div
              ref={cardRef}
              onMouseMove={handleMouseMove}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={handleMouseLeave}
              style={{
                rotateX: rotateX,
                rotateY: rotateY,
                transformStyle: "preserve-3d",
              }}
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="relative w-full max-w-[540px] cursor-pointer"
            >
              {/* Dynamic 3D Back Glow */}
              <div
                aria-hidden="true"
                className="absolute -inset-3 bg-gradient-to-tr from-orange-500/30 via-amber-400/25 to-rose-400/20 rounded-[36px] blur-xl opacity-80 transition-opacity duration-500 group-hover:opacity-100"
              />

              {/* Main 3D Card Shell */}
              <div className="relative w-full aspect-[16/10] rounded-[28px] overflow-hidden shadow-[0_25px_60px_-15px_rgba(31,26,58,0.25)] border-[5px] border-white/95 bg-slate-100 transform transition-transform duration-300">
                <Image
                  src="/images/consultation-hero-graphic.jpg"
                  alt="Growthora Expert Consultation - Right Guidance Faster Growth"
                  fill
                  priority
                  className="object-cover object-center"
                  sizes="(max-width: 768px) 100vw, 540px"
                />

                {/* 3D Specular Dynamic Lighting Glare */}
                {isHovered && (
                  <motion.div
                    style={{
                      left: glareX,
                      top: glareY,
                    }}
                    className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-gradient-to-r from-white/35 via-white/10 to-transparent rounded-full blur-2xl mix-blend-overlay"
                  />
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
