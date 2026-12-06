"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbList } from "@/lib/jsonld";

type Crumb = { label: string; href: string };

type Props = {
  eyebrow?: string;
  title: string;
  lede?: string;
  crumbs?: Crumb[];
  /** Deprecated. Highlights/right-aside artifact removed. Kept for backwards compatibility. */
  highlights?: string[];
  align?: "left" | "center";
  rightContent?: React.ReactNode;
};

/**
 * Page top: one calm column. Crumbs (optional) → display heading → lede.
 * Uses Framer Motion for organic, staggered entrance physics.
 */
export function PageHeader({ eyebrow, title, lede, crumbs, align = "left", rightContent }: Props) {
  const shouldReduceMotion = useReducedMotion();

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.05,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20, scale: 0.98 },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.7, ease: [0.165, 0.84, 0.44, 1] }, // ease-out-quart
    },
  };

  return (
    <header className="relative overflow-hidden bg-white">
      {/* Light dynamic gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50/90 via-orange-50/20 to-white -z-10 w-full" />

      {crumbs && crumbs.length > 1 && (
        <JsonLd data={breadcrumbList(crumbs.map((c) => ({ name: c.label, url: c.href })))} />
      )}

      {/* Decorative Glows */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-48 -top-48 hidden h-[600px] w-[600px] rounded-full bg-orange-400/10 blur-[100px] md:block"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-40 -left-40 hidden h-[450px] w-[450px] rounded-full bg-blue-400/10 blur-[80px] md:block"
      />

      <motion.div
        variants={shouldReduceMotion ? {} : container}
        initial="hidden"
        animate="show"
        className={`relative mx-auto max-w-[1380px] px-6 pb-16 pt-24 sm:pt-28 lg:pb-20 lg:pt-32 z-10 ${align === "center" && !rightContent ? "flex flex-col items-center text-center" : ""
          }`}
      >
        <div className={rightContent ? "grid gap-12 lg:grid-cols-[1fr_1fr] items-center" : ""}>
          <div className="flex flex-col">
            {crumbs && crumbs.length > 0 && (
              <motion.nav variants={item} aria-label="Breadcrumb" className="mb-10">
                <ol className={`flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.85rem] text-slate-400 ${align === "center" && !rightContent ? "justify-center" : ""
                  }`}>
                  {crumbs.map((c, i) => {
                    const last = i === crumbs.length - 1;
                    return (
                      <li key={c.href} className="flex items-center gap-2">
                        {last ? (
                          <span className="text-slate-800 font-medium">{c.label}</span>
                        ) : (
                          <Link href={c.href} className="transition-colors hover:text-orange-500">
                            {c.label}
                          </Link>
                        )}
                        {!last && <span aria-hidden className="text-slate-300">/</span>}
                      </li>
                    );
                  })}
                </ol>
              </motion.nav>
            )}

            {eyebrow && (
              <motion.p variants={item} className="mb-4 text-[0.95rem] font-bold text-orange-500 uppercase tracking-wider">
                {eyebrow}
              </motion.p>
            )}

            <motion.h1
              variants={item}
              className="max-w-[1200px] font-display text-[clamp(2rem,3.5vw,3rem)] font-bold leading-[1.1] tracking-[-0.02em] text-[#0D1836] text-balance drop-shadow-sm"
            >
              {title}
            </motion.h1>

            {lede && (
              <motion.p variants={item} className="measure mt-7 max-w-[1200px] text-[1.12rem] leading-[1.65] text-slate-600">
                {lede}
              </motion.p>
            )}
          </div>

          {rightContent && (
            <motion.div variants={item} className="relative w-full flex items-center justify-center lg:justify-end mt-12 lg:mt-0">
              {rightContent}
            </motion.div>
          )}
        </div>
      </motion.div>

      {/* Gradient divider - animated brand stripe */}
      <div aria-hidden className="gradient-divider absolute inset-x-0 bottom-0 h-[3px]" />
    </header>
  );
}
