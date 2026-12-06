'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  Play,
  Pause,
  ChevronLeft,
  ChevronRight,
  TrendingUp,
  Award,
  Building2,
  FileCheck,
  Sparkles,
  ArrowUpRight
} from 'lucide-react';
import '../../styles/testimonialTunnel.css';

export const TUNNEL_TESTIMONIALS = [
  {
    id: 'pragnesh',
    name: 'Pragnesh',
    role: 'Founder',
    company: 'Shikhodiya Technology',
    category: 'Tech MSME & Subsidies',
    categoryIcon: 'FileCheck',
    duration: '2:08',
    image: '/images/stories/pragnesh_clean.jpg',
    videoUrl: 'https://growthora.co.in/testimonial/3.mp4',
    posterUrl: '/images/stories/pragnesh_clean.jpg',
    quote: 'Growthora guided us step-by-step through technology enterprise certifications, MSME benefits, and business financing with full transparency.'
  },
  {
    id: 'yoshita-saxena',
    name: 'Yoshita Saxena',
    role: 'President',
    company: 'Kastha Foundation',
    category: 'Institutional Grants',
    categoryIcon: 'Award',
    duration: '2:48',
    image: '/images/stories/yoshita_saxena_clean.jpg',
    videoUrl: 'https://growthora.co.in/testimonial/2.mp4',
    posterUrl: '/images/stories/yoshita_saxena_clean.jpg',
    quote: 'Growthora helped Kastha Foundation navigate institutional support, grants, and compliance with utmost professionalism and speed.'
  },
  {
    id: 'raj-shekhar',
    name: 'Raj Shekhar',
    role: 'Founder',
    company: 'Strategic Scaling',
    category: 'Growth & Scale',
    categoryIcon: 'TrendingUp',
    duration: '2:16',
    image: '/images/stories/raj_shekhar_clean.jpg',
    videoUrl: 'https://growthora.co.in/testimonial/1.mp4',
    posterUrl: '/images/stories/raj_shekhar_clean.jpg',
    quote: 'Working with Growthora has been a game-changer for our business. Their strategic insights, professional approach and genuine commitment towards our growth have helped us scale with confidence.'
  },
  {
    id: 'amit-verma',
    name: 'Amit Verma',
    role: 'Founder',
    company: 'Verma Industries',
    category: 'Government Schemes',
    categoryIcon: 'Building2',
    duration: '2:32',
    image: '/images/stories/tunnel_amit_verma.jpg',
    videoUrl: 'https://growthora.co.in/testimonial/4.mp4',
    posterUrl: '/images/stories/tunnel_amit_verma.jpg',
    quote: 'From DPR preparation to scheme sanctioning, Growthora\'s expertise accelerated our government subsidies and capital expansion without any friction.'
  },
  {
    id: 'neeraj-gupta',
    name: 'Neeraj Gupta',
    role: 'Founder',
    company: 'NG Foods',
    category: 'Business Expansion',
    categoryIcon: 'Sparkles',
    duration: '1:58',
    image: '/images/stories/tunnel_neeraj_gupta.jpg',
    videoUrl: 'https://growthora.co.in/testimonial/5.mp4',
    posterUrl: '/images/stories/tunnel_neeraj_gupta.jpg',
    quote: 'Secured our official recognition certificates and scaling capital through Growthora\'s structured documentation support and banking liaison.'
  },
  {
    id: 'sakshi-sharma',
    name: 'Sakshi Sharma',
    role: 'Founder',
    company: 'Unventa International',
    category: 'Startup India & Udyam',
    categoryIcon: 'FileCheck',
    duration: '2:15',
    image: '/images/stories/sakshi_sharma.webp',
    videoUrl: 'https://growthora.co.in/testimonial/10.mp4',
    posterUrl: '/images/stories/sakshi_sharma.webp',
    quote: 'Got our Startup India recognition and Udyam registration certificates completed with full clarity and zero delays.'
  },
  {
    id: 'web-gurumantra',
    name: 'Web Gurumantra',
    role: 'Leadership',
    company: 'Web Gurumantra Co.',
    category: 'Business Setup & Funding',
    categoryIcon: 'Building2',
    duration: '2:20',
    image: '/images/stories/web_gurumantra.webp',
    videoUrl: 'https://growthora.co.in/testimonial/4.mp4',
    posterUrl: '/images/stories/web_gurumantra.webp',
    quote: 'A highly dependable partner for business registrations, government subsidies, and scaling capital. Exceptional responsiveness and guidance.'
  }
];

export const TestimonialTunnel = ({ onOpenVideo }) => {
  // Start with Raj Shekhar (index 2) centered as in approved reference design
  const [activeIndex, setActiveIndex] = useState(2);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [windowWidth, setWindowWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1440);

  const dragStartXRef = useRef(0);
  const currentDragXRef = useRef(0);
  const stageRef = useRef(null);
  const autoPlayTimerRef = useRef(null);

  const totalCards = TUNNEL_TESTIMONIALS.length;

  // Window resize listener for responsive 3D geometry
  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const nextCard = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % totalCards);
  }, [totalCards]);

  const prevCard = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + totalCards) % totalCards);
  }, [totalCards]);

  // Auto-play interval (4.5 seconds)
  useEffect(() => {
    if (!isAutoPlaying || isHovered || isDragging) {
      if (autoPlayTimerRef.current) clearInterval(autoPlayTimerRef.current);
      return;
    }

    autoPlayTimerRef.current = setInterval(() => {
      nextCard();
    }, 4500);

    return () => {
      if (autoPlayTimerRef.current) clearInterval(autoPlayTimerRef.current);
    };
  }, [isAutoPlaying, isHovered, isDragging, nextCard]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!stageRef.current) return;
      const rect = stageRef.current.getBoundingClientRect();
      const inView = rect.top < window.innerHeight && rect.bottom > 0;
      if (!inView) return;

      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        prevCard();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        nextCard();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [prevCard, nextCard]);

  // Mouse & Touch Drag Handlers
  const handleDragStart = (clientX) => {
    setIsDragging(true);
    dragStartXRef.current = clientX;
    currentDragXRef.current = clientX;
  };

  const handleDragMove = (clientX) => {
    if (!isDragging) return;
    currentDragXRef.current = clientX;
    const diff = clientX - dragStartXRef.current;
    setDragOffset(diff);
  };

  const handleDragEnd = () => {
    if (!isDragging) return;
    const diff = currentDragXRef.current - dragStartXRef.current;
    const threshold = 48; // px required to trigger switch

    if (diff < -threshold) {
      nextCard();
    } else if (diff > threshold) {
      prevCard();
    }

    setIsDragging(false);
    setDragOffset(0);
  };

  // Card click handler
  const handleCardClick = (index, offset, client) => {
    if (Math.abs(dragOffset) > 8) return; // Ignore clicks during drag

    if (offset === 0) {
      // Center card clicked -> open video modal
      if (onOpenVideo) onOpenVideo(client);
    } else {
      // Side card clicked -> smoothly bring to center
      setActiveIndex(index);
    }
  };

  // 3D Transform calculations based on wrapped offset and screen width
  const getCardStyle = (index) => {
    let offset = (index - activeIndex) % totalCards;
    if (offset > totalCards / 2) offset -= totalCards;
    if (offset < -totalCards / 2) offset += totalCards;

    const isCenter = offset === 0;
    const absOffset = Math.abs(offset);

    // Dynamic spacing configuration based on viewport width
    let xSpacing = 275;
    let zSpacing = 110;
    let yRotation = 20;
    let scaleStep = 0.14;

    if (windowWidth <= 480) {
      xSpacing = 160;
      zSpacing = 75;
      yRotation = 18;
      scaleStep = 0.18;
    } else if (windowWidth <= 768) {
      xSpacing = 200;
      zSpacing = 90;
      yRotation = 20;
      scaleStep = 0.16;
    } else if (windowWidth <= 1024) {
      xSpacing = 230;
      zSpacing = 100;
      yRotation = 20;
      scaleStep = 0.15;
    } else if (windowWidth <= 1280) {
      xSpacing = 250;
      zSpacing = 105;
      yRotation = 20;
      scaleStep = 0.14;
    }

    const translateX = offset * xSpacing;
    const translateZ = -absOffset * zSpacing;
    const rotateY = -offset * yRotation;
    const scale = Math.max(0.35, 1 - absOffset * scaleStep);

    // Z-index calculation: center card is highest (100), adjacent is 80, outer is 60...
    const zIndex = 100 - absOffset * 15;

    // Opacity calculation: center=1, adjacent=0.96, outer=0.72, tunnel ends=0.35
    let opacity = 1;
    if (absOffset === 1) opacity = 0.95;
    else if (absOffset === 2) opacity = 0.72;
    else if (absOffset >= 3) opacity = 0.35;

    // Dimming filter for non-active cards to enhance cinematic depth
    let filter = 'none';
    if (absOffset === 1) filter = 'brightness(0.96)';
    else if (absOffset === 2) filter = 'brightness(0.90) contrast(0.96)';
    else if (absOffset >= 3) filter = 'brightness(0.82) blur(1px)';

    // Smooth transform string
    const transform = `translate3d(${translateX}px, 0px, ${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`;

    return {
      transform,
      zIndex,
      opacity,
      filter,
      pointerEvents: absOffset > 2 ? 'none' : 'auto',
      cursor: isCenter ? 'pointer' : 'pointer'
    };
  };

  const renderCategoryIcon = (iconName) => {
    switch (iconName) {
      case 'TrendingUp':
        return <TrendingUp size={14} strokeWidth={2.5} />;
      case 'Award':
        return <Award size={14} strokeWidth={2.5} />;
      case 'Building2':
        return <Building2 size={14} strokeWidth={2.5} />;
      case 'Sparkles':
        return <Sparkles size={14} strokeWidth={2.5} />;
      case 'FileCheck':
      default:
        return <FileCheck size={14} strokeWidth={2.5} />;
    }
  };

  return (
    <div
      className="tt-testimonial-section"
      ref={stageRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        if (isDragging) handleDragEnd();
      }}
    >
      {/* 1. SECTION HEADING */}
      <div className="tt-head-wrap">
        {/* Badge: Client Success Stories with subtle play icon */}
        <div className="tt-section-badge">
          <span className="tt-badge-icon" aria-hidden="true">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="10" stroke="#FF6900" strokeWidth="2" />
              <polygon points="10,8 16,12 10,16" fill="#FF6900" />
            </svg>
          </span>
          <span className="tt-badge-text">Client Success Stories</span>
        </div>

        {/* Main Heading: Real Businesses. Real Stories. Real Growth. */}
        <h2 className="tt-main-heading">
          Real Businesses. Real Stories.{' '}
          <span className="tt-heading-highlight">
            Real Growth.
            <svg
              className="tt-heading-underline"
              viewBox="0 0 220 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M3 12C60 3 160 3 217 11"
                stroke="#FF6900"
                strokeWidth="3.6"
                strokeLinecap="round"
              />
            </svg>
          </span>
        </h2>

        {/* Subtitle */}
        <p className="tt-subtitle">
          Explore the journeys of entrepreneurs who are growing with Growthora.
        </p>
      </div>

      {/* 2. 3D CURVED TUNNEL STAGE */}
      <div
        className="tt-stage-container"
        onMouseDown={(e) => handleDragStart(e.clientX)}
        onMouseMove={(e) => handleDragMove(e.clientX)}
        onMouseUp={handleDragEnd}
        onTouchStart={(e) => handleDragStart(e.touches[0].clientX)}
        onTouchMove={(e) => handleDragMove(e.touches[0].clientX)}
        onTouchEnd={handleDragEnd}
      >
        {/* Background Architectural Perspective Curves */}
        <svg
          className="tt-bg-perspective-curves"
          viewBox="0 0 1440 560"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="ttCurveGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#FF6900" stopOpacity="0" />
              <stop offset="25%" stopColor="#FF6900" stopOpacity="0.25" />
              <stop offset="50%" stopColor="#FF8C42" stopOpacity="0.4" />
              <stop offset="75%" stopColor="#FF6900" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#FF6900" stopOpacity="0" />
            </linearGradient>
            <radialGradient id="ttCenterGlow" cx="50%" cy="85%" r="65%">
              <stop offset="0%" stopColor="#FF6900" stopOpacity="0.20" />
              <stop offset="45%" stopColor="#FFD8B8" stopOpacity="0.30" />
              <stop offset="100%" stopColor="#FFF8F2" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Perspective Arches */}
          <ellipse cx="720" cy="530" rx="360" ry="200" stroke="url(#ttCurveGrad)" strokeWidth="1.5" strokeDasharray="6 4" />
          <ellipse cx="720" cy="560" rx="560" ry="290" stroke="url(#ttCurveGrad)" strokeWidth="1.6" />
          <ellipse cx="720" cy="590" rx="780" ry="380" stroke="url(#ttCurveGrad)" strokeWidth="1.4" opacity="0.7" />
          <ellipse cx="720" cy="620" rx="1040" ry="480" stroke="url(#ttCurveGrad)" strokeWidth="1.2" opacity="0.45" />

          {/* Horizon glow floor */}
          <ellipse cx="720" cy="520" rx="600" ry="160" fill="url(#ttCenterGlow)" />
        </svg>

        {/* Minimal Glowing Elliptical Platform beneath cards */}
        <div className="tt-elliptical-platform" aria-hidden="true" />

        {/* 3D Cards Perspective Track */}
        <div className="tt-tunnel-track">
          {TUNNEL_TESTIMONIALS.map((client, index) => {
            let offset = (index - activeIndex) % totalCards;
            if (offset > totalCards / 2) offset -= totalCards;
            if (offset < -totalCards / 2) offset += totalCards;

            const isCenter = offset === 0;
            const cardStyle = getCardStyle(index);

            return (
              <div
                key={client.id}
                className={`tt-card-wrapper ${isCenter ? 'is-active-center' : 'is-side-card'}`}
                style={cardStyle}
                onClick={() => handleCardClick(index, offset, client)}
                role="button"
                tabIndex={0}
                aria-label={`View testimonial of ${client.name} from ${client.company}`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleCardClick(index, offset, client);
                  }
                }}
              >
                <div className="tt-card">
                  {/* Top Poster Area */}
                  <div className="tt-card-poster">
                    <img
                      src={client.image}
                      alt={`${client.name} — ${client.company}`}
                      className="tt-poster-img"
                      loading="lazy"
                    />

                    {/* Dark gradient overlay for text readability */}
                    <div className="tt-poster-gradient" aria-hidden="true" />

                    {/* Top Right Duration Pill */}
                    <div className="tt-duration-pill" aria-label={`Duration ${client.duration}`}>
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <polygon points="23 7 16 12 23 17 23 7" fill="currentColor" />
                        <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
                      </svg>
                      <span>{client.duration}</span>
                    </div>

                    {/* Frosted Glass Play Button */}
                    <button
                      type="button"
                      className="tt-play-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        if (onOpenVideo) onOpenVideo(client);
                      }}
                      aria-label={`Play ${client.name}'s testimonial video`}
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                        <polygon points="6,3 20,12 6,21" />
                      </svg>
                    </button>

                    {/* Bottom-left Quote Tag "Client Testimonial" */}
                    <div className="tt-quote-tag" aria-hidden="true">
                      <span className="tt-quote-symbol">“</span>
                      <span className="tt-quote-label">Client Testimonial</span>
                    </div>
                  </div>

                  {/* Bottom Info Area */}
                  <div className="tt-card-info">
                    {/* Category with icon */}
                    <div className="tt-category-row">
                      <span className="tt-category-icon">
                        {renderCategoryIcon(client.categoryIcon)}
                      </span>
                      <span className="tt-category-text">{client.category}</span>
                    </div>

                    {/* Client Name */}
                    <h3 className="tt-client-name">{client.name}</h3>

                    {/* Subtitle / Company */}
                    <p className="tt-client-company">{client.company}</p>

                    {/* Bottom-Right Arrow Action Button */}
                    <div
                      className="tt-arrow-action-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        if (onOpenVideo) onOpenVideo(client);
                      }}
                      aria-hidden="true"
                    >
                      <ArrowUpRight size={17} strokeWidth={2.4} />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 3. MINIMAL BOTTOM NAVIGATION CONTROLS */}
      <div className="tt-controls-bar">
        {/* Previous Button */}
        <button
          type="button"
          className="tt-nav-arrow-btn"
          onClick={prevCard}
          aria-label="Previous client testimonial"
        >
          <ChevronLeft size={20} strokeWidth={2.2} />
        </button>

        {/* Pagination Dots / Pills */}
        <div className="tt-pagination-wrap" role="tablist" aria-label="Testimonial slides">
          {TUNNEL_TESTIMONIALS.map((client, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={client.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`tt-page-dot ${isActive ? 'is-active' : ''}`}
                onClick={() => setActiveIndex(idx)}
                aria-label={`Jump to ${client.name}`}
              />
            );
          })}
        </div>

        {/* Next Button */}
        <button
          type="button"
          className="tt-nav-arrow-btn"
          onClick={nextCard}
          aria-label="Next client testimonial"
        >
          <ChevronRight size={20} strokeWidth={2.2} />
        </button>

        {/* Auto-Play Toggle (Accessible Control) */}
        <button
          type="button"
          className="tt-autoplay-toggle"
          onClick={() => setIsAutoPlaying((prev) => !prev)}
          aria-label={isAutoPlaying ? 'Pause automatic slideshow' : 'Start automatic slideshow'}
          title={isAutoPlaying ? 'Pause slideshow' : 'Play slideshow'}
        >
          {isAutoPlaying ? (
            <Pause size={14} strokeWidth={2.4} />
          ) : (
            <Play size={14} fill="currentColor" strokeWidth={2.4} />
          )}
        </button>
      </div>
    </div>
  );
};

export default TestimonialTunnel;
