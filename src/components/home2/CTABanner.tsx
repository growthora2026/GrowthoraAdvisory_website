"use client";

import Link from "next/link";
import { Clock, User, ShieldCheck, ArrowRight } from "lucide-react";

export function CTABanner() {
  return (
    <section className="py-12 bg-slate-50">
      <div className="container px-4 mx-auto max-w-7xl">
        <div className="bg-[#0D1836] rounded-[2rem] p-8 md:p-12 flex flex-col xl:flex-row items-center justify-between gap-8 xl:gap-4 shadow-xl relative overflow-hidden">

          {/* Subtle background glow */}
          <div className="absolute top-0 right-1/4 w-64 h-64 bg-blue-500/10 rounded-full blur-[80px] pointer-events-none" />

          {/* Left: Text */}
          <div className="xl:w-1/3 flex flex-col items-center xl:items-start text-center xl:text-left z-10">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">
              Ready to Take the Next Step?
            </h2>
            <p className="text-slate-400 text-sm md:text-base leading-relaxed max-w-md">
              Book a free 30-minute consultation with our experts and map the best growth path for your business.
            </p>
          </div>

          {/* Middle: Features */}
          <div className="flex flex-col sm:flex-row items-center gap-6 md:gap-10 z-10">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full border border-blue-500/50 flex items-center justify-center shrink-0">
                <Clock className="w-5 h-5 text-blue-400" />
              </div>
              <div className="text-left">
                <div className="text-white font-bold text-sm">30-Minute</div>
                <div className="text-slate-400 text-xs">Expert Session</div>
              </div>
            </div>

            <div className="hidden sm:block w-px h-10 bg-slate-700/50"></div>

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full border border-blue-500/50 flex items-center justify-center shrink-0">
                <User className="w-5 h-5 text-blue-400" />
              </div>
              <div className="text-left">
                <div className="text-white font-bold text-sm">Personalized</div>
                <div className="text-slate-400 text-xs">Business Roadmap</div>
              </div>
            </div>

            <div className="hidden sm:block w-px h-10 bg-slate-700/50"></div>

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full border border-orange-500/50 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5 text-orange-400" />
              </div>
              <div className="text-left">
                <div className="text-white font-bold text-sm">No Commitment</div>
                <div className="text-slate-400 text-xs">Just Clarity</div>
              </div>
            </div>
          </div>

          {/* Right: CTA Button */}
          <div className="xl:w-auto flex flex-col items-center xl:items-end mt-4 xl:mt-0 z-10 shrink-0">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-xl transition-all shadow-lg hover:shadow-orange-500/25 mb-3"
            >
              Book a free consultation <ArrowRight className="w-4 h-4" />
            </Link>
            <p className="text-slate-500 text-[10px] md:text-xs">
              No commitment. No pitch. Just a clear next step.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
