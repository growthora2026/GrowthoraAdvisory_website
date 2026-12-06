'use client';

import React from 'react';
import { Sparkles } from 'lucide-react';
import { BurningDiya } from './BurningDiya';
import { isDiwaliActive } from '@/lib/diwali';

interface DiwaliSectionAccentProps {
  badge?: string;
  className?: string;
  variant?: 'pill' | 'banner' | 'diyas';
}

/**
 * DiwaliSectionAccent: Adds tasteful festive Diwali motifs to sections.
 * Automatically disappears after 11th Nov 2026.
 */
export function DiwaliSectionAccent({
  badge = 'दीपावली की हार्दिक शुभकामनाएँ',
  className = '',
  variant = 'pill',
}: DiwaliSectionAccentProps) {
  if (!isDiwaliActive()) return null;

  if (variant === 'diyas') {
    return (
      <div className={`flex items-center justify-center gap-3 select-none ${className}`}>
        <BurningDiya size="sm" />
        <span className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-amber-600 flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-amber-500 animate-pulse" />
          <span>{badge}</span>
          <Sparkles className="w-3.5 h-3.5 text-amber-500 animate-pulse" />
        </span>
        <BurningDiya size="sm" />
      </div>
    );
  }

  if (variant === 'banner') {
    return (
      <div
        className={`w-full rounded-2xl bg-gradient-to-r from-[#4A0B13] via-[#7F1D1D] to-[#4A0B13] p-3 sm:p-4 text-amber-100 border border-amber-500/40 shadow-sm flex items-center justify-between gap-3 select-none ${className}`}
      >
        <div className="flex items-center gap-2">
          <BurningDiya size="sm" />
          <div className="flex flex-col text-left">
            <span className="text-[11px] sm:text-xs font-black text-amber-300 uppercase tracking-wider">
              {badge}
            </span>
            <span className="text-[11px] sm:text-xs text-amber-100/90 font-medium">
              Festival of Lights • Empowering Indian Entrepreneurs to Scale Limitlessly
            </span>
          </div>
        </div>
        <BurningDiya size="sm" className="hidden sm:inline-flex" />
      </div>
    );
  }

  // Default: Festive Pill
  return (
    <div
      className={`inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-gradient-to-r from-amber-50 via-orange-50 to-amber-50 border border-amber-300/80 text-amber-900 text-xs font-bold shadow-xs select-none ${className}`}
    >
      <BurningDiya size="sm" />
      <span>{badge}</span>
      <Sparkles className="w-3 h-3 text-amber-500 animate-pulse" />
    </div>
  );
}

export default DiwaliSectionAccent;

