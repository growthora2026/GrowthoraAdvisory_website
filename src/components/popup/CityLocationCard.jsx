'use client';

import React from 'react';
import { X, MapPin, Check } from 'lucide-react';

/**
 * CityLocationCard
 * Floating glassmorphism card highlighting the pinned Indian city,
 * its representative landmark photo, Growthora Advisory heading, and key services.
 */
export default function CityLocationCard({ city, isVisible, onClose }) {
  if (!city) return null;

  return (
    <aside
      className={`gpm-city-card ${isVisible ? 'is-open' : 'is-closing'}`}
      aria-label={`${city.fullName} landmark and advisory services`}
      onClick={(e) => e.stopPropagation()}
    >
      <div className="gpm-city-card-media">
        <img
          src={city.image}
          alt={city.landmark}
          className="gpm-city-card-img"
          loading="eager"
        />
        <div className="gpm-city-card-media-shade" aria-hidden="true" />
        <span className="gpm-city-card-landmark-tag">{city.landmark}</span>
        <button
          type="button"
          className="gpm-city-card-close"
          onClick={onClose}
          aria-label={`Close ${city.name} card`}
          title="Close card and resume map"
        >
          <X size={12} strokeWidth={2.6} />
        </button>
      </div>

      <div className="gpm-city-card-body">
        <div className="gpm-city-card-heading">
          <span className="gpm-city-card-pin-badge" aria-hidden="true">
            <MapPin size={11} strokeWidth={2.5} />
          </span>
          <div className="gpm-city-card-titles">
            <h3>{city.fullName}</h3>
            <span className="gpm-city-card-org">{city.organization}</span>
          </div>
        </div>

        <ul className="gpm-city-card-services">
          {city.services.map((service) => (
            <li key={service}>
              <span className="gpm-service-check" aria-hidden="true">
                <Check size={9} strokeWidth={3} />
              </span>
              <span>{service}</span>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
