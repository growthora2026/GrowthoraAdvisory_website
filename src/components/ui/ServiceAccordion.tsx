'use client';

import { useState, useCallback } from 'react';
import Link from 'next/link';

export interface ServiceAccordionItem {
  title: string;
  description: string;
  outcomes: string[];
  tags: string[];
  href: string;
  index: string;
}

export interface ServiceAccordionProps {
  items: ServiceAccordionItem[];
}

export function ServiceAccordion({ items }: ServiceAccordionProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleClick = useCallback((index: number) => {
    setActiveIndex((prev) => (prev === index ? -1 : index));
  }, []);

  const handleMouseEnter = useCallback((index: number) => {
    if (window.matchMedia('(pointer: fine)').matches) {
      setActiveIndex(index);
    }
  }, []);

  return (
    <div className="divide-y divide-neutral-300 border-t border-neutral-300">
      {items.map((item, i) => (
        <AccordionRow
          key={item.href}
          item={item}
          isActive={activeIndex === i}
          onMouseEnter={() => handleMouseEnter(i)}
          onClick={() => handleClick(i)}
        />
      ))}
    </div>
  );
}

interface AccordionRowProps {
  item: ServiceAccordionItem;
  isActive: boolean;
  onMouseEnter: () => void;
  onClick: () => void;
}

function AccordionRow({ item, isActive, onMouseEnter, onClick }: AccordionRowProps) {
  const previewTags = item.tags.slice(0, 2);
  const extraCount = item.tags.length - 2;
  const ctaLabel = item.title.split(/[\s,&]/)[0].trim();

  return (
    <div
      className="transition-colors duration-300"
      onMouseEnter={onMouseEnter}
      style={{ backgroundColor: isActive ? 'oklch(0.95 0.025 315)' : 'transparent' }}
    >
      <button
        type="button"
        onClick={onClick}
        aria-expanded={isActive}
        className="flex w-full items-center gap-4 px-4 py-6 text-left sm:px-6 sm:py-7 lg:px-8 lg:py-8"
      >
        <span
          className="w-10 shrink-0 font-display text-base font-semibold tabular-nums transition-colors duration-300 lg:text-lg"
          style={{ color: isActive ? 'oklch(0.62 0.135 52)' : 'oklch(0.84 0.012 315)' }}
        >
          {item.index}
        </span>

        <h3
          className="flex-1 font-display text-xl font-semibold leading-tight tracking-[-0.02em] transition-colors duration-300 sm:text-2xl lg:text-[1.75rem]"
          style={{ color: isActive ? 'oklch(0.34 0.105 315)' : 'oklch(0.22 0.018 315)' }}
        >
          {item.title}
        </h3>

        <div className="mr-4 hidden items-center gap-2 lg:flex" aria-hidden>
          {previewTags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border px-3 py-1 text-[0.75rem] font-medium transition-colors duration-300"
              style={{
                borderColor: isActive ? 'oklch(0.34 0.105 315 / 0.3)' : 'oklch(0.88 0.008 315)',
                color: isActive ? 'oklch(0.34 0.105 315)' : 'oklch(0.5 0.012 315)',
              }}
            >
              {tag}
            </span>
          ))}
          {extraCount > 0 && (
            <span
              className="text-[0.8rem] font-medium transition-colors duration-300"
              style={{ color: isActive ? 'oklch(0.62 0.135 52)' : 'oklch(0.7 0.012 315)' }}
            >
              +{extraCount}
            </span>
          )}
        </div>

        <span
          className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 lg:h-10 lg:w-10"
          style={{
            borderColor: isActive ? 'oklch(0.34 0.105 315)' : 'oklch(0.88 0.008 315)',
            backgroundColor: isActive ? 'oklch(0.34 0.105 315)' : 'transparent',
          }}
          aria-hidden
        >
          <span
            className="absolute h-[1.5px] w-3.5 rounded-full transition-colors duration-300 lg:w-4"
            style={{ backgroundColor: isActive ? '#fff' : 'oklch(0.5 0.012 315)' }}
          />
          <span
            className="absolute h-[1.5px] w-3.5 rounded-full transition-all duration-300 lg:w-4"
            style={{
              backgroundColor: isActive ? '#fff' : 'oklch(0.5 0.012 315)',
              transform: isActive ? 'rotate(0deg)' : 'rotate(90deg)',
            }}
          />
        </span>
      </button>

      <div
        className="grid"
        style={{
          gridTemplateRows: isActive ? '1fr' : '0fr',
          transition: 'grid-template-rows 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        <div className="overflow-hidden" style={{ opacity: isActive ? 1 : 0, transition: 'opacity 0.3s ease' }}>
          <div className="px-4 pb-8 sm:px-6 lg:px-8 lg:pb-10">
            <div className="lg:pl-14">
              <div className="grid gap-8 lg:grid-cols-[1fr_260px] lg:gap-12">

                <div className="space-y-5">
                  <p className="max-w-[58ch] text-[0.95rem] leading-[1.75] text-neutral-600">
                    {item.description}
                  </p>

                  {item.outcomes.length > 0 && (
                    <ul className="space-y-2.5">
                      {item.outcomes.map((outcome) => (
                        <li
                          key={outcome}
                          className="flex items-start gap-3 text-[0.9rem] leading-[1.6] text-neutral-600"
                        >
                          <span
                            className="mt-[0.45rem] h-1.5 w-1.5 shrink-0 rounded-full"
                            style={{ backgroundColor: 'oklch(0.34 0.105 315)' }}
                          />
                          <span>{outcome}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="flex flex-col gap-5">
                  <div className="flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-neutral-300 bg-bg px-3.5 py-1.5 text-[0.8rem] font-medium text-neutral-600"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <Link
                    href={item.href}
                    className="group/btn inline-flex w-fit items-center gap-2.5 rounded-full bg-evergreen-700 px-7 py-3 text-[0.9rem] font-semibold text-white shadow-[0_1px_2px_rgba(42,17,41,0.06)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-evergreen-900 hover:shadow-[0_8px_24px_-8px_rgba(42,17,41,0.18)]"
                  >
                    Explore {ctaLabel}
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      aria-hidden="true"
                      className="transition-transform duration-200 group-hover/btn:translate-x-0.5"
                    >
                      <path
                        d="M3 8 H12 M9 5 L12 8 L9 11"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </Link>
                </div>

              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
