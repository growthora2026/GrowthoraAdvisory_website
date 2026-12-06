'use client';

import React from 'react';
import { isDiwaliActive } from '@/lib/diwali';

interface BurningDiyaProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  glow?: boolean;
}

export function BurningDiya({ size = 'md', className = '', glow = true }: BurningDiyaProps) {
  if (!isDiwaliActive()) return null;
  // Size dimensions in px
  const dimensions = {
    sm: { w: 32, h: 28 },
    md: { w: 42, h: 36 },
    lg: { w: 56, h: 48 },
    xl: { w: 72, h: 62 },
  }[size];

  const uniqueId = React.useId().replace(/:/g, '');

  return (
    <div
      className={`inline-flex items-center justify-center shrink-0 select-none relative ${className}`}
      style={{ width: dimensions.w, height: dimensions.h }}
      aria-label="जलते हुए दीपक (Diwali Diya)"
      role="img"
    >
      <svg
        viewBox="0 0 100 85"
        width={dimensions.w}
        height={dimensions.h}
        className="overflow-visible"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Diya Clay Bowl Gradient */}
          <linearGradient id={`diyaBase-${uniqueId}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#D97706" />
            <stop offset="45%" stopColor="#B45309" />
            <stop offset="85%" stopColor="#78350F" />
            <stop offset="100%" stopColor="#451A03" />
          </linearGradient>

          {/* Diya Golden Rim Gradient */}
          <linearGradient id={`diyaRim-${uniqueId}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#F59E0B" />
            <stop offset="30%" stopColor="#FEF08A" />
            <stop offset="50%" stopColor="#FDE047" />
            <stop offset="70%" stopColor="#FEF08A" />
            <stop offset="100%" stopColor="#D97706" />
          </linearGradient>

          {/* Outer Flame Gradient */}
          <linearGradient id={`flameOuter-${uniqueId}`} x1="50%" y1="100%" x2="50%" y2="0%">
            <stop offset="0%" stopColor="#DC2626" />
            <stop offset="35%" stopColor="#EA580C" />
            <stop offset="70%" stopColor="#F59E0B" />
            <stop offset="95%" stopColor="#FDE047" />
          </linearGradient>

          {/* Inner Flame Core Gradient */}
          <linearGradient id={`flameCore-${uniqueId}`} x1="50%" y1="100%" x2="50%" y2="0%">
            <stop offset="0%" stopColor="#F59E0B" />
            <stop offset="50%" stopColor="#FEF08A" />
            <stop offset="100%" stopColor="#FFFFFF" />
          </linearGradient>

          {/* Radial Ambient Glow */}
          <radialGradient id={`auraGlow-${uniqueId}`} cx="50%" cy="40%" r="50%">
            <stop offset="0%" stopColor="#FDE047" stopOpacity="0.8" />
            <stop offset="40%" stopColor="#F59E0B" stopOpacity="0.45" />
            <stop offset="70%" stopColor="#EA580C" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#DC2626" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Ambient Halo Aura */}
        {glow && (
          <circle
            cx="50"
            cy="32"
            r="38"
            fill={`url(#auraGlow-${uniqueId})`}
            className="diwali-diya-aura pointer-events-none"
          />
        )}

        {/* ── BURNING FLAME (जलती हुई लौ) ── */}
        <g className="diwali-flame-animated">
          {/* Flame Outermost Aura */}
          <path
            d="M50 4 C40 18 35 28 35 38 C35 47 41.5 53 50 53 C58.5 53 65 47 65 38 C65 28 60 18 50 4 Z"
            fill={`url(#flameOuter-${uniqueId})`}
          />

          {/* Flame Middle Warm Layer */}
          <path
            d="M50 12 C43 22 39 30 39 39 C39 46 44 50 50 50 C56 50 61 46 61 39 C61 30 57 22 50 12 Z"
            fill={`url(#flameCore-${uniqueId})`}
            opacity="0.9"
            className="diwali-flame-core"
          />

          {/* Flame White-Hot Center Core */}
          <path
            d="M50 22 C46 29 44 34 44 41 C44 45 47 48 50 48 C53 48 56 45 56 41 C56 34 54 29 50 22 Z"
            fill="#FFFFFF"
            opacity="0.88"
          />
        </g>

        {/* Wick (बाती) */}
        <path
          d="M50 46 Q49 52 48 54"
          stroke="#451A03"
          strokeWidth="2.5"
          strokeLinecap="round"
        />

        {/* ── DIYA CLAY BOWL (दीपक का पात्र) ── */}
        <g>
          {/* Main Earthen Body */}
          <path
            d="M12 55 C16 74 34 82 50 82 C66 82 84 74 88 55 C74 61 26 61 12 55 Z"
            fill={`url(#diyaBase-${uniqueId})`}
            filter="drop-shadow(0 4px 6px rgba(0,0,0,0.25))"
          />

          {/* Diya Base Foot / Pedestal */}
          <ellipse
            cx="50"
            cy="80.5"
            rx="16"
            ry="3.5"
            fill="#5C2406"
            opacity="0.9"
          />

          {/* Top Golden Rim Lip */}
          <ellipse
            cx="50"
            cy="55"
            rx="38"
            ry="6.5"
            fill={`url(#diyaRim-${uniqueId})`}
            stroke="#9A3412"
            strokeWidth="0.8"
          />

          {/* Oil Reservoir Inside */}
          <ellipse
            cx="50"
            cy="55.5"
            rx="33"
            ry="4.5"
            fill="#78350F"
            opacity="0.75"
          />

          {/* Golden Decorative Dots on the Rim */}
          <circle cx="28" cy="56" r="1.2" fill="#FEF08A" />
          <circle cx="36" cy="57" r="1.3" fill="#FEF08A" />
          <circle cx="45" cy="57.5" r="1.3" fill="#FEF08A" />
          <circle cx="55" cy="57.5" r="1.3" fill="#FEF08A" />
          <circle cx="64" cy="57" r="1.3" fill="#FEF08A" />
          <circle cx="72" cy="56" r="1.2" fill="#FEF08A" />

          {/* Front Highlight Curve */}
          <path
            d="M24 62 C34 71 66 71 76 62"
            stroke="#F59E0B"
            strokeWidth="1.2"
            strokeLinecap="round"
            opacity="0.5"
          />
        </g>
      </svg>
    </div>
  );
}

export default BurningDiya;
