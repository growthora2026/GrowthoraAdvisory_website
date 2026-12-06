"use client";

import { useEffect, useState } from "react";

type TocItem = { id: string; heading: string };

export function BlogToC({ items, variant = "both" }: { items: TocItem[]; variant?: "mobile" | "desktop" | "both" }) {
  const [active, setActive] = useState<string>("");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (items.length === 0) return;
    const observers: IntersectionObserver[] = [];
    items.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActive(id); },
        { rootMargin: "-15% 0px -65% 0px" }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, [items]);

  if (items.length === 0) return null;

  return (
    <>
      {/* Desktop sidebar ToC */}
      <nav
        aria-label="Table of contents"
        className={`${variant === "mobile" ? "hidden" : "hidden lg:block"}`}
      >
        <p className="mb-4 text-[0.7rem] font-bold uppercase tracking-[0.16em] text-neutral-400">
          On this page
        </p>
        <ul className="space-y-0.5">
          {items.map(({ id, heading }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className={`group flex items-center gap-2.5 rounded-lg px-3 py-2 text-[0.85rem] leading-snug transition-all duration-150 ${
                  active === id
                    ? "bg-brass-500/10 font-semibold text-brass-600"
                    : "text-neutral-500 hover:bg-[#F1E9DF] hover:text-neutral-800"
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 shrink-0 rounded-full transition-colors ${
                    active === id ? "bg-brass-400" : "bg-neutral-300 group-hover:bg-neutral-400"
                  }`}
                />
                {heading}
              </a>
            </li>
          ))}
        </ul>

        {/* Back to blog */}
        <a
          href="/resources/blog"
          className="mt-8 flex items-center gap-2 text-[0.8rem] font-medium text-neutral-400 transition-colors hover:text-evergreen-700"
        >
          <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
            <path d="M13 8H3M7 4L3 8L7 12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          All articles
        </a>
      </nav>

      {/* Mobile collapsible ToC */}
      <div className={`mb-10 rounded-xl border border-neutral-200 bg-[#F1E9DF] overflow-hidden ${variant === "desktop" ? "hidden" : "lg:hidden"}`}>
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-expanded={mobileOpen}
          className="flex w-full items-center justify-between px-5 py-4 text-left"
        >
          <span className="text-[0.82rem] font-bold uppercase tracking-[0.14em] text-neutral-500">
            On this page
          </span>
          <svg
            width="14" height="14" viewBox="0 0 16 16" aria-hidden="true"
            className={`shrink-0 text-neutral-400 transition-transform duration-200 ${mobileOpen ? "rotate-180" : ""}`}
          >
            <path d="M3 6L8 11L13 6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </button>
        {mobileOpen && (
          <ul className="border-t border-neutral-200 px-4 py-3 space-y-0.5">
            {items.map(({ id, heading }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-lg px-3 py-2.5 text-[0.9rem] text-neutral-600 transition-colors hover:bg-[#F1E9DF] hover:text-evergreen-700"
                >
                  {heading}
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}
