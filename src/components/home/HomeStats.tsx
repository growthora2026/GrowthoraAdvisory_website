"use client";

import { motion, useReducedMotion } from "motion/react";
import { CountUp } from "@/components/CountUp";
import { STATS, SERVICES } from "@/lib/site";

const ease = [0.165, 0.84, 0.44, 1] as const;

type Stat = { value: number; prefix: string; suffix: string; label: string; desc: string };

const GRID_STATS: Stat[] = [
  {
    value: STATS[0].value,
    prefix: STATS[0].prefix,
    suffix: STATS[0].suffix,
    label: "Businesses registered",
    desc: "Indian MSMEs and startups across every growth stage.",
  },
  {
    value: SERVICES.length,
    prefix: "",
    suffix: "+",
    label: "Service lines",
    desc: "End-to-end execution from registration to revenue.",
  },
  {
    value: STATS[3].value,
    prefix: STATS[3].prefix,
    suffix: STATS[3].suffix,
    label: "Industries served",
    desc: "Deep domain expertise across competitive sectors.",
  },
  {
    value: STATS[1].value,
    prefix: String(STATS[1].prefix),
    suffix: STATS[1].suffix,
    label: "Funding secured",
    desc: "Government schemes and institutional capital deployed.",
  },
  {
    value: STATS[2].value,
    prefix: STATS[2].prefix,
    suffix: STATS[2].suffix,
    label: "Success rate",
    desc: "Consistent outcomes across every client engagement.",
  },
  {
    value: 4,
    prefix: "",
    suffix: "",
    label: "Awards won",
    desc: "Recognised for excellence across premier business platforms.",
  },
];

// Border classes per index for 1col/2col/3col responsive grid (6 items)
// Mobile 1-col: bottom border on all except last item
// sm 2-col: right on col-0 (even index), no bottom on last 2 items (4,5)
// lg 3-col: right on col-0,1 (index%3 !== 2), no bottom on last 3 items (3,4,5)
const STAT_BORDER: Record<number, string> = {
  0: "border-b sm:border-r lg:border-r",
  1: "border-b lg:border-r",
  2: "border-b sm:border-r lg:border-r-0",
  3: "border-b lg:border-r lg:border-b-0",
  4: "border-b sm:border-r sm:border-b-0",
  5: "sm:border-b-0",
};

function StatCell({ stat, index, reduced }: { stat: Stat; index: number; reduced: boolean }) {
  return (
    <motion.div
      className={`group relative flex flex-col gap-4 p-6 transition-colors duration-300 hover:bg-white/[0.03] lg:p-8 ${STAT_BORDER[index] ?? ""}`}
      style={{ borderColor: "rgba(255,255,255,0.07)" }}
      {...(reduced ? {} : {
        initial: { opacity: 0, y: 18 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.15 },
        transition: { duration: 0.6, delay: index * 0.08, ease },
      })}
    >
      {/* Number */}
      <div
        className="font-display font-bold leading-none tracking-[-0.04em] tabular-nums text-[#F5EDD8] transition-colors duration-300 group-hover:text-brass-400"
        style={{ fontSize: "clamp(2.4rem, 3.5vw, 3.4rem)" }}
      >
        <CountUp
          value={stat.value}
          prefix={stat.prefix}
          suffix={stat.suffix}
          unitClassName="text-brass-500 group-hover:text-brass-400"
          durationMs={1800}
        />
      </div>

      {/* Label + desc */}
      <div>
        <p className="text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-[#F5EDD8]/40 transition-colors duration-300 group-hover:text-[#F5EDD8]/60">
          {stat.label}
        </p>
        <p className="mt-2 text-[0.88rem] leading-[1.65] text-[#F5EDD8]/45 transition-colors duration-300 group-hover:text-[#F5EDD8]/65">
          {stat.desc}
        </p>
      </div>

      {/* Brass accent line - slides in from left on hover */}
      <span
        aria-hidden
        className="absolute bottom-0 left-0 h-px w-0 bg-brass-500 transition-all duration-500 ease-out group-hover:w-full"
      />
    </motion.div>
  );
}

export function HomeStats() {
  const reduced = useReducedMotion();

  return (
    <section aria-label="Our numbers" className="bg-evergreen-900">
      {/* Animated top divider */}
      <div className="gradient-divider h-px w-full" aria-hidden />

      <div className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 lg:py-16">

        {/* Section header */}
        <motion.div
          className="mb-10 flex flex-col gap-3 lg:mb-12 lg:flex-row lg:items-end lg:justify-between"
          {...(reduced ? {} : {
            initial: { opacity: 0, y: 20 },
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: true },
            transition: { duration: 0.7, ease },
          })}
        >
          <h2
            className="font-display font-bold leading-[0.95] tracking-[-0.04em] text-[#F5EDD8] text-balance"
            style={{ fontSize: "clamp(2rem, 3.8vw, 3.2rem)" }}
          >
            Proof in every number.
          </h2>
          <p className="text-[0.92rem] leading-[1.7] text-[#F5EDD8]/55 lg:shrink-0 lg:text-right" style={{ maxWidth: '38ch' }}>
            2,173+ businesses. ₹19 Cr secured. One team, zero gaps.
          </p>
        </motion.div>

        {/* Stats grid */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
          style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}
        >
          {GRID_STATS.map((stat, i) => (
            <StatCell key={stat.label} stat={stat} index={i} reduced={!!reduced} />
          ))}
        </div>

      </div>

      {/* Bottom divider */}
      <div className="gradient-divider h-px w-full" aria-hidden />
    </section>
  );
}
