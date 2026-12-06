"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Landmark, LayoutGrid, ShieldCheck, Banknote, Rocket } from "lucide-react";
import Image from "next/image";
import { SCHEMES } from "@/lib/site";

export function TopSchemes({ schemes = [] }: { schemes?: any[] }) {
  // Use Sanity schemes if available, otherwise fallback to local hardcoded schemes
  const source = schemes && schemes.length > 0 ? schemes : SCHEMES;

  // High demand slugs based on the image
  const highDemandSlugs = ["pmegp", "empoweredge-mse-cgtmse", "prime-minister-mudra-yojna", "cgtmse"];

  let topSchemes = source.filter(s => {
    const slugStr = typeof s.slug === 'object' ? s.slug?.current : s.slug;
    return highDemandSlugs.includes(slugStr);
  });

  if (topSchemes.length === 0) {
    topSchemes = source.slice(0, 3);
  } else {
    topSchemes.sort((a, b) => {
      const slugA = typeof a.slug === 'object' ? a.slug?.current : a.slug;
      const slugB = typeof b.slug === 'object' ? b.slug?.current : b.slug;
      return highDemandSlugs.indexOf(slugA) - highDemandSlugs.indexOf(slugB);
    });
  }

  // Exact styles matching the image with uniform 3-line descriptions
  const cardThemes = [
    {
      theme: "orange",
      iconBg: "bg-orange-50",
      iconColor: "text-orange-500",
      badgeBg: "bg-orange-50",
      badgeText: "text-orange-600",
      badgeLabel: "GOVERNMENT FUNDING",
      description: "Government credit-linked capital subsidy providing up to 35% financial support on project cost for setting up new micro-enterprises across manufacturing and services.",
      bulletBoxBg: "bg-orange-50/50",
      bulletIcon: "text-orange-500",
      btnBg: "bg-orange-500 hover:bg-orange-600 text-white",
      icon: Banknote,
      bullets: ["Credit Linked Subsidy", "For New Micro Enterprises", "Across Manufacturing & Service Sectors"]
    },
    {
      theme: "blue",
      iconBg: "bg-blue-50",
      iconColor: "text-blue-700",
      badgeBg: "bg-blue-50",
      badgeText: "text-blue-700",
      badgeLabel: "SCHEME",
      description: "Institutional collateral-free funding up to ₹20 Lakh across Shishu, Kishor and Tarun categories to empower micro-businesses with swift working capital.",
      bulletBoxBg: "bg-blue-50/50",
      bulletIcon: "text-blue-700",
      btnBg: "bg-[#1A41A1] hover:bg-[#12307C] text-white", // Dark blue from design
      icon: Landmark,
      bullets: ["Collateral Free Loan", "Credit Guarantee Coverage", "For Micro & Small Enterprises"]
    },
    {
      theme: "green",
      iconBg: "bg-green-50",
      iconColor: "text-green-700",
      badgeBg: "bg-green-50",
      badgeText: "text-green-700",
      badgeLabel: "SCHEME",
      description: "Collateral-free credit guarantee scheme enabling MSMEs to access term loans and working capital up to ₹5 Crore with comprehensive government-backed guarantee.",
      bulletBoxBg: "bg-green-50/50",
      bulletIcon: "text-green-700",
      btnBg: "bg-[#447814] hover:bg-[#345c0f] text-white", // Dark green from design
      icon: ShieldCheck, // Just a placeholder matching general shape
      bullets: ["Shishu, Kishor & Tarun Loans", "Easy Collateral Free Loans", "For Small Business Growth"]
    }
  ];

  return (
    <section className="py-24 relative overflow-hidden bg-[#FAFAFA]">
      {/* Background Image overlay */}
      <div className="absolute inset-0 z-0 opacity-[0.03] mix-blend-multiply pointer-events-none">
        <Image
          src="/images/growthora-office-new.webp"
          alt="Background Texture"
          fill
          sizes="100vw"
          quality={50}
          loading="lazy"
          className="object-cover"
        />
      </div>

      <div className="container px-4 mx-auto max-w-7xl relative z-10">

        {/* Header Section */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-2.5 mb-6">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-orange-50 border border-orange-100 text-orange-600 font-bold text-xs tracking-wider uppercase">
                <Landmark className="w-3.5 h-3.5" />
                Government Support
              </div>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#0D1836] mb-4 font-serif leading-tight">
              Top Government <br />
              <span className="text-[#D97706] italic font-medium">Schemes & Grants</span>
            </h2>
            <p className="text-slate-500 text-lg md:text-xl max-w-xl">
              Discover exclusive funding opportunities, grants, and subsidies to accelerate your startup's growth and scale globally.
            </p>
          </div>

          <Link href="/govtschemes" className="inline-flex items-center gap-3 px-6 py-3.5 bg-white rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.04)] border border-slate-100 font-bold text-slate-800 hover:shadow-lg transition-all mb-4 lg:mb-0 group">
            <LayoutGrid className="w-5 h-5 text-orange-500" />
            View All 100+ Schemes
            <ArrowRight className="w-4 h-4 text-orange-500 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Cards Grid */}
        <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 sm:gap-6 mb-12 pb-6 -mx-4 px-4 md:mx-0 md:px-0 md:grid md:grid-cols-2 lg:grid-cols-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {topSchemes.map((scheme, index) => {
            const theme = cardThemes[index % cardThemes.length];
            const Icon = theme.icon;
            const slugStr = typeof scheme.slug === 'object' ? scheme.slug?.current : scheme.slug;

            return (
              <motion.div
                key={`${slugStr}-${index}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="shrink-0 w-[85vw] sm:w-[350px] snap-center md:w-auto bg-white rounded-3xl p-6 md:p-8 shadow-[0_8px_30px_rgba(0,0,0,0.04)] border border-slate-100 flex flex-col h-full hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)] transition-all duration-300"
              >
                <div className="flex items-start gap-4 mb-5">
                  <div className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl ${theme.iconBg} flex items-center justify-center shrink-0`}>
                    <Icon className={`w-6 h-6 sm:w-8 sm:h-8 ${theme.iconColor}`} strokeWidth={1.5} />
                  </div>
                  <div className="pt-1 flex-1">
                    <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full ${theme.badgeBg} text-[10px] font-bold ${theme.badgeText} uppercase tracking-wider mb-2`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${theme.iconColor.replace('text-', 'bg-')}`}></span>
                      {theme.badgeLabel}
                    </div>
                    <h3 className="text-xl font-bold text-[#0D1836] font-serif leading-tight min-h-[48px] sm:min-h-[54px] flex items-center">
                      {scheme.name}
                    </h3>
                  </div>
                </div>

                <p className="text-slate-600 text-[13.5px] leading-relaxed mb-6 line-clamp-3 min-h-[3.9rem] flex items-start">
                  {theme.description || scheme.shortDescription}
                </p>

                <div className={`rounded-2xl ${theme.bulletBoxBg} p-5 mb-6 mt-auto`}>
                  <ul className="space-y-3">
                    {theme.bullets.map((bullet, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <CheckCircle2 className={`w-4 h-4 mt-0.5 shrink-0 ${theme.bulletIcon}`} />
                        <span className="text-sm font-medium text-slate-700">{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={`/govtschemes/${slugStr}`}
                  className={`w-full py-4 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-colors ${theme.btnBg}`}
                >
                  Check Eligibility <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Features Strip */}
        <div className="bg-white rounded-3xl p-6 md:p-8 shadow-[0_8px_30px_rgba(0,0,0,0.04)] border border-slate-100 flex flex-col md:flex-row items-center justify-between gap-6 divide-y md:divide-y-0 md:divide-x divide-slate-100">
          <div className="flex items-center gap-4 px-4 w-full md:w-1/4 pt-4 md:pt-0">
            <div className="w-12 h-12 rounded-full bg-orange-50 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5 text-orange-500" />
            </div>
            <div>
              <div className="font-bold text-slate-900 text-sm">100+ Government Schemes</div>
              <div className="text-xs text-slate-500 mt-0.5">Curated and regularly updated opportunities.</div>
            </div>
          </div>

          <div className="flex items-center gap-4 px-4 w-full md:w-1/4 pt-4 md:pt-0">
            <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-5 h-5 text-blue-500" />
            </div>
            <div>
              <div className="font-bold text-slate-900 text-sm">100% Verified Information</div>
              <div className="text-xs text-slate-500 mt-0.5">Authentic details from official government sources.</div>
            </div>
          </div>

          <div className="flex items-center gap-4 px-4 w-full md:w-1/4 pt-4 md:pt-0">
            <div className="w-12 h-12 rounded-full bg-green-50 flex items-center justify-center shrink-0">
              <Banknote className="w-5 h-5 text-green-500" />
            </div>
            <div>
              <div className="font-bold text-slate-900 text-sm">End-to-End Support</div>
              <div className="text-xs text-slate-500 mt-0.5">From eligibility to application and beyond.</div>
            </div>
          </div>

          <div className="flex items-center gap-4 px-4 w-full md:w-1/4 pt-4 md:pt-0">
            <div className="w-12 h-12 rounded-full bg-purple-50 flex items-center justify-center shrink-0">
              <Rocket className="w-5 h-5 text-purple-500" />
            </div>
            <div>
              <div className="font-bold text-slate-900 text-sm">Faster Approvals</div>
              <div className="text-xs text-slate-500 mt-0.5">Expert guidance for quick and hassle-free approvals.</div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

