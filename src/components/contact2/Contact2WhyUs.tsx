"use client";

import {
  Award,
  FileCheck2,
  HelpCircle,
  Clock,
  ShieldCheck,
  Globe2,
} from "lucide-react";

const WHY_POINTS = [
  {
    icon: FileCheck2,
    title: "End-to-End Consultation",
    desc: "From scheme strategy to sanction — your funding & growth expedite.",
  },
  {
    icon: HelpCircle,
    title: "Expert Guidance on 500+ Schemes",
    desc: "We help you identify the right central, state and private collateral-free for your business.",
  },
  {
    icon: Clock,
    title: "24-Hour Response Time",
    desc: "Dedicated senior consultants to assist you with clarity.",
  },
  {
    icon: ShieldCheck,
    title: "100% Transparent Process",
    desc: "Clean documentation, no hidden fees, and clean industry compliance.",
  },
  {
    icon: Globe2,
    title: "Pan-India Service Network",
    desc: "Physical advisory hubs and digital consulting across all 28+ Indian states.",
  },
];

export function Contact2WhyUs() {
  return (
    <section className="relative pb-14 lg:pb-20">
      <div className="mx-auto max-w-[1280px] px-6">
        <div className="relative overflow-hidden rounded-3xl bg-[#1D1435] px-6 py-10 sm:px-10 sm:py-12 text-white shadow-xl border border-purple-900/40">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-orange-500/10 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-24 -bottom-24 h-72 w-72 rounded-full bg-purple-500/10 blur-3xl"
          />

          <div className="relative z-10">
            {/* Heading */}
            <div className="text-center max-w-2xl mx-auto">
              <div className="inline-flex items-center gap-2 mb-3">
                <span className="flex h-6 w-6 items-center justify-center rounded-md bg-orange-500/20 text-orange-400">
                  <Award className="h-3.5 w-3.5" />
                </span>
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-orange-400">
                  GROWTHORA ADVANTAGE
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                Why Contact{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-amber-400 to-orange-500">
                  Us?
                </span>
              </h2>
              <p className="mt-3 text-sm text-slate-300">
                Trusted by 2,170+ Indian MSMEs &amp; startups for funding and statutory growth.
              </p>
            </div>

            {/* Points */}
            <ul className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {WHY_POINTS.map((item, idx) => {
                const IconComp = item.icon;
                return (
                  <li
                    key={idx}
                    className="group rounded-2xl bg-white/5 border border-white/10 p-5 hover:bg-white/10 hover:border-orange-500/40 transition-all"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-500/15 text-orange-400 border border-orange-500/30 group-hover:bg-orange-500 group-hover:text-white transition-all">
                      <IconComp className="h-5 w-5" />
                    </div>
                    <div className="mt-4 text-sm font-bold text-white">{item.title}</div>
                    <div className="mt-1.5 text-xs text-slate-300 leading-relaxed">{item.desc}</div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
