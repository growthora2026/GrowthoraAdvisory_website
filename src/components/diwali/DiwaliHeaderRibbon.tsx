'use client';

import React from 'react';
import Link from 'next/link';
import { Sparkles } from 'lucide-react';
import { BurningDiya } from './BurningDiya';
import { isDiwaliActive } from '@/lib/diwali';

export function DiwaliHeaderRibbon() {
  if (!isDiwaliActive()) return null;

  return (
    <aside
      aria-label="Diwali Festive Greeting Banner"
      className="relative z-[50] overflow-hidden bg-gradient-to-r from-[#380710] via-[#7F1D1D] to-[#380710] text-amber-100 border-b border-amber-500/30 select-none"
    >
      {/* Decorative Golden Pattern Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-amber-400/15 via-transparent to-transparent pointer-events-none" />

      <div className="mx-auto flex h-[36px] sm:h-[40px] max-w-[1400px] items-center justify-between px-2 sm:px-4 md:px-6 text-xs relative py-1">
        {/* Left Diya */}
        <div className="flex items-center gap-1.5 shrink-0">
          <BurningDiya size="sm" />
          <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-extrabold uppercase tracking-wider text-amber-300 leading-normal pt-0.5">
            <Sparkles className="w-3 h-3 text-amber-300 animate-pulse" />
            <span>दीपावली महापर्व</span>
          </span>
        </div>

        {/* Center Festive Greeting */}
        <div className="flex items-center gap-2 text-center mx-auto truncate px-1">
          <span className="font-extrabold text-amber-200 tracking-wide text-[11px] sm:text-xs leading-normal pt-0.5">
            ✨ <strong className="text-white">दीपावली की हार्दिक शुभकामनाएँ</strong> | Happy Diwali!
          </span>
          <span className="hidden md:inline text-amber-100/90 text-[11px] sm:text-xs font-medium leading-normal pt-0.5">
            May this festival of lights illuminate your enterprise with limitless growth &amp; success!
          </span>
        </div>

        {/* Right Diya + Festive Action Link */}
        <div className="flex items-center gap-2 shrink-0">
          <Link
            href="/book-a-consultation"
            className="hidden sm:inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 text-[10px] font-black uppercase tracking-wider shadow-sm transition-all hover:scale-105 active:scale-95"
          >
            <span>Festive Offer</span>
            <span>✨</span>
          </Link>
          <BurningDiya size="sm" />
        </div>
      </div>
    </aside>
  );
}

export default DiwaliHeaderRibbon;
