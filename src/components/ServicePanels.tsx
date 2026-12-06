'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { SERVICES } from '@/lib/site';

/* ── Tokens ────────────────────────────────────────────────────────────────── */
const BG      = '#F1E9DF';
const DIVIDER = 'var(--color-neutral-300)';
const BRASS   = 'var(--color-brass-500)';
const INK     = 'var(--color-ink)';
const MUTED   = 'var(--color-neutral-600)';
const EASE    = 'cubic-bezier(0.23, 1, 0.32, 1)';

function useReducedMotion(): boolean {
  const [r, setR] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setR(mq.matches);
    const h = (e: MediaQueryListEvent) => setR(e.matches);
    mq.addEventListener('change', h);
    return () => mq.removeEventListener('change', h);
  }, []);
  return r;
}


/* ── Accordion row ─────────────────────────────────────────────────────────── */
const entryEase = [0.165, 0.84, 0.44, 1] as const;

function AccordionRow({
  service,
  index,
  isOpen,
  onToggle,
  reduced,
}: {
  service: (typeof SERVICES)[0];
  index: number;
  isOpen: boolean;
  onToggle: () => void;
  reduced: boolean;
}) {
  const num = String(index + 1).padStart(2, '0');

  return (
    <motion.div
      id={service.slug}
      className="scroll-mt-[130px] border-b"
      style={{ borderColor: DIVIDER }}
      {...(reduced ? {} : {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.05 },
        transition: { duration: 0.5, delay: index * 0.06, ease: entryEase },
      })}
    >

      {/* Header */}
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="group flex w-full items-center gap-6 py-6 text-left sm:py-9 lg:gap-12 lg:py-12"
      >
        <span
          className="shrink-0 font-mono text-[0.85rem] font-bold tabular-nums lg:text-[1rem]"
          style={{ color: BRASS }}
        >
          {num}
        </span>

        <span
          className="flex-1 font-display font-bold leading-none tracking-[-0.04em] transition-colors duration-200 group-hover:text-brass-500"
          style={{ fontSize: 'clamp(2rem, 4vw, 4.5rem)', color: INK }}
        >
          {service.title}
        </span>

        <span
          aria-hidden
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-300"
          style={{
            borderColor: isOpen ? BRASS : DIVIDER,
            backgroundColor: isOpen ? BRASS : 'transparent',
          }}
        >
          <svg
            width="12" height="12" viewBox="0 0 12 12"
            fill="none"
            stroke={isOpen ? 'var(--color-bg)' : MUTED}
            strokeWidth="2.2" strokeLinecap="round"
          >
            <path d={isOpen ? 'M2 6h8' : 'M6 2v8M2 6h8'} />
          </svg>
        </span>
      </button>

      {/* Body */}
      <div
        className="grid"
        style={{
          gridTemplateRows: isOpen ? '1fr' : '0fr',
          transition: reduced ? 'none' : `grid-template-rows 0.55s ${EASE}`,
        }}
      >
        <div className="overflow-hidden">
          <div className="grid gap-8 pb-10 sm:gap-10 lg:grid-cols-[1fr_340px] lg:gap-20 lg:pb-20">

            {/* Left */}
            <div>
              <p
                className="text-[1rem] leading-[1.82] lg:text-[1.05rem]"
                style={{ color: MUTED }}
              >
                {service.description}
              </p>

              {/* Ideal for */}
              <div className="mt-9">
                <p
                  className="mb-4 text-[0.67rem] font-bold uppercase tracking-[0.16em]"
                  style={{ color: MUTED }}
                >
                  Ideal for
                </p>
                <ul className="flex flex-col gap-3">
                  {(service.idealFor as string[]).map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 text-[0.88rem] leading-[1.65]"
                      style={{ color: MUTED }}
                    >
                      <span
                        className="mt-[7px] h-[5px] w-[5px] shrink-0 rounded-full"
                        style={{ backgroundColor: BRASS }}
                      />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Services included */}
              <div className="mt-9">
                <p
                  className="mb-4 text-[0.67rem] font-bold uppercase tracking-[0.16em]"
                  style={{ color: MUTED }}
                >
                  Included
                </p>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {(service.items as string[]).slice(0, 4).map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-3 rounded-xl px-4 py-3 text-[0.85rem] font-medium"
                      style={{
                        backgroundColor: 'var(--color-neutral-100)',
                        border: `1px solid ${DIVIDER}`,
                        color: INK,
                      }}
                    >
                      <span
                        className="h-[5px] w-[5px] shrink-0 rounded-full"
                        style={{ backgroundColor: BRASS }}
                      />
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              <Link
                href={`/services/${service.slug}`}
                className="mt-10 inline-flex items-center gap-2.5 rounded-full bg-evergreen-700 px-6 py-3 text-[0.88rem] font-semibold text-white transition-all duration-200 hover:-translate-y-px hover:bg-brass-500"
                onClick={(e) => e.stopPropagation()}
              >
                Explore {service.title}
                <svg width="13" height="13" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2.5 7H11.5M8.5 4.5L11.5 7L8.5 9.5" />
                </svg>
              </Link>
            </div>

            {/* Right */}
            <div className="hidden lg:flex flex-col gap-5">
              {/* Outcomes */}
              <div
                className="rounded-2xl p-7"
                style={{ backgroundColor: 'var(--color-neutral-100)', border: `1px solid ${DIVIDER}` }}
              >
                <p
                  className="mb-5 text-[0.67rem] font-bold uppercase tracking-[0.16em]"
                  style={{ color: MUTED }}
                >
                  What you get
                </p>
                <ul className="flex flex-col gap-4">
                  {(service.outcomes as string[]).map((o) => (
                    <li
                      key={o}
                      className="flex items-start gap-3 text-[0.86rem] leading-[1.65]"
                      style={{ color: MUTED }}
                    >
                      <span
                        className="mt-[7px] h-[5px] w-[5px] shrink-0 rounded-full"
                        style={{ backgroundColor: BRASS }}
                      />
                      {o}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Timeline */}
              <div
                className="rounded-2xl p-6"
                style={{ backgroundColor: 'var(--color-neutral-100)', border: `1px solid ${DIVIDER}` }}
              >
                <p
                  className="mb-2.5 text-[0.67rem] font-bold uppercase tracking-[0.16em]"
                  style={{ color: MUTED }}
                >
                  Timeline
                </p>
                <p className="text-[0.84rem] leading-[1.65]" style={{ color: MUTED }}>
                  {service.timeline}
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </motion.div>
  );
}

/* ── ServicePanels ─────────────────────────────────────────────────────────── */
export function ServicePanels() {
  const [openSlug, setOpenSlug] = useState<string>(SERVICES[0].slug);
  const reduced = useReducedMotion();

  const toggle = (slug: string) =>
    setOpenSlug((prev) => (prev === slug ? '' : slug));

  return (
    <div style={{ backgroundColor: BG }}>
      <div className="mx-auto max-w-[1280px] px-4 pb-16 sm:px-6 lg:pb-32">
        {SERVICES.map((service, i) => (
          <AccordionRow
            key={service.slug}
            service={service}
            index={i}
            isOpen={openSlug === service.slug}
            onToggle={() => toggle(service.slug)}
            reduced={reduced}
          />
        ))}
      </div>
    </div>
  );
}
