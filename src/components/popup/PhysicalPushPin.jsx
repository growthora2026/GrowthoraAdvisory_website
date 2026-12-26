'use client';

import React, { useEffect, useRef } from 'react';

const easeInOutCubic = (t) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

/**
 * PhysicalPushPin
 * Renders a tactile 3D orange plastic & brushed metallic needle push-pin
 * inside the India SVG coordinate space. Animates smoothly at 60fps via RAF
 * along curved flight arcs without triggering per-frame React re-renders.
 */
export default function PhysicalPushPin({
  targetX = 140,
  targetY = 100,
  stage = 'INTRO', // 'INTRO' | 'MOVING' | 'INSERTING' | 'CARD' | 'REMOVING' | 'RESETTING' | 'FINAL'
  mapZoom = 1,
  reducedMotion = false,
  visible = true,
}) {
  const shadowRef = useRef(null);
  const bodyRef = useRef(null);
  const rippleRef = useRef(null);
  const poseRef = useRef({ x: targetX, y: targetY, lift: 24, angle: -20 });
  const rafRef = useRef(null);

  useEffect(() => {
    if (!visible) return undefined;

    const applyDomPose = (x, y, lift, angle) => {
      const counterScale = mapZoom > 1 ? 1 / (1 + (mapZoom - 1) * 0.45) : 1;
      if (bodyRef.current) {
        bodyRef.current.setAttribute(
          'transform',
          `translate(${x.toFixed(2)}, ${(y - lift).toFixed(2)}) scale(${counterScale.toFixed(3)}) rotate(${angle.toFixed(2)})`
        );
      }
      if (shadowRef.current) {
        const offsetX = 1.5 + lift * 0.45;
        const offsetY = 1.5 + lift * 0.52;
        const rx = (3.4 + lift * 0.16) * counterScale;
        const ry = (1.5 + lift * 0.07) * counterScale;
        const opacity = Math.max(0.14, 0.36 - lift * 0.007);
        shadowRef.current.setAttribute(
          'transform',
          `translate(${(x + offsetX).toFixed(2)}, ${(y + offsetY).toFixed(2)})`
        );
        shadowRef.current.setAttribute('rx', rx.toFixed(2));
        shadowRef.current.setAttribute('ry', ry.toFixed(2));
        shadowRef.current.setAttribute('opacity', opacity.toFixed(2));
      }
    };

    if (reducedMotion) {
      const isPinned = stage === 'CARD' || stage === 'INSERTING';
      const lift = isPinned ? 0 : 18;
      const angle = isPinned ? -7 : -18;
      poseRef.current = { x: targetX, y: targetY, lift, angle };
      applyDomPose(targetX, targetY, lift, angle);
      return undefined;
    }

    if (rafRef.current) cancelAnimationFrame(rafRef.current);

    const startPose = { ...poseRef.current };
    let endX = targetX;
    let endY = targetY;
    let endLift = 20;
    let endAngle = -18;
    let duration = 500;
    let isArcFlight = false;

    if (stage === 'INTRO') {
      endLift = 22;
      endAngle = -20;
      duration = 650;
    } else if (stage === 'MOVING') {
      endLift = 20;
      endAngle = -17;
      duration = 580;
      isArcFlight = true;
    } else if (stage === 'INSERTING') {
      endLift = 0;
      endAngle = -7;
      duration = 280;
    } else if (stage === 'CARD') {
      endLift = 0;
      endAngle = -7;
      duration = 120;
    } else if (stage === 'REMOVING') {
      endLift = 24;
      endAngle = -21;
      duration = 290;
    } else if (stage === 'RESETTING' || stage === 'FINAL') {
      endLift = 26;
      endAngle = -22;
      duration = 360;
    }

    const startTime = performance.now();

    const tick = (now) => {
      const rawT = Math.min((now - startTime) / duration, 1);
      const t = stage === 'INSERTING' ? easeOutCubic(rawT) : easeInOutCubic(rawT);

      let curX = startPose.x + (endX - startPose.x) * t;
      let curY = startPose.y + (endY - startPose.y) * t;
      let curLift = startPose.lift + (endLift - startPose.lift) * t;
      let curAngle = startPose.angle + (endAngle - startPose.angle) * t;

      if (isArcFlight) {
        // Gentle curved horizontal arc + parabolic hover lift during city-to-city travel
        const dist = Math.hypot(endX - startPose.x, endY - startPose.y);
        const arcHeight = Math.min(24, Math.max(10, dist * 0.22));
        curLift += Math.sin(rawT * Math.PI) * arcHeight;
        const dir = endX >= startPose.x ? 1 : -1;
        curX += Math.sin(rawT * Math.PI) * 7 * dir;
        curAngle += Math.sin(rawT * Math.PI) * -5;
      }

      poseRef.current = { x: curX, y: curY, lift: curLift, angle: curAngle };
      applyDomPose(curX, curY, curLift, curAngle);

      if (rawT < 1) {
        rafRef.current = requestAnimationFrame(tick);
      }
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [targetX, targetY, stage, mapZoom, reducedMotion, visible]);

  const showRipple = stage === 'INSERTING' || stage === 'CARD';

  return (
    <g
      className={`gpm-pushpin-layer ${visible ? 'is-visible' : 'is-hidden'}`}
      aria-hidden="true"
      style={{ pointerEvents: 'none' }}
    >
      <defs>
        <linearGradient id="gpmNeedleGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#475569" />
          <stop offset="38%" stopColor="#F8FAFC" />
          <stop offset="72%" stopColor="#CBD5E1" />
          <stop offset="100%" stopColor="#334155" />
        </linearGradient>

        <linearGradient id="gpmFlangeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFA94D" />
          <stop offset="45%" stopColor="#FF6B00" />
          <stop offset="100%" stopColor="#B93800" />
        </linearGradient>

        <linearGradient id="gpmStemGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#C84300" />
          <stop offset="28%" stopColor="#FF8524" />
          <stop offset="52%" stopColor="#FFB85C" />
          <stop offset="82%" stopColor="#FF6B00" />
          <stop offset="100%" stopColor="#9A2E00" />
        </linearGradient>

        <radialGradient id="gpmCapGrad" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#FFC078" />
          <stop offset="42%" stopColor="#FF7A18" />
          <stop offset="85%" stopColor="#E65100" />
          <stop offset="100%" stopColor="#9E2F00" />
        </radialGradient>

        <filter id="gpmPinShadowBlur" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="1.4" />
        </filter>
      </defs>

      {/* Ripple effect anchored at exact contact point when needle touches map */}
      {showRipple && (
        <g ref={rippleRef} transform={`translate(${targetX}, ${targetY})`}>
          <circle className="gpm-impact-ripple gpm-impact-ripple-1" r="6" fill="none" stroke="#FF6B00" strokeWidth="1.6" />
          <circle className="gpm-impact-ripple gpm-impact-ripple-2" r="6" fill="none" stroke="#FF9500" strokeWidth="1.1" />
          <circle cx="0" cy="0" r="2.2" fill="#101B35" opacity="0.55" />
        </g>
      )}

      {/* Grounded contact / hover shadow ellipse on map paper */}
      <ellipse
        ref={shadowRef}
        cx="0"
        cy="0"
        rx="5"
        ry="2.2"
        fill="#101B35"
        opacity="0.24"
        filter="url(#gpmPinShadowBlur)"
      />

      {/* 3D Physical Sculpted Orange Push-Pin */}
      <g ref={bodyRef} transform={`translate(${targetX}, ${targetY - 22}) rotate(-18)`}>
        {/* Brushed Metallic Steel Needle (sharp tip at 0,0) */}
        <path
          d="M -1.35,-12.5 L 0,0 L 1.35,-12.5 Z"
          fill="url(#gpmNeedleGrad)"
        />
        <path
          d="M 0,0 L 0.25,-12.5 L 1.35,-12.5 Z"
          fill="rgba(16, 27, 53, 0.24)"
        />
        <circle cx="0" cy="-0.4" r="0.6" fill="#0F172A" />

        {/* Collar Underside Bevel & Flange Base */}
        <ellipse cx="0" cy="-12.4" rx="7.2" ry="2.7" fill="#9E2F00" />
        <ellipse cx="0" cy="-13.4" rx="7.2" ry="2.6" fill="url(#gpmFlangeGrad)" />
        <ellipse
          cx="-1.5"
          cy="-13.9"
          rx="3.8"
          ry="0.9"
          fill="rgba(255, 255, 255, 0.35)"
        />

        {/* Sculpted Concave Waist / Neck */}
        <path
          d="M -5.1,-14.0 Q -3.1,-19.8 -4.3,-25.4 L 4.3,-25.4 Q 3.1,-19.8 5.1,-14.0 Z"
          fill="url(#gpmStemGrad)"
        />

        {/* Top Rounded Head Cap */}
        <ellipse cx="0" cy="-25.3" rx="8.6" ry="3.2" fill="#B53800" />
        <ellipse cx="0" cy="-27.1" rx="8.6" ry="3.5" fill="url(#gpmCapGrad)" />
        {/* Glossy Studio Rim Light */}
        <ellipse
          cx="-2.3"
          cy="-28.1"
          rx="4.4"
          ry="1.35"
          fill="rgba(255, 255, 255, 0.56)"
        />
        <ellipse
          cx="2.6"
          cy="-26.2"
          rx="2.1"
          ry="0.65"
          fill="rgba(255, 224, 178, 0.35)"
        />
      </g>
    </g>
  );
}
