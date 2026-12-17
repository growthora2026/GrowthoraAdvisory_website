'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Play } from 'lucide-react';
import '../../styles/cylindricalTestimonialRing.css';

// High-resolution local image fallbacks for all 16 client stories
const LOCAL_POSTER_MAP = {
  1: '/testimonial/1.jpg',
  2: '/testimonial/2.jpg',
  3: '/testimonial/3.jpg',
  4: '/testimonial/4.jpg',
  5: '/testimonial/5.webp',
  6: '/testimonial/6.webp',
  7: '/testimonial/7.webp',
  8: '/testimonial/8.webp',
  9: '/testimonial/9.png',
  10: '/testimonial/10.webp',
  11: '/testimonial/11.webp',
  12: '/testimonial/12.png',
  13: '/testimonial/13.png',
  14: '/testimonial/14.png',
  15: '/testimonial/15.png',
  16: '/testimonial/16.png',
  17: '/testimonial/17.png',
  18: '/testimonial/18.webp'
};

// Fast local video fallbacks for all 16 client stories
const LOCAL_VIDEO_MAP = {
  1: '/testimonial/1.mp4',
  2: '/testimonial/2.mp4',
  3: '/testimonial/3.mp4',
  4: '/testimonial/4.mp4',
  5: '/testimonial/5.mp4',
  6: '/testimonial/6.mp4',
  7: '/testimonial/7.mp4',
  8: '/testimonial/8.mp4',
  9: '/testimonial/9.mp4',
  10: '/testimonial/10.mov',
  11: '/testimonial/11.mov',
  12: '/testimonial/12.mov',
  13: '/testimonial/13.mov',
  14: '/testimonial/14.mov',
  15: '/testimonial/15.mov',
  16: '/testimonial/16.mov',
  17: '/testimonial/17.mov',
  18: '/testimonial/18.mp4'
};

const HOLD_DURATION = 3000; // 3 seconds hold per card
const SLIDE_DURATION = 900; // 900ms smooth cinematic ease transition

// Cinematic cubic bezier easing function (ease-in-out)
const easeInOutCubic = (t) => {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
};

export const CylindricalTestimonialRing = ({
  clientVideos = [],
  activeIndex = 0,
  onSelectClient,
  onHoverClient,
  onHoverEnd,
  onPlayVideo,
  isVideoModalOpen = false
}) => {
  const [isPaused, setIsPaused] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [viewportWidth, setViewportWidth] = useState(
    typeof window !== 'undefined' ? window.innerWidth : 1440
  );
  const [isInView, setIsInView] = useState(true);

  const containerRef = useRef(null);
  const ringStageRef = useRef(null);
  const cardsRefs = useRef([]);
  const inlineVideoRefs = useRef({});

  const totalCards = clientVideos.length;
  const stepAngle = totalCards > 0 ? (2 * Math.PI) / totalCards : 0;

  // Animation state machine stored in refs for 60 FPS accuracy without React re-render lag
  const rotationAngleRef = useRef(-activeIndex * stepAngle);
  const phaseRef = useRef('HOLDING'); // 'HOLDING' | 'SLIDING'
  const phaseStartTimeRef = useRef(performance.now());
  const remainingHoldTimeRef = useRef(HOLD_DURATION);
  const remainingSlideTimeRef = useRef(SLIDE_DURATION);
  const slideStartAngleRef = useRef(0);
  const slideTargetAngleRef = useRef(0);

  const animationFrameRef = useRef(null);
  const isHoveredRef = useRef(false);
  const isModalOpenRef = useRef(isVideoModalOpen);

  // Touch swipe refs
  const touchStartXRef = useRef(0);
  const touchStartYRef = useRef(0);
  const isTouchDraggingRef = useRef(false);

  // Sync ref with modal prop
  useEffect(() => {
    isModalOpenRef.current = isVideoModalOpen;
  }, [isVideoModalOpen]);

  // Sync angle if activeIndex is changed externally (e.g. from parent initial mount or external select)
  const prevActiveIndexPropRef = useRef(activeIndex);
  useEffect(() => {
    if (prevActiveIndexPropRef.current !== activeIndex && totalCards > 0) {
      prevActiveIndexPropRef.current = activeIndex;
      // Only initiate smooth slide if not already on that card
      const targetCardAngle = -activeIndex * stepAngle;
      const currentAngle = rotationAngleRef.current;
      let diff = (targetCardAngle - currentAngle) % (2 * Math.PI);
      if (diff > Math.PI) diff -= 2 * Math.PI;
      if (diff < -Math.PI) diff += 2 * Math.PI;

      if (Math.abs(diff) > 0.02 && !isHoveredRef.current && !isModalOpenRef.current) {
        slideStartAngleRef.current = currentAngle;
        slideTargetAngleRef.current = currentAngle + diff;
        remainingSlideTimeRef.current = SLIDE_DURATION;
        phaseStartTimeRef.current = performance.now();
        phaseRef.current = 'SLIDING';
      }
    }
  }, [activeIndex, stepAngle, totalCards]);

  // Window resize handler
  useEffect(() => {
    const handleResize = () => setViewportWidth(window.innerWidth);
    window.addEventListener('resize', handleResize, { passive: true });
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // IntersectionObserver to pause when offscreen
  useEffect(() => {
    if (!containerRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.15 }
    );
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  // Responsive radius calculation
  const getRadius = useCallback(() => {
    if (viewportWidth <= 480) return 185;
    if (viewportWidth <= 768) return 235;
    if (viewportWidth <= 1024) return 275;
    if (viewportWidth <= 1280) return 310;
    return 340;
  }, [viewportWidth]);

  // Update card DOM transforms directly inside requestAnimationFrame (60 FPS, 0 React re-renders)
  const updateCardsTransforms = useCallback(() => {
    if (totalCards === 0) return 0;
    const radius = getRadius();
    const currentAngle = rotationAngleRef.current;

    let closestIndex = 0;
    let maxCos = -2;

    cardsRefs.current.forEach((el, index) => {
      if (!el) return;

      const cardAngle = currentAngle + index * stepAngle;
      const sin = Math.sin(cardAngle);
      const cos = Math.cos(cardAngle);

      // Keep track of the front-facing card (closest to viewer)
      if (cos > maxCos) {
        maxCos = cos;
        closestIndex = index;
      }

      // X, Z coordinates along cylinder
      const x = radius * sin;
      // Z position: 0 at front-most, -2*radius at deepest
      const z = radius * (cos - 1);
      // Rotation facing outwards from cylinder
      const rotateYDeg = -cardAngle * (180 / Math.PI);

      // Depth calculations
      const normalizedZ = (cos + 1) / 2; // 0 to 1
      const isCardHovered = hoveredIndex === index;

      // Front card scale up, back card scale down
      let scale = 0.74 + 0.32 * normalizedZ;
      let extraZ = 0;
      let rotateXDeg = 0;

      if (isCardHovered) {
        scale *= 1.06;
        extraZ = 35;
        rotateXDeg = 2.5;
      }

      // Visual attributes
      const zIndex = Math.round(100 * normalizedZ) + (isCardHovered ? 60 : 0);
      const opacity = Math.max(0.25, 0.35 + 0.65 * normalizedZ);
      const brightness = 0.75 + 0.25 * normalizedZ;

      el.style.transform = `translate3d(${x.toFixed(1)}px, 0px, ${(z + extraZ).toFixed(1)}px) rotateY(${rotateYDeg.toFixed(1)}deg) rotateX(${rotateXDeg}deg) scale(${scale.toFixed(3)})`;
      el.style.zIndex = zIndex;
      el.style.opacity = opacity.toFixed(2);
      el.style.filter = isCardHovered ? 'none' : `brightness(${brightness.toFixed(2)})`;
    });

    return closestIndex;
  }, [totalCards, stepAngle, getRadius, hoveredIndex]);

  // Main Stepped Animation Engine (Hold 3s -> Slide 900ms Left -> Hold 3s -> Repeat)
  useEffect(() => {
    let animId;
    let lastAnimTime = performance.now();

    const animate = (currentTime) => {
      const deltaTime = Math.min(currentTime - lastAnimTime, 100);
      lastAnimTime = currentTime;

      const shouldPause =
        isPaused ||
        isHoveredRef.current ||
        isModalOpenRef.current ||
        !isInView ||
        isTouchDraggingRef.current;

      if (shouldPause) {
        // While paused/hovered, preserve remaining duration so we resume from the exact position
        if (phaseRef.current === 'HOLDING') {
          // decrement hold time gracefully
          remainingHoldTimeRef.current = Math.max(
            200,
            remainingHoldTimeRef.current - deltaTime
          );
        } else if (phaseRef.current === 'SLIDING') {
          // decrement slide time gracefully
          remainingSlideTimeRef.current = Math.max(
            150,
            remainingSlideTimeRef.current - deltaTime
          );
        }
        phaseStartTimeRef.current = currentTime;
      } else {
        // Normal Stepped Cycling: Hold -> Smooth Slide -> Hold -> Repeat
        if (phaseRef.current === 'HOLDING') {
          const elapsed = currentTime - phaseStartTimeRef.current;
          if (elapsed >= remainingHoldTimeRef.current) {
            // Trigger transition to the NEXT card (sliding left, next card comes from right)
            phaseRef.current = 'SLIDING';
            phaseStartTimeRef.current = currentTime;
            remainingHoldTimeRef.current = HOLD_DURATION;
            remainingSlideTimeRef.current = SLIDE_DURATION;
            slideStartAngleRef.current = rotationAngleRef.current;
            // Subtracting stepAngle rotates the cylinder so current card moves left, next card enters center
            slideTargetAngleRef.current = rotationAngleRef.current - stepAngle;
          }
        } else if (phaseRef.current === 'SLIDING') {
          const elapsed = currentTime - phaseStartTimeRef.current;
          const progress = Math.min(1, elapsed / remainingSlideTimeRef.current);
          const eased = easeInOutCubic(progress);

          rotationAngleRef.current =
            slideStartAngleRef.current +
            (slideTargetAngleRef.current - slideStartAngleRef.current) * eased;

          if (progress >= 1) {
            // Slide completed: lock exactly on target angle
            rotationAngleRef.current = slideTargetAngleRef.current;
            phaseRef.current = 'HOLDING';
            phaseStartTimeRef.current = currentTime;
            remainingHoldTimeRef.current = HOLD_DURATION;
            remainingSlideTimeRef.current = SLIDE_DURATION;

            // Recalculate normalized center active index
            const rawIndex = Math.round(-rotationAngleRef.current / stepAngle);
            const newCenterIndex =
              ((rawIndex % totalCards) + totalCards) % totalCards;
            prevActiveIndexPropRef.current = newCenterIndex;

            if (onSelectClient) {
              onSelectClient(newCenterIndex, clientVideos[newCenterIndex]);
            }
          }
        }
      }

      updateCardsTransforms();
      animId = requestAnimationFrame(animate);
    };

    animId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animId);
  }, [isPaused, isInView, totalCards, stepAngle, clientVideos, onSelectClient, updateCardsTransforms]);

  // Rotate smoothly to bring any clicked or swiped card to front center
  const rotateToCard = (targetIndex) => {
    if (totalCards === 0) return;
    const currentAngle = rotationAngleRef.current;
    const targetCardAngle = -targetIndex * stepAngle;

    // Shortest angular distance
    let diff = (targetCardAngle - currentAngle) % (2 * Math.PI);
    if (diff > Math.PI) diff -= 2 * Math.PI;
    if (diff < -Math.PI) diff += 2 * Math.PI;

    slideStartAngleRef.current = currentAngle;
    slideTargetAngleRef.current = currentAngle + diff;
    remainingSlideTimeRef.current = Math.min(
      900,
      Math.max(500, Math.abs(diff / stepAngle) * 600)
    );
    phaseStartTimeRef.current = performance.now();
    phaseRef.current = 'SLIDING';

    prevActiveIndexPropRef.current = targetIndex;
    if (onSelectClient) {
      onSelectClient(targetIndex, clientVideos[targetIndex]);
    }
  };

  // Next and Previous card triggers
  const slideNext = () => {
    slideStartAngleRef.current = rotationAngleRef.current;
    slideTargetAngleRef.current = rotationAngleRef.current - stepAngle;
    remainingSlideTimeRef.current = SLIDE_DURATION;
    phaseStartTimeRef.current = performance.now();
    phaseRef.current = 'SLIDING';
  };

  const slidePrev = () => {
    slideStartAngleRef.current = rotationAngleRef.current;
    slideTargetAngleRef.current = rotationAngleRef.current + stepAngle;
    remainingSlideTimeRef.current = SLIDE_DURATION;
    phaseStartTimeRef.current = performance.now();
    phaseRef.current = 'SLIDING';
  };

  // Hover Interactions: Immediately pause carousel & auto-play muted preview video inside card
  const handleCardMouseEnter = (index, client) => {
    isHoveredRef.current = true;
    setHoveredIndex(index);

    if (onHoverClient) {
      onHoverClient(index, client);
    }

    // Play inline video preview if element exists
    const videoEl = inlineVideoRefs.current[index];
    if (videoEl) {
      videoEl.muted = true;
      videoEl.currentTime = 0;
      videoEl.play().catch(() => {});
    }
  };

  const handleCardMouseLeave = () => {
    isHoveredRef.current = false;
    setHoveredIndex(null);

    // Stop and reset all inline video previews
    Object.values(inlineVideoRefs.current).forEach((videoEl) => {
      if (videoEl) {
        try {
          videoEl.pause();
          videoEl.currentTime = 0;
        } catch (e) {}
      }
    });

    if (onHoverEnd) {
      onHoverEnd();
    }
  };

  // Card click: opens full video modal or brings card to center
  const handleCardClick = (index, client) => {
    rotateToCard(index);
    if (onPlayVideo) {
      onPlayVideo(client);
    }
  };

  // Touch Swipe Handlers for mobile & tablet
  const handleTouchStart = (e) => {
    isTouchDraggingRef.current = true;
    touchStartXRef.current = e.touches[0].clientX;
    touchStartYRef.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e) => {
    if (!isTouchDraggingRef.current) return;
    isTouchDraggingRef.current = false;

    const touchEndX = e.changedTouches[0].clientX;
    const touchEndY = e.changedTouches[0].clientY;
    const deltaX = touchStartXRef.current - touchEndX;
    const deltaY = touchStartYRef.current - touchEndY;

    // Only handle horizontal swipes if predominantly horizontal
    if (Math.abs(deltaX) > 40 && Math.abs(deltaX) > Math.abs(deltaY)) {
      if (deltaX > 0) {
        // Swiped left -> advance to next card
        slideNext();
      } else {
        // Swiped right -> go to previous card
        slidePrev();
      }
    }
  };

  // Keyboard navigation
  const handleKeyDown = (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      slidePrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      slideNext();
    } else if (e.key === ' ') {
      e.preventDefault();
      setIsPaused((prev) => !prev);
    }
  };

  return (
    <div
      className="ctr-root"
      ref={containerRef}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="region"
      aria-label="3D Cylindrical Client Testimonials Ring"
    >
      {/* Keyboard-only Accessible Pause/Resume Control (visible only on focus-visible) */}
      <button
        type="button"
        className="ctr-sr-btn"
        onClick={() => setIsPaused((prev) => !prev)}
        aria-label={isPaused ? 'Resume 3D Ring carousel' : 'Pause 3D Ring carousel'}
      >
        {isPaused ? 'Resume Testimonials' : 'Pause Testimonials'}
      </button>

      {/* 3D Cylindrical Ring Stage */}
      <div
        className="ctr-stage"
        ref={ringStageRef}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {/* Subtle glowing elliptical floor shadow */}
        <div className="ctr-floor-shadow" aria-hidden="true" />

        {/* 3D Ring Cylinder Canvas */}
        <div className="ctr-cylinder">
          {clientVideos.map((client, index) => {
            const isHovered = hoveredIndex === index;
            const isActive = activeIndex === index;
            const posterSrc = LOCAL_POSTER_MAP[client.id] || client.posterUrl;
            const videoSrc = LOCAL_VIDEO_MAP[client.id] || client.videoUrl;

            // Extract short quote snippet for card
            const quoteSnippet =
              client.quote && client.quote.length > 90
                ? `${client.quote.substring(0, 85)}...`
                : client.quote;

            return (
              <div
                key={client.id || index}
                ref={(el) => (cardsRefs.current[index] = el)}
                className={`ctr-card-3d ${isActive ? 'is-active-client' : ''} ${isHovered ? 'is-hovered' : ''}`}
                onMouseEnter={() => handleCardMouseEnter(index, client)}
                onMouseLeave={handleCardMouseLeave}
                onClick={() => handleCardClick(index, client)}
                role="button"
                tabIndex={0}
                aria-label={`View ${client.name} testimonial: ${client.tag}`}
              >
                <article className="ctr-card-inner">
                  {/* Top Branding & Header */}
                  <div className="ctr-card-head">
                    <div className="ctr-brand-row">
                      <span className="ctr-brand-logo-icon">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                          <circle cx="12" cy="12" r="10" stroke="#FF6B00" strokeWidth="2.5" />
                          <circle cx="12" cy="12" r="4" fill="#FF6B00" />
                        </svg>
                      </span>
                      <span className="ctr-brand-text">GROWTHORA</span>
                    </div>
                    <span className="ctr-card-badge-title">Client Testimonial</span>
                  </div>

                  {/* Card Quote Snippet */}
                  <div className="ctr-card-quote-box">
                    {quoteSnippet && (
                      <>
                        <span className="ctr-quote-mark" aria-hidden="true">“</span>
                        <p className="ctr-quote-text">{quoteSnippet}</p>
                      </>
                    )}
                  </div>

                  {/* Center Frosted Play Button Trigger */}
                  <div className="ctr-play-wrapper">
                    <button
                      type="button"
                      className="ctr-card-play-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleCardClick(index, client);
                      }}
                      aria-label={`Play full video testimonial of ${client.name}`}
                    >
                      <Play size={13} fill="currentColor" />
                    </button>
                  </div>

                  {/* Bottom Portrait & Client Name/Category */}
                  <div className="ctr-card-portrait-box">
                    {/* Hover-to-Play Video inside Card Container */}
                    {isHovered && videoSrc ? (
                      <video
                        ref={(el) => {
                          inlineVideoRefs.current[index] = el;
                          if (el) {
                            el.muted = true;
                            el.playsInline = true;
                            el.loop = true;
                            el.play().catch(() => {});
                          }
                        }}
                        src={videoSrc}
                        poster={posterSrc}
                        muted
                        playsInline
                        autoPlay
                        loop
                        className="ctr-card-inline-video"
                        aria-hidden="true"
                      />
                    ) : (
                      <img
                        src={posterSrc}
                        alt={client.name}
                        className="ctr-card-photo"
                        loading="lazy"
                      />
                    )}

                    <div className="ctr-card-gradient" aria-hidden="true" />
                    <div className="ctr-card-meta">
                      <h4 className="ctr-card-name">{client.name}</h4>
                      <span className="ctr-card-tag">{client.tag}</span>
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

export default CylindricalTestimonialRing;
