"use client";

import { useEffect, useRef, useState } from "react";

const STATS_DATA = [
  {
    icon: (
      <svg className="w-5 h-5 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
    bgColor: "bg-orange-50 border-orange-100",
    value: 2173,
    displayValue: "2,173",
    suffix: "+",
    label: "Businesses Registered",
    description: "Indian MSMEs & startups",
  },
  {
    icon: (
      <svg className="w-5 h-5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    bgColor: "bg-amber-50 border-amber-100",
    value: 9,
    suffix: "+",
    label: "Service Lines",
    description: "Registration to revenue",
  },
  {
    icon: (
      <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
    bgColor: "bg-indigo-50 border-indigo-100",
    value: 12,
    suffix: "+",
    label: "Industries Served",
    description: "Deep domain expertise",
  },
  {
    icon: (
      <svg className="w-5 h-5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 8h6m-5 0a3 3 0 110 6H9l3 3m-3-6h6m6 1a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    bgColor: "bg-emerald-50 border-emerald-100",
    prefix: "₹",
    value: 43,
    suffix: " Cr+",
    label: "Funding Secured",
    description: "Govt schemes & capital",
  },
  {
    icon: (
      <svg className="w-5 h-5 text-rose-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
      </svg>
    ),
    bgColor: "bg-rose-50 border-rose-100",
    value: 97,
    suffix: "%",
    label: "Success Rate",
    description: "Across client engagements",
  },
];

function CounterItem({
  target,
  prefix = "",
  suffix = "",
}: {
  target: number;
  prefix?: string;
  suffix?: string;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let start = 0;
    const duration = 1800;
    const stepTime = 25;
    const totalSteps = duration / stepTime;
    const increment = target / totalSteps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [target]);

  return (
    <span ref={ref}>
      {prefix}
      {count.toLocaleString("en-IN")}
      {suffix}
    </span>
  );
}

export function SuchnaStats() {
  return (
    <section className="py-6 border-y border-slate-200/70 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
          {STATS_DATA.map((item, idx) => (
            <div
              key={idx}
              className="flex items-center gap-3 p-3.5 rounded-2xl bg-[#faf8f5] border border-slate-200/80 shadow-2xs hover:shadow-sm hover:border-slate-300 transition-all"
            >
              <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 border ${item.bgColor}`}>
                {item.icon}
              </div>
              <div className="min-w-0">
                <div className="text-base sm:text-lg font-black text-slate-900 leading-tight">
                  <CounterItem
                    target={item.value}
                    prefix={item.prefix}
                    suffix={item.suffix}
                  />
                </div>
                <div className="text-[11px] text-slate-800 font-bold leading-snug line-clamp-1">
                  {item.label}
                </div>
                <div className="text-[10px] text-slate-500 font-medium truncate">
                  {item.description}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
