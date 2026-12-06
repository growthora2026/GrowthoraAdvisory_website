"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { Calendar, Clock, ClipboardCheck, GitMerge, ArrowRight, CheckCircle2 } from "lucide-react";
import Image from "next/image";

export function FinalCTA() {
  return (
    <section className="py-16 sm:py-24 bg-white relative overflow-hidden">
      <div className="container px-4 sm:px-6 mx-auto max-w-7xl relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-8">

          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full lg:w-1/2 flex flex-col"
          >
            <div className="flex flex-wrap items-center gap-2.5 mb-6">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-orange-50 border border-orange-100 w-fit shadow-sm">
                <Calendar className="w-4 h-4 text-orange-500" />
                <span className="text-xs font-bold tracking-wider uppercase text-orange-600">Free Consultation</span>
              </div>
            </div>

            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#0D1836] mb-6 tracking-tight leading-[1.1]">
              Find out what your business <span className="text-orange-500">qualifies</span> for.
            </h2>

            <p className="text-slate-500 text-base md:text-lg leading-relaxed mb-10 max-w-xl">
              Book a free 30-minute consultation and we'll map the schemes, funding routes, and next steps that apply to your business.
            </p>

            {/* Features */}
            <div className="flex flex-wrap gap-6 mb-10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-orange-50 flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5 text-orange-500" />
                </div>
                <div className="text-sm">
                  <div className="text-[#0D1836] font-medium leading-tight">30-Minute</div>
                  <div className="text-slate-500 leading-tight">Session</div>
                </div>
              </div>

              <div className="hidden sm:block w-px h-8 bg-slate-200 self-center"></div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-orange-50 flex items-center justify-center shrink-0">
                  <ClipboardCheck className="w-5 h-5 text-orange-500" />
                </div>
                <div className="text-sm">
                  <div className="text-[#0D1836] font-medium leading-tight">Personalized</div>
                  <div className="text-slate-500 leading-tight">Recommendations</div>
                </div>
              </div>

              <div className="hidden sm:block w-px h-8 bg-slate-200 self-center"></div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-orange-50 flex items-center justify-center shrink-0">
                  <GitMerge className="w-5 h-5 text-orange-500" />
                </div>
                <div className="text-sm">
                  <div className="text-[#0D1836] font-medium leading-tight">Clear Next</div>
                  <div className="text-slate-500 leading-tight">Steps</div>
                </div>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-4 mb-6">
              <Link
                href="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-xl transition-all shadow-lg hover:shadow-orange-500/25"
              >
                Book a free consultation <ArrowRight className="w-4 h-4" />
              </Link>
              <button className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-white border border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-[#0D1836] font-bold rounded-xl transition-all shadow-sm">
                <Calendar className="w-4 h-4 text-slate-500" /> Pick a time that works
              </button>
            </div>

            <div className="flex items-center gap-2 text-sm text-slate-500">
              <CheckCircle2 className="w-4 h-4 text-green-500" />
              <span>No commitment. No pitch. Just a clear next step.</span>
            </div>

          </motion.div>

          {/* Right Image/Illustration */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full lg:w-1/2 relative"
          >
            {/* Decorative background blob */}
            <div className="absolute inset-0 bg-blue-50/50 rounded-full scale-90 -z-10" />

            <div className="relative w-full aspect-[5/4] max-w-xl mx-auto">
              <Image
                src="/images/consultation-setup.jpg"
                alt="Schedule Consultation"
                fill
                className="object-contain mix-blend-multiply hover:scale-105 transition-transform duration-700"
                loading="lazy"
              />
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
}
