'use client';

import React from 'react';
import {
  INDIA_MAP_VIEWBOX,
  INDIA_STATES_DATA,
  POPUP_CITIES,
  POPUP_CENTRAL_HUB,
} from '../../data/popupCitiesData';
import PhysicalPushPin from './PhysicalPushPin';

const PEACH_SHADES = ['#FFE8D2', '#FFE2C6', '#FFE5CB', '#FFDFC0'];

const LABEL_PILL_WIDTHS = {
  Jaipur: 38,
  Lucknow: 46,
  Ahmedabad: 56,
  Pune: 33,
  Bengaluru: 50,
  Chennai: 44,
};

// Orbiting golden micro-particles around Central Growthora Hub (Step 2)
const HUB_ORBIT_SPARKS = [
  { angle: -35, r: 22, delay: '0s', size: 1.7 },
  { angle: 28, r: 26, delay: '0.35s', size: 1.4 },
  { angle: 95, r: 21, delay: '0.7s', size: 1.6 },
  { angle: 162, r: 25, delay: '0.2s', size: 1.3 },
  { angle: 220, r: 23, delay: '0.55s', size: 1.8 },
  { angle: 295, r: 24, delay: '0.9s', size: 1.5 },
];

// Subtle floating golden dust motes in atmospheric space
const DUST_PARTICLES = [
  { cx: 52, cy: 74, r: 1.4, delay: '0s' },
  { cx: 282, cy: 64, r: 1.6, delay: '0.7s' },
  { cx: 42, cy: 205, r: 1.2, delay: '1.3s' },
  { cx: 296, cy: 218, r: 1.5, delay: '0.4s' },
  { cx: 215, cy: 292, r: 1.3, delay: '1.6s' },
  { cx: 74, cy: 298, r: 1.5, delay: '0.9s' },
  { cx: 196, cy: 48, r: 1.2, delay: '1.9s' },
  { cx: 312, cy: 148, r: 1.4, delay: '1.1s' },
];

/**
 * InteractiveIndiaSvgMap
 * Floating 3D extruded India SVG map supporting:
 * - Step 1: Clean 3D map reveal (no hub/lines)
 * - Step 2: Central Growthora hub activation with golden radar waves & particles
 * - Step 3: Individual city energy transfer + 3D physical push-pin + state glow
 * - Step 4 & Step 6: Complete 6-city network with animated golden particles & 3D pins
 */
export default function InteractiveIndiaSvgMap({
  activeCity,
  stage,
  visitedCityIds,
  pinTarget,
  reducedMotion,
  isMobile = false,
  isFinalFading = false,
  onSelectCity,
}) {
  const { width, height } = INDIA_MAP_VIEWBOX;

  const isCityFocusStage =
    stage === 'MOVING' ||
    stage === 'INSERTING' ||
    stage === 'CARD' ||
    stage === 'REMOVING' ||
    stage === 'RESETTING';

  const isZoomed =
    !reducedMotion &&
    Boolean(activeCity) &&
    (stage === 'INSERTING' || stage === 'CARD');

  const zoom = isZoomed ? (isMobile ? 1.32 : 1.38) : 1;

  let panX = 0;
  let panY = 0;

  if (isZoomed && activeCity) {
    const targetScreenX = isMobile ? 175 : activeCity.labelSide === 'right' ? 92 : 112;
    const targetScreenY = activeCity.svgY > 235 ? 186 : 174;
    panX = targetScreenX - activeCity.svgX * zoom;
    panY = targetScreenY - activeCity.svgY * zoom;
  }

  const showCentralHub = stage !== 'INTRO' || reducedMotion;
  const showHubRadarWaves = stage === 'HUB_ACTIVATION' && !reducedMotion;
  const isFinalNetwork = stage === 'NETWORK' || stage === 'FINAL_BRAND' || reducedMotion;
  const showActiveCityPulse = stage === 'MOVING' && Boolean(activeCity) && !reducedMotion;

  const activeStateKey =
    activeCity && (stage === 'INSERTING' || stage === 'CARD' || stage === 'REMOVING')
      ? activeCity.stateKey
      : null;

  const pinVisible = isCityFocusStage && !reducedMotion;
  const visibleDust = reducedMotion
    ? []
    : isMobile
      ? DUST_PARTICLES.slice(0, 3)
      : DUST_PARTICLES;

  return (
    <div
      className={`gpm-svg-map-shell ${stage === 'INTRO' ? 'is-intro' : ''} ${
        !isZoomed && !reducedMotion ? 'is-floating' : ''
      }`}
    >
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="gpm-india-svg"
        preserveAspectRatio="xMidYMid meet"
        role="img"
        aria-label="Interactive Growthora India map highlighting 6 cities"
      >
        <defs>
          {/* Warm gradient for currently highlighted state */}
          <linearGradient id="gpmActiveStateGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFB057" />
            <stop offset="55%" stopColor="#FF7E1D" />
            <stop offset="100%" stopColor="#FF6B00" />
          </linearGradient>

          {/* Subtle golden ambient floor glow under floating 3D India */}
          <radialGradient id="gpmAmbientBacklight" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFD28A" stopOpacity="0.48" />
            <stop offset="55%" stopColor="#FF9500" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#FFFAF3" stopOpacity="0" />
          </radialGradient>

          {/* Subtle extruded base drop-shadow for floating 3D map elevation */}
          <filter id="gpmMapDepthShadow" x="-16%" y="-16%" width="132%" height="136%">
            <feDropShadow dx="0" dy="8" stdDeviation="5.5" floodColor="#101B35" floodOpacity="0.13" />
          </filter>

          {/* Soft glow for active state */}
          <filter id="gpmStateGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="2" stdDeviation="3.5" floodColor="#FF6B00" floodOpacity="0.34" />
          </filter>

          {/* Fading Golden Energy Beam Gradient */}
          <linearGradient id="gpmEnergyTrailGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFD28A" stopOpacity="0.18" />
            <stop offset="52%" stopColor="#FF9500" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.96" />
          </linearGradient>

          <filter id="gpmBeamGlow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="2.0" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="gpmParticleGlow" x="-150%" y="-150%" width="400%" height="400%">
            <feGaussianBlur stdDeviation="1.5" result="pBlur" />
            <feMerge>
              <feMergeNode in="pBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Central Hub Soft Golden Radial Glow */}
          <radialGradient id="gpmHubAuraGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFD28A" stopOpacity="0.9" />
            <stop offset="55%" stopColor="#FF9500" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#FFD28A" stopOpacity="0" />
          </radialGradient>

          <filter id="gpmHubShadow" x="-50%" y="-50%" width="200%" height="200%">
            <feDropShadow dx="0" dy="2.5" stdDeviation="3.2" floodColor="#FF6B00" floodOpacity="0.25" />
          </filter>

          {/* Clipped Growthora Emblem inside circular central hub */}
          <clipPath id="gpmHubLogoClip">
            <circle cx={POPUP_CENTRAL_HUB.svgX} cy={POPUP_CENTRAL_HUB.svgY} r="13.6" />
          </clipPath>

          {/* Premium 3D Teardrop Location Pin Gradients & Shadow */}
          <linearGradient id="gpmTeardropGrad" x1="20%" y1="0%" x2="80%" y2="100%">
            <stop offset="0%" stopColor="#FFB057" />
            <stop offset="45%" stopColor="#FF7A18" />
            <stop offset="100%" stopColor="#E65100" />
          </linearGradient>

          <filter id="gpmPinDropShadow" x="-60%" y="-60%" width="220%" height="220%">
            <feDropShadow dx="0" dy="1.8" stdDeviation="1.5" floodColor="#101B35" floodOpacity="0.24" />
          </filter>

          <filter id="gpmPillShadow" x="-30%" y="-50%" width="160%" height="200%">
            <feDropShadow dx="0" dy="1.4" stdDeviation="1.6" floodColor="#101B35" floodOpacity="0.14" />
          </filter>
        </defs>

        {/* Warm Ambient Backlight & Floating Golden Dust Motes */}
        <ellipse
          cx="158"
          cy="182"
          rx="132"
          ry="136"
          fill="url(#gpmAmbientBacklight)"
          aria-hidden="true"
        />
        {visibleDust.map((mote, i) => (
          <circle
            key={`dust-${i}`}
            cx={mote.cx}
            cy={mote.cy}
            r={mote.r}
            fill="#FFD28A"
            className="gpm-dust-mote"
            style={{ animationDelay: mote.delay }}
            aria-hidden="true"
          />
        ))}

        {/* Camera Zoom & Pan Layer */}
        <g
          className="gpm-map-camera"
          style={{
            transform: `translate(${panX.toFixed(1)}px, ${panY.toFixed(1)}px) scale(${zoom})`,
            transformOrigin: '0px 0px',
            transition: reducedMotion
              ? 'none'
              : 'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          {/* Floating Ground Shadow Underneath India */}
          <ellipse
            cx="154"
            cy="314"
            rx="84"
            ry="10"
            fill="rgba(16, 27, 53, 0.08)"
            className="gpm-map-ground-shadow"
            aria-hidden="true"
          />

          {/* 2-Layer Tactile 3D Side Extrusion Edge along Map Perimeter */}
          <g transform="translate(0, 4.4)" filter={isMobile ? undefined : 'url(#gpmMapDepthShadow)'} aria-hidden="true">
            {INDIA_STATES_DATA.map((st) => (
              <path
                key={`extrude-deep-${st.id}`}
                d={st.d}
                fill="#D98B4E"
                stroke="#D98B4E"
                strokeWidth="0.7"
              />
            ))}
          </g>
          <g transform="translate(0, 2.2)" aria-hidden="true">
            {INDIA_STATES_DATA.map((st) => (
              <path
                key={`extrude-mid-${st.id}`}
                d={st.d}
                fill="#F0B584"
                stroke="#F0B584"
                strokeWidth="0.6"
              />
            ))}
          </g>

          {/* Official State Boundaries Layer */}
          <g className="gpm-states-layer">
            {INDIA_STATES_DATA.map((st, idx) => {
              const isHighlighted = activeStateKey === st.id;
              return (
                <path
                  key={st.id}
                  d={st.d}
                  fill={isHighlighted ? 'url(#gpmActiveStateGrad)' : PEACH_SHADES[idx % PEACH_SHADES.length]}
                  stroke="#FFFFFF"
                  strokeWidth={isHighlighted ? 1.25 : 0.78}
                  strokeLinejoin="round"
                  filter={isHighlighted ? 'url(#gpmStateGlow)' : undefined}
                  className={`gpm-state-path ${isHighlighted ? 'is-highlighted' : ''}`}
                />
              );
            })}
          </g>

          {/* Step 3 Energy Transfer: Brief Glowing Trail + Travelling Particle as Pin Moves to Active City */}
          {showActiveCityPulse && (
            <g className="gpm-single-energy-transfer" aria-hidden="true">
              <path
                id="gpm-active-energy-path"
                d={activeCity.hubCurvePath}
                fill="none"
                stroke="url(#gpmEnergyTrailGrad)"
                strokeWidth="1.65"
                strokeLinecap="round"
                filter={isMobile ? undefined : 'url(#gpmBeamGlow)'}
                pathLength="1"
                className="gpm-energy-pulse-trail"
              />
              <circle
                r={isMobile ? '2.2' : '2.7'}
                fill="#FFFFFF"
                filter={isMobile ? undefined : 'url(#gpmParticleGlow)'}
              >
                <animateMotion
                  dur="0.48s"
                  repeatCount="1"
                  fill="freeze"
                  calcMode="spline"
                  keyTimes="0;1"
                  keySplines="0.25 0.1 0.25 1"
                >
                  <mpath href="#gpm-active-energy-path" />
                </animateMotion>
              </circle>
            </g>
          )}

          {/* Step 4 & Step 6 Golden Energy Transfer Network */}
          {isFinalNetwork && (
            <g
              className={`gpm-network-stage ${isFinalFading ? 'is-fading-out' : ''}`}
              aria-hidden="true"
            >
              {POPUP_CITIES.map((city, idx) => {
                const beamId = `gpm-beam-${city.id}`;
                const cycleOffset = `${(idx * 0.22).toFixed(2)}s`;
                return (
                  <g key={`beam-wrap-${city.id}`}>
                    {/* Brief Fading Golden Energy Trail */}
                    <path
                      id={beamId}
                      d={city.hubCurvePath}
                      fill="none"
                      stroke="url(#gpmEnergyTrailGrad)"
                      strokeWidth={isMobile ? '1.25' : '1.45'}
                      strokeLinecap="round"
                      filter={isMobile ? undefined : 'url(#gpmBeamGlow)'}
                      className="gpm-energy-wave-path"
                      style={{ animationDelay: `${idx * 160}ms` }}
                    />

                    {/* Small Golden/White Energy Particle Originating at Hub -> Travelling to City */}
                    {!reducedMotion && (
                      <>
                        {!isMobile && (
                          <circle
                            r="3.0"
                            fill="#FFD28A"
                            opacity="0.72"
                            filter="url(#gpmParticleGlow)"
                          >
                            <animateMotion
                              dur="1.85s"
                              begin={cycleOffset}
                              repeatCount="indefinite"
                              calcMode="spline"
                              keyTimes="0;1"
                              keySplines="0.4 0 0.2 1"
                            >
                              <mpath href={`#${beamId}`} />
                            </animateMotion>
                          </circle>
                        )}
                        <circle r={isMobile ? '1.8' : '1.55'} fill="#FFFFFF">
                          <animateMotion
                            dur="1.85s"
                            begin={cycleOffset}
                            repeatCount="indefinite"
                            calcMode="spline"
                            keyTimes="0;1"
                            keySplines="0.4 0 0.2 1"
                          >
                            <mpath href={`#${beamId}`} />
                          </animateMotion>
                        </circle>
                      </>
                    )}
                  </g>
                );
              })}
            </g>
          )}

          {/* Step 2..6 Symbolic Central Growthora Hub (Hidden during Step 1 Reveal) */}
          {showCentralHub && (
            <g className={`gpm-central-hub ${stage === 'HUB_ACTIVATION' ? 'is-activating' : ''}`} aria-hidden="true">
              {/* Expanding Concentric Golden Radar Waves during Step 2 Network Activation */}
              {showHubRadarWaves && (
                <>
                  <circle
                    cx={POPUP_CENTRAL_HUB.svgX}
                    cy={POPUP_CENTRAL_HUB.svgY}
                    r="17"
                    fill="none"
                    stroke="#FF9500"
                    strokeWidth="1.4"
                    className="gpm-radar-wave gpm-radar-wave-1"
                  />
                  <circle
                    cx={POPUP_CENTRAL_HUB.svgX}
                    cy={POPUP_CENTRAL_HUB.svgY}
                    r="17"
                    fill="none"
                    stroke="#FFD28A"
                    strokeWidth="1.2"
                    className="gpm-radar-wave gpm-radar-wave-2"
                  />
                  <circle
                    cx={POPUP_CENTRAL_HUB.svgX}
                    cy={POPUP_CENTRAL_HUB.svgY}
                    r="17"
                    fill="none"
                    stroke="#FF6B00"
                    strokeWidth="0.95"
                    className="gpm-radar-wave gpm-radar-wave-3"
                  />
                  {/* Small Orbiting Golden Energy Sparks around the Central Hub */}
                  {HUB_ORBIT_SPARKS.map((sp, i) => {
                    const rad = (sp.angle * Math.PI) / 180;
                    const sx = POPUP_CENTRAL_HUB.svgX + Math.cos(rad) * sp.r;
                    const sy = POPUP_CENTRAL_HUB.svgY + Math.sin(rad) * sp.r;
                    return (
                      <circle
                        key={`spark-${i}`}
                        cx={sx}
                        cy={sy}
                        r={sp.size}
                        fill="#FFD28A"
                        className="gpm-hub-spark"
                        style={{ animationDelay: sp.delay }}
                      />
                    );
                  })}
                </>
              )}

              {/* Breathing Golden Aura */}
              <circle
                cx={POPUP_CENTRAL_HUB.svgX}
                cy={POPUP_CENTRAL_HUB.svgY}
                r={isCityFocusStage ? '23' : '31'}
                fill="url(#gpmHubAuraGrad)"
                className="gpm-hub-aura"
              />

              {/* Circular White Badge + Thin Golden-Orange Border + Original Growthora Emblem */}
              <circle
                cx={POPUP_CENTRAL_HUB.svgX}
                cy={POPUP_CENTRAL_HUB.svgY}
                r={isCityFocusStage ? '13.5' : '16.5'}
                fill="#FFFFFF"
                stroke="#FF6B00"
                strokeWidth="1.45"
                filter={isMobile ? undefined : 'url(#gpmHubShadow)'}
              />
              <circle
                cx={POPUP_CENTRAL_HUB.svgX}
                cy={POPUP_CENTRAL_HUB.svgY}
                r={isCityFocusStage ? '11.6' : '14.4'}
                fill="none"
                stroke="#FFD28A"
                strokeWidth="0.85"
                opacity="0.8"
              />
              <image
                href="/images/contact/growthora_official_company_logo_clean.png"
                x={POPUP_CENTRAL_HUB.svgX - 35.5}
                y={POPUP_CENTRAL_HUB.svgY - 13.4}
                width="71"
                height="37.2"
                clipPath="url(#gpmHubLogoClip)"
                preserveAspectRatio="xMidYMin slice"
                transform={
                  isCityFocusStage
                    ? `translate(${POPUP_CENTRAL_HUB.svgX}, ${POPUP_CENTRAL_HUB.svgY}) scale(0.82) translate(${-POPUP_CENTRAL_HUB.svgX}, ${-POPUP_CENTRAL_HUB.svgY})`
                    : undefined
                }
              />
            </g>
          )}

          {/* Interactive 6 City Markers */}
          <g className="gpm-markers-layer">
            {POPUP_CITIES.map((city, idx) => {
              const isCurrent = activeCity?.id === city.id && isCityFocusStage;
              const isVisited = visitedCityIds.includes(city.id);
              const isLeftLabel = city.labelSide === 'left';

              // Step 4 & Step 6: Premium 3D Teardrop Location Pins + Rounded White Labels
              if (isFinalNetwork) {
                const pillW = LABEL_PILL_WIDTHS[city.name] || 44;
                const pillH = 13.5;
                const pillX = isLeftLabel ? -pillW - 7.5 : 7.5;
                const pillY = -11 - pillH / 2;
                const pinDelay = `${100 + idx * 85}ms`;

                return (
                  <g
                    key={city.id}
                    transform={`translate(${city.svgX}, ${city.svgY})`}
                    className={`gpm-city-marker gpm-network-marker ${isFinalFading ? 'is-fading-out' : ''}`}
                    style={{ animationDelay: pinDelay }}
                    role="button"
                    tabIndex={0}
                    aria-label={`Inspect ${city.fullName}`}
                    onClick={() => onSelectCity(city.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onSelectCity(city.id);
                      }
                    }}
                  >
                    <circle r="15" fill="transparent" />

                    {/* Animated Golden/Orange Ripple Underneath Pin Tip */}
                    <ellipse
                      cx="0"
                      cy="0.4"
                      rx="6.5"
                      ry="2.6"
                      fill="none"
                      stroke="#FF9500"
                      strokeWidth="1.05"
                      className="gpm-network-ripple gpm-network-ripple-1"
                      style={{ animationDelay: `${180 + idx * 140}ms` }}
                    />
                    <ellipse
                      cx="0"
                      cy="0.4"
                      rx="6.5"
                      ry="2.6"
                      fill="none"
                      stroke="#FFD28A"
                      strokeWidth="0.9"
                      className="gpm-network-ripple gpm-network-ripple-2"
                      style={{ animationDelay: `${820 + idx * 140}ms` }}
                    />

                    {/* Soft Surface Shadow */}
                    <ellipse cx="0" cy="0.6" rx="4.2" ry="1.6" fill="#101B35" opacity="0.24" />

                    {/* 3D Orange Teardrop Location Pin */}
                    <g filter={isMobile ? undefined : 'url(#gpmPinDropShadow)'}>
                      <path
                        d="M 0,0 C -2.4,-4.2 -5.5,-7.6 -5.5,-11.0 A 5.5,5.5 0 1 1 5.5,-11.0 C 5.5,-7.6 2.4,-4.2 0,0 Z"
                        fill="url(#gpmTeardropGrad)"
                        stroke="#FFFFFF"
                        strokeWidth="0.65"
                      />
                      <circle cx="-1.8" cy="-13.2" r="1.4" fill="rgba(255,255,255,0.28)" />
                      <circle cx="0" cy="-11.0" r="2.15" fill="#FFFFFF" />
                    </g>

                    {/* Rounded White City-Name Label Pill with Dark Navy Text */}
                    <g filter={isMobile ? undefined : 'url(#gpmPillShadow)'}>
                      <rect
                        x={pillX}
                        y={pillY}
                        width={pillW}
                        height={pillH}
                        rx="6.5"
                        fill="#FFFFFF"
                        stroke="rgba(255, 107, 0, 0.16)"
                        strokeWidth="0.5"
                      />
                      <text
                        x={pillX + pillW / 2}
                        y={pillY + pillH / 2 + 2.5}
                        textAnchor="middle"
                        fontSize="7.4"
                        fontWeight="800"
                        fill="#101B35"
                        style={{ pointerEvents: 'none', letterSpacing: '-0.1px' }}
                      >
                        {city.name}
                      </text>
                    </g>
                  </g>
                );
              }

              // Step 1, Step 2 & Step 3 Push-Pin Tour Markers
              const labelDx = isLeftLabel ? -9 : 9;
              const labelDy = 3;

              return (
                <g
                  key={city.id}
                  transform={`translate(${city.svgX}, ${city.svgY})`}
                  className={`gpm-city-marker ${isCurrent ? 'is-active' : ''} ${isVisited ? 'is-visited' : ''}`}
                  role="button"
                  tabIndex={0}
                  aria-label={`Inspect ${city.fullName}`}
                  onClick={() => onSelectCity(city.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectCity(city.id);
                    }
                  }}
                >
                  <circle r="13" fill="transparent" />

                  {isCurrent && (
                    <circle
                      className="gpm-marker-pulse"
                      r={10.5}
                      fill="#FF6B00"
                    />
                  )}

                  <circle
                    r={isCurrent ? 5.2 : isVisited ? 4.3 : 3.4}
                    fill={isCurrent || isVisited ? '#FF6B00' : stage === 'INTRO' ? '#E6995C' : '#101B35'}
                    stroke="#FFFFFF"
                    strokeWidth={isCurrent ? 1.8 : 1.3}
                    className="gpm-marker-core"
                  />

                  {stage !== 'INTRO' && (
                    <text
                      x={labelDx}
                      y={labelDy}
                      textAnchor={isLeftLabel ? 'end' : 'start'}
                      fontSize={isCurrent ? '10' : '8.8'}
                      fontWeight={isCurrent ? '800' : '700'}
                      fill={isCurrent ? '#FF6B00' : '#101B35'}
                      className="gpm-marker-label"
                    >
                      {city.name}
                    </text>
                  )}
                </g>
              );
            })}
          </g>

          {/* Realistic 3D Physical Push-Pin during Individual City Activation */}
          <PhysicalPushPin
            targetX={pinTarget.x}
            targetY={pinTarget.y}
            stage={stage}
            mapZoom={zoom}
            reducedMotion={reducedMotion}
            visible={pinVisible}
          />
        </g>
      </svg>
    </div>
  );
}
