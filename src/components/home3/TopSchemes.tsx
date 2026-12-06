"use client";

import { motion } from "motion/react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Plus } from "lucide-react";
import { SCHEMES } from "@/lib/site";

export function TopSchemes({ schemes = [] }: { schemes?: any[] }) {
  // Use Sanity schemes if available, otherwise fallback to local hardcoded schemes
  const source = schemes && schemes.length > 0 ? schemes : SCHEMES;
  
  // Priority high-demand schemes
  const highDemandSlugs = ["pmegp", "empoweredge-mse-cgtmse", "prime-minister-mudra-yojna"];
  
  let topSchemes = source.filter(s => {
    // Handle both Sanity slug object { current: string } and simple string
    const slugStr = typeof s.slug === 'object' ? s.slug?.current : s.slug;
    return highDemandSlugs.includes(slugStr);
  });

  // Fallback to first 3 if none found, else sort to match highDemandSlugs order
  if (topSchemes.length === 0) {
    topSchemes = source.slice(0, 3);
  } else {
    topSchemes.sort((a, b) => {
      const slugA = typeof a.slug === 'object' ? a.slug?.current : a.slug;
      const slugB = typeof b.slug === 'object' ? b.slug?.current : b.slug;
      return highDemandSlugs.indexOf(slugA) - highDemandSlugs.indexOf(slugB);
    });
  }

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Premium Stock Background Image */}
      <div className="absolute inset-0 z-0">
        <Image 
          src="/images/hero-stock.jpg" 
          alt="Business professionals" 
          fill 
          className="object-cover opacity-[0.03] mix-blend-multiply grayscale" 
          sizes="100vw"
        />
        {/* Gradient overlay to ensure text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/80 via-white/50 to-white/90" />
      </div>

      {/* Background glow effects */}
      <div className="absolute top-1/2 left-0 w-64 h-64 bg-emerald-50/5 rounded-full blur-[100px] -translate-y-1/2 z-0" />
      <div className="absolute top-1/2 right-0 w-64 h-64 bg-emerald-50/5 rounded-full blur-[100px] -translate-y-1/2 z-0" />

      <div className="container px-4 mx-auto max-w-7xl relative z-10">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="max-w-2xl">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-bold text-emerald-950 mb-4"
            >
              Top Government <span className="font-serif italic text-emerald-950">Schemes & Grants</span>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-lg text-emerald-700"
            >
              Discover exclusive funding opportunities, grants, and subsidies to accelerate your startup&apos;s growth and scale globally.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <Link 
              href="/schemes" 
              className="inline-flex items-center gap-2 text-sm font-bold text-emerald-950 tracking-widest uppercase hover:opacity-80 transition-colors"
            >
              VIEW ALL 100+ SCHEMES <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {topSchemes.map((scheme, index) => (
            <motion.div
              key={scheme.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className="group flex h-full flex-col rounded-[2rem] p-8 transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl hover:shadow-emerald-950/20 bg-emerald-50"
            >
              {/* Tag Pill */}
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-200 bg-emerald-100 self-start mb-6">
                <div className="w-1.5 h-1.5 rounded-full bg-white" />
                <span className="text-[0.68rem] font-bold tracking-widest uppercase text-emerald-950">
                  {scheme.category || scheme.tag || "Scheme"}
                </span>
              </div>

              {/* Title */}
              <h3 className="text-2xl font-display font-bold text-emerald-950 mb-4 min-h-[4rem] leading-tight">
                {scheme.name}
              </h3>

              {/* Primary Benefit Section */}
              <div className="flex-1 mb-8">
                <p className="text-[0.9rem] text-emerald-950/70 leading-relaxed line-clamp-3">
                  {scheme.shortDescription || scheme.about || (scheme.benefits && scheme.benefits[0]) || ""}
                </p>
                <div className="mt-4 flex items-start gap-2 text-sm font-medium text-emerald-950/90">
                  <Plus className="w-4 h-4 mt-0.5 text-emerald-950 flex-shrink-0" />
                  <span>{scheme.benefits && scheme.benefits[0] ? scheme.benefits[0] : ""}</span>
                </div>
              </div>

              {/* Focus pills */}
              <div className="flex flex-wrap gap-2 mb-8 mt-auto">
                {scheme.focus?.slice(0, 2).map((f: string) => (
                  <span
                    key={f}
                    className="rounded-full px-3 py-1 text-xs font-medium border border-emerald-200 text-emerald-950/60 bg-emerald-100"
                  >
                    {f}
                  </span>
                ))}
              </div>

              <Link
                href={`/govtschemes/${scheme.slug}`}
                className="mt-auto flex items-center justify-center w-full px-6 py-4 rounded-full bg-emerald-100 text-emerald-950 font-semibold border border-emerald-200 group-hover:bg-emerald-50 group-hover:text-emerald-950 group-hover:border-white/30 transition-all duration-300 gap-2"
              >
                Check Eligibility
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

