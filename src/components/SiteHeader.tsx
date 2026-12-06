"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { PRIMARY_NAV, SCHEMES, SITE } from "@/lib/site";

// Group schemes by tag for mega-menu
const SCHEME_GROUPS = SCHEMES.reduce<Record<string, { name: string; slug: string }[]>>((acc, s) => {
  if (!acc[s.tag]) acc[s.tag] = [];
  acc[s.tag].push({ name: s.name, slug: s.slug });
  return acc;
}, {});
const SCHEME_TAG_ORDER = ["Loan", "Loan/Subsidy", "Grant", "Equity", "Debt/Equity", "Grant/Equity/Debt", "Certification/Registration"];

import {
  Building,
  ShieldCheck,
  Briefcase,
  Rocket,
  Users,
  CheckCircle2,
  Lightbulb,
  Award,
  FileCheck,
  Sun,
  Zap,
  Sparkles,
  Sprout,
  ShoppingCart,
} from "lucide-react";

function Building2Icon({ className, ...props }: React.ComponentProps<"svg">) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      <path d="M10 12h4" />
      <path d="M10 8h4" />
      <path d="M14 21v-3a2 2 0 0 0-4 0v3" />
      <path d="M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2" />
      <path d="M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16" />
    </svg>
  );
}

interface SchemeNavItem {
  name: string;
  slug: string;
  icon: React.ElementType;
}

const SCHEMES_COLUMNS: SchemeNavItem[][] = [
  // Column 1
  [
    { name: "PMEGP", slug: "pmegp", icon: Building2Icon },
    { name: "CGTMSE", slug: "cgtmse", icon: ShieldCheck },
    { name: "Mudra Loan", slug: "mudra-loan", icon: Briefcase },
    { name: "Startup India Scheme", slug: "startup-india-seed-fund", icon: Rocket },
    { name: "Stand-Up India", slug: "standup-india", icon: Users },
  ],
  // Column 2
  [
    { name: "80-IAC Tax Exemption", slug: "80-iac-tax-exemption", icon: FileCheck },
    { name: "PM KUSUM Yojana", slug: "pm-kusum-yojana", icon: Sun },
    { name: "ZED Certification", slug: "zed-scheme", icon: CheckCircle2 },
    { name: "NSIC Schemes", slug: "nsic-schemes", icon: Building },
    { name: "CGSS", slug: "cgss", icon: Lightbulb },
  ],
  // Column 3
  [
    { name: "MSME Champions", slug: "msme-champions", icon: Award },
    { name: "SPARK Grant", slug: "spark-grant", icon: Zap },
    { name: "NIDHI PRAYAS 2.0", slug: "nidhi-prayas", icon: Sparkles },
    { name: "NIDHI SSP", slug: "nidhi-ssp", icon: Sprout },
    { name: "PM SVANidhi", slug: "pm-svanidhi", icon: ShoppingCart },
  ],
];

// Easing tokens - Emil Kowalski / web-animation-design skill
const EASE_OUT_QUART = [0.165, 0.84, 0.44, 1] as const;
const EASE_OUT_EXPO = [0.19, 1, 0.22, 1] as const;

// Brand shadow vocabulary from DESIGN.md
const SHADOW_LIFT = "0 1px 2px rgba(6,43,43,0.04), 0 8px 24px -8px rgba(6,43,43,0.10)";

// Drawer nav items stagger in on open, settle in place on close (no fly-out)
const NAV_LIST_VARIANTS = {
  hidden: {},
  show: { transition: { staggerChildren: 0.045, delayChildren: 0.14 } },
};
const NAV_ITEM_VARIANTS = {
  hidden: { opacity: 0, x: 18 },
  show: { opacity: 1, x: 0, transition: { duration: 0.36, ease: EASE_OUT_QUART } },
};

// ─── Desktop Dropdown ─────────────────────────────────────────────────────────
function DesktopNav({ scrolled }: { scrolled: boolean }) {
  const [open, setOpen] = useState<string | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const shouldReduce = useReducedMotion();

  const schedule = (label: string | null) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpen(label), label ? 0 : 120);
  };

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (!wrapperRef.current?.contains(e.target as Node)) setOpen(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
    };
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <nav
      ref={wrapperRef}
      aria-label="Primary"
      className="hidden min-w-0 flex-1 items-center justify-center gap-0.5 xl:gap-1 whitespace-nowrap lg:flex"
    >
      {PRIMARY_NAV.map((item) => {
        const hasMenu = !!item.children?.length;
        const isOpen = open === item.label;

        return (
          <div
            key={item.label}
            className="relative"
            onMouseEnter={() => hasMenu && schedule(item.label)}
            onMouseLeave={() => hasMenu && schedule(null)}
          >
            <Link
              href={item.href}
              aria-expanded={hasMenu ? isOpen : undefined}
              aria-haspopup={hasMenu || undefined}
              onFocus={() => hasMenu && setOpen(item.label)}
              className="group relative flex h-10 items-center gap-1.5 rounded-xl px-2.5 text-[0.92rem] font-bold text-slate-700 transition-colors duration-150 hover:bg-orange-50/90 hover:text-orange-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400/70 xl:px-3.5 xl:text-[0.98rem]"
            >
              <span>{item.label}</span>

              {hasMenu && (
                <svg
                  width="10"
                  height="10"
                  viewBox="0 0 12 12"
                  aria-hidden="true"
                  className={`shrink-0 text-slate-400 transition-transform duration-200 group-hover:text-orange-500 ${isOpen ? "rotate-180 text-orange-600" : ""}`}
                >
                  <path
                    d="M2.5 4.5L6 8L9.5 4.5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              )}

              {/* Orange hover indicator */}
              <span
                aria-hidden
                className="absolute bottom-1 left-2.5 right-2.5 h-[2px] origin-left scale-x-0 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 transition-transform duration-200 ease-out group-hover:scale-x-100"
              />
            </Link>

            <AnimatePresence>
              {hasMenu && isOpen && (
                <motion.div
                  initial={shouldReduce ? false : { opacity: 0, y: 6, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 3, scale: 0.99 }}
                  transition={{ duration: 0.16, ease: EASE_OUT_QUART }}
                  style={{ transformOrigin: "top left" }}
                  className="absolute left-0 top-full z-[var(--z-dropdown)] pt-2"
                >
                  {item.label === "Schemes" ? (
                    /* ── 3-COLUMN GOVERNMENT SCHEMES MEGA DROPDOWN (GROWTHORA BRAND THEME) ── */
                    <div className="w-[740px] -left-20 xl:-left-16 bg-white rounded-3xl shadow-2xl shadow-orange-950/10 border border-orange-200/90 p-6 sm:p-7 grid grid-cols-3 gap-x-8 gap-y-3.5">
                      {SCHEMES_COLUMNS.map((column, colIdx) => (
                        <div key={colIdx} className="space-y-2.5">
                          {column.map((scheme) => {
                            const IconComponent = scheme.icon;
                            return (
                              <Link
                                key={scheme.slug}
                                href={`/schemes/${scheme.slug}`}
                                onClick={() => setOpen(null)}
                                className="flex items-center gap-3 p-2 rounded-xl text-slate-800 hover:text-orange-600 hover:bg-orange-50/80 transition-all duration-150 group/item cursor-pointer"
                              >
                                <div className="w-8 h-8 rounded-lg bg-orange-50/90 text-orange-600 flex items-center justify-center border border-orange-200/60 group-hover/item:bg-gradient-to-br group-hover/item:from-orange-500 group-hover/item:to-amber-500 group-hover/item:text-white transition-all duration-200 group-hover/item:scale-105 shrink-0 shadow-2xs">
                                  <IconComponent className="w-4 h-4 stroke-[2]" />
                                </div>
                                <span className="text-[13px] font-bold tracking-tight leading-snug group-hover/item:text-orange-600">
                                  {scheme.name}
                                </span>
                              </Link>
                            );
                          })}
                        </div>
                      ))}

                      <div className="col-span-3 pt-3 mt-1 border-t border-slate-100 flex items-center justify-between">
                        <Link
                          href="/schemes"
                          onClick={() => setOpen(null)}
                          className="inline-flex items-center gap-1.5 text-[13px] font-bold text-orange-600 hover:text-orange-700 transition-colors"
                        >
                          <span>Browse all 100+ government schemes</span>
                          <span>→</span>
                        </Link>
                        <span className="text-[11px] font-semibold text-slate-400">
                          Updated for FY 2026
                        </span>
                      </div>
                    </div>
                  ) : item.label === "Govt Schemes" ? (
                    /* ── Govt Schemes dropdown - original tag headings ── */
                    <ul
                      className="min-w-[240px] rounded-2xl border border-slate-200/90 bg-white/98 backdrop-blur-xl p-2 shadow-xl shadow-slate-900/10"
                    >
                      {SCHEME_TAG_ORDER.filter(tag => SCHEME_GROUPS[tag]).map((tag) => (
                        <li key={tag}>
                          <Link
                            href={`/govtschemes?tag=${encodeURIComponent(tag)}`}
                            onClick={() => setOpen(null)}
                            className="group flex items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-[0.88rem] font-bold text-slate-700 transition-colors duration-150 hover:bg-orange-50 hover:text-orange-700"
                          >
                            <span className="flex items-center gap-2">
                              <span
                                aria-hidden
                                className="h-1.5 w-1.5 shrink-0 rounded-full bg-orange-500 opacity-0 transition-opacity duration-150 group-hover:opacity-100"
                              />
                              <span>{tag}</span>
                            </span>
                            <span className="text-[0.72rem] font-bold text-slate-400 bg-slate-100 group-hover:bg-orange-100 group-hover:text-orange-700 px-2 py-0.5 rounded-full transition-colors">
                              {SCHEME_GROUPS[tag].length}
                            </span>
                          </Link>
                        </li>
                      ))}
                      <li className="mx-1.5 mt-1.5 border-t border-slate-100 pt-1.5">
                        <Link
                          href="/govtschemes"
                          onClick={() => setOpen(null)}
                          className="flex items-center justify-between rounded-xl px-3.5 py-2.5 text-[0.82rem] font-bold text-orange-600 transition-colors hover:bg-orange-50 hover:text-orange-700"
                        >
                          <span>Browse all 90+ schemes</span>
                          <span>→</span>
                        </Link>
                      </li>
                    </ul>
                  ) : (
                    /* ── Regular dropdown (Services & others - Title only) ── */
                    <ul
                      className="min-w-[220px] rounded-2xl border border-slate-200/90 bg-white/98 backdrop-blur-xl p-2 shadow-xl shadow-slate-900/10"
                    >
                      {item.children!.map((child) => (
                        <li key={child.href}>
                          <Link
                            href={child.href}
                            onClick={() => setOpen(null)}
                            className="group flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-[0.88rem] font-bold text-slate-700 transition-colors duration-150 hover:bg-orange-50 hover:text-orange-700"
                          >
                            <span
                              aria-hidden
                              className="h-1.5 w-1.5 shrink-0 rounded-full bg-orange-500 opacity-0 transition-opacity duration-150 group-hover:opacity-100"
                            />
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </nav>
  );
}

// ─── Drawer Accordion ─────────────────────────────────────────────────────────
function DrawerAccordion({
  item,
  onClose,
}: {
  item: (typeof PRIMARY_NAV)[number];
  onClose: () => void;
}) {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.li variants={NAV_ITEM_VARIANTS}>
      <div className="flex min-h-[52px] items-center rounded-xl transition-colors hover:bg-white/[0.08]">
        <Link
          href={item.href}
          onClick={onClose}
          className="flex flex-1 items-center px-4 py-3 text-[1rem] font-bold text-white hover:text-orange-400 transition-colors"
        >
          {item.label}
        </Link>
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          aria-expanded={expanded}
          aria-label={`${expanded ? "Collapse" : "Expand"} ${item.label}`}
          className="flex h-full min-h-[52px] w-12 shrink-0 items-center justify-center cursor-pointer"
        >
          <span
            className="flex h-7 w-7 items-center justify-center rounded-full transition-colors bg-white/10"
            aria-hidden
          >
            <svg
              width="12"
              height="12"
              viewBox="0 0 16 16"
              className={`transition-transform duration-200 text-orange-400 ${expanded ? "rotate-180" : ""}`}
            >
              <path
                d="M3 6L8 11L13 6"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </span>
        </button>
      </div>

      <div
        className="grid overflow-hidden"
        style={{
          gridTemplateRows: expanded ? "1fr" : "0fr",
          transition: "grid-template-rows 0.25s cubic-bezier(0.23, 1, 0.32, 1)",
        }}
      >
        <div className="overflow-hidden">
          <ul className="pb-2 pl-4 pt-1 space-y-1">
            {item.children!.map((child) => (
              <li key={child.href}>
                <Link
                  href={child.href}
                  onClick={onClose}
                  className="flex min-h-[44px] items-center gap-2.5 rounded-lg px-4 py-2 text-[0.9rem] font-semibold text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
                >
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-orange-400" />
                  {child.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.li>
  );
}

// ─── Mobile Drawer ────────────────────────────────────────────────────────────
function MobileDrawer({
  id,
  open,
  onClose,
}: {
  id: string;
  open: boolean;
  onClose: () => void;
}) {
  const shouldReduce = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            key="drawer-backdrop"
            initial={shouldReduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            aria-hidden="true"
            className="fixed inset-0 z-[var(--z-backdrop)] bg-slate-950/70 backdrop-blur-xs lg:hidden"
          />

          {/* Panel */}
          <motion.div
            key="drawer-panel"
            id={id}
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            initial={shouldReduce ? false : { x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.32, ease: EASE_OUT_EXPO }}
            className="fixed bottom-0 right-0 top-0 z-[var(--z-modal)] flex flex-col bg-[#0D1836] border-l border-white/10 lg:hidden shadow-2xl"
            style={{
              width: "min(88vw, 360px)",
            }}
          >
            {/* Header */}
            <div className="flex h-18 shrink-0 items-center justify-between border-b border-white/10 px-5 bg-slate-900/50">
              <Link
                href="/"
                onClick={onClose}
                aria-label={`${SITE.name} home`}
                className="flex items-center gap-2.5 text-white"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white p-1 shadow-xs">
                  <Image
                    src="/logo.png"
                    alt=""
                    width={36}
                    height={36}
                    className="h-8 w-8 object-contain"
                  />
                </span>
                <span className="flex flex-col leading-tight">
                  <span className="text-[1.05rem] font-bold text-white">{SITE.name}</span>
                  <span className="text-[0.64rem] font-semibold tracking-wide text-orange-400 uppercase">
                    Advisory Private Limited
                  </span>
                  <span className="text-[0.74rem] font-bold text-slate-100 leading-none mt-0.5">
                    हम बढ़ाएँ आपका बिज़नेस
                  </span>
                </span>
              </Link>
              <button
                onClick={onClose}
                aria-label="Close menu"
                className="flex h-9 w-9 items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden>
                  <path
                    d="M6 6L18 18M18 6L6 18"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </div>

            {/* Primary CTA in drawer */}
            <div className="shrink-0 px-4 pt-5 pb-2">
              <Link
                href="/book-a-consultation"
                onClick={onClose}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#E64A19] via-[#D84315] to-[#BF360C] py-3.5 text-[0.92rem] font-bold text-white shadow-lg shadow-orange-600/30 transition-all duration-150 active:scale-[0.97]"
              >
                <span>Book Free Consultation</span>
                <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden fill="none">
                  <path
                    d="M3 8H13M9.5 4.5l3.5 3.5-3.5 3.5"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>
            </div>

            {/* Nav list - staggers in on open */}
            <nav aria-label="Mobile navigation" className="flex-1 overflow-y-auto px-3 py-3">
              <motion.ul
                className="flex flex-col gap-1"
                initial={shouldReduce ? false : "hidden"}
                animate="show"
                variants={NAV_LIST_VARIANTS}
              >
                {PRIMARY_NAV.map((item) =>
                  item.children?.length ? (
                    <DrawerAccordion key={item.label} item={item} onClose={onClose} />
                  ) : (
                    <motion.li key={item.label} variants={NAV_ITEM_VARIANTS}>
                      <Link
                        href={item.href}
                        onClick={onClose}
                        className="flex min-h-[50px] items-center rounded-xl px-4 text-[1rem] font-bold text-white transition-colors hover:bg-white/10 hover:text-orange-400"
                      >
                        {item.label}
                      </Link>
                    </motion.li>
                  )
                )}
              </motion.ul>
            </nav>

            {/* Footer contacts */}
            <div className="shrink-0 border-t border-white/10 px-4 pb-8 pt-4 bg-slate-900/40">
              <div className="flex gap-2.5">
                <a
                  href={`tel:${SITE.phone.replace(/\s/g, "")}`}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 py-3 text-[0.82rem] font-bold text-white transition-colors hover:bg-white/10"
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="text-orange-400"
                  >
                    <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
                  </svg>
                  Call us
                </a>
                <a
                  href="https://wa.me/919005427979"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 py-3 text-[0.82rem] font-bold text-white transition-colors hover:bg-white/10"
                >
                  <svg viewBox="0 0 448 512" width="14" height="14" fill="currentColor" aria-hidden className="text-[#25D366]">
                    <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z" />
                  </svg>
                  WhatsApp
                </a>
              </div>
              <p className="mt-3 text-center text-[0.72rem] text-slate-400 font-medium">
                {SITE.phone} · Free consultations available
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

// ─── SiteHeader ───────────────────────────────────────────────────────────────
export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const drawerId = useId();

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 20);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  if (pathname?.startsWith("/dashboard")) {
    return null;
  }

  return (
    <>
      <header
        className={`fixed left-0 right-0 top-0 z-[999] transition-[opacity,transform] duration-200 ${drawerOpen ? "pointer-events-none opacity-0" : "opacity-100"
          }`}
      >
        {/* Navbar Container */}
        <div
          className={`relative transition-all duration-300 ${scrolled
            ? "bg-white/95 backdrop-blur-md border-b border-slate-200/90 shadow-sm"
            : "bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-sm"
            }`}
        >
          <div className="mx-auto flex h-[68px] max-w-[1400px] items-center justify-between px-2 sm:px-4 md:px-6 lg:h-[80px]">

            {/* ── Logo ── */}
            <div className="flex items-center gap-1.5 sm:gap-2">
              <Link
                href="/"
                aria-label={`${SITE.name} home`}
                className="flex shrink-0 items-center gap-0"
              >
                <Image
                  src="/logo.webp"
                  alt={`${SITE.name} - Advisory Private Limited`}
                  width={100}
                  height={100}
                  priority
                  className="h-[52px] w-auto lg:h-[80px]"
                  style={{ mixBlendMode: "multiply" }}
                />
                <span className="flex flex-col leading-tight">
                  <span className="text-[1.15rem] font-black tracking-tight text-[#0D1836]">{SITE.name}</span>
                  <span className="text-[0.66rem] font-bold tracking-wider text-orange-600 uppercase">
                    Advisory Private Limited
                  </span>
                  <span className="text-[0.76rem] font-extrabold text-[#0D1836] tracking-tight leading-none mt-0.5">
                    हम बढ़ाएँ आपका बिज़नेस
                  </span>
                </span>
              </Link>
            </div>

            {/* ── Desktop nav (≥1024px) ── */}
            <DesktopNav scrolled={scrolled} />

            {/* ── Desktop Toll-Free Contact ── */}
            <div className="hidden shrink-0 items-center gap-2.5 lg:flex">
              <a
                href={`tel:${SITE.tollFree.replace(/\s/g, "")}`}
                aria-label={`Call Toll-Free Number: ${SITE.tollFree}`}
                className="group flex items-center gap-3 rounded-full border border-orange-200/90 bg-gradient-to-r from-orange-50/90 via-amber-50/40 to-orange-50/90 px-3.5 py-1.5 text-[#0D1836] shadow-xs transition-all duration-200 hover:border-orange-300 hover:shadow-md hover:shadow-orange-500/10 hover:scale-[1.02] active:scale-[0.98]"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-tr from-[#E64A19] to-orange-500 text-white shadow-xs shadow-orange-500/30 group-hover:scale-105 transition-transform">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
                  </svg>
                </div>
                <div className="flex flex-col text-left leading-none">
                  <span className="text-[0.85rem] font-bold uppercase tracking-wider text-orange-600">
                    Toll-Free Number
                  </span>
                  <span className="text-[1rem] font-black tracking-tight text-[#0D1836] group-hover:text-orange-600 transition-colors mt-0.5">
                    {SITE.tollFree}
                  </span>
                </div>
              </a>
            </div>

            {/* ── Mobile/tablet controls (<1024px) ── */}
            <div className="flex items-center gap-2 lg:hidden">
              {/* Hamburger Button */}
              <button
                onClick={() => setDrawerOpen((v) => !v)}
                aria-label={drawerOpen ? "Close menu" : "Open menu"}
                aria-expanded={drawerOpen}
                aria-controls={drawerId}
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-[#0D1836] transition-colors hover:bg-slate-200 cursor-pointer"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                  <path d="M4 7H20M4 12H20M4 17H20" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </header>

      <MobileDrawer
        id={drawerId}
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
      />
    </>
  );
}
