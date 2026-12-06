'use client';

import { useRef, useEffect, useState, useCallback } from 'react';
import { gsap } from 'gsap';

/* -------------------------------------------------------------------------- */
/*  Types                                                                     */
/* -------------------------------------------------------------------------- */

export interface FlowingMenuItem {
  link: string;
  text: string;
  image: string;
}

export interface FlowingMenuProps {
  items?: FlowingMenuItem[];
  /** Duration of the marquee loop in seconds (lower = faster). */
  speed?: number;
  /** Static menu text color. */
  textColor?: string;
  /** Container background. */
  bgColor?: string;
  /** Marquee overlay background. */
  marqueeBgColor?: string;
  /** Marquee text color. */
  marqueeTextColor?: string;
  /** Divider line color between items. */
  borderColor?: string;
}

/* -------------------------------------------------------------------------- */
/*  Inline styles - avoids CSS file processing issues with Tailwind v4        */
/* -------------------------------------------------------------------------- */

const styles = {
  wrap: {
    width: '100%',
    height: '100%',
    overflow: 'hidden',
    borderRadius: '16px',
  } as React.CSSProperties,

  nav: {
    display: 'flex',
    flexDirection: 'column',
    height: '100%',
    margin: 0,
    padding: 0,
  } as React.CSSProperties,

  item: {
    flex: 1,
    position: 'relative',
    overflow: 'hidden',
    textAlign: 'center',
    borderTop: '1px solid',
    isolation: 'isolate',
  } as React.CSSProperties,

  itemFirst: {
    flex: 1,
    position: 'relative',
    overflow: 'hidden',
    textAlign: 'center',
    borderTop: 'none',
    isolation: 'isolate',
  } as React.CSSProperties,

  link: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
    position: 'relative',
    cursor: 'pointer',
    textTransform: 'uppercase',
    textDecoration: 'none',
    whiteSpace: 'normal',
    textAlign: 'center',
    padding: '0 12px',
    fontFamily: 'var(--font-display)',
    fontWeight: 600,
    fontSize: 'clamp(0.7rem, 3.5vw, 1.75rem)',
    letterSpacing: '-0.02em',
    lineHeight: 1.2,
  } as React.CSSProperties,

  marquee: {
    position: 'absolute',
    top: '-1px',
    left: 0,
    overflow: 'hidden',
    width: '100%',
    height: 'calc(100% + 2px)',
    pointerEvents: 'none',
    transform: 'translate3d(0, 101%, 0)',
    backfaceVisibility: 'hidden',
    WebkitBackfaceVisibility: 'hidden',
  } as React.CSSProperties,

  marqueeInnerWrap: {
    height: '100%',
    width: '100%',
    overflow: 'hidden',
  } as React.CSSProperties,

  marqueeInner: {
    display: 'flex',
    alignItems: 'center',
    position: 'relative',
    height: '100%',
    width: 'fit-content',
    willChange: 'transform',
  } as React.CSSProperties,

  marqueePart: {
    display: 'flex',
    alignItems: 'center',
    flexShrink: 0,
  } as React.CSSProperties,

  marqueeSpan: {
    whiteSpace: 'nowrap',
    textTransform: 'uppercase',
    fontFamily: 'var(--font-display)',
    fontWeight: 600,
    fontSize: 'clamp(0.875rem, 3vh, 1.5rem)',
    letterSpacing: '-0.01em',
    lineHeight: 1,
    padding: '0 1vw',
  } as React.CSSProperties,

  marqueeImg: {
    width: '15vw',
    minWidth: '120px',
    maxWidth: '200px',
    height: '6vh',
    minHeight: '48px',
    margin: '0 2vw',
    borderRadius: '50px',
    backgroundSize: 'cover',
    backgroundPosition: '50% 50%',
  } as React.CSSProperties,
};

/* -------------------------------------------------------------------------- */
/*  FlowingMenu                                                               */
/* -------------------------------------------------------------------------- */

export default function FlowingMenu({
  items = [],
  speed = 15,
  textColor = '#fff',
  bgColor = 'var(--color-evergreen-900)',
  marqueeBgColor = 'var(--color-brass-600)',
  marqueeTextColor = '#fff',
  borderColor = 'var(--color-evergreen-700)',
}: FlowingMenuProps) {
  return (
    <div style={{ ...styles.wrap, backgroundColor: bgColor }}>
      <nav style={styles.nav}>
        {items.map((item, idx) => (
          <MenuItem
            key={idx}
            index={idx}
            {...item}
            speed={speed}
            textColor={textColor}
            marqueeBgColor={marqueeBgColor}
            marqueeTextColor={marqueeTextColor}
            borderColor={borderColor}
          />
        ))}
      </nav>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  MenuItem (internal)                                                       */
/* -------------------------------------------------------------------------- */

interface MenuItemProps extends FlowingMenuItem {
  index: number;
  speed: number;
  textColor: string;
  marqueeBgColor: string;
  marqueeTextColor: string;
  borderColor: string;
}

function MenuItem({
  link,
  text,
  image,
  index,
  speed,
  textColor,
  marqueeBgColor,
  marqueeTextColor,
  borderColor,
}: MenuItemProps) {
  const itemRef = useRef<HTMLDivElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);
  const marqueeInnerRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<gsap.core.Tween | null>(null);
  const [repetitions, setRepetitions] = useState(4);

  const animationDefaults = { duration: 0.6, ease: 'expo' };

  const distMetric = useCallback((x: number, y: number, x2: number, y2: number) => {
    const xDiff = x - x2;
    const yDiff = y - y2;
    return xDiff * xDiff + yDiff * yDiff;
  }, []);

  const findClosestEdge = useCallback(
    (mouseX: number, mouseY: number, width: number, height: number) => {
      const topEdgeDist = distMetric(mouseX, mouseY, width / 2, 0);
      const bottomEdgeDist = distMetric(mouseX, mouseY, width / 2, height);
      return topEdgeDist < bottomEdgeDist ? 'top' : 'bottom';
    },
    [distMetric],
  );

  /* Recalculate how many copies are needed to fill the viewport seamlessly */
  useEffect(() => {
    const calculateRepetitions = () => {
      if (!marqueeInnerRef.current) return;
      const parts = marqueeInnerRef.current.querySelectorAll('[data-marquee-part]');
      const marqueeContent = parts[0] as HTMLElement | undefined;
      if (!marqueeContent) return;

      const contentWidth = marqueeContent.offsetWidth;
      if (contentWidth === 0) return;
      const viewportWidth = window.innerWidth;
      const needed = Math.ceil(viewportWidth / contentWidth) + 2;
      setRepetitions(Math.max(4, needed));
    };

    calculateRepetitions();
    window.addEventListener('resize', calculateRepetitions);
    return () => window.removeEventListener('resize', calculateRepetitions);
  }, [text, image]);

  /* Set up the infinite marquee animation */
  useEffect(() => {
    const setupMarquee = () => {
      if (!marqueeInnerRef.current) return;
      const parts = marqueeInnerRef.current.querySelectorAll('[data-marquee-part]');
      const marqueeContent = parts[0] as HTMLElement | undefined;
      if (!marqueeContent) return;

      const contentWidth = marqueeContent.offsetWidth;
      if (contentWidth === 0) return;

      if (animationRef.current) {
        animationRef.current.kill();
      }

      animationRef.current = gsap.to(marqueeInnerRef.current, {
        x: -contentWidth,
        duration: speed,
        ease: 'none',
        repeat: -1,
      });
    };

    const timer = setTimeout(setupMarquee, 100);
    return () => {
      clearTimeout(timer);
      if (animationRef.current) {
        animationRef.current.kill();
      }
    };
  }, [text, image, repetitions, speed]);

  /* Edge-detecting hover enter */
  const handleMouseEnter = (ev: React.MouseEvent) => {
    if (!itemRef.current || !marqueeRef.current || !marqueeInnerRef.current) return;
    const rect = itemRef.current.getBoundingClientRect();
    const x = ev.clientX - rect.left;
    const y = ev.clientY - rect.top;
    const edge = findClosestEdge(x, y, rect.width, rect.height);

    gsap
      .timeline({ defaults: animationDefaults })
      .set(marqueeRef.current, { y: edge === 'top' ? '-101%' : '101%' }, 0)
      .set(marqueeInnerRef.current, { y: edge === 'top' ? '101%' : '-101%' }, 0)
      .to([marqueeRef.current, marqueeInnerRef.current], { y: '0%' }, 0);
  };

  /* Edge-detecting hover leave */
  const handleMouseLeave = (ev: React.MouseEvent) => {
    if (!itemRef.current || !marqueeRef.current || !marqueeInnerRef.current) return;
    const rect = itemRef.current.getBoundingClientRect();
    const x = ev.clientX - rect.left;
    const y = ev.clientY - rect.top;
    const edge = findClosestEdge(x, y, rect.width, rect.height);

    gsap
      .timeline({ defaults: animationDefaults })
      .to(marqueeRef.current, { y: edge === 'top' ? '-101%' : '101%' }, 0)
      .to(marqueeInnerRef.current, { y: edge === 'top' ? '101%' : '-101%' }, 0);
  };

  const itemStyle = index === 0
    ? { ...styles.itemFirst, borderColor }
    : { ...styles.item, borderColor };

  return (
    <div ref={itemRef} style={itemStyle}>
      <a
        href={link}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{ ...styles.link, color: textColor }}
      >
        {text}
      </a>
      <div
        ref={marqueeRef}
        style={{ ...styles.marquee, backgroundColor: marqueeBgColor }}
      >
        <div style={styles.marqueeInnerWrap}>
          <div ref={marqueeInnerRef} style={styles.marqueeInner} aria-hidden="true">
            {[...Array(repetitions)].map((_, idx) => (
              <div data-marquee-part key={idx} style={{ ...styles.marqueePart, color: marqueeTextColor }}>
                <span style={styles.marqueeSpan}>{text}</span>
                <div
                  style={{
                    ...styles.marqueeImg,
                    backgroundImage: `url(${image})`,
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
