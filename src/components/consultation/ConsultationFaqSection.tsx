"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { Plus, Minus, ArrowRight, HelpCircle } from "lucide-react";

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const FAQS_LEFT: FaqItem[] = [
  {
    id: "free",
    question: "Is the consultation really free?",
    answer:
      "Yes, our initial 30-minute consultation call is 100% free with no obligations. You will receive an actionable roadmap of steps, document checklist, and scheme eligibility insights.",
  },
  {
    id: "duration",
    question: "How long is the consultation call?",
    answer:
      "Each consultation call is scheduled for a focused 30-minute session to understand your specific challenges, evaluate route options, and recommend the best next steps.",
  },
  {
    id: "businesses",
    question: "What kind of businesses do you work with?",
    answer:
      "We work with early-stage founders, MSMEs, growing startups, and established enterprises across manufacturing, technology, agriculture, retail, and service sectors.",
  },
];

const FAQS_RIGHT: FaqItem[] = [
  {
    id: "schemes",
    question: "Do you help with government schemes?",
    answer:
      "Yes! We specialize in central and state subsidy programs such as CGTMSE, PMEGP, Startup India Seed Fund, Stand-Up India, and sector-specific industrial policies.",
  },
  {
    id: "roadmap",
    question: "Will I receive a custom roadmap?",
    answer:
      "Yes, following the consultation call, our advisory team shares a personalized roadmap outlining concrete milestones, compliance requirements, and execution timelines.",
  },
  {
    id: "confidential",
    question: "Is my information kept confidential?",
    answer:
      "Absolutely. We adhere to strict confidentiality protocols. All your business ideas, financial figures, and project documents are protected under standard non-disclosure practices.",
  },
];

export function ConsultationFaqSection() {
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({});

  const toggleFaq = (id: string) => {
    setOpenIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const renderFaqAccordion = (item: FaqItem) => {
    const isOpen = Boolean(openIds[item.id]);

    return (
      <motion.div
        key={item.id}
        whileHover={{ y: -3 }}
        transition={{ type: "spring", stiffness: 400, damping: 25 }}
        className="overflow-hidden rounded-2xl bg-white/95 backdrop-blur-md border border-[#ebdcd0] shadow-[0_4px_15px_-3px_rgba(0,0,0,0.05)] hover:shadow-[0_12px_25px_-5px_rgba(234,88,12,0.12)] hover:border-orange-300 transition-all duration-300"
      >
        <button
          type="button"
          onClick={() => toggleFaq(item.id)}
          aria-expanded={isOpen}
          className="flex w-full items-center justify-between gap-4 p-4.5 sm:p-5 text-left transition-colors hover:bg-slate-50/70 cursor-pointer"
        >
          <span className="font-display text-sm sm:text-base font-bold text-[#1F1A3A] leading-snug">
            {item.question}
          </span>
          <motion.span
            animate={{
              rotate: isOpen ? 180 : 0,
              backgroundColor: isOpen ? "#EA580C" : "#FFF7ED",
              color: isOpen ? "#ffffff" : "#EA580C",
            }}
            transition={{ duration: 0.25 }}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-orange-200/80 shadow-xs"
          >
            {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
          </motion.span>
        </button>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="overflow-hidden"
            >
              <div className="border-t border-slate-100 bg-[#FAF6F0]/50 px-5 py-4">
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {item.answer}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    );
  };

  return (
    <section className="relative overflow-hidden bg-[#FAF5EE] py-16 lg:py-24 border-b border-[#ebdcd0]">
      {/* 3D Background Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-20 right-10 w-96 h-96 bg-orange-200/30 blur-3xl rounded-full"
      />

      <div className="relative mx-auto max-w-[1340px] px-6">
        {/* Header with Title & View all FAQs Link */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5 }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12"
        >
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-100/80 border border-orange-200 text-[11px] font-bold uppercase tracking-wider text-[#EA580C] mb-2.5">
              <HelpCircle className="h-3.5 w-3.5" />
              <span>Clarity & Answers</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#1F1A3A] tracking-tight">
              Frequently Asked Questions
            </h2>
            <p className="mt-1.5 text-xs sm:text-sm text-slate-500 font-medium">
              Quick answers to help you get started.
            </p>
          </div>

          <Link
            href="/faqs"
            className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 border border-[#ebdcd0] text-xs sm:text-sm font-bold text-[#EA580C] shadow-sm hover:shadow-md hover:border-orange-300 hover:text-orange-700 transition-all group"
          >
            <span>View all FAQs</span>
            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>

        {/* 2 Column FAQ Grid with Stagger */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          variants={{
            visible: {
              transition: { staggerChildren: 0.1 },
            },
          }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5"
        >
          {/* Left Column */}
          <div className="space-y-4">{FAQS_LEFT.map(renderFaqAccordion)}</div>

          {/* Right Column */}
          <div className="space-y-4">{FAQS_RIGHT.map(renderFaqAccordion)}</div>
        </motion.div>
      </div>
    </section>
  );
}
