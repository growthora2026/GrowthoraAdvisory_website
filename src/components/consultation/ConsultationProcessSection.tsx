"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  CalendarClock,
  MessageSquareQuote,
  FileSpreadsheet,
  Users2,
  ShieldCheck,
  ArrowRight,
  Sparkles,
} from "lucide-react";

const PROCESS_STEPS = [
  {
    number: "01",
    icon: CalendarClock,
    title: "Book a Consultation",
    desc: "Share your details and preferred time.",
    highlight: "Instant Booking",
  },
  {
    number: "02",
    icon: MessageSquareQuote,
    title: "Discussion",
    desc: "Talk to our expert about your goals and queries.",
    highlight: "1-on-1 Discovery",
  },
  {
    number: "03",
    icon: FileSpreadsheet,
    title: "Get a Tailored Plan",
    desc: "Receive recommendations and next steps.",
    highlight: "Custom Roadmap",
  },
  {
    number: "04",
    icon: Users2,
    title: "Move Forward",
    desc: "Get assistance with implementation.",
    highlight: "End-to-End Support",
  },
  {
    number: "05",
    icon: ShieldCheck,
    title: "Grow with Confidence",
    desc: "Track progress and unlock new opportunities.",
    highlight: "Measurable Results",
  },
];

export function ConsultationProcessSection() {
  const [activeStep, setActiveStep] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  // Auto-cycle through the steps to create a dynamic flow
  useEffect(() => {
    if (isHovered) return;
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % PROCESS_STEPS.length);
    }, 2800);
    return () => clearInterval(interval);
  }, [isHovered]);

  return (
    <section className="relative overflow-hidden bg-[#FAF6F0] py-16 lg:py-24 border-b border-[#ebdcd0]">
      {/* Background ambient wave texture */}
      <div
        className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-40 mix-blend-multiply"
        style={{ backgroundImage: "url('/images/multiple-ways-bg.png')" }}
      />

      {/* Floating ambient glow effects */}
      <motion.div
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.15, 0.28, 0.15],
        }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 rounded-full bg-orange-300/30 blur-3xl"
      />
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.15, 0.3, 0.15],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="pointer-events-none absolute top-1/2 right-1/4 -translate-y-1/2 w-96 h-96 rounded-full bg-amber-300/30 blur-3xl"
      />

      <div className="relative mx-auto max-w-[1340px] px-6">
        {/* Section Header with Reveal */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-orange-100/70 border border-orange-200/60 text-[11px] font-bold uppercase tracking-wider text-[#EA580C] mb-3">
            <Sparkles className="h-3.5 w-3.5 animate-pulse text-[#EA580C]" />
            <span>Structured & Hassle-Free</span>
          </div>

          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#1F1A3A] tracking-tight">
            Our <span className="text-[#EA580C]">Consultation</span> Process
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-slate-600 font-medium">
            A simple conversation can open the right doors.
          </p>
        </motion.div>

        {/* Process Flow Container */}
        <div
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="relative"
        >
          {/* Animated Connecting Line on Desktop */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-[44px] left-[7%] right-[7%] h-[2px] bg-slate-200/90 z-0 overflow-hidden"
          >
            {/* Travelling Light Beam across steps */}
            <motion.div
              animate={{
                x: ["-100%", "200%"],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "linear",
              }}
              className="w-1/3 h-full bg-gradient-to-r from-transparent via-[#EA580C] to-transparent"
            />
          </div>

          {/* 5 Steps Grid */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-40px" }}
            variants={{
              visible: {
                transition: {
                  staggerChildren: 0.15,
                },
              },
            }}
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-4 relative z-10 items-start"
          >
            {PROCESS_STEPS.map((step, idx) => {
              const IconComp = step.icon;
              const isLast = idx === PROCESS_STEPS.length - 1;
              const isActive = activeStep === idx;

              return (
                <motion.div
                  key={step.number}
                  variants={{
                    hidden: { opacity: 0, y: 30 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.5, ease: "easeOut" },
                    },
                  }}
                  onClick={() => setActiveStep(idx)}
                  className="relative flex flex-col items-center text-center cursor-pointer group"
                >
                  {/* Connecting Arrow for Desktop */}
                  {!isLast && (
                    <div
                      aria-hidden="true"
                      className="hidden lg:flex absolute top-[34px] -right-3 sm:-right-4 text-slate-300 pointer-events-none z-10"
                    >
                      <motion.div
                        animate={{
                          x: isActive ? [0, 5, 0] : [0, 3, 0],
                          color: isActive ? "#EA580C" : "#94a3b8",
                        }}
                        transition={{
                          duration: 1.5,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                      >
                        <ArrowRight className="h-5 w-5" />
                      </motion.div>
                    </div>
                  )}

                  {/* Circle Icon Badge with Pulsing Rings */}
                  <div className="relative z-20 mb-4">
                    {/* Animated Radar Pulse Ring on Active Step */}
                    {isActive && (
                      <motion.span
                        initial={{ scale: 0.9, opacity: 0.8 }}
                        animate={{ scale: 1.45, opacity: 0 }}
                        transition={{ duration: 1.6, repeat: Infinity, ease: "easeOut" }}
                        className="absolute inset-0 rounded-full bg-orange-400/50 pointer-events-none"
                      />
                    )}

                    {/* Outer Badge */}
                    <motion.div
                      animate={{
                        scale: isActive ? 1.12 : 1,
                        boxShadow: isActive
                          ? "0 10px 25px -3px rgba(234, 88, 12, 0.28), 0 4px 6px -2px rgba(234, 88, 12, 0.15)"
                          : "0 2px 4px 0 rgba(0, 0, 0, 0.05)",
                      }}
                      whileHover={{ scale: 1.15 }}
                      transition={{ type: "spring", stiffness: 350, damping: 22 }}
                      className={`relative flex h-16 w-16 items-center justify-center rounded-full border-2 bg-white transition-colors duration-300 ${
                        isActive
                          ? "border-[#EA580C] text-[#EA580C]"
                          : "border-orange-200/80 text-orange-600/90 group-hover:border-orange-400"
                      }`}
                    >
                      <motion.div
                        animate={{
                          rotate: isActive ? [0, -8, 8, 0] : 0,
                        }}
                        transition={{
                          duration: 1.2,
                          ease: "easeInOut",
                        }}
                      >
                        <IconComp className="h-6 w-6" strokeWidth={2.2} />
                      </motion.div>
                    </motion.div>

                    {/* Step Number Badge */}
                    <motion.div
                      animate={{
                        backgroundColor: isActive ? "#EA580C" : "#ffffff",
                        color: isActive ? "#ffffff" : "#EA580C",
                        borderColor: isActive ? "#EA580C" : "#fed7aa",
                        scale: isActive ? 1.1 : 1,
                      }}
                      transition={{ duration: 0.3 }}
                      className="absolute -bottom-2 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-full border text-[10px] font-extrabold tracking-widest shadow-xs"
                    >
                      {step.number}
                    </motion.div>
                  </div>

                  {/* Step Title & Description */}
                  <motion.div
                    animate={{
                      y: isActive ? -2 : 0,
                    }}
                    transition={{ duration: 0.3 }}
                    className="mt-1"
                  >
                    <h3
                      className={`font-display text-sm sm:text-base font-bold transition-colors duration-300 leading-snug ${
                        isActive
                          ? "text-[#EA580C]"
                          : "text-[#1F1A3A] group-hover:text-[#EA580C]"
                      }`}
                    >
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-xs text-slate-600 leading-relaxed max-w-[200px] mx-auto">
                      {step.desc}
                    </p>
                  </motion.div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
