'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Play, Star, X } from 'lucide-react';
import { CLIENT_VIDEOS } from '@/data/successStoriesData';
import '@/styles/allTestimonials.css';

export default function AllTestimonialsPage() {
  const [activeVideoId, setActiveVideoId] = useState(null);
  const [filter, setFilter] = useState('all');

  const openVideo = (testimonial) => setActiveVideoId(testimonial.id);

  const displayedVideos =
    filter === 'latest'
      ? CLIENT_VIDEOS.filter((testimonial) => testimonial.id >= 20)
      : filter === 'older'
        ? CLIENT_VIDEOS.filter((testimonial) => testimonial.id < 20)
        : CLIENT_VIDEOS;

  return (
    <main className="at-page">
      <section className="at-hero">
        <div className="at-container">
          <Link
            href="/success-stories"
            className="at-back"
          >
            <ArrowLeft size={16} />
            Back to Success Stories
          </Link>

          <div className="at-hero-grid">
            <div>
              <div className="at-kicker">
                <span className="at-kicker-dot" />
                Verified Client Experiences
              </div>
              <h1 className="at-hero-title">
                Real Voices.
                <span>Real Growth.</span>
              </h1>
              <p className="at-hero-copy">
                Watch entrepreneurs and business owners share their Growthora journey,
                from the first consultation to registrations, certifications, funding,
                and measurable business progress.
              </p>
            </div>

            <div className="at-hero-proof" aria-label="Client testimonial highlights">
              <div className="at-proof-item">
                <div className="at-proof-value">{CLIENT_VIDEOS.length}</div>
                <div className="at-proof-label">Video Stories</div>
              </div>
              <div className="at-proof-item">
                <div className="at-proof-value">
                  4.9
                  <Star size={16} fill="#FF782B" className="text-[#FF782B]" />
                </div>
                <div className="at-proof-label">Google Rating</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="at-testimonials-section">
        <div className="at-container">
          <div className="at-section-header">
            <div>
              <div className="at-section-kicker">
                <span className="at-section-kicker-line" />
                Client Testimonials
              </div>
              <h2 className="at-section-title">
                Stories from our <em>clients</em>
              </h2>
            </div>
            <div className="at-filter-list" aria-label="Filter testimonials">
              {[
                ['all', 'All Stories'],
                ['latest', 'Latest'],
                ['older', 'More Stories'],
              ].map(([value, label]) => (
                <button
                  type="button"
                  key={value}
                  className={`at-filter ${filter === value ? 'active' : ''}`}
                  onClick={() => setFilter(value)}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="at-grid">
            {displayedVideos.map((testimonial, index) => {
              const isLatest = testimonial.id >= 20;
              const isActive = activeVideoId === testimonial.id;

              return (
                <article
                  key={testimonial.id}
                  className={`at-card ${isActive ? 'at-card-active' : ''}`}
                >
                  {isActive ? (
                    <>
                      <video
                        className="at-inline-video"
                        src={testimonial.videoUrl}
                        poster={testimonial.posterUrl}
                        controls
                        autoPlay
                        playsInline
                        onEnded={() => setActiveVideoId(null)}
                        aria-label={`${testimonial.name} video testimonial`}
                      />
                      <button
                        type="button"
                        className="at-video-close"
                        onClick={() => setActiveVideoId(null)}
                        aria-label="Close video and return to poster"
                      >
                        <X size={16} />
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      onClick={() => openVideo(testimonial)}
                      className="at-video-button"
                      aria-label={`Play testimonial by ${testimonial.name}`}
                    >
                      <img
                        src={testimonial.posterUrl}
                        alt={`${testimonial.name} client testimonial`}
                        loading={index < 6 ? 'eager' : 'lazy'}
                      />
                      <div className="at-video-shade" />

                      {isLatest && (
                        <span className="at-latest">Latest</span>
                      )}

                      <span className="at-play">
                        <Play size={22} fill="currentColor" className="ml-0.5" />
                      </span>

                      <span className="at-watch">Watch Story</span>
                    </button>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
