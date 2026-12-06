"use client";

import React from "react";
import { motion } from "motion/react";
import {
  Rocket,
  Lightbulb,
  FileCheck2,
  Compass,
  HelpCircle,
  Phone,
  Mail,
  MessageSquare,
  Sparkles,
} from "lucide-react";
import { SITE } from "@/lib/site";

const CALL_POINTS = [
  {
    icon: Rocket,
    text: "Understand your business and goals",
  },
  {
    icon: Lightbulb,
    text: "Guide on relevant schemes and funding options",
  },
  {
    icon: FileCheck2,
    text: "Help with registrations and compliance",
  },
  {
    icon: Compass,
    text: "Share a realistic roadmap and timelines",
  },
  {
    icon: HelpCircle,
    text: "Answer your specific questions",
  },
];

const STATS_DATA = [
  {
    value: "97%",
    label: "Funding success rate",
    sub: "Proven Track Record",
  },
  {
    value: "2,173+",
    label: "Businesses supported",
    sub: "Across 28+ States",
  },
  {
    value: "₹190Cr+",
    label: "Funding facilitated",
    sub: "Grants & Subsidies",
  },
  {
    value: "30 min",
    label: "Free first call",
    sub: "Zero Obligations",
  },
];

export function ConsultationWhatCoversCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
      className="relative rounded-[30px] bg-white/95 backdrop-blur-xl p-7 sm:p-9 shadow-[0_20px_50px_-10px_rgba(31,26,58,0.08)] border border-[#ebdcd0] flex flex-col justify-between"
    >
      {/* 3D Top Corner Glow Accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 -right-10 w-40 h-40 bg-amber-200/40 rounded-full blur-2xl"
      />

      <div>
        <div className="border-b border-slate-100 pb-5 mb-6">
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#1F1A3A] tracking-tight">
            What the call covers.
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-slate-500">
            A focused 30-minute discussion to understand your goals and guide you on the best next steps.
          </p>
        </div>

        {/* 5 Step Points with 3D Hover Depth */}
        <ul className="space-y-3.5">
          {CALL_POINTS.map((pt, i) => {
            const IconComp = pt.icon;
            return (
              <motion.li
                key={i}
                whileHover={{ x: 4 }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
                className="flex items-center gap-3.5 p-1 rounded-xl transition-colors hover:bg-[#FAF6F0]/60 cursor-default"
              >
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-orange-100 to-amber-100 text-[#EA580C] shadow-xs">
                  <IconComp className="h-4 w-4" />
                </div>
                <span className="text-xs sm:text-sm font-semibold text-slate-700">
                  {pt.text}
                </span>
              </motion.li>
            );
          })}
        </ul>

        {/* 4 Stat Metric 3D Interactive Boxes (2x2 Grid) */}
        <div className="mt-7 grid grid-cols-2 gap-3.5">
          {STATS_DATA.map((st, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -4, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 350, damping: 20 }}
              className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#FAF6F0] to-[#FFF9F2] p-4 border border-[#ebdcd0] shadow-[0_4px_15px_-2px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_20px_-4px_rgba(234,88,12,0.18)] hover:border-orange-300 transition-all cursor-default group"
            >
              <div className="font-display text-xl sm:text-2xl font-black bg-gradient-to-r from-[#EA580C] to-amber-600 bg-clip-text text-transparent group-hover:scale-105 transition-transform origin-left">
                {st.value}
              </div>
              <div className="text-[11px] font-bold text-slate-800 mt-1">
                {st.label}
              </div>
              <div className="text-[9px] font-medium text-slate-400 mt-0.5">
                {st.sub}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Prefer to talk first? 3D Interactive Strip */}
      <div className="mt-8 pt-5 border-t border-slate-100">
        <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#EA580C] mb-3 flex items-center gap-1.5">
          <Sparkles className="h-3.5 w-3.5" />
          <span>Prefer to talk first?</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {/* Call us */}
          <motion.a
            whileHover={{ y: -3, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            href={`tel:${SITE.phone.replace(/\s/g, "")}`}
            className="flex items-center gap-2.5 rounded-2xl bg-[#FAF6F0] p-2.5 border border-[#ebdcd0] hover:border-orange-400 hover:shadow-md transition-all group"
          >
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-orange-100 to-amber-100 text-[#EA580C] shadow-xs">
              <Phone className="h-3.5 w-3.5" />
            </div>
            <div className="min-w-0">
              <div className="text-[9px] font-bold text-slate-400 uppercase tracking-wide">
                Call us
              </div>
              <div className="text-[11px] font-bold text-slate-800 truncate group-hover:text-orange-600">
                {SITE.phone}
              </div>
            </div>
          </motion.a>

          {/* Email us */}
          <motion.a
            whileHover={{ y: -3, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            href={`mailto:${SITE.email}`}
            className="flex items-center gap-2.5 rounded-2xl bg-[#FAF6F0] p-2.5 border border-[#ebdcd0] hover:border-orange-400 hover:shadow-md transition-all group"
          >
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-orange-100 to-amber-100 text-[#EA580C] shadow-xs">
              <Mail className="h-3.5 w-3.5" />
            </div>
            <div className="min-w-0">
              <div className="text-[9px] font-bold text-slate-400 uppercase tracking-wide">
                Email us
              </div>
              <div className="text-[11px] font-bold text-slate-800 truncate group-hover:text-orange-600">
                {SITE.email}
              </div>
            </div>
          </motion.a>

          {/* WhatsApp */}
          <motion.a
            whileHover={{ y: -3, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            href={`https://wa.me/${SITE.phone.replace(/\D/g, "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2.5 rounded-2xl bg-[#FAF6F0] p-2.5 border border-[#ebdcd0] hover:border-emerald-400 hover:shadow-md transition-all group"
          >
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600 shadow-xs">
              <MessageSquare className="h-3.5 w-3.5" />
            </div>
            <div className="min-w-0">
              <div className="text-[9px] font-bold text-slate-400 uppercase tracking-wide">
                WhatsApp
              </div>
              <div className="text-[11px] font-bold text-slate-800 truncate group-hover:text-emerald-600">
                Message us
              </div>
            </div>
          </motion.a>
        </div>
      </div>
    </motion.div>
  );
}
