'use client';

import React from 'react';
import { isDiwaliActive } from '@/lib/diwali';
import '@/styles/diwali.css';

/**
 * LightingLadi: Authentic Diwali festive hanging light garland across the header.
 * Each bulb has a soft socket, glowing capsule, and animated festive twinkle glow.
 * Fully visible without vertical clipping.
 */
export function LightingLadi({ position = 'bottom' }: { position?: 'top' | 'bottom' }) {
  if (!isDiwaliActive()) return null;

  // Array of 24 bulbs with festive Diwali palette and staggered animation classes
  const bulbs = [
    { color: '#FACC15', glowClass: 'diwali-bulb-glow-1', drop: 8 },
    { color: '#FB923C', glowClass: 'diwali-bulb-glow-2', drop: 12 },
    { color: '#F43F5E', glowClass: 'diwali-bulb-glow-3', drop: 9 },
    { color: '#10B981', glowClass: 'diwali-bulb-glow-4', drop: 13 },
    { color: '#FBBF24', glowClass: 'diwali-bulb-glow-5', drop: 8 },
    { color: '#E11D48', glowClass: 'diwali-bulb-glow-2', drop: 11 },
    { color: '#34D399', glowClass: 'diwali-bulb-glow-1', drop: 10 },
    { color: '#F59E0B', glowClass: 'diwali-bulb-glow-3', drop: 13 },
    { color: '#F43F5E', glowClass: 'diwali-bulb-glow-4', drop: 8 },
    { color: '#FACC15', glowClass: 'diwali-bulb-glow-5', drop: 12 },
    { color: '#10B981', glowClass: 'diwali-bulb-glow-1', drop: 9 },
    { color: '#FB923C', glowClass: 'diwali-bulb-glow-2', drop: 13 },
    { color: '#FBBF24', glowClass: 'diwali-bulb-glow-3', drop: 8 },
    { color: '#F43F5E', glowClass: 'diwali-bulb-glow-4', drop: 12 },
    { color: '#34D399', glowClass: 'diwali-bulb-glow-5', drop: 10 },
    { color: '#F59E0B', glowClass: 'diwali-bulb-glow-1', drop: 13 },
    { color: '#E11D48', glowClass: 'diwali-bulb-glow-2', drop: 8 },
    { color: '#FACC15', glowClass: 'diwali-bulb-glow-3', drop: 11 },
    { color: '#10B981', glowClass: 'diwali-bulb-glow-4', drop: 10 },
    { color: '#FB923C', glowClass: 'diwali-bulb-glow-5', drop: 13 },
    { color: '#F43F5E', glowClass: 'diwali-bulb-glow-1', drop: 8 },
    { color: '#FBBF24', glowClass: 'diwali-bulb-glow-2', drop: 12 },
    { color: '#34D399', glowClass: 'diwali-bulb-glow-3', drop: 9 },
    { color: '#F59E0B', glowClass: 'diwali-bulb-glow-4', drop: 11 },
  ];

  return (
    <div
      className={`absolute left-0 right-0 w-full overflow-visible pointer-events-none select-none z-[60] ${
        position === 'bottom' ? 'top-full -mt-0.5' : '-top-1'
      }`}
      style={{ height: '36px' }}
      aria-hidden="true"
    >
      {/* Decorative Hanging Wire */}
      <svg
        className="w-full h-[14px] absolute top-0 left-0 right-0 overflow-visible"
        preserveAspectRatio="none"
        viewBox="0 0 1200 14"
        fill="none"
      >
        <path
          d="M0,1 Q25,8 50,1 Q75,8 100,1 Q125,8 150,1 Q175,8 200,1 Q225,8 250,1 Q275,8 300,1 Q325,8 350,1 Q375,8 400,1 Q425,8 450,1 Q475,8 500,1 Q525,8 550,1 Q575,8 600,1 Q625,8 650,1 Q675,8 700,1 Q725,8 750,1 Q775,8 800,1 Q825,8 850,1 Q875,8 900,1 Q925,8 950,1 Q975,8 1000,1 Q1025,8 1050,1 Q1075,8 1100,1 Q1125,8 1150,1 Q1175,8 1200,1"
          stroke="rgba(148, 163, 184, 0.65)"
          strokeWidth="1.2"
          fill="none"
        />
      </svg>

      {/* Repeating String of Glowing Fairy Bulbs */}
      <div className="flex justify-between items-start w-full px-2 sm:px-4 md:px-6 relative h-full overflow-visible">
        {bulbs.map((bulb, index) => (
          <div
            key={index}
            className={`flex flex-col items-center overflow-visible shrink-0 ${
              index > 11 ? 'hidden md:flex' : ''
            } ${index > 17 ? 'hidden lg:flex' : ''}`}
            style={{
              marginTop: '0px',
            }}
          >
            {/* Drop wire */}
            <span
              className="w-[1px] bg-slate-400/80 block shrink-0"
              style={{ height: `${bulb.drop}px` }}
            />

            {/* Socket */}
            <span className="w-1.5 h-1.5 bg-[#3B1A06] border border-amber-950 rounded-[1px] block shrink-0" />

            {/* Fully visible Glowing Teardrop Bulb */}
            <span
              className={`w-3 h-4 rounded-full block shrink-0 ${bulb.glowClass}`}
              style={{
                backgroundColor: bulb.color,
                color: bulb.color,
                boxShadow: `0 0 8px ${bulb.color}, 0 0 16px ${bulb.color}`,
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default LightingLadi;
