"use client";

import { motion, useInView, animate } from "motion/react";
import { useEffect, useRef, useState } from "react";

const STATS_DATA = [
  {
    value: "2,173",
    suffix: "+",
    label: "BUSINESSES REGISTERED",
    description: "Indian MSMEs and startups across every growth stage.",
  },
  {
    value: "9",
    suffix: "+",
    label: "SERVICE LINES",
    description: "End-to-end execution from registration to revenue.",
  },
  {
    value: "12",
    suffix: "+",
    label: "INDUSTRIES SERVED",
    description: "Deep domain expertise across competitive sectors.",
  },
  {
    prefix: "₹",
    value: "43",
    suffix: " Cr+",
    label: "FUNDING SECURED",
    description: "Government schemes and institutional capital deployed.",
  },
  {
    value: "97",
    suffix: "%",
    label: "SUCCESS RATE",
    description: "Consistent outcomes across every client engagement.",
  },
  {
    value: "4",
    suffix: "",
    label: "AWARDS WON",
    description: "Recognised for excellence across premier business platforms.",
  },
];

function AnimatedCounter({ valueStr }: { valueStr: string }) {
  const numValue = parseInt(valueStr.replace(/,/g, ""), 10);
  const [displayValue, setDisplayValue] = useState("0");
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (isInView && !isNaN(numValue)) {
      const controls = animate(0, numValue, {
        duration: 2,
        ease: "easeOut",
        onUpdate(value) {
          setDisplayValue(Math.round(value).toLocaleString());
        }
      });
      return () => controls.stop();
    } else if (isNaN(numValue)) {
      setDisplayValue(valueStr);
    }
  }, [numValue, isInView, valueStr]);

  return <span ref={ref}>{displayValue}</span>;
}

export function StatsBand() {
  return (
    <section className="py-24 bg-emerald-50 text-emerald-950">
      <div className="container px-4 mx-auto max-w-7xl">

        {/* Header */}
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 mb-16">
          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-emerald-950"
          >
            Proof in every number.
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-sm md:text-base text-emerald-950/70 text-left lg:text-right font-medium max-w-xs"
          >
            2,173+ businesses. ₹19 Cr secured. One team, zero gaps.
          </motion.div>
        </div>

        {/* Grid Wrapper for thin 1px borders */}
        <div className="bg-emerald-100 border-y border-emerald-200 p-[1px]">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[1px]">
            {STATS_DATA.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.4 }}
                className="bg-emerald-50 p-8 md:p-12 hover:bg-white/[0.02] transition-colors"
              >
                <div className="text-4xl md:text-5xl font-bold mb-4 font-display flex items-baseline">
                  {stat.prefix && (
                    <span className="text-[oklch(0.72_0.13_52)] mr-1">{stat.prefix}</span>
                  )}
                  <span className="text-emerald-950">
                    <AnimatedCounter valueStr={stat.value} />
                  </span>
                  {stat.suffix && (
                    <span className="text-[oklch(0.72_0.13_52)] ml-0.5">{stat.suffix}</span>
                  )}
                </div>

                <h4 className="text-xs font-bold tracking-widest text-emerald-950/60 mb-3 uppercase">
                  {stat.label}
                </h4>

                <p className="text-[0.85rem] text-emerald-950/70 leading-relaxed max-w-[250px]">
                  {stat.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

