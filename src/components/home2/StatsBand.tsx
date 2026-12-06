"use client";

import { motion, useInView, animate } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Building2, Layers, Factory, IndianRupee, Trophy } from "lucide-react";

const STATS_DATA = [
  {
    icon: Building2,
    value: "2173", // No comma for animation
    displayValue: "2,173",
    suffix: "+",
    label: "Businesses registered",
    description: "Indian MSMEs and startups across every growth stage.",
  },
  {
    icon: Layers,
    value: "9",
    suffix: "+",
    label: "Service lines",
    description: "End-to-end execution from registration to revenue.",
  },
  {
    icon: Factory,
    value: "12",
    suffix: "+",
    label: "Industries served",
    description: "Deep domain expertise across competitive sectors.",
  },
  {
    icon: IndianRupee,
    prefix: "₹",
    value: "43",
    suffix: " Cr+",
    label: "Funding secured",
    description: "Government schemes and institutional capital deployed.",
  },
  {
    icon: Trophy,
    value: "97",
    suffix: "%",
    label: "Success rate",
    description: "Consistent outcomes across every client engagement.",
  }
];

function AnimatedCounter({ valueStr, isString }: { valueStr: string, isString?: boolean }) {
  const numValue = parseInt(valueStr, 10);
  const [displayValue, setDisplayValue] = useState(isString ? valueStr : "0");
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (isString) return;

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
  }, [numValue, isInView, valueStr, isString]);

  return <span ref={ref}>{displayValue}</span>;
}

export function StatsBand() {
  return (
    <section className="bg-white border-y border-slate-100 shadow-sm relative z-20">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 divide-y md:divide-y-0 md:divide-x divide-slate-100 border-x border-slate-100">
          {STATS_DATA.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="py-10 px-6 flex flex-col items-center justify-start text-center group hover:bg-orange-50/20 transition-colors h-full"
              >
                <div className="mb-4 text-orange-500 bg-orange-50 w-12 h-12 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-sm">
                  <Icon strokeWidth={1.5} className="w-5 h-5" />
                </div>

                <div className="text-3xl md:text-3xl font-bold text-[#0D1836] mb-1 flex items-baseline justify-center tracking-tight">
                  {stat.prefix && <span>{stat.prefix}</span>}
                  <AnimatedCounter valueStr={stat.value} isString={false} />
                  {stat.suffix && <span className="text-orange-500 ml-0.5">{stat.suffix}</span>}
                </div>

                <div className="text-sm font-bold text-slate-800 mb-2 uppercase tracking-wide">
                  {stat.label}
                </div>

                <p className="text-xs text-slate-500 leading-relaxed">
                  {stat.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

