"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown } from "lucide-react";

import { FAQS } from "@/lib/site";

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 bg-zinc-950 border-y border-zinc-800">
      <div className="container px-4 mx-auto max-w-7xl">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
          
          {/* Left Column: Pinned Header */}
          <div className="lg:w-1/3">
            <div className="sticky top-32">
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-4xl md:text-5xl font-bold text-zinc-50 mb-6 font-display"
              >
                Got <span className="text-zinc-50">Questions?</span>
              </motion.h2>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-lg text-zinc-400 leading-relaxed"
              >
                Find answers to the most common questions about how Growthora accelerates your business, secures funding, and ensures compliance.
              </motion.p>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="mt-10"
              >
                <p className="text-sm text-zinc-400 font-medium mb-2">Still need help?</p>
                <a href="/contact" className="inline-flex items-center text-zinc-50 font-bold hover:underline underline-offset-4">
                  Contact our support team &rarr;
                </a>
              </motion.div>
            </div>
          </div>

          {/* Right Column: Accordion */}
          <div className="lg:w-2/3">
            <div className="border-t border-zinc-800">
              {FAQS.slice(0, 6).map((faq, index) => {
                const isOpen = openIndex === index;

                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="border-b border-zinc-800"
                  >
                    <button
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                      className="w-full flex items-center justify-between py-6 md:py-8 text-left focus:outline-none group"
                    >
                      <span className={`font-semibold text-lg md:text-xl pr-8 transition-colors duration-300 ${
                        isOpen ? 'text-zinc-50' : 'text-zinc-50 group-hover:text-zinc-50'
                      }`}>
                        {faq.q}
                      </span>
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300 border ${
                        isOpen 
                          ? 'border-slate-900 bg-white/10 text-zinc-50' 
                          : 'border-zinc-800 bg-zinc-950 text-slate-400 group-hover:border-slate-900/50 group-hover:text-zinc-50'
                      }`}>
                        <ChevronDown
                          className={`w-5 h-5 transition-transform duration-500 ease-out ${isOpen ? 'rotate-180' : ''}`}
                        />
                      </div>
                    </button>
                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.4, ease: [0.04, 0.62, 0.23, 0.98] }}
                        >
                          <div className="pb-8 pt-2 text-zinc-400 text-lg leading-relaxed max-w-2xl">
                            {faq.a}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

