"use client";

import React, { useEffect } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";

/**
 * High-polish 3D Floating Vector Elements with parallax & continuous physics
 */
export function Consultation3DVectors() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { stiffness: 60, damping: 20 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  // Parallax offsets for different depth layers
  const layer1X = useTransform(smoothX, [-500, 500], [-25, 25]);
  const layer1Y = useTransform(smoothY, [-500, 500], [-25, 25]);

  const layer2X = useTransform(smoothX, [-500, 500], [35, -35]);
  const layer2Y = useTransform(smoothY, [-500, 500], [35, -35]);

  const layer3X = useTransform(smoothX, [-500, 500], [-45, 45]);
  const layer3Y = useTransform(smoothY, [-500, 500], [-45, 45]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const centerX = window.innerWidth / 2;
      const centerY = window.innerHeight / 2;
      mouseX.set(e.clientX - centerX);
      mouseY.set(e.clientY - centerY);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden z-20 select-none"
    >
      {/* ── 1. Top-Left: 3D Glossy Orange Torus (Donut) ── */}
      <motion.div
        style={{ x: layer1X, y: layer1Y }}
        className="absolute top-28 left-[3%] sm:left-[6%] w-24 h-24 lg:w-32 lg:h-32"
      >
        <motion.div
          animate={{
            y: [-12, 14, -12],
            rotate: [0, 18, -10, 0],
            rotateZ: [0, 15, 0],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="relative w-full h-full drop-shadow-[0_20px_25px_rgba(234,88,12,0.25)]"
        >
          <svg viewBox="0 0 120 120" className="w-full h-full" fill="none">
            <defs>
              <linearGradient id="torusGrad1" x1="15%" y1="10%" x2="85%" y2="90%">
                <stop offset="0%" stopColor="#FFAA5B" />
                <stop offset="45%" stopColor="#EA580C" />
                <stop offset="100%" stopColor="#9A3412" />
              </linearGradient>
              <linearGradient id="torusShine" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.8" />
                <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0" />
              </linearGradient>
            </defs>
            {/* 3D Ring Body */}
            <path
              d="M60 12 C86.5 12 108 33.5 108 60 C108 86.5 86.5 108 60 108 C33.5 108 12 86.5 12 60 C12 33.5 33.5 12 60 12 Z"
              fill="url(#torusGrad1)"
            />
            {/* 3D Hole cutout with inner shadow */}
            <ellipse cx="60" cy="60" rx="24" ry="24" fill="#FAF5EE" />
            {/* Top Glossy Highlight Reflection */}
            <path
              d="M36 28 C43 20 54 16 64 16 C78 16 90 24 96 36 C88 28 76 22 62 22 C48 22 39 26 36 28 Z"
              fill="url(#torusShine)"
            />
            {/* Inner rim glow */}
            <ellipse cx="60" cy="56" rx="20" ry="16" fill="url(#torusGrad1)" opacity="0.3" />
          </svg>
        </motion.div>
      </motion.div>

      {/* ── 2. Top-Right: 3D Glossy Crystal Octahedron (Diamond) ── */}
      <motion.div
        style={{ x: layer2X, y: layer2Y }}
        className="absolute top-44 right-[3%] sm:right-[5%] w-20 h-20 lg:w-28 lg:h-28"
      >
        <motion.div
          animate={{
            y: [14, -14, 14],
            rotateY: [0, 180, 360],
            rotateZ: [-8, 8, -8],
          }}
          transition={{
            duration: 8.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="relative w-full h-full drop-shadow-[0_15px_30px_rgba(245,158,11,0.3)]"
        >
          <svg viewBox="0 0 100 100" className="w-full h-full" fill="none">
            <defs>
              <linearGradient id="diamondTop" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FDE68A" />
                <stop offset="60%" stopColor="#F59E0B" />
                <stop offset="100%" stopColor="#D97706" />
              </linearGradient>
              <linearGradient id="diamondLeft" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FB923C" />
                <stop offset="100%" stopColor="#EA580C" />
              </linearGradient>
              <linearGradient id="diamondRight" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FBBF24" />
                <stop offset="100%" stopColor="#B45309" />
              </linearGradient>
              <linearGradient id="diamondBottom" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#9A3412" />
                <stop offset="100%" stopColor="#431407" />
              </linearGradient>
            </defs>
            {/* Top Pyramid Facet */}
            <polygon points="50,10 85,45 50,55" fill="url(#diamondTop)" />
            <polygon points="50,10 15,45 50,55" fill="url(#diamondLeft)" opacity="0.9" />
            {/* Bottom Inverted Pyramid Facet */}
            <polygon points="50,55 85,45 50,90" fill="url(#diamondRight)" />
            <polygon points="50,55 15,45 50,90" fill="url(#diamondBottom)" />
            {/* Center Specular Glint */}
            <circle cx="50" cy="55" r="3" fill="#FFFFFF" opacity="0.9" />
          </svg>
        </motion.div>
      </motion.div>

      {/* ── 3. Mid Section (Process area): 3D Floating Isometric Cube with Growth Arrow ── */}
      <motion.div
        style={{ x: layer3X, y: layer3Y }}
        className="absolute top-[48%] left-[2%] sm:left-[4%] w-20 h-20 lg:w-28 lg:h-28"
      >
        <motion.div
          animate={{
            y: [-16, 16, -16],
            rotate: [5, -12, 5],
            scale: [0.95, 1.05, 0.95],
          }}
          transition={{
            duration: 9,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="relative w-full h-full drop-shadow-[0_20px_35px_rgba(234,88,12,0.22)]"
        >
          <svg viewBox="0 0 100 100" className="w-full h-full" fill="none">
            <defs>
              <linearGradient id="cubeTop" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FED7AA" />
                <stop offset="100%" stopColor="#FB923C" />
              </linearGradient>
              <linearGradient id="cubeLeft" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#F97316" />
                <stop offset="100%" stopColor="#C2410C" />
              </linearGradient>
              <linearGradient id="cubeRight" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#EA580C" />
                <stop offset="100%" stopColor="#7C2D12" />
              </linearGradient>
            </defs>
            {/* Top Face */}
            <polygon points="50,15 85,32 50,50 15,32" fill="url(#cubeTop)" />
            {/* Left Face */}
            <polygon points="15,32 50,50 50,85 15,68" fill="url(#cubeLeft)" />
            {/* Right Face */}
            <polygon points="50,50 85,32 85,68 50,85" fill="url(#cubeRight)" />
            {/* White Chamfer Highlights */}
            <polyline points="15,32 50,50 85,32" stroke="#FFFFFF" strokeWidth="1.5" strokeOpacity="0.6" fill="none" />
            <line x1="50" y1="50" x2="50" y2="85" stroke="#FFFFFF" strokeWidth="1.5" strokeOpacity="0.4" />
          </svg>
        </motion.div>
      </motion.div>

      {/* ── 4. Lower-Mid Right: 3D Orbiting Sphere with Floating Ring ── */}
      <motion.div
        style={{ x: layer2X, y: layer2Y }}
        className="absolute top-[62%] right-[2%] sm:right-[4%] w-20 h-20 lg:w-28 lg:h-28"
      >
        <motion.div
          animate={{
            y: [15, -15, 15],
            rotate: [-15, 15, -15],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="relative w-full h-full drop-shadow-[0_20px_30px_rgba(249,115,22,0.28)]"
        >
          <svg viewBox="0 0 100 100" className="w-full h-full" fill="none">
            <defs>
              <radialGradient id="sphereGrad" cx="35%" cy="35%" r="65%">
                <stop offset="0%" stopColor="#FFF7ED" />
                <stop offset="25%" stopColor="#FDBA74" />
                <stop offset="70%" stopColor="#EA580C" />
                <stop offset="100%" stopColor="#7C2D12" />
              </radialGradient>
              <linearGradient id="orbitGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFAA5B" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#EA580C" stopOpacity="0.3" />
              </linearGradient>
            </defs>
            {/* Back part of orbit ring */}
            <ellipse cx="50" cy="50" rx="42" ry="14" stroke="url(#orbitGrad)" strokeWidth="4" transform="rotate(-25 50 50)" strokeDasharray="60 30" opacity="0.4" />
            {/* Main 3D Sphere */}
            <circle cx="50" cy="50" r="28" fill="url(#sphereGrad)" />
            {/* Front part of orbit ring */}
            <ellipse cx="50" cy="50" rx="42" ry="14" stroke="url(#orbitGrad)" strokeWidth="4" transform="rotate(-25 50 50)" strokeDasharray="30 60" />
            {/* Specular Glint */}
            <circle cx="42" cy="40" r="4" fill="#FFFFFF" opacity="0.85" />
          </svg>
        </motion.div>
      </motion.div>

      {/* ── 5. Bottom Left: 3D Floating Golden Star / Shield Badge ── */}
      <motion.div
        style={{ x: layer1X, y: layer1Y }}
        className="absolute bottom-28 left-[4%] sm:left-[7%] w-16 h-16 lg:w-24 lg:h-24"
      >
        <motion.div
          animate={{
            y: [-10, 10, -10],
            rotateZ: [0, 360],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
          className="relative w-full h-full drop-shadow-[0_15px_25px_rgba(234,88,12,0.3)]"
        >
          <svg viewBox="0 0 80 80" className="w-full h-full" fill="none">
            <defs>
              <linearGradient id="starGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFFBEB" />
                <stop offset="30%" stopColor="#FBBF24" />
                <stop offset="70%" stopColor="#F59E0B" />
                <stop offset="100%" stopColor="#D97706" />
              </linearGradient>
            </defs>
            {/* 4-Point 3D Sparkle Star */}
            <path
              d="M40 5 Q40 40 75 40 Q40 40 40 75 Q40 40 5 40 Q40 40 40 5 Z"
              fill="url(#starGrad)"
            />
            <circle cx="40" cy="40" r="5" fill="#FFFFFF" />
          </svg>
        </motion.div>
      </motion.div>

      {/* ── 6. Bottom Right: 3D Floating Pill / Capsule Vector ── */}
      <motion.div
        style={{ x: layer3X, y: layer3Y }}
        className="absolute bottom-16 right-[5%] sm:right-[8%] w-16 h-16 lg:w-22 lg:h-22"
      >
        <motion.div
          animate={{
            y: [12, -12, 12],
            rotate: [15, -20, 15],
            scale: [1, 1.08, 1],
          }}
          transition={{
            duration: 7.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="relative w-full h-full drop-shadow-[0_15px_25px_rgba(249,115,22,0.25)]"
        >
          <svg viewBox="0 0 80 80" className="w-full h-full" fill="none">
            <defs>
              <linearGradient id="capsuleGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FED7AA" />
                <stop offset="50%" stopColor="#EA580C" />
                <stop offset="100%" stopColor="#9A3412" />
              </linearGradient>
            </defs>
            {/* 3D Capsule */}
            <rect x="22" y="10" width="36" height="60" rx="18" fill="url(#capsuleGrad)" transform="rotate(35 40 40)" />
            {/* Specular Highlight Line */}
            <line x1="28" y1="20" x2="28" y2="45" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" opacity="0.75" transform="rotate(35 40 40)" />
          </svg>
        </motion.div>
      </motion.div>
    </div>
  );
}
