'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Play, Star, Trophy, TrendingUp, Users, X } from 'lucide-react';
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
            <div className="at-hero-content">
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
              <div className="at-hero-actions">
                <button
                  type="button"
                  className="at-primary-action"
                  onClick={() => openVideo(CLIENT_VIDEOS[0])}
                >
                  <span className="at-primary-play">
                    <Play size={15} fill="currentColor" />
                  </span>
                  Watch Featured Story
                  <ArrowLeft size={16} className="at-action-arrow" />
                </button>
                <button
                  type="button"
                  className="at-secondary-action"
                  onClick={() => document.querySelector('.at-testimonials-section')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  <span className="at-secondary-play">
                    <Play size={13} fill="currentColor" />
                  </span>
                  Explore Success Stories
                </button>
              </div>

              <div className="at-hero-stats">
                <div className="at-hero-stat">
                  <Users size={27} />
                  <div><strong>2,137+</strong><span>Businesses Supported</span></div>
                </div>
                <div className="at-hero-stat">
                  <TrendingUp size={27} />
                  <div><strong>98%</strong><span>Success Rate</span></div>
                </div>
                <div className="at-hero-stat">
                  <Trophy size={27} />
                  <div><strong>500+</strong><span>Verified Reviews</span></div>
                </div>
              </div>
              <div className="at-trust-strip" aria-label="Recognition and trust partners">
                <div className="at-trust-strip-title">Trusted by<br />Leading Innovators</div>
                <div className="at-trust-divider" />
                <div className="at-partner">startup<sup>India</sup></div>
                <div className="at-partner at-partner-digital"><span>D</span> Digital India</div>
                <div className="at-partner at-partner-msme">MSME</div>
                <div className="at-partner at-partner-bharat">MADE IN INDIA</div>
              </div>
            </div>

            <div className="at-hero-stage" aria-label="Featured client testimonial">
              <div className="at-trust-bubble">
                <span className="at-trust-quote">“</span>
                <div>
                  <strong>Trusted by 2,137+</strong>
                  <span>Businesses Across India</span>
                  <div className="at-trust-stars" aria-label="5 star rating">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} size={14} fill="currentColor" />
                    ))}
                  </div>
                </div>
              </div>
              <button
                type="button"
                className="at-featured-story"
                onClick={() => openVideo(CLIENT_VIDEOS[0])}
                aria-label="Play featured client testimonial"
              >
                <img
                  src={CLIENT_VIDEOS[0].posterUrl}
                  alt={`${CLIENT_VIDEOS[0].name} - Growthora client testimonial`}
                />
                <span className="at-featured-shade" />
                <span className="at-featured-play">
                  <Play size={20} fill="currentColor" />
                </span>
              </button>
              <div className="at-success-bubble">
                <TrendingUp size={34} />
                <strong>98%</strong>
                <span>Success<br />Rate</span>
              </div>
              <div className="at-quote-bubble">
                <span className="at-quote-avatar">
                  {CLIENT_VIDEOS[0].name.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase()}
                </span>
                <div>
                  <strong><span>“</span> {CLIENT_VIDEOS[0].quote} <span>”</span></strong>
                  <small>— {CLIENT_VIDEOS[0].name}, {CLIENT_VIDEOS[0].company}</small>
                </div>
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
