'use client';

import React from 'react';
import { POPUP_CITIES } from '../../data/popupCitiesData';

/**
 * LandmarkShowcaseGrid
 * Step 5 — Six-City Landmark Showcase (3x2 grid on desktop/tablet, responsive on mobile)
 * Sequentially reveals Jaipur -> Lucknow -> Ahmedabad -> Pune -> Bengaluru -> Chennai
 * with miniature architectural frames perched on circular golden platforms.
 */
export default function LandmarkShowcaseGrid({
  onSelectCity,
  reducedMotion = false,
  isClosing = false,
}) {
  return (
    <div
      className={`gpm-showcase-grid ${isClosing ? 'is-closing' : ''}`}
      role="region"
      aria-label="Growthora six Indian city landmarks showcase"
    >
      {POPUP_CITIES.map((city, idx) => (
        <button
          key={city.id}
          type="button"
          className="gpm-showcase-item"
          style={
            reducedMotion
              ? undefined
              : { animationDelay: `${idx * 160}ms` }
          }
          onClick={() => onSelectCity && onSelectCity(city.id)}
          aria-label={`Explore ${city.fullName} — ${city.landmark}`}
        >
          <div className="gpm-showcase-pedestal-wrap">
            <div className="gpm-showcase-platform" aria-hidden="true" />
            <div className="gpm-showcase-photo-frame">
              <img
                src={city.image}
                alt={`${city.landmark} in ${city.name}`}
                className="gpm-showcase-img"
                loading="eager"
              />
            </div>
          </div>
          <span className="gpm-showcase-pill">{city.name}</span>
        </button>
      ))}
    </div>
  );
}
