"use client";

import { motion } from "motion/react";
import {
  Building2,
  FileText,
  Banknote,
  GraduationCap,
  Award,
  ArrowRight,
  ShieldCheck,
  PieChart,
  Landmark,
  Scale,
  Receipt,
  Sparkles,
  TrendingUp,
  Zap,
  Activity,
  Layers,
  Cpu,
} from "lucide-react";
import Link from "next/link";

const SERVICES_DATA = [
  {
    icon: Building2,
    title: "Business Registration",
    desc: "Private Ltd, LLP, OPC",
    link: "/services/business-registration",
    color: "purple",
    tag: "Entity Setup",
    metric: "Fast MCA Clearance",
  },
  {
    icon: FileText,
    title: "GST Registration",
    desc: "New GST & Returns",
    link: "/services/gst-registration",
    color: "blue",
    tag: "Tax Identity",
    metric: "100% Digital Filing",
  },
  {
    icon: Award,
    title: "MSME Registration",
    desc: "Udyam Registration",
    link: "/services/msme-registration",
    color: "blue",
    tag: "Govt Benefits",
    metric: "Priority Subsidies",
  },
  {
    icon: GraduationCap,
    title: "Startup India",
    desc: "Recognition & Benefits",
    link: "/services/startup-india",
    color: "orange",
    tag: "80-IAC Tax Exemption",
    metric: "3-Yr Tax Holiday",
  },
  {
    icon: Receipt,
    title: "Taxation Services",
    desc: "ITR, TDS, ROC",
    link: "/services/taxation-services",
    color: "red",
    tag: "CA Advisory",
    metric: "Statutory Governance",
  },
  {
    icon: Scale,
    title: "Trademark Registration",
    desc: "Brand Protection",
    link: "/services/trademark-registration",
    color: "orange",
    tag: "IP Shield",
    metric: "Brand Monopoly",
  },
  {
    icon: ShieldCheck,
    title: "ISO Certification",
    desc: "9001, 14001 & More",
    link: "/services/iso-certification",
    color: "orange",
    tag: "Quality Standard",
    metric: "Global Credibility",
  },
  {
    icon: PieChart,
    title: "Digital Marketing",
    desc: "Grow Your Brand Online",
    link: "/services/digital-marketing",
    color: "purple",
    tag: "SEO & Growth",
    metric: "High-ROI Inbound",
  },
  {
    icon: Banknote,
    title: "Project Report",
    desc: "Bank Loan & Funding",
    link: "/services/project-report",
    color: "blue",
    tag: "CMA & DPR",
    metric: "Lender-Appraised",
  },
  {
    icon: Landmark,
    title: "Government Tenders",
    desc: "Bid & Win Tenders",
    link: "/services/government-tenders",
    color: "red",
    tag: "GeM & Bidding",
    metric: "Public Procurement",
  },
];

const getColorClasses = (color: string) => {
  switch (color) {
    case "purple":
      return "bg-purple-50 text-purple-600 group-hover:bg-purple-100 group-hover:shadow-[0_0_18px_rgba(168,85,247,0.25)]";
    case "blue":
      return "bg-blue-50 text-blue-600 group-hover:bg-blue-100 group-hover:shadow-[0_0_18px_rgba(59,130,246,0.25)]";
    case "orange":
      return "bg-orange-50 text-orange-500 group-hover:bg-orange-100 group-hover:shadow-[0_0_18px_rgba(249,115,22,0.25)]";
    case "red":
      return "bg-rose-50 text-rose-500 group-hover:bg-rose-100 group-hover:shadow-[0_0_18px_rgba(244,63,94,0.25)]";
    default:
      return "bg-blue-50 text-blue-600 group-hover:bg-blue-100 group-hover:shadow-[0_0_18px_rgba(59,130,246,0.25)]";
  }
};

/* ── Rich Animated Innovation & Growth Architectural Texture ─────────────────── */
function GrowthInnovationBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden select-none -z-10">
      {/* 1. Ambient Dynamic Light Spheres */}
      <div className="absolute top-[-10%] right-[10%] w-[600px] h-[500px] bg-gradient-to-br from-orange-400/12 via-amber-300/6 to-transparent rounded-full blur-3xl animate-pulse" style={{ animationDuration: '6s' }} />
      <div className="absolute bottom-[-10%] left-[5%] w-[650px] h-[500px] bg-gradient-to-tr from-blue-500/10 via-indigo-400/6 to-transparent rounded-full blur-3xl animate-pulse" style={{ animationDuration: '8s' }} />

      {/* 2. Micro-Noise Geometric Blueprint Texture Grid */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.55] mix-blend-multiply"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Main Matrix Grid */}
          <pattern id="growth-blueprint-mesh" width="60" height="60" patternUnits="userSpaceOnUse">
            <path
              d="M 60 0 L 0 0 0 60"
              fill="none"
              stroke="rgba(148, 163, 184, 0.14)"
              strokeWidth="1"
            />
            <path
              d="M 30 0 L 30 60 M 0 30 L 60 30"
              fill="none"
              stroke="rgba(203, 213, 225, 0.08)"
              strokeWidth="0.5"
              strokeDasharray="2 4"
            />
            {/* Tech Matrix Nodes */}
            <circle cx="0" cy="0" r="1.75" fill="rgba(255, 87, 34, 0.35)" />
            <circle cx="60" cy="60" r="1.5" fill="rgba(59, 130, 246, 0.3)" />
            <circle cx="30" cy="30" r="1" fill="rgba(245, 158, 11, 0.25)" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#growth-blueprint-mesh)" />
      </svg>

      {/* 3. Upward Growth Trajectories & Data Vectors */}
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 1440 700"
        fill="none"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="primaryGrowthBeam" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.05" />
            <stop offset="35%" stopColor="#6366F1" stopOpacity="0.25" />
            <stop offset="70%" stopColor="#FF5722" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#F59E0B" stopOpacity="0.65" />
          </linearGradient>

          <linearGradient id="secondaryTrendBeam" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#10B981" stopOpacity="0.02" />
            <stop offset="50%" stopColor="#3B82F6" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.4" />
          </linearGradient>

          {/* Glowing Filter */}
          <filter id="vectorGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* 1st Ascending Growth Wave (Fast Execution Vector) */}
        <motion.path
          d="M -80,650 C 250,600 480,480 750,340 C 1050,190 1250,120 1520,30"
          stroke="url(#primaryGrowthBeam)"
          strokeWidth="3"
          strokeDasharray="12 12"
          fill="none"
          initial={{ strokeDashoffset: 0 }}
          animate={{ strokeDashoffset: -200 }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        />

        {/* 2nd Secondary Technology & Scaling Curve */}
        <motion.path
          d="M -60,680 C 300,640 600,520 900,360 C 1160,230 1340,160 1520,90"
          stroke="url(#secondaryTrendBeam)"
          strokeWidth="2"
          fill="none"
          initial={{ opacity: 0.3 }}
          animate={{ opacity: [0.2, 0.55, 0.2] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* 3rd Subtle Baseline Structural Wave */}
        <path
          d="M -40,550 C 350,520 650,420 980,300 C 1220,210 1380,180 1500,120"
          stroke="rgba(255, 87, 34, 0.12)"
          strokeWidth="1.2"
          strokeDasharray="4 6"
          fill="none"
        />

        {/* Dynamic Glowing Energy Node at Key Inflection Point 1 */}
        <motion.g
          animate={{ y: [-3, 3, -3] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
          <circle cx="750" cy="340" r="5" fill="#FF5722" filter="url(#vectorGlow)" />
          <motion.circle
            cx="750"
            cy="340"
            r="16"
            stroke="rgba(255, 87, 34, 0.45)"
            strokeWidth="1.5"
            fill="none"
            animate={{ scale: [1, 2.2, 1], opacity: [0.9, 0, 0.9] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: "easeOut" }}
          />
        </motion.g>

        {/* Inflection Node 2 (Exponential Stage) */}
        <motion.g
          animate={{ y: [3, -3, 3] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        >
          <circle cx="1250" cy="120" r="6" fill="#F59E0B" filter="url(#vectorGlow)" />
          <motion.circle
            cx="1250"
            cy="120"
            r="20"
            stroke="rgba(245, 158, 11, 0.45)"
            strokeWidth="1.5"
            fill="none"
            animate={{ scale: [1, 2, 1], opacity: [0.9, 0, 0.9] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: "easeOut", delay: 0.5 }}
          />
        </motion.g>
      </svg>

      {/* 4. Strategic Texture Elements (Watermark Architectural Metrics) */}
      <div className="absolute top-12 left-8 hidden xl:flex flex-col gap-1 text-[11px] font-mono text-slate-400/60 uppercase tracking-widest pointer-events-none select-none">
        <span className="flex items-center gap-1.5 text-orange-500/70 font-bold">
          <Activity className="w-3.5 h-3.5" /> [STRATEGY & VALUATION FLOW]
        </span>
        <span>• ENTITY: PRIVATE LTD / LLP / MSME</span>
        <span>• STATUTORY AUDIT & CMA SANCTION</span>
      </div>

      <div className="absolute bottom-12 right-10 hidden xl:flex flex-col items-end gap-1 text-[11px] font-mono text-slate-400/60 uppercase tracking-widest pointer-events-none select-none">
        <span className="flex items-center gap-1.5 text-blue-500/70 font-bold">
          <Cpu className="w-3.5 h-3.5" /> [CAPITAL & SCALE DISBURSEMENT]
        </span>
        <span>• CGTMSE / PMEGP / SISFS GRANTS</span>
        <span>• PRE-IPO & MERCHANDISING READY</span>
      </div>

      {/* 5. Animated Floating Energy Badges */}
      <motion.div
        animate={{ y: [-10, 10, -10], rotate: [0, 1, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-20 right-[15%] hidden lg:flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-orange-200/80 shadow-[0_6px_25px_rgba(255,87,34,0.1)]"
      >
        <div className="w-2 h-2 rounded-full bg-[#FF5722] animate-ping" />
        <span className="text-[11px] font-black uppercase tracking-wider bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent">
          ⚡ 10X Business Scaling Vector
        </span>
      </motion.div>

      <motion.div
        animate={{ y: [10, -10, 10], rotate: [0, -1, 0] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="absolute bottom-20 left-[10%] hidden lg:flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-blue-200/80 shadow-[0_6px_25px_rgba(59,130,246,0.1)]"
      >
        <TrendingUp className="w-3.5 h-3.5 text-blue-600 animate-pulse" />
        <span className="text-[11px] font-bold text-slate-700">
          Statutory Compliance → IPO Trajectory
        </span>
      </motion.div>
    </div>
  );
}

export function ServicesGrid() {
  return (
    <section className="py-20 md:py-28 bg-gradient-to-b from-[#FFFDF9] via-[#FAF8F5] to-[#FFFFFF] relative overflow-hidden border-y border-stone-200/70">
      {/* Dynamic Animated Innovation & Growth Blueprint Texture */}
      <GrowthInnovationBackground />

      <div className="container px-4 sm:px-6 mx-auto max-w-7xl relative z-10 w-full">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 md:mb-14 gap-6">
          <div>
            <div className="flex flex-wrap items-center gap-2.5 mb-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/95 backdrop-blur-sm border border-orange-200 text-[#FF5722] text-xs font-bold uppercase tracking-wider shadow-sm">
                <Sparkles className="w-3.5 h-3.5 text-[#FF5722]" />
                <span>Our Services</span>
              </div>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-black text-[#0F172A] tracking-tight leading-[1.15]">
              Everything You Need to<br className="hidden sm:block" />{" "}
              <span className="bg-gradient-to-r from-[#FF5722] via-orange-600 to-amber-600 bg-clip-text text-transparent">
                Grow & Scale Your Enterprise
              </span>
            </h2>
          </div>

          <p className="text-slate-600 text-sm sm:text-base max-w-md font-medium leading-relaxed">
            From initial statutory incorporation to structured multi-crore capital financing, we provide end-to-end execution.
          </p>
        </div>

        {/* 5-Column High-Impact Glassmorphic Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3.5 sm:gap-4.5 mb-12">
          {SERVICES_DATA.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-20px" }}
              transition={{ delay: index * 0.04, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="h-full"
            >
              <Link href={service.link} className="block h-full group outline-none">
                <div className="relative bg-white/95 backdrop-blur-md p-4 sm:p-5 rounded-2xl border border-slate-200/80 shadow-[0_4px_18px_rgba(15,23,42,0.03)] hover:border-orange-300 hover:shadow-[0_12px_32px_rgba(255,87,34,0.12)] hover:-translate-y-1 transition-all duration-300 h-full flex flex-col justify-between overflow-hidden">
                  {/* Top Edge Gradient Glow on Card Hover */}
                  <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-orange-500/0 to-transparent group-hover:via-orange-500 transition-all duration-500" />

                  <div>
                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-3.5 mb-3">
                      <div
                        className={`w-10 h-10 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110 shadow-sm ${getColorClasses(
                          service.color
                        )}`}
                      >
                        <service.icon className="w-5 h-5" strokeWidth={2} />
                      </div>

                      <div className="min-w-0 flex-1">
                        <h3 className="text-[13px] sm:text-[14px] font-bold text-slate-900 group-hover:text-[#FF5722] transition-colors leading-tight">
                          {service.title}
                        </h3>
                        <span className="text-[10px] uppercase font-bold tracking-wider text-orange-600/90 mt-0.5 block">
                          {service.tag}
                        </span>
                      </div>
                    </div>

                    <p className="text-[11px] sm:text-xs text-slate-500 line-clamp-2 leading-relaxed font-medium mb-3">
                      {service.desc}
                    </p>
                  </div>

                  {/* Micro Metric Badge */}
                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[10.5px] font-semibold text-slate-400 group-hover:text-slate-700 transition-colors">
                    <span>{service.metric}</span>
                    <ArrowRight className="w-3 h-3 text-orange-400 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Center CTA Button */}
        <div className="flex justify-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-2.5 px-8 py-4 bg-gradient-to-r from-[#0F172A] to-[#1E293B] hover:from-[#FF5722] hover:to-[#EA580C] text-white rounded-full shadow-[0_6px_25px_rgba(15,23,42,0.18)] hover:shadow-[0_8px_30px_rgba(255,87,34,0.35)] font-bold text-sm hover:-translate-y-0.5 transition-all duration-300 active:scale-95 group"
          >
            <span>Explore All 9 Practice Areas</span>
            <ArrowRight className="w-4 h-4 text-orange-400 group-hover:text-white group-hover:translate-x-1 transition-all" />
          </Link>
        </div>
      </div>
    </section>
  );
}