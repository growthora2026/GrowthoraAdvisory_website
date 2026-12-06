'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { X, Sparkles, ArrowRight, HeartHandshake } from 'lucide-react';
import { BurningDiya } from './BurningDiya';
import { isDiwaliActive } from '@/lib/diwali';

export function DiwaliHomeGreeting() {
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (!isDiwaliActive()) return;

    // Open by default on load
    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 300);

    return () => clearTimeout(timer);
  }, []);

  const handleClose = () => {
    setIsOpen(false);
  };

  if (!mounted || !isDiwaliActive()) return null;

  return (
    <>
      {/* ── FLOATING FESTIVE BADGE (Bottom-Left) ── */}
      <div className="fixed bottom-4 left-3 sm:bottom-6 sm:left-6 z-[990]">
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="group flex items-center gap-1.5 sm:gap-2.5 px-2.5 py-1.5 sm:px-4 sm:py-2 rounded-full bg-gradient-to-r from-[#4A0B13] via-[#7F1D1D] to-[#4A0B13] text-amber-200 border border-amber-400/50 sm:border-2 sm:border-amber-400/60 shadow-[0_4px_16px_rgba(180,83,9,0.35)] sm:shadow-[0_8px_25px_rgba(180,83,9,0.35)] hover:shadow-[0_10px_30px_rgba(245,158,11,0.5)] transition-all hover:scale-105 active:scale-95 cursor-pointer"
          aria-label="View Diwali Greeting Card"
        >
          <BurningDiya size="sm" />
          
          {/* Mobile Compact Label */}
          <span className="sm:hidden text-[10.5px] font-bold text-amber-200 pr-0.5">
            दीपावली ✨
          </span>

          {/* Desktop Full Label */}
          <div className="hidden sm:flex flex-col text-left leading-none">
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-300">
              Happy Diwali ✨
            </span>
            <span className="text-[11px] font-black text-white leading-snug pt-0.5">
              दीपावली की हार्दिक शुभकामनाएँ
            </span>
          </div>
        </button>
      </div>

      {/* ── DIWALI CELEBRATION MODAL ── */}
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="diwali-greeting-title"
          className="fixed inset-0 z-[9999] flex items-center justify-center p-3 sm:p-6 bg-slate-950/80 backdrop-blur-md animate-fade-in"
          onClick={handleClose}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[460px] max-h-[92vh] overflow-y-auto rounded-2xl sm:rounded-3xl bg-gradient-to-b from-[#1C0A22] via-[#2A0E35] to-[#14061A] text-white border sm:border-2 border-amber-500/50 p-4 sm:p-7 shadow-[0_20px_50px_rgba(0,0,0,0.6),_0_0_40px_rgba(245,158,11,0.2)]"
          >
            {/* Background Ornate Glow Circles */}
            <div className="absolute top-0 right-0 w-44 sm:w-64 h-44 sm:h-64 bg-amber-500/15 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-44 sm:w-64 h-44 sm:h-64 bg-rose-600/15 rounded-full blur-3xl pointer-events-none" />

            {/* Close Button */}
            <button
              type="button"
              onClick={handleClose}
              className="absolute top-2.5 right-2.5 sm:top-4 sm:right-4 z-20 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/10 hover:bg-white/20 text-amber-200 hover:text-white flex items-center justify-center transition-all cursor-pointer"
              aria-label="Close Diwali Greeting"
            >
              <X className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </button>

            {/* Top Festive Ribbon Badge */}
            <div className="text-center mb-2 sm:mb-4">
              <div className="inline-flex items-center gap-1 sm:gap-1.5 px-2.5 py-0.5 sm:px-3.5 sm:py-1 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300 text-[10px] sm:text-xs font-extrabold uppercase tracking-widest mb-1.5 sm:mb-2">
                <Sparkles className="w-3 h-3 text-amber-300 animate-pulse" />
                <span>दीपावली महापर्व २०26</span>
                <Sparkles className="w-3 h-3 text-amber-300 animate-pulse" />
              </div>

              {/* Decorative Diyas Row */}
              <div className="flex items-center justify-center gap-2 sm:gap-4 my-1 sm:my-2">
                <div className="sm:hidden">
                  <BurningDiya size="sm" />
                </div>
                <div className="hidden sm:block">
                  <BurningDiya size="md" />
                </div>

                <div className="text-center px-1">
                  <h3
                    id="diwali-greeting-title"
                    className="font-sans text-xl sm:text-2xl md:text-3xl font-black text-amber-300 tracking-normal drop-shadow-[0_2px_14px_rgba(251,191,36,0.45)]"
                  >
                    <span className="block pt-1 pb-0.5 leading-tight sm:leading-snug">दीपावली की</span>
                    <span className="block pt-0.5 pb-0.5 leading-tight sm:leading-snug">हार्दिक शुभकामनाएँ</span>
                  </h3>
                  <div className="text-[10px] sm:text-xs font-bold tracking-wider text-amber-200/90 uppercase mt-0.5 sm:mt-1">
                    Happy Diwali to All Our Clients &amp; Partners
                  </div>
                </div>

                <div className="sm:hidden">
                  <BurningDiya size="sm" />
                </div>
                <div className="hidden sm:block">
                  <BurningDiya size="md" />
                </div>
              </div>
            </div>

            {/* Heartfelt Greeting to Customers & MSMEs */}
            <div className="text-center mb-3 sm:mb-4 space-y-1 sm:space-y-2">
              <h4 className="text-xs sm:text-base font-bold text-white leading-snug">
                To Every Entrepreneur, MSME Founder &amp; Partner Scaling with Us
              </h4>
              <p className="text-slate-300 text-[11px] sm:text-xs md:text-sm leading-relaxed font-normal">
                On this sacred festival of lights, team <strong className="text-amber-300">Growthora</strong> extends heartfelt greetings to you and your family. May Maa Lakshmi and Lord Ganesha bless your enterprise with boundless prosperity, financial abundance, and unstoppable milestone growth!
              </p>
            </div>

            {/* Festive Highlights Box */}
            <div className="p-2.5 sm:p-3.5 rounded-xl sm:rounded-2xl bg-white/5 border border-amber-400/25 mb-3 sm:mb-5 backdrop-blur-xs">
              <div className="text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider text-amber-400 mb-1.5 flex items-center justify-center gap-1.5">
                <HeartHandshake className="w-3 h-3 text-amber-400" />
                <span>Our Festive Commitment to Your Growth</span>
              </div>
              <ul className="text-[11px] sm:text-xs text-slate-200 space-y-1 text-left max-w-sm mx-auto">
                <li className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" />
                  <span>Complimentary Eligibility Check for MSME &amp; Startup Grants</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" />
                  <span>Dedicated End-to-End Execution for Loans &amp; Subsidies</span>
                </li>
              </ul>
            </div>

            {/* Action Button - Full Width */}
            <div>
              <Link
                href="/govtschemes"
                onClick={handleClose}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 sm:px-6 sm:py-3.5 rounded-full bg-gradient-to-r from-amber-400 via-amber-500 to-orange-500 hover:from-amber-300 hover:to-orange-400 text-slate-950 text-xs sm:text-sm font-black uppercase tracking-wider shadow-lg shadow-amber-500/25 transition-all hover:scale-[1.01] active:scale-[0.98] text-center"
              >
                <span>Explore Govt Schemes For Your Business</span>
                <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default DiwaliHomeGreeting;
