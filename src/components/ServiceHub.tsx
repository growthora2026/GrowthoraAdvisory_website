"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion, LayoutGroup } from "motion/react";

/* ── Types ─────────────────────────────────────────────────────────────────── */
export type HubSubService = {
  id: string;
  label: string;
  title: string;
  description: string;
  keyBenefits: string[];
  bestFor: string[];
  whatWeDo: string[];
  whyChoose: string[];
  extraSection?: { heading: string; items: string[] };
};

export type HubServiceGroup = {
  group: string;
  items: HubSubService[];
};

interface ServiceHubProps {
  data: HubServiceGroup[];
  sidebarPrompt?: string;
}

/* ── Constants ──────────────────────────────────────────────────────────────── */
const EASE = [0.165, 0.84, 0.44, 1] as const;

/* ── Sub-components ─────────────────────────────────────────────────────────── */
function CheckIcon() {
  return (
    <span
      aria-hidden
      className="inline-flex shrink-0 mt-[2px] h-[18px] w-[18px] items-center justify-center rounded-full"
      style={{ background: "oklch(0.72 0.13 52 / 0.15)" }}
    >
      <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
        <path
          d="M2 5l2 2 4-4"
          stroke="var(--color-evergreen-700)"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

function ArrowRight() {
  return (
    <svg aria-hidden width="15" height="15" viewBox="0 0 16 16" fill="none">
      <path
        d="M3 8h10M9 4l4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ChevronIcon({ open }: { open: boolean }) {
  return (
    <motion.svg
      animate={{ rotate: open ? 180 : 0 }}
      transition={{ duration: 0.24, ease: EASE }}
      aria-hidden
      width="13"
      height="13"
      viewBox="0 0 16 16"
      fill="none"
      style={{ flexShrink: 0 }}
    >
      <path
        d="M4 6l4 4 4-4"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </motion.svg>
  );
}

/* ── Helpers ──────────────────────────────────────────────────────────────── */
function splitItem(s: string) {
  const idx = s.indexOf(":");
  if (idx === -1) return { title: s, body: null };
  return { title: s.slice(0, idx).trim(), body: s.slice(idx + 1).trim() };
}

/* ── Main component ─────────────────────────────────────────────────────────── */
export function ServiceHub({
  data,
  sidebarPrompt = "Not sure which service fits your business?",
}: ServiceHubProps) {
  const uid = useId();
  const allItems = data.flatMap((g) => g.items);
  const [activeId, setActiveId] = useState(allItems[0].id);
  const reduced = useReducedMotion();

  const active = allItems.find((s) => s.id === activeId)!;

  /* Accordion state - initialise with the group of the first active item open */
  const [openGroups, setOpenGroups] = useState<Set<string>>(() => {
    const firstGroup = data.find((g) => g.items.some((i) => i.id === allItems[0].id))?.group ?? "";
    return new Set([firstGroup]);
  });

  function toggleGroup(groupName: string) {
    setOpenGroups((prev) => {
      const next = new Set(prev);
      if (next.has(groupName)) next.delete(groupName);
      else next.add(groupName);
      return next;
    });
  }

  function handleSetActiveId(id: string) {
    setActiveId(id);
    // Auto-open the group that contains this item
    const group = data.find((g) => g.items.some((i) => i.id === id))?.group ?? "";
    if (group) setOpenGroups((prev) => new Set([...prev, group]));
  }

  function sidebarLabel(group: HubServiceGroup, item: HubSubService) {
    return group.items.length === 1 ? group.group : item.label;
  }

  return (
    <div style={{ background: "#F1E9DF" }}>
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">

        {/* ── Mobile tab strip ─────────────────────────────────────────── */}
        <div className="lg:hidden -mx-4 px-4 pt-4 pb-1 overflow-x-auto" style={{ scrollbarWidth: "none" }}>
          <div className="flex gap-2 w-max pb-2">
            {data.map((group) =>
              group.items.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <button
                    key={item.id}
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleSetActiveId(item.id)}
                    className="shrink-0 rounded-full px-4 py-2 text-[0.8125rem] font-medium font-body transition-all duration-200"
                    style={
                      isActive
                        ? { background: "var(--color-evergreen-700)", color: "white" }
                        : {
                            background: "#F1E9DF",
                            color: "var(--color-neutral-600)",
                            border: "1px solid var(--color-neutral-300)",
                          }
                    }
                  >
                    {sidebarLabel(group, item)}
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* ── Two-panel layout ─────────────────────────────────────────── */}
        <div className="flex gap-0 lg:gap-8 xl:gap-12">

          {/* ── Sidebar ──────────────────────────────────────────────── */}
          <aside
            className="hidden lg:flex flex-col w-[230px] xl:w-[260px] shrink-0 py-7"
            style={{ borderRight: "1px solid var(--color-neutral-300)" }}
          >
            <nav className="flex flex-col pr-5 gap-0.5">
              {data.map((group, gi) => {
                const isSingle = group.items.length === 1;
                const isGroupOpen = openGroups.has(group.group);
                const groupHasActive = group.items.some((i) => i.id === activeId);

                if (isSingle) {
                  /* Single-item group: the group header IS the nav item */
                  const item = group.items[0];
                  const isActive = activeId === item.id;
                  return (
                    <LayoutGroup key={group.group} id={`${uid}-g-${gi}`}>
                      <div className="relative">
                        {isActive && (
                          <motion.div
                            layoutId={`${uid}-pill-${gi}`}
                            className="absolute inset-0 rounded-lg"
                            style={{ background: "oklch(0.72 0.13 52 / 0.15)" }}
                            transition={{ duration: 0.28, ease: EASE }}
                          />
                        )}
                        <button
                          onClick={() => handleSetActiveId(item.id)}
                          className="relative w-full min-w-0 text-left rounded-lg px-3 py-2.5 text-[0.875rem] font-body leading-snug transition-colors duration-100 truncate"
                          style={{
                            color: isActive ? "var(--color-evergreen-700)" : "var(--color-neutral-700)",
                            fontWeight: isActive ? 600 : 400,
                          }}
                        >
                          {group.group}
                        </button>
                      </div>
                    </LayoutGroup>
                  );
                }

                /* Multi-item group: accordion drawer */
                return (
                  <LayoutGroup key={group.group} id={`${uid}-g-${gi}`}>
                    <div className={gi > 0 ? "mt-0.5" : ""}>
                      {/* Group header - clickable accordion trigger */}
                      <button
                        onClick={() => toggleGroup(group.group)}
                        aria-expanded={isGroupOpen}
                        className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg transition-colors duration-150"
                        style={{
                          color: groupHasActive
                            ? "var(--color-evergreen-900)"
                            : "var(--color-neutral-500)",
                        }}
                      >
                        <span
                          className="text-[0.7rem] font-label font-bold tracking-[0.1em] uppercase"
                        >
                          {group.group}
                        </span>
                        <ChevronIcon open={isGroupOpen} />
                      </button>

                      {/* Animated drawer */}
                      <motion.div
                        initial={false}
                        animate={{ height: isGroupOpen ? "auto" : 0 }}
                        transition={{
                          duration: reduced ? 0 : 0.28,
                          ease: EASE,
                        }}
                        style={{ overflow: "hidden" }}
                      >
                        <div className="flex flex-col gap-0.5 pl-2 pb-1.5">
                          {group.items.map((item) => {
                            const isActive = activeId === item.id;
                            return (
                              <div key={item.id} className="relative">
                                {isActive && (
                                  <motion.div
                                    layoutId={`${uid}-pill-${gi}`}
                                    className="absolute inset-0 rounded-lg"
                                    style={{ background: "oklch(0.72 0.13 52 / 0.15)" }}
                                    transition={{ duration: 0.28, ease: EASE }}
                                  />
                                )}
                                <button
                                  onClick={() => handleSetActiveId(item.id)}
                                  className="relative w-full min-w-0 text-left rounded-lg px-3 py-2 text-[0.845rem] font-body leading-snug transition-colors duration-100 truncate"
                                  style={{
                                    color: isActive
                                      ? "var(--color-evergreen-700)"
                                      : "var(--color-neutral-600)",
                                    fontWeight: isActive ? 600 : 400,
                                  }}
                                >
                                  {item.label}
                                </button>
                              </div>
                            );
                          })}
                        </div>
                      </motion.div>
                    </div>
                  </LayoutGroup>
                );
              })}
            </nav>

            {/* Sidebar CTA */}
            <div
              className="mt-7 mr-5 rounded-xl p-5 flex-shrink-0"
              style={{ background: "var(--color-evergreen-900)" }}
            >
              <p
                className="text-[0.8rem] font-body leading-[1.5] mb-4"
                style={{ color: "rgba(255,255,255,0.65)" }}
              >
                {sidebarPrompt}
              </p>
              <Link
                href="/book-a-consultation"
                className="inline-flex items-center gap-1.5 text-[0.8125rem] font-semibold font-body transition-opacity hover:opacity-75"
                style={{ color: "var(--color-brass-400)" }}
              >
                Book a consultation
                <ArrowRight />
              </Link>
            </div>
          </aside>

          {/* ── Content panel ────────────────────────────────────────── */}
          <main className="flex-1 min-w-0 py-6 lg:py-7">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeId}
                initial={reduced ? undefined : { opacity: 0, x: 14 }}
                animate={{ opacity: 1, x: 0 }}
                exit={reduced ? undefined : { opacity: 0, x: -10 }}
                transition={{ duration: 0.28, ease: EASE }}
              >
                {/* Title + description */}
                <div
                  className="mb-5 pb-5 border-b"
                  style={{ borderColor: "var(--color-neutral-300)" }}
                >
                  <motion.h1
                    initial={reduced ? undefined : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.32, delay: 0.04, ease: EASE }}
                    className="font-display font-semibold leading-[1.1] tracking-[-0.025em] mb-3"
                    style={{
                      color: "var(--color-ink)",
                      fontSize: "clamp(1.5rem, 3vw, 2.375rem)",
                      textWrap: "balance",
                    }}
                  >
                    {active.title}
                  </motion.h1>
                  <motion.p
                    initial={reduced ? undefined : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.32, delay: 0.08, ease: EASE }}
                    className="text-[1rem] leading-[1.7]"
                    style={{ color: "var(--color-neutral-600)", maxWidth: "68ch" }}
                  >
                    {active.description}
                  </motion.p>
                </div>

                {/* 2×2 card grid */}
                <div className="grid gap-3.5 sm:grid-cols-2">

                  {/* Card 1 - Key Benefits (white) */}
                  <motion.div
                    initial={reduced ? undefined : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.32, delay: reduced ? 0 : 0.1, ease: EASE }}
                    whileHover={reduced ? undefined : { y: -3, transition: { duration: 0.18 } }}
                    className="rounded-2xl border p-5"
                    style={{
                      background: "#F1E9DF",
                      borderColor: "var(--color-neutral-300)",
                      boxShadow: "0 1px 3px rgba(6,43,43,0.04), 0 4px 12px -4px rgba(6,43,43,0.06)",
                    }}
                  >
                    <p
                      className="text-[0.68rem] font-label font-semibold tracking-[0.1em] uppercase mb-4"
                      style={{ color: "var(--color-evergreen-700)" }}
                    >
                      Key Benefits
                    </p>
                    <ul className="space-y-3">
                      {active.keyBenefits.map((b) => {
                        const { title, body } = splitItem(b);
                        return (
                          <li
                            key={b}
                            className="flex items-start gap-2.5 text-[0.875rem] leading-[1.55]"
                            style={{ color: "var(--color-ink)" }}
                          >
                            <CheckIcon />
                            <span>
                              <strong className="font-semibold">{title}</strong>
                              {body && (
                                <span style={{ color: "var(--color-neutral-600)" }}>
                                  : {body}
                                </span>
                              )}
                            </span>
                          </li>
                        );
                      })}
                    </ul>
                  </motion.div>

                  {/* Card 2 - Best Suitable For (teal-tint) */}
                  <motion.div
                    initial={reduced ? undefined : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.32, delay: reduced ? 0 : 0.16, ease: EASE }}
                    whileHover={reduced ? undefined : { y: -3, transition: { duration: 0.18 } }}
                    className="rounded-2xl p-5"
                    style={{
                      background: "oklch(0.22 0.08 315)",
                      boxShadow: "0 1px 3px rgba(6,43,43,0.04), 0 4px 12px -4px rgba(6,43,43,0.06)",
                    }}
                  >
                    <p
                      className="text-[0.68rem] font-label font-semibold tracking-[0.1em] uppercase mb-4"
                      style={{ color: "oklch(0.72 0.13 52)" }}
                    >
                      Best Suitable For
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {active.bestFor.map((tag) => (
                        <span
                          key={tag}
                          className="inline-flex items-center rounded-full px-3 py-1.5 text-[0.78rem] font-medium font-body"
                          style={{
                            background: "oklch(0.28 0.09 315)",
                            color: "#F1E9DF",
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {active.extraSection && (
                      <div
                        className="mt-5 pt-4 border-t"
                        style={{ borderColor: "rgba(13,82,82,0.12)" }}
                      >
                        <p
                          className="text-[0.68rem] font-label font-semibold tracking-[0.1em] uppercase mb-3"
                          style={{ color: "var(--color-evergreen-700)" }}
                        >
                          {active.extraSection.heading}
                        </p>
                        <ul className="space-y-1.5">
                          {active.extraSection.items.map((itm) => (
                            <li
                              key={itm}
                              className="flex items-center gap-2 text-[0.845rem]"
                              style={{ color: "var(--color-evergreen-700)" }}
                            >
                              <span
                                className="h-1 w-1 rounded-full shrink-0"
                                style={{ background: "var(--color-evergreen-500)" }}
                              />
                              {itm}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </motion.div>

                  {/* Card 3 - What Growthora Does (dark evergreen-900) */}
                  <motion.div
                    initial={reduced ? undefined : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.32, delay: reduced ? 0 : 0.22, ease: EASE }}
                    whileHover={reduced ? undefined : { y: -3, transition: { duration: 0.18 } }}
                    className="rounded-2xl p-5"
                    style={{
                      background: "var(--color-evergreen-900)",
                      boxShadow: "0 1px 3px rgba(6,43,43,0.04), 0 8px 24px -8px rgba(6,43,43,0.18)",
                    }}
                  >
                    <p
                      className="text-[0.68rem] font-label font-semibold tracking-[0.1em] uppercase mb-4"
                      style={{ color: "var(--color-brass-400)" }}
                    >
                      What Growthora Does
                    </p>
                    <ul className="space-y-3">
                      {active.whatWeDo.map((item) => {
                        const { title, body } = splitItem(item);
                        return (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-[0.875rem] leading-[1.55]"
                          >
                            <span
                              className="mt-[7px] h-1.5 w-1.5 rounded-full shrink-0"
                              style={{ background: "var(--color-brass-500)" }}
                            />
                            <span>
                              <strong className="font-semibold" style={{ color: "white" }}>
                                {title}
                              </strong>
                              {body && (
                                <span style={{ color: "rgba(255,255,255,0.55)" }}>
                                  : {body}
                                </span>
                              )}
                            </span>
                          </li>
                        );
                      })}
                    </ul>
                  </motion.div>

                  {/* Card 4 - Why Businesses Choose (white) */}
                  <motion.div
                    initial={reduced ? undefined : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.32, delay: reduced ? 0 : 0.28, ease: EASE }}
                    whileHover={reduced ? undefined : { y: -3, transition: { duration: 0.18 } }}
                    className="rounded-2xl border p-5"
                    style={{
                      background: "#F1E9DF",
                      borderColor: "var(--color-neutral-300)",
                      boxShadow: "0 1px 3px rgba(6,43,43,0.04), 0 4px 12px -4px rgba(6,43,43,0.06)",
                    }}
                  >
                    <p
                      className="text-[0.68rem] font-label font-semibold tracking-[0.1em] uppercase mb-4"
                      style={{ color: "var(--color-evergreen-700)" }}
                    >
                      Why Businesses Choose{" "}
                      {active.title.length > 28 ? "This" : active.title}
                    </p>
                    <ul className="space-y-3">
                      {active.whyChoose.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-[0.875rem] leading-[1.55]"
                          style={{ color: "var(--color-neutral-600)" }}
                        >
                          <span
                            className="mt-[7px] h-1.5 w-1.5 rounded-full shrink-0"
                            style={{ background: "var(--color-evergreen-500)" }}
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </div>

              </motion.div>
            </AnimatePresence>
          </main>
        </div>
      </div>
    </div>
  );
}
