'use client';

import React, { useEffect, useState, useRef, useCallback } from 'react';
import { X, ChevronDown, ChevronUp, MapPin } from 'lucide-react';
import { POPUP_CITIES } from '../../data/popupCitiesData';
import InteractiveIndiaSvgMap from './InteractiveIndiaSvgMap';
import CityLocationCard from './CityLocationCard';
import LandmarkShowcaseGrid from './LandmarkShowcaseGrid';
import './PopupBanner.css';

// Growthora's India Growth Journey timing (~30.5s total, then settles into interactive network)
const TIMING = {
  INTRO_MS: 1000,         // Step 1 — Premium India Map Reveal (1.0s)
  HUB_ACTIVATION_MS: 1500, // Step 2 — Growthora Network Activation (1.5s)
  MOVE_MS: 500,           // Step 3a — Golden energy pulse + push-pin flight
  INSERT_MS: 250,         // Step 3b — Push-pin insertion + state highlight
  CARD_MS: 1750,          // Step 3c — Floating landmark card reveal
  REMOVE_MS: 250,         // Step 3d — Card close + pin pull-up
  RESET_MS: 250,          // Step 3e — Map zoom reset (3.0s total per city)
  NETWORK_MS: 3000,       // Step 4 — Complete Six-City Network (3.0s)
  SHOWCASE_MS: 3000,      // Step 5 — Six-City Landmark Showcase (3.0s)
};

const INITIAL_PIN_REST = { x: 145, y: 78 };

export default function GrowthoraPopupBanner({
  variant = 'embedded', // 'standalone' | 'embedded'
  isActive = true,
  onClose,
}) {
  const [cityIdx, setCityIdx] = useState(0);
  // Stages: INTRO -> HUB_ACTIVATION -> MOVING -> INSERTING -> CARD -> REMOVING -> RESETTING -> NETWORK -> SHOWCASE -> FINAL_BRAND
  const [stage, setStage] = useState('INTRO');
  const [visitedIds, setVisitedIds] = useState([]);
  const [isPaused, setIsPaused] = useState(false);
  const [isManualFocus, setIsManualFocus] = useState(false);
  const [isCardClosing, setIsCardClosing] = useState(false);
  const [hasCompletedJourney, setHasCompletedJourney] = useState(false);
  const [isMobileMapExpanded, setIsMobileMapExpanded] = useState(() =>
    typeof window !== 'undefined' ? window.innerHeight >= 600 : true
  );
  const [isMobileViewport, setIsMobileViewport] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );
  const [isTabHidden, setIsTabHidden] = useState(
    typeof document !== 'undefined' ? document.hidden : false
  );
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  const timerRef = useRef(null);
  const manualTimersRef = useRef([]);

  const clearAllTimers = useCallback(() => {
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    manualTimersRef.current.forEach((id) => window.clearTimeout(id));
    manualTimersRef.current = [];
  }, []);

  // Track mobile breakpoint cleanly
  useEffect(() => {
    const onResize = () => {
      setIsMobileViewport(window.innerWidth < 768);
    };
    onResize();
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Preload all six local city landmark photos & hub emblem
  useEffect(() => {
    POPUP_CITIES.forEach(({ image }) => {
      const preload = new Image();
      preload.src = image;
    });
    const hubPreload = new Image();
    hubPreload.src = '/images/contact/growthora_official_company_logo_clean.png';
  }, []);

  // Listen to prefers-reduced-motion media query
  useEffect(() => {
    if (!window.matchMedia) return undefined;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Pause animation automatically when browser tab is hidden
  useEffect(() => {
    const onVisibility = () => setIsTabHidden(document.hidden);
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  // Clean up timers on unmount
  useEffect(() => () => clearAllTimers(), [clearAllTimers]);

  // Automatic 6-step Growthora India Growth Journey timeline (runs once cleanly, then settles)
  useEffect(() => {
    if (
      !isActive ||
      reducedMotion ||
      isPaused ||
      isManualFocus ||
      isTabHidden ||
      hasCompletedJourney
    ) {
      return undefined;
    }

    if (stage === 'INTRO') {
      timerRef.current = window.setTimeout(() => {
        setStage('HUB_ACTIVATION');
      }, TIMING.INTRO_MS);
    } else if (stage === 'HUB_ACTIVATION') {
      timerRef.current = window.setTimeout(() => {
        setStage('MOVING');
      }, TIMING.HUB_ACTIVATION_MS);
    } else if (stage === 'MOVING') {
      timerRef.current = window.setTimeout(() => {
        setStage('INSERTING');
      }, TIMING.MOVE_MS);
    } else if (stage === 'INSERTING') {
      timerRef.current = window.setTimeout(() => {
        const currentCity = POPUP_CITIES[cityIdx];
        setVisitedIds((prev) =>
          prev.includes(currentCity.id) ? prev : [...prev, currentCity.id]
        );
        setStage('CARD');
      }, TIMING.INSERT_MS);
    } else if (stage === 'CARD') {
      timerRef.current = window.setTimeout(() => {
        setIsCardClosing(true);
        setStage('REMOVING');
      }, TIMING.CARD_MS);
    } else if (stage === 'REMOVING') {
      timerRef.current = window.setTimeout(() => {
        setIsCardClosing(false);
        setStage('RESETTING');
      }, TIMING.REMOVE_MS);
    } else if (stage === 'RESETTING') {
      timerRef.current = window.setTimeout(() => {
        if (cityIdx < POPUP_CITIES.length - 1) {
          setCityIdx((prev) => prev + 1);
          setStage('MOVING');
        } else {
          setStage('NETWORK');
        }
      }, TIMING.RESET_MS);
    } else if (stage === 'NETWORK') {
      timerRef.current = window.setTimeout(() => {
        setStage('SHOWCASE');
      }, TIMING.NETWORK_MS);
    } else if (stage === 'SHOWCASE') {
      timerRef.current = window.setTimeout(() => {
        setHasCompletedJourney(true);
        setStage('FINAL_BRAND');
      }, TIMING.SHOWCASE_MS);
    }

    return () => {
      if (timerRef.current) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [
    isActive,
    stage,
    cityIdx,
    isPaused,
    isManualFocus,
    isTabHidden,
    reducedMotion,
    hasCompletedJourney,
  ]);

  // User clicks or taps any city marker, city pill, or Step 5 landmark showcase card
  const handleSelectCity = useCallback(
    (cityId) => {
      const targetIndex = POPUP_CITIES.findIndex((c) => c.id === cityId);
      if (targetIndex === -1) return;

      if (variant === 'embedded' && isMobileViewport && !isMobileMapExpanded) {
        setIsMobileMapExpanded(true);
      }

      clearAllTimers();
      setIsCardClosing(false);
      setIsManualFocus(true);
      setCityIdx(targetIndex);

      if (reducedMotion) {
        setVisitedIds((prev) =>
          prev.includes(cityId) ? prev : [...prev, cityId]
        );
        setStage('CARD');
        return;
      }

      setStage('MOVING');
      const t1 = window.setTimeout(() => {
        setStage('INSERTING');
      }, 480);
      const t2 = window.setTimeout(() => {
        setVisitedIds((prev) =>
          prev.includes(cityId) ? prev : [...prev, cityId]
        );
        setStage('CARD');
      }, 480 + 250);
      manualTimersRef.current = [t1, t2];
    },
    [clearAllTimers, reducedMotion, variant, isMobileViewport, isMobileMapExpanded]
  );

  // User closes the city card in manual mode -> return to settled final network or continue sequence
  const handleCloseCard = useCallback(() => {
    clearAllTimers();
    setIsCardClosing(true);

    if (reducedMotion) {
      setIsCardClosing(false);
      setIsManualFocus(false);
      setStage('FINAL_BRAND');
      return;
    }

    setStage('REMOVING');
    const t1 = window.setTimeout(() => {
      setIsCardClosing(false);
      setStage('RESETTING');
    }, TIMING.REMOVE_MS);

    const t2 = window.setTimeout(() => {
      setIsManualFocus(false);
      setIsPaused(false);
      if (hasCompletedJourney) {
        setStage('FINAL_BRAND');
      } else if (cityIdx < POPUP_CITIES.length - 1) {
        setCityIdx((prev) => prev + 1);
        setStage('MOVING');
      } else {
        setStage('NETWORK');
      }
    }, TIMING.REMOVE_MS + TIMING.RESET_MS);

    manualTimersRef.current = [t1, t2];
  }, [cityIdx, clearAllTimers, reducedMotion, hasCompletedJourney]);

  // Escape closes manual location card
  useEffect(() => {
    if (stage !== 'CARD') return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        handleCloseCard();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [stage, handleCloseCard]);

  const activeCity = POPUP_CITIES[cityIdx];
  const pinTarget =
    stage === 'INTRO' || stage === 'HUB_ACTIVATION'
      ? INITIAL_PIN_REST
      : activeCity
        ? { x: activeCity.svgX, y: activeCity.svgY }
        : INITIAL_PIN_REST;

  const isCardShown =
    (stage === 'CARD' || (stage === 'REMOVING' && isCardClosing)) && Boolean(activeCity);
  const isFinalBadge =
    stage === 'INTRO' ||
    stage === 'HUB_ACTIVATION' ||
    stage === 'NETWORK' ||
    stage === 'SHOWCASE' ||
    stage === 'FINAL_BRAND' ||
    reducedMotion;

  const showSkyline = stage === 'FINAL_BRAND' || reducedMotion;

  const tourProgressPct =
    stage === 'INTRO'
      ? 5
      : stage === 'HUB_ACTIVATION'
        ? 12
        : stage === 'NETWORK'
          ? 80
          : stage === 'SHOWCASE'
            ? 90
            : stage === 'FINAL_BRAND' || reducedMotion
              ? 100
              : Math.round(14 + ((cityIdx + (stage === 'CARD' ? 0.85 : 0.35)) / POPUP_CITIES.length) * 62);

  const showMapCollapseToggle = variant === 'embedded' && isMobileViewport;

  return (
    <section
      className={`gpm-card ${variant === 'embedded' ? 'is-embedded' : 'is-standalone'}`}
      aria-label="Growthora's India Growth Journey — Presence across 6 Indian cities"
    >
      {/* Screen-reader / keyboard-focus-only accessible animation toggle (zero visible button on map) */}
      {!reducedMotion && (
        <button
          type="button"
          className="gpm-sr-pause"
          onClick={() => (isManualFocus ? handleCloseCard() : setIsPaused((p) => !p))}
          aria-pressed={isPaused}
        >
          {isPaused ? 'Resume journey animation' : 'Pause journey animation'}
        </button>
      )}

      {/* Warm Atmospheric Gradient, Layered Waves & Architectural Skyline Silhouette (Step 6 emphasis) */}
      <div className="gpm-backdrop" aria-hidden="true">
        <div className="gpm-backdrop-glow" />
        <svg
          className={`gpm-backdrop-skyline ${showSkyline ? 'is-skyline-revealed' : ''}`}
          viewBox="0 0 450 115"
          preserveAspectRatio="none"
          fill="none"
        >
          {/* Subtle Indian Monument & Skyline Silhouette (Hawa Mahal / Heritage Domes / Modern Towers) */}
          <path
            className="gpm-skyline-silhouette"
            d="M 0 115 L 0 64 L 14 64 L 14 52 L 24 44 L 34 52 L 34 64 L 46 64 L 46 46 Q 55 36 64 46 L 64 64 L 78 64 L 78 40 L 92 40 L 92 66 L 118 66 L 118 52 L 132 52 L 132 72 L 296 72 L 296 48 L 312 48 L 312 64 L 328 64 L 328 38 Q 340 28 352 38 L 352 62 L 368 62 L 368 42 L 386 42 L 386 64 L 406 64 L 406 50 L 424 50 L 424 64 L 440 64 L 440 54 L 450 54 L 450 115 Z"
            fill={showSkyline ? 'rgba(255, 149, 0, 0.14)' : 'rgba(255, 149, 0, 0.06)'}
          />
          <path
            d="M -10 86 Q 110 66 225 88 T 460 78 L 460 115 L -10 115 Z"
            fill="rgba(255, 107, 0, 0.1)"
          />
          <path
            d="M -10 98 Q 140 80 270 98 T 460 88 L 460 115 L -10 115 Z"
            fill="rgba(255, 149, 0, 0.15)"
          />
        </svg>
      </div>

      <div className="gpm-inner">
        {/* Header: Original Growthora Logo + Hindi Tagline + Optional Mobile Close */}
        <header className="gpm-header">
          <img
            src="/images/growthora-logo.webp"
            className="gpm-logo"
            alt="Growthora Advisory Private Limited"
          />
          <div className="gpm-header-right">
            <a href="https://growthora.co.in/" className="gpm-hindi" lang="hi">
              हम बढ़ाएँ आपका बिज़नेस
            </a>
            {variant === 'embedded' && onClose && (
              <button
                type="button"
                className="gpm-mobile-modal-close"
                onClick={onClose}
                aria-label="Close funding eligibility popup"
              >
                <X size={16} strokeWidth={2.5} />
              </button>
            )}
          </div>
        </header>

        {/* Headings & Supporting Statement */}
        <div className="gpm-title">
          <h1 className="gpm-headline">
            <span className="gpm-headline-left">
              ONE VISION.<br />
              <span className="gpm-orange">ONE INDIA.</span>
            </span>
            <span className="gpm-headline-right">
              ENDLESS<br />
              <span className="gpm-orange">OPPORTUNITIES.</span>
            </span>
          </h1>
          <p className="gpm-supporting">
            Your Ambition. Our Expertise. Your Growth.<br />
            From Startup Dreams to Business Success —{' '}
            <span className="gpm-promise">We Make Growth Possible.</span>
          </p>
        </div>

        {/* Collapsible Toggle when inside Embedded Mobile Modal */}
        {showMapCollapseToggle && (
          <button
            type="button"
            className="gpm-mobile-map-toggle"
            onClick={() => setIsMobileMapExpanded((v) => !v)}
            aria-expanded={isMobileMapExpanded}
          >
            <span className="gpm-mobile-map-toggle-label">
              <MapPin size={13} strokeWidth={2.4} />
              <span>Interactive India Map • 06 Indian Cities</span>
            </span>
            {isMobileMapExpanded ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
          </button>
        )}

        {/* Map Stage / Landmark Showcase Switcher */}
        {(!showMapCollapseToggle || isMobileMapExpanded) && (
          <div className="gpm-map-stage">
            {stage === 'SHOWCASE' ? (
              <LandmarkShowcaseGrid
                onSelectCity={handleSelectCity}
                reducedMotion={reducedMotion}
              />
            ) : (
              <>
                <div className="gpm-map-canvas-wrap">
                  <InteractiveIndiaSvgMap
                    activeCity={activeCity}
                    stage={stage}
                    visitedCityIds={visitedIds}
                    pinTarget={pinTarget}
                    reducedMotion={reducedMotion}
                    isMobile={isMobileViewport}
                    onSelectCity={handleSelectCity}
                  />
                </div>

                {isCardShown && (
                  <CityLocationCard
                    key={activeCity.id}
                    city={activeCity}
                    isVisible={!isCardClosing}
                    onClose={handleCloseCard}
                  />
                )}
              </>
            )}
          </div>
        )}

        {/* 6 Indian Cities Presence Bar (Interactive) */}
        <div className="gpm-presence">
          <strong>OUR PRESENCE ACROSS 6 INDIAN CITIES</strong>
          <div className="gpm-names" role="navigation" aria-label="Growthora 6 Indian cities">
            {POPUP_CITIES.map((city) => {
              const active =
                activeCity?.id === city.id &&
                (stage === 'MOVING' || stage === 'INSERTING' || stage === 'CARD');
              return (
                <button
                  key={city.id}
                  type="button"
                  className={`gpm-city-chip ${active ? 'is-active' : ''}`}
                  onClick={() => handleSelectCity(city.id)}
                >
                  {city.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Bottom Nationwide Badge (with Golden Light Sweep on Step 6 Final Brand Reveal) */}
        <div
          className={`gpm-bottom-badge ${isFinalBadge ? 'is-final' : ''} ${
            showSkyline ? 'has-sheen' : ''
          }`}
          aria-live="polite"
        >
          {showSkyline && <span className="gpm-badge-sheen" aria-hidden="true" />}
          {isFinalBadge ? (
            <>
              <strong>06 INDIAN CITIES</strong>
              <small>One Vision. Nationwide Growth. • Growthora Across India.</small>
            </>
          ) : (
            <>
              <strong>{activeCity.fullName.toUpperCase()}</strong>
              <small>Growthora Advisory • {cityIdx + 1} of {POPUP_CITIES.length} Hubs</small>
            </>
          )}
          <div className="gpm-progress-track" aria-hidden="true">
            <div className="gpm-progress-fill" style={{ width: `${tourProgressPct}%` }} />
          </div>
        </div>
      </div>
    </section>
  );
}
