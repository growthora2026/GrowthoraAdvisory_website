"use client";

import { useEffect, useRef, Children, type ReactNode } from "react";
import "./ScrollStack.css";

/* ── ScrollStackItem ─────────────────────────────────────────────────────── */
interface ScrollStackItemProps {
  children: ReactNode;
  itemClassName?: string;
  id?: string;
}

export const ScrollStackItem = ({
  children,
  itemClassName = "",
  id,
}: ScrollStackItemProps) => (
  <div id={id} className={`scroll-stack-item ${itemClassName}`.trim()}>
    {children}
  </div>
);

/* ── ScrollStack ─────────────────────────────────────────────────────────── */
interface ScrollStackProps {
  children: ReactNode;
  className?: string;
}

const easeOutCubic = (t: number): number => 1 - Math.pow(1 - t, 3);

const ScrollStack = ({ children, className = "" }: ScrollStackProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const lastRawRef = useRef(-1);
  const cardCount = Children.count(children);

  useEffect(() => {
    const section = sectionRef.current;
    const sticky = stickyRef.current;
    if (!section || !sticky) return;

    const cards = Array.from(
      sticky.querySelectorAll<HTMLElement>(".scroll-stack-item")
    );
    const fill = sticky.querySelector<HTMLElement>(".scroll-stack-fill");
    const n = cards.length;
    if (!n) return;

    cards.forEach((card, i) => {
      card.style.zIndex = String(i + 1);
      card.style.willChange = "transform";
      card.style.backfaceVisibility = "hidden";
      (card.style as CSSStyleDeclaration & { webkitBackfaceVisibility: string }).webkitBackfaceVisibility = "hidden";
    });

    const update = () => {
      const rect = section.getBoundingClientRect();
      const scrolled = -rect.top;
      const total = rect.height - window.innerHeight;
      const raw = Math.max(0, Math.min(1, scrolled / total));

      if (Math.abs(raw - lastRawRef.current) < 0.00005) return;
      lastRawRef.current = raw;

      cards.forEach((card, i) => {
        if (n === 1) {
          card.style.transform = "translate3d(0,0,0) scale(1)";
          return;
        }

        let tx: number;
        let sc: number;

        if (i === 0) {
          // Base card: very subtle shrink + left drift as stack builds
          const depth = Math.min(raw * (n - 1), n - 1);
          sc = 1 - depth * 0.018;
          tx = -depth * 1.2;
          card.style.transform = `translate3d(${tx.toFixed(3)}%, 0, 0) scale(${sc.toFixed(4)})`;
          return;
        }

        // Card i slides in during window [(i-1)/(n-1), i/(n-1)]
        const wStart = (i - 1) / (n - 1);
        const wEnd = i / (n - 1);
        const t = Math.max(0, Math.min(1, (raw - wStart) / (wEnd - wStart)));
        const eased = easeOutCubic(t);

        if (t < 1) {
          // Actively sliding in from right
          tx = (1 - eased) * 100;
          sc = 1;
        } else {
          // Fully entered - shift + compress as later cards arrive
          const later = Math.max(0, (raw - wEnd) * (n - 1));
          const behind = Math.min(later, n - 1 - i);
          sc = 1 - behind * 0.018;
          tx = -behind * 1.2;
        }

        card.style.transform = `translate3d(${tx.toFixed(3)}%, 0, 0) scale(${sc.toFixed(4)})`;
      });

      // Imperatively update progress fill (avoids React re-render on every scroll)
      if (fill) fill.style.height = `${(raw * 100).toFixed(1)}%`;
    };

    const onScroll = () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(update);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    update(); // paint initial state immediately

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`scroll-stack-section ${className}`.trim()}
      style={{ "--card-count": cardCount } as React.CSSProperties}
    >
      <div ref={stickyRef} className="scroll-stack-sticky">
        {children}

        {/* Slim progress track */}
        <div className="scroll-stack-track" aria-hidden="true">
          <div className="scroll-stack-fill" />
        </div>
      </div>
    </section>
  );
};

export default ScrollStack;
