"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Plus, ChevronUp, Headset, ArrowRight, MessageCircleQuestion } from "lucide-react";

import { FAQS } from "@/lib/site";

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 bg-slate-50 relative overflow-hidden">
      <div className="container px-4 mx-auto max-w-7xl relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-12">

          {/* Left Column: Pinned Header */}
          <div className="lg:w-1/3">
            <div className="sticky top-32">
              <div className="flex items-center gap-2 mb-6">
                <MessageCircleQuestion className="w-5 h-5 text-orange-500" />
                <span className="font-bold text-orange-500 text-xs tracking-wider uppercase">FAQ</span>
              </div>

              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-3xl md:text-4xl font-bold text-[#0D1836] mb-6 tracking-tight leading-tight"
              >
                Got Questions?<br />
                We've Got <span className="text-orange-500">Answers.</span>
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-slate-500 text-sm md:text-base leading-relaxed mb-10 max-w-xs"
              >
                Find answers to the most common questions about how Growthora accelerates your business, secures funding, and ensures compliance.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="p-6 bg-orange-50/80 rounded-2xl border border-orange-100 flex items-start gap-4 shadow-sm"
              >
                <Headset className="w-8 h-8 text-orange-500 shrink-0 mt-1" />
                <div>
                  <p className="text-xs text-slate-500 mb-1">Still need help?</p>
                  <a href="/contact" className="font-bold text-[#0D1836] flex items-center gap-1 hover:text-orange-500 transition-colors mb-1 text-sm">
                    Contact our support team <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                  <p className="text-xs text-slate-400">We're here to help you succeed.</p>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Right Column: Accordion */}
          <div className="lg:w-2/3">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-3xl p-6 md:p-8 border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)]"
            >
              <div className="flex flex-col">
                {FAQS.slice(0, 5).map((faq, index) => {
                  const isOpen = openIndex === index;
                  const isLast = index === Math.min(FAQS.length, 5) - 1;

                  return (
                    <div
                      key={index}
                      className={`flex flex-col py-6 transition-colors duration-300 ${!isLast ? 'border-b border-slate-100' : ''}`}
                    >
                      <button
                        onClick={() => setOpenIndex(isOpen ? null : index)}
                        className="w-full flex items-start text-left focus:outline-none group gap-4"
                      >
                        {/* Left Icon */}
                        <div className="mt-1 shrink-0">
                          <Plus className={`w-5 h-5 transition-colors duration-300 ${isOpen ? 'text-orange-500' : 'text-slate-400 group-hover:text-slate-600'}`} />
                        </div>

                        {/* Question Text */}
                        <div className="flex-grow pr-4">
                          <span className={`font-bold transition-colors duration-300 text-sm md:text-base ${isOpen ? 'text-[#0D1836]' : 'text-[#0D1836]'
                            }`}>
                            {faq.q}
                          </span>
                        </div>

                        {/* Right Icon */}
                        <div className="mt-1 shrink-0">
                          {isOpen ? (
                            <ChevronUp className="w-5 h-5 text-[#0D1836]" />
                          ) : (
                            <Plus className="w-5 h-5 text-slate-400 group-hover:text-slate-600" />
                          )}
                        </div>
                      </button>

                      {/* Answer Content */}
                      <AnimatePresence>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3, ease: "easeInOut" }}
                            className="pl-9 pr-8"
                          >
                            <div className="pt-4 text-slate-500 text-sm leading-relaxed">
                              {faq.a}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}

