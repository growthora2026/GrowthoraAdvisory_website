'use client';

import Link from 'next/link';
import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { SERVICES } from '@/lib/site';

const ease = [0.165, 0.84, 0.44, 1] as const;

const DEFAULT_SLUG = SERVICES[0]?.slug ?? '';

function ArrowIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="transition-transform duration-300 group-hover:translate-x-1 group-focus-visible:translate-x-1"
    >
      <path
        d="M3 8H12M9 5L12 8L9 11"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function DiagonalArrowIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-focus-visible:-translate-y-0.5 group-focus-visible:translate-x-0.5"
    >
      <path
        d="M4 12L12 4M6 4H12V10"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function HomeServices() {
  const [activeSlug, setActiveSlug] = useState(DEFAULT_SLUG);
  const reduced = useReducedMotion();

  return (
    <section className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6 lg:py-[5.5rem]">
      <div className="flex flex-col gap-6 border-b border-neutral-300 pb-10 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex flex-col gap-0">
          <h2
            className="font-display font-bold leading-[1.0] tracking-[-0.04em] text-ink"
            style={{ fontSize: "clamp(3rem, 5.5vw, 5.5rem)" }}
          >
            Services
          </h2>
          <p className="mt-4 max-w-[42ch] text-[0.95rem] leading-[1.72] text-neutral-500">
            Six service lines. One accountable growth partner.
          </p>
        </div>

        <Link
          href="/services"
          className="group inline-flex h-12 items-center gap-2 self-start rounded-full border border-neutral-300 px-5 text-[0.92rem] font-semibold text-ink transition-colors duration-300 hover:border-brass-500 hover:text-brass-600 focus-visible:border-brass-500 focus-visible:text-brass-600"
        >
          Explore all services
          <ArrowIcon />
        </Link>
      </div>

      <div
        className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3"
        onMouseLeave={() => setActiveSlug(DEFAULT_SLUG)}
      >
        {SERVICES.map((service, index) => {
          const isActive = activeSlug === service.slug;

          return (
            <motion.article
              key={service.slug}
              {...(reduced ? {} : {
                initial: { opacity: 0, y: 28 },
                whileInView: { opacity: 1, y: 0 },
                viewport: { once: true, amount: 0.1 },
                transition: { duration: 0.55, delay: index * 0.08, ease },
              })}
              className="group flex min-h-[264px] flex-col rounded-[16px] border px-5 py-5 transition-[background-color,border-color,color,transform] duration-300 ease-out hover:-translate-y-1 motion-reduce:transform-none motion-reduce:transition-none lg:min-h-[278px] lg:px-6 lg:py-5"
              style={{
                backgroundColor: isActive ? 'var(--color-evergreen-900)' : 'var(--color-bg)',
                borderColor: isActive ? 'color-mix(in oklch, var(--color-brass-500) 40%, var(--color-evergreen-900))' : 'var(--color-neutral-300)',
                color: isActive ? 'var(--color-bg)' : 'var(--color-ink)',
                boxShadow: isActive
                  ? '0 6px 12px -8px color-mix(in oklch, var(--color-evergreen-900) 78%, transparent)'
                  : '0 1px 2px rgba(6, 43, 43, 0.04)',
              }}
              onMouseEnter={() => setActiveSlug(service.slug)}
              onFocus={() => setActiveSlug(service.slug)}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex min-w-0 items-start gap-3.5">
                  <span
                    className="tabular shrink-0 pt-1 text-[0.76rem] font-semibold tracking-[0.08em] transition-colors duration-300"
                    style={{
                      color: isActive ? 'var(--color-brass-400)' : 'var(--color-brass-600)',
                    }}
                  >
                    0{index + 1}
                  </span>

                  <h3
                    className="font-display text-[1.45rem] font-semibold leading-[0.98] tracking-[-0.03em] lg:text-[1.65rem]"
                    style={{ color: isActive ? 'var(--color-bg)' : 'var(--color-ink)' }}
                  >
                    {service.title}
                  </h3>
                </div>

                <Link
                  href={`/services/${service.slug}`}
                  aria-label={`Explore ${service.title}`}
                  className="group inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors duration-300"
                  style={{
                    color: isActive ? 'var(--color-brass-400)' : 'var(--color-evergreen-700)',
                    borderColor: isActive
                      ? 'color-mix(in oklch, var(--color-brass-500) 38%, transparent)'
                      : 'color-mix(in oklch, var(--color-evergreen-700) 24%, var(--color-bg))',
                    backgroundColor: isActive
                      ? 'color-mix(in oklch, var(--color-brass-500) 12%, transparent)'
                      : 'transparent',
                  }}
                >
                  <DiagonalArrowIcon />
                </Link>
              </div>

              <div className="mt-3.5">
                <p
                  className="max-w-[30ch] text-[0.88rem] leading-[1.55] lg:text-[0.92rem]"
                  style={{
                    color: isActive
                      ? 'color-mix(in oklch, var(--color-bg) 82%, var(--color-brass-400))'
                      : 'var(--color-neutral-600)',
                  }}
                >
                  {service.blurb}
                </p>
              </div>

              <ul className="mt-4 grid gap-2">
                {service.items.slice(0, 4).map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-[0.84rem] font-medium leading-[1.34] lg:text-[0.88rem]"
                    style={{
                      color: isActive
                        ? 'color-mix(in oklch, var(--color-bg) 88%, var(--color-brass-400))'
                        : 'var(--color-ink)',
                    }}
                  >
                    <span
                      className="mt-[0.38rem] h-1.5 w-1.5 shrink-0 rounded-full"
                      style={{
                        backgroundColor: isActive ? 'var(--color-brass-400)' : 'var(--color-brass-500)',
                      }}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
