"use client";

import React from "react";
import { motion } from "motion/react";
import { ArrowRight, MessageSquare, Sparkles, CheckCircle2 } from "lucide-react";
import { SITE } from "@/lib/site";

export function ConsultationCtaBanner() {
  const scrollToForm = () => {
    const el = document.getElementById("booking-form");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <section className="relative overflow-hidden bg-[#FAF5EE] py-14 lg:py-20">
      <div className="mx-auto max-w-[1340px] px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 25 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="relative overflow-hidden rounded-[32px] bg-gradient-to-r from-[#FFFDF9] via-[#FAF6F0] to-[#FFF5EA] border-2 border-white/80 p-8 sm:p-12 lg:p-14 shadow-[0_20px_60px_-15px_rgba(234,88,12,0.12)]"
        >
          {/* 3D Dynamic Ambient Lights */}
          <motion.div
            animate={{
              x: [0, 40, -30, 0],
              y: [0, -30, 20, 0],
              scale: [1, 1.2, 1],
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute -top-16 -right-16 w-80 h-80 bg-orange-300/30 rounded-full blur-3xl"
          />
          <motion.div
            animate={{
              x: [0, -30, 30, 0],
              y: [0, 20, -20, 0],
              scale: [1, 1.15, 1],
            }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="pointer-events-none absolute -bottom-16 -left-16 w-80 h-80 bg-amber-200/35 rounded-full blur-3xl"
          />

          {/* Background Decorative Grid/Chart Silhouette */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-0 bottom-0 opacity-20 w-80 h-56 bg-contain bg-no-repeat bg-right-bottom"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 240 160' fill='none'%3E%3Cpath d='M10 150 L60 115 L110 130 L165 65 L225 20' stroke='%23EA580C' stroke-width='6' stroke-linecap='round' stroke-linejoin='round'/%3E%3Cpath d='M10 150 L60 115 L110 130 L165 65 L225 20 L225 150 Z' fill='url(%23g1)' opacity='0.35'/%3E%3Cdefs%3E%3ClinearGradient id='g1' x1='0%25' y1='0%25' x2='0%25' y2='100%25'%3E%3Cstop offset='0%25' stop-color='%23EA580C'/%3E%3Cstop offset='100%25' stop-color='%23EA580C' stop-opacity='0'/%3E%3C/linearGradient%3E%3C/defs%3E%3C/svg%3E")`,
            }}
          />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            {/* Left Content */}
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-100/90 border border-orange-200 text-[11px] font-extrabold uppercase tracking-widest text-[#EA580C] mb-3">
                <Sparkles className="h-3.5 w-3.5" />
                <span>READY TO TAKE THE NEXT STEP?</span>
              </div>

              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#1F1A3A] tracking-tight">
                Let&apos;s discuss your business goals.
              </h2>
              <p className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed max-w-xl">
                Get expert guidance, understand the right schemes, and take the next step with confidence.
              </p>

              {/* Quick confidence pills */}
              <div className="mt-4 flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-500">
                <span className="flex items-center gap-1.5 text-emerald-700">
                  <CheckCircle2 className="h-4 w-4" /> 100% Free First Call
                </span>
                <span className="flex items-center gap-1.5 text-emerald-700">
                  <CheckCircle2 className="h-4 w-4" /> No Obligations
                </span>
                <span className="flex items-center gap-1.5 text-emerald-700">
                  <CheckCircle2 className="h-4 w-4" /> Custom Strategy
                </span>
              </div>
            </div>

            {/* Right Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 shrink-0">
              {/* Book Free Consultation 3D Button with Shimmer */}
              <motion.button
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.98, y: 0 }}
                type="button"
                onClick={scrollToForm}
                className="group relative inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#EA580C] via-orange-600 to-amber-600 px-7 sm:px-8 py-4 text-xs sm:text-sm font-bold text-white shadow-[0_12px_30px_-5px_rgba(234,88,12,0.45)] hover:shadow-[0_18px_35px_-5px_rgba(234,88,12,0.55)] transition-all duration-300 cursor-pointer overflow-hidden"
              >
                {/* 3D Button Shimmer Beam */}
                <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/30 to-transparent ease-in-out" />

                <span>Book a Free Consultation</span>
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </motion.button>

              {/* Chat on WhatsApp */}
              <motion.a
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.98, y: 0 }}
                href={`https://wa.me/${SITE.phone.replace(/\D/g, "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-2xl bg-white border border-[#ebdcd0] px-6 sm:px-7 py-4 text-xs sm:text-sm font-bold text-slate-800 shadow-[0_4px_15px_-2px_rgba(0,0,0,0.05)] hover:border-emerald-500 hover:text-emerald-700 hover:bg-emerald-50/50 hover:shadow-md transition-all"
              >
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                  <MessageSquare className="h-3.5 w-3.5" />
                </span>
                <span>Chat on WhatsApp</span>
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
