"use client";

import React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import {
  Factory,
  Briefcase,
  HardHat,
  ShoppingBag,
  Sprout,
  Laptop,
  ArrowRight,
} from "lucide-react";

const INDUSTRIES = [
  {
    name: "Manufacturing",
    stories: "30+ Stories",
    icon: Factory,
    href: "/industries/manufacturing",
    theme: "from-orange-100 to-amber-100 text-[#EA580C]",
  },
  {
    name: "Service",
    stories: "48+ Stories",
    icon: Briefcase,
    href: "/industries",
    theme: "from-purple-100 to-indigo-100 text-indigo-600",
  },
  {
    name: "Construction",
    stories: "25+ Stories",
    icon: HardHat,
    href: "/industries",
    theme: "from-amber-100 to-yellow-100 text-amber-600",
  },
  {
    name: "Trading",
    stories: "30+ Stories",
    icon: ShoppingBag,
    href: "/industries/trader",
    theme: "from-rose-100 to-orange-100 text-rose-600",
  },
  {
    name: "Agriculture",
    stories: "28+ Stories",
    icon: Sprout,
    href: "/industries/agriculture",
    theme: "from-emerald-100 to-green-100 text-emerald-600",
  },
  {
    name: "Technology",
    stories: "35+ Stories",
    icon: Laptop,
    href: "/industries",
    theme: "from-blue-100 to-cyan-100 text-blue-600",
  },
];

export function SuccessAcrossIndustries() {
  return (
    <section className="relative overflow-hidden bg-[#FAF6F0] py-16 lg:py-24 border-b border-[#ebdcd0]">
      <div className="mx-auto max-w-[1340px] px-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-[#EA580C] mb-2">
              <span className="h-0.5 w-5 bg-[#EA580C]" />
              <span>Success Across Industries</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#1F1A3A] tracking-tight">
              Sector-Specific Expertise
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-slate-500 font-medium">
              Empowering businesses from diverse sectors with the right government support.
            </p>
          </div>

          <Link
            href="/industries"
            className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 border border-[#ebdcd0] text-xs sm:text-sm font-bold text-[#EA580C] shadow-sm hover:shadow-md hover:border-orange-300 hover:text-orange-700 transition-all group"
          >
            <span>Explore All Industries</span>
            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* 6 Industry Cards Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5 sm:gap-4">
          {INDUSTRIES.map((ind, i) => {
            const IconComp = ind.icon;
            return (
              <motion.div
                key={ind.name}
                whileHover={{ y: -4, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 350, damping: 20 }}
              >
                <Link
                  href={ind.href}
                  className="flex flex-col items-center text-center p-4 rounded-2xl bg-white border border-[#ebdcd0] shadow-xs hover:border-orange-400 hover:shadow-md transition-all group h-full justify-between"
                >
                  <div className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${ind.theme} mb-3 group-hover:scale-110 transition-transform shadow-xs`}>
                    <IconComp className="h-6 w-6" />
                  </div>

                  <div>
                    <h3 className="font-display text-xs sm:text-sm font-bold text-[#1F1A3A] group-hover:text-orange-600 transition-colors">
                      {ind.name}
                    </h3>
                    <p className="text-[10px] text-slate-400 font-medium mt-0.5">
                      {ind.stories}
                    </p>
                  </div>

                  <div className="mt-2 text-slate-300 group-hover:text-orange-500 group-hover:translate-x-0.5 transition-all">
                    <ArrowRight className="h-3.5 w-3.5" />
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
