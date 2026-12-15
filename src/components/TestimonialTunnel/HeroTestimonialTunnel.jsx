'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  TrendingUp,
  Award,
  Building2,
  FileCheck,
  Sparkles,
  ArrowUpRight
} from 'lucide-react';
import '../../styles/heroTestimonialTunnel.css';

export const HERO_TUNNEL_CLIENTS = [
  {
    id: 'pragnesh',
    clientName: 'Pragnesh',
    name: 'Pragnesh',
    role: 'Founder, Shikhodiya Technology',
    company: 'Shikhodiya Technology',
    subtext: 'Shikhodiya Technology',
    category: 'Tech MSME & Subsidies',
    categoryIcon: 'FileCheck',
    duration: '2:03',
    poster: '/images/stories/pragnesh_clean.jpg',
    image: '/images/stories/pragnesh_clean.jpg',
    videoSrc: '/videos/hero/testimonial_3.mp4',
    videoUrl: '/videos/hero/testimonial_3.mp4',
    quote: 'Growthora guided us step-by-step through technology enterprise certifications, MSME benefits, and business financing with full transparency.'
  },
  {
    id: 'yoshita-saxena',
    clientName: 'Yoshita Saxena',
    name: 'Yoshita Saxena',
    role: 'President, Kastha Foundation',
    company: 'Kastha Foundation',
    subtext: 'Kastha Foundation',
    category: 'Institutional Grants',
    categoryIcon: 'Award',
    duration: '1:48',
    poster: '/images/stories/yoshita_saxena_clean.jpg',
    image: '/images/stories/yoshita_saxena_clean.jpg',
    videoSrc: '/videos/hero/testimonial_2.mp4',
    videoUrl: '/videos/hero/testimonial_2.mp4',
    quote: 'Growthora helped Kastha Foundation navigate institutional support, grants, and compliance with utmost professionalism and speed.'
  },
  {
    id: 'srinivas-rao',
    clientName: 'Srinivas Rao',
    name: 'Srinivas Rao',
    role: 'Naira Chemicals & Crop Protection Pvt. Ltd.',
    company: 'Naira Chemicals & Crop Protection Pvt. Ltd.',
    subtext: 'Naira Chemicals & Crop Protection Pvt. Ltd.',
    category: 'Startup India Certificate',
    categoryIcon: 'Award',
    duration: '1:12',
    poster: '/testimonial/26.jpg',
    image: '/testimonial/26.jpg',
    videoSrc: '/testimonial/26.mp4',
    videoUrl: '/testimonial/26.mp4',
    quote: 'Got my Startup India Certificate in just 48 hours with Growthora Advisory.'
  },
  {
    id: 'raj-shekhar',
    clientName: 'Raj Shekhar',
    name: 'Raj Shekhar',
    role: 'Founder, Strategic Scaling',
    company: 'Strategic Scaling',
    subtext: 'Strategic Scaling',
    category: 'Growth & Scale',
    categoryIcon: 'TrendingUp',
    duration: '2:16',
    poster: '/images/stories/raj_shekhar_clean.jpg',
    image: '/images/stories/raj_shekhar_clean.jpg',
    videoSrc: '/videos/hero/testimonial_1.mp4',
    videoUrl: '/videos/hero/testimonial_1.mp4',
    quote: 'Working with Growthora has been a game-changer for our business. Their strategic insights, professional approach and genuine commitment towards our growth have helped us scale with confidence.'
  },
  {
    id: 'neeraj-gupta',
    clientName: 'Neeraj Gupta',
    name: 'Neeraj Gupta',
    role: 'Founder, NG Foods',
    company: 'NG Foods',
    subtext: 'NG Foods',
    category: 'Business Expansion',
    categoryIcon: 'Sparkles',
    duration: '1:58',
    poster: '/images/stories/tunnel_neeraj_gupta.jpg',
    image: '/images/stories/tunnel_neeraj_gupta.jpg',
    videoSrc: '/testimonial/5.mp4',
    videoUrl: '/testimonial/5.mp4',
    quote: 'Secured our official recognition certificates and scaling capital through Growthora\'s structured documentation support and banking liaison.'
  },
  {
    id: 'sakshi-sharma',
    clientName: 'Sakshi Sharma',
    name: 'Sakshi Sharma',
    role: 'Founder, Unventa International',
    company: 'Unventa International',
    subtext: 'Unventa International',
    category: 'Startup India & Udyam',
    categoryIcon: 'FileCheck',
    duration: '2:15',
    poster: '/images/stories/sakshi_sharma.webp',
    image: '/images/stories/sakshi_sharma.webp',
    videoSrc: '/testimonial/10.mov',
    videoUrl: '/testimonial/10.mov',
    quote: 'Got our Startup India recognition and Udyam registration certificates completed with full clarity and zero delays.'
  },
  {
    id: 'web-gurumantra',
    clientName: 'Web Gurumantra',
    name: 'Web Gurumantra',
    role: 'Leadership, Web Gurumantra Co.',
    company: 'Web Gurumantra Co.',
    subtext: 'Web Gurumantra Co.',
    category: 'Business Setup & Funding',
    categoryIcon: 'Building2',
    duration: '2:20',
    poster: '/images/stories/web_gurumantra.webp',
    image: '/images/stories/web_gurumantra.webp',
    videoSrc: '/testimonial/4.mp4',
    videoUrl: '/testimonial/4.mp4',
    quote: 'A highly dependable partner for business registrations, government subsidies, and scaling capital. Exceptional responsiveness and guidance.'
  },
  {
    id: 'client-testimonial-18',
    clientName: 'Client Testimonial',
    name: 'Client Testimonial',
    role: 'Founder, Growthora Client',
    company: 'Growthora Client',
    subtext: 'Growthora Client',
    category: 'Client Testimonial',
    categoryIcon: 'Award',
    duration: '1:00',
    poster: '/testimonial/18.webp',
    image: '/testimonial/18.webp',
    videoSrc: '/testimonial/18.mp4',
    videoUrl: '/testimonial/18.mp4',
    quote: 'Growthora helped us navigate business registration, compliance, and growth support smoothly with end-to-end guidance.'
  }
];

const ANIMATION_INTERVAL = 4000; // 4 seconds

export const HeroTestimonialTunnel = ({ onOpenVideo, isVideoModalOpen = false }) => {
  // Center on Srinivas Rao (index 2, latest testimonial) by default
  const [activeIndex, setActiveIndex] = useState(2);
  const [isHovered, setIsHovered] = useState(false);
  const [hoveredCardIndex, setHoveredCardIndex] = useState(null);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [viewportWidth, setViewportWidth] = useState(
    typeof window !== 'undefined' ? window.innerWidth : 1440
  );

  const dragStartXRef = useRef(0);
  const currentDragXRef = useRef(0);
  const containerRef = useRef(null);
  
  // High-precision pause/resume tracking
  const timerRef = useRef(null);
  const startTimeRef = useRef(Date.now());
  const remainingTimeRef = useRef(ANIMATION_INTERVAL);

  const totalCards = HERO_TUNNEL_CLIENTS.length;

  useEffect(() => {
    const handleResize = () => setViewportWidth(window.innerWidth);
    window.addEventListener('resize', handleResize, { passive: true });
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const nextCard = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % totalCards);
  }, [totalCards]);

  const prevCard = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + totalCards) % totalCards);
  }, [totalCards]);

  // Timer start helper
  const startTimer = useCallback((delay) => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    startTimeRef.current = Date.now();
    remainingTimeRef.current = delay;

    timerRef.current = setTimeout(() => {
      nextCard();
      remainingTimeRef.current = ANIMATION_INTERVAL;
      startTimer(ANIMATION_INTERVAL);
    }, delay);
  }, [nextCard]);

  // Timer pause helper
  const pauseTimer = useCallback(() => {
    if (timerRef.current) {
      const elapsed = Date.now() - startTimeRef.current;
      remainingTimeRef.current = Math.max(500, remainingTimeRef.current - elapsed);
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  // Main animation lifecycle with seamless pause/resume
  useEffect(() => {
    const shouldPause = isHovered || isDragging || isVideoModalOpen;

    if (shouldPause) {
      pauseTimer();
    } else {
      startTimer(remainingTimeRef.current);
    }

    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [isHovered, isDragging, isVideoModalOpen, pauseTimer, startTimer]);

  // Keyboard navigation when in view
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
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
    setDragOffset(clientX - dragStartXRef.current);
  };

  const handleDragEnd = () => {
    if (!isDragging) return;
    const diff = currentDragXRef.current - dragStartXRef.current;
    const threshold = 38;

    if (diff < -threshold) {
      nextCard();
    } else if (diff > threshold) {
      prevCard();
    }

    setIsDragging(false);
    setDragOffset(0);
  };

  const handleCardClick = (index, offset, client) => {
    if (Math.abs(dragOffset) > 8) return;

    if (offset === 0) {
      // Centre card clicked -> open video modal
      if (onOpenVideo) onOpenVideo(client);
    } else {
      // Side card clicked -> rotate smoothly to centre
      setActiveIndex(index);
    }
  };

  // 3D Geometry calculation tailored for hero showcase (6 cards)
  const getCardStyle = (index) => {
    let offset = (index - activeIndex) % totalCards;
    if (offset > totalCards / 2) offset -= totalCards;
    if (offset <= -totalCards / 2) offset += totalCards;

    const absOffset = Math.abs(offset);
    const sign = offset === 0 ? 0 : offset / absOffset;

    // Responsive horizontal and depth step configuration
    let xSpacing = 152;
    let zSpacing = 72;
    let yRot = 20;
    let scaleStep = 0.14;

    if (viewportWidth <= 480) {
      xSpacing = 84;
      zSpacing = 46;
      yRot = 16;
      scaleStep = 0.18;
    } else if (viewportWidth <= 768) {
      xSpacing = 120;
      zSpacing = 58;
      yRot = 18;
      scaleStep = 0.16;
    } else if (viewportWidth <= 1024) {
      xSpacing = 120;
      zSpacing = 60;
      yRot = 18;
      scaleStep = 0.15;
    } else if (viewportWidth <= 1280) {
      xSpacing = 140;
      zSpacing = 66;
      yRot = 19;
      scaleStep = 0.14;
    }

    let translateX = 0;
    let translateZ = 0;
    let rotateYDeg = 0;
    let scale = 1;
    let zIndex = 50;
    let opacity = 1;
    let filter = 'none';

    if (absOffset === 0) {
      translateX = 0;
      translateZ = 0;
      rotateYDeg = 0;
      scale = 1;
      zIndex = 50;
      opacity = 1;
      filter = 'none';
    } else if (absOffset === 1) {
      translateX = sign * xSpacing;
      translateZ = -zSpacing;
      rotateYDeg = -sign * yRot;
      scale = 1 - scaleStep;
      zIndex = 40;
      opacity = 0.95;
      filter = 'brightness(0.96)';
    } else if (absOffset === 2) {
      translateX = sign * (xSpacing * 1.88);
      translateZ = -zSpacing * 1.95;
      rotateYDeg = -sign * (yRot * 1.7);
      scale = 1 - scaleStep * 2;
      zIndex = 30;
      opacity = 0.72;
      filter = 'brightness(0.88)';
    } else {
      // Horizon depth card (offset = 3)
      translateX = sign * (xSpacing * 2.45);
      translateZ = -zSpacing * 2.8;
      rotateYDeg = -sign * (yRot * 2.0);
      scale = Math.max(0.50, 1 - scaleStep * 3);
      zIndex = 20;
      opacity = 0.28;
      filter = 'brightness(0.78) blur(0.8px)';
    }

    const transform = `translate3d(${translateX}px, 0px, ${translateZ}px) rotateY(${rotateYDeg}deg) scale(${scale})`;

    return {
      transform,
      zIndex,
      opacity,
      filter,
      pointerEvents: absOffset > 2 ? 'none' : 'auto',
      cursor: 'pointer'
    };
  };

  const renderCategoryIcon = (iconName) => {
    switch (iconName) {
      case 'TrendingUp':
        return <TrendingUp size={13} strokeWidth={2.5} />;
      case 'Award':
        return <Award size={13} strokeWidth={2.5} />;
      case 'Building2':
        return <Building2 size={13} strokeWidth={2.5} />;
      case 'Sparkles':
        return <Sparkles size={13} strokeWidth={2.5} />;
      case 'FileCheck':
      default:
        return <FileCheck size={13} strokeWidth={2.5} />;
    }
  };

  return (
    <div
      className="htt-showcase"
      ref={containerRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setHoveredCardIndex(null);
        if (isDragging) handleDragEnd();
      }}
      aria-label="Interactive 3D Client Testimonials Tunnel"
    >
      {/* 3D Curved Perspective Stage */}
      <div
        className="htt-stage"
        onMouseDown={(e) => handleDragStart(e.clientX)}
        onMouseMove={(e) => handleDragMove(e.clientX)}
        onMouseUp={handleDragEnd}
        onTouchStart={(e) => {
          setIsHovered(true);
          handleDragStart(e.touches[0].clientX);
        }}
        onTouchMove={(e) => handleDragMove(e.touches[0].clientX)}
        onTouchEnd={() => {
          handleDragEnd();
          setIsHovered(false);
        }}
      >
        {/* Soft perspective background arches */}
        <svg
          className="htt-bg-curves"
          viewBox="0 0 740 380"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="httArchGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#FF6900" stopOpacity="0" />
              <stop offset="30%" stopColor="#FF6900" stopOpacity="0.22" />
              <stop offset="50%" stopColor="#FF8C42" stopOpacity="0.35" />
              <stop offset="70%" stopColor="#FF6900" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#FF6900" stopOpacity="0" />
            </linearGradient>
            <radialGradient id="httFloorGlow" cx="50%" cy="85%" r="60%">
              <stop offset="0%" stopColor="#FF6900" stopOpacity="0.18" />
              <stop offset="50%" stopColor="#FFD8B8" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#FFF8F2" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Perspective Arcs */}
          <ellipse cx="370" cy="360" rx="190" ry="110" stroke="url(#httArchGrad)" strokeWidth="1.3" strokeDasharray="5 4" />
          <ellipse cx="370" cy="375" rx="290" ry="160" stroke="url(#httArchGrad)" strokeWidth="1.4" />
          <ellipse cx="370" cy="390" rx="410" ry="210" stroke="url(#httArchGrad)" strokeWidth="1.2" opacity="0.6" />

          {/* Glowing floor */}
          <ellipse cx="370" cy="355" rx="310" ry="85" fill="url(#httFloorGlow)" />
        </svg>

        {/* Floating platform floor */}
        <div className="htt-floor-disc" aria-hidden="true" />

        {/* 3D Card Tunnel Track */}
        <div className="htt-track">
          {HERO_TUNNEL_CLIENTS.map((client, index) => {
            let offset = (index - activeIndex) % totalCards;
            if (offset > totalCards / 2) offset -= totalCards;
            if (offset <= -totalCards / 2) offset += totalCards;

            const isCenter = offset === 0;
            const isCardHovered = hoveredCardIndex === index;
            const cardStyle = getCardStyle(index);

            return (
              <div
                key={client.id}
                className={`htt-card-wrap ${isCenter ? 'is-center-active' : 'is-side-perspective'} ${isCardHovered ? 'is-card-hovered' : ''}`}
                style={cardStyle}
                onMouseEnter={() => {
                  setIsHovered(true);
                  setHoveredCardIndex(index);
                }}
                onMouseLeave={() => {
                  setHoveredCardIndex(null);
                }}
                onClick={() => handleCardClick(index, offset, client)}
                role="button"
                tabIndex={0}
                aria-label={`Testimonial of ${client.clientName} from ${client.company}`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleCardClick(index, offset, client);
                  }
                }}
              >
                <article className="htt-card">
                  {/* Upper Video Poster Area */}
                  <div className="htt-poster-wrap">
                    <img
                      src={client.poster}
                      alt={`${client.clientName} - ${client.company}`}
                      className="htt-poster-img"
                      loading="eager"
                    />

                    {/* Gradient overlay */}
                    <div className="htt-poster-grad" aria-hidden="true" />

                    {/* Top Right Duration Pill */}
                    <div className="htt-duration-tag">
                      <svg
                        width="11"
                        height="11"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <polygon points="23 7 16 12 23 17 23 7" fill="currentColor" />
                        <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
                      </svg>
                      <span>{client.duration}</span>
                    </div>

                    {/* Frosted Play Button */}
                    <button
                      type="button"
                      className="htt-play-trigger"
                      onClick={(e) => {
                        e.stopPropagation();
                        if (onOpenVideo) onOpenVideo(client);
                      }}
                      aria-label={`Play ${client.clientName}'s testimonial video`}
                    >
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                        <polygon points="6,3 20,12 6,21" />
                      </svg>
                    </button>

                    {/* Bottom-left Quote Badge */}
                    <div className="htt-quote-badge" aria-hidden="true">
                      <span className="htt-quote-mark">“</span>
                      <span className="htt-quote-text">Client Testimonial</span>
                    </div>
                  </div>

                  {/* Lower Information Panel */}
                  <div className="htt-info-panel">
                    <div className="htt-cat-row">
                      <span className="htt-cat-icon">
                        {renderCategoryIcon(client.categoryIcon)}
                      </span>
                      <span className="htt-cat-label">{client.category}</span>
                    </div>

                    <div className="htt-meta-row">
                      <div className="htt-name-box">
                        <h3 className="htt-client-name">{client.clientName}</h3>
                        <p className="htt-client-sub">{client.subtext}</p>
                      </div>

                      <button
                        type="button"
                        className="htt-arrow-btn"
                        onClick={(e) => {
                          e.stopPropagation();
                          if (onOpenVideo) onOpenVideo(client);
                        }}
                        aria-label={`View ${client.clientName} details`}
                      >
                        <ArrowUpRight size={15} strokeWidth={2.4} />
                      </button>
                    </div>
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default HeroTestimonialTunnel;
