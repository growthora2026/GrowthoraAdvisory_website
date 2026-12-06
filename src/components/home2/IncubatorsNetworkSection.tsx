"use client";

import React from "react";
import {
  Sparkles,
  Building2,
  GraduationCap,
  Rocket,
  Users,
  TrendingUp,
  Handshake,
  Sprout
} from "lucide-react";

interface IncubatorItem {
  name: string;
  src: string;
  category: string;
}

const GOVT_BODIES: IncubatorItem[] = [
  { name: "Startup India", src: "/incubation-logo/startup-india.png", category: "Govt. Scheme" },
  { name: "SIDBI", src: "/incubation-logo/sidbi.jpg", category: "Capital & Credit" },
  { name: "KVIC", src: "/incubation-logo/kvic.png", category: "MSME Cluster" },
  { name: "Ministry of MSME", src: "/incubation-logo/ministry-msme.svg", category: "Govt. of India" },
  { name: "NSIC", src: "/incubation-logo/nsic.png", category: "Enterprise Support" },
  { name: "GeM Portal", src: "/incubation-logo/gem-portal.svg", category: "Procurement" },
  { name: "Atal Innovation Mission", src: "/incubation-logo/aim-niti-aayog.png", category: "NITI Aayog" },
];

const IIT_IIM_INCUBATORS: IncubatorItem[] = [
  { name: "Catalyst IIT Mandi", src: "/incubation-logo/catalyst-iit-mandi.webp", category: "IIT Mandi" },
  { name: "IIMA Ventures", src: "/incubation-logo/ciie-iima.png", category: "IIM Ahmedabad" },
  { name: "SINE IIT Bombay", src: "/incubation-logo/sine-iit-bombay.jpg", category: "IIT Bombay" },
  { name: "FITT IIT Delhi", src: "/incubation-logo/fitt-iit-delhi.webp", category: "IIT Delhi" },
  { name: "TIDES IIT Roorkee", src: "/incubation-logo/tides-iit-roorkee.webp", category: "IIT Roorkee" },
  { name: "IITM Incubation Cell", src: "/incubation-logo/iitm-incubation-cell.png", category: "IIT Madras" },
];

const INNOVATION_HUBS: IncubatorItem[] = [
  { name: "C-CAMP", src: "/incubation-logo/c-camp.webp", category: "Biotech Hub" },
  { name: "Venture Center", src: "/incubation-logo/venture-center.webp", category: "CSIR-NCL" },
  { name: "NASSCOM", src: "/incubation-logo/nasscom.svg", category: "10K Startups" },
  { name: "iCreate Gujarat", src: "/incubation-logo/icreate-gujarat.png", category: "Gujarat Hub" },
  { name: "GUSEC", src: "/incubation-logo/gusec.png", category: "State Incubation" },
  { name: "T-Hub", src: "/incubation-logo/t-hub.svg", category: "Telangana Hub" },
  { name: "Jio GenNext", src: "/incubation-logo/jio-gennext.png", category: "Accelerator" },
  { name: "Villgro", src: "/incubation-logo/villgro.webp", category: "Impact Capital" },
  { name: "KIIT-TBI", src: "/incubation-logo/kiit-tbi.webp", category: "Technology TBI" },
];

export function IncubatorsNetworkSection() {
  return (
    <section className="relative py-10 sm:py-12 lg:py-14 overflow-hidden bg-gradient-to-b from-[#F8FAFC] via-[#F1F5F9] to-[#F8FAFC] border-y border-slate-200/90">

      {/* Background Decorative Accent Lighting */}
      <div className="absolute inset-x-0 top-0 h-px pointer-events-none bg-gradient-to-r from-transparent via-orange-500/25 to-transparent" />
      <div className="absolute inset-x-0 top-0 h-64 pointer-events-none bg-[radial-gradient(ellipse_60%_40%_at_50%_0%,rgba(249,115,22,0.06)_0%,transparent_70%)]" />

      {/* Decorative Left Watermark Words */}
      {/* <div className="hidden xl:block absolute left-8 top-10 text-left select-none pointer-events-none opacity-60">
        <div className="text-[10px] font-black tracking-[0.22em] text-slate-400 leading-[2]">
          IDEATE<br />
          VALIDATE<br />
          INCUBATE<br />
          TRIUMPH
        </div>
        <div className="w-6 h-0.5 bg-[#FF5722] mt-2 rounded-full" />
      </div> */}

      {/* Decorative Right Script Watermark */}
      <div className="hidden xl:block absolute right-8 top-10 text-right select-none pointer-events-none opacity-50">
        <p className="font-serif italic text-xl lg:text-2xl text-slate-400 leading-tight">
          Fueling Next-Gen Enterprises...<br />
          <span className="text-slate-600 font-bold not-italic text-base sm:text-lg">Catalyzing India&apos;s Growth</span>
        </p>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ─── SECTION HEADER ─── */}
        <div className="text-center mb-7 sm:mb-9">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-orange-50/80 border border-orange-200 text-[#FF5722] text-[11px] font-black uppercase tracking-widest shadow-xs mb-2.5">
            <Sparkles className="w-3 h-3 text-[#FF5722]" />
            <span>Ecosystem Alliances &amp; Incubation Network</span>
          </div>

          <h2 className="font-display text-2xl sm:text-3xl lg:text-[2.45rem] font-black text-[#0F172A] tracking-tight leading-[1.18] mb-2">
            Direct Gateway to India&apos;s Foremost{" "}
            <span className="relative inline-block text-[#0F172A]">
              Incubation &amp; Growth Hubs
              <svg
                className="absolute -bottom-1.5 left-0 w-full h-2.5 text-[#FF5722]"
                viewBox="0 0 240 12"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M3 8.5C65 2.5 175 2.5 237 8.5"
                  stroke="currentColor"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h2>

          <p className="text-slate-600 text-xs sm:text-sm max-w-2xl mx-auto leading-relaxed mt-2.5">
            Empowering emerging startups and expanding MSMEs with streamlined access to non-dilutive government grants, elite institutional incubators, cutting-edge R&amp;D facilities, and high-impact acceleration programs.
          </p>
        </div>
      </div>

      {/* ─── ROW 1: NATIONAL BODIES & GOVERNMENT INSTITUTIONS ─── */}
      <div className="mb-4 sm:mb-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-2 sm:mb-2.5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-2 border-b border-slate-200/80 pb-1.5 sm:pb-2">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center text-[#1E3A8A] shrink-0 shadow-xs">
                <Building2 className="w-3.5 h-3.5" />
              </div>
              <h3 className="font-black text-[11px] sm:text-xs text-[#0F172A] uppercase tracking-wider">
                NATIONAL BODIES &amp; GOVERNMENT SCHEMES
              </h3>
              <span className="w-5 h-0.5 bg-[#FF5722] rounded-full hidden sm:inline-block" />
            </div>
            <p className="text-[11px] sm:text-xs text-slate-500 font-medium">
              Facilitating sovereign grants, collateral-free credit schemes &amp; national enterprise incentives.
            </p>
          </div>
        </div>

        <div className="relative group/marquee">
          {/* Gradient Edge Masks */}
          <div className="absolute left-0 top-0 bottom-0 w-12 sm:w-24 z-10 pointer-events-none bg-gradient-to-r from-[#F8FAFC] via-[#F8FAFC]/80 to-transparent" />
          <div className="absolute right-0 top-0 bottom-0 w-12 sm:w-24 z-10 pointer-events-none bg-gradient-l from-[#F8FAFC] via-[#F8FAFC]/80 to-transparent" />

          <div className="overflow-hidden flex py-0.5">
            <div className="flex shrink-0 animate-marquee-left hover:[animation-play-state:paused] items-center">
              {[...GOVT_BODIES, ...GOVT_BODIES, ...GOVT_BODIES].map((item, idx) => (
                <div
                  key={`govt-${idx}`}
                  className="group flex items-center justify-center shrink-0 mx-2 sm:mx-2.5 rounded-xl sm:rounded-2xl bg-white border border-slate-200/90 shadow-[0_2px_6px_rgba(0,0,0,0.03)] hover:shadow-md hover:border-orange-300 hover:-translate-y-0.5 transition-all duration-300 min-w-[155px] sm:min-w-[175px] h-[66px] sm:h-[72px] px-4 py-2 cursor-default"
                >
                  <img
                    src={item.src}
                    alt={item.name}
                    className="max-w-[115px] max-h-[42px] w-auto h-auto object-contain mix-blend-multiply opacity-80 group-hover:opacity-100 transition-opacity duration-300"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ─── ROW 2: ELITE ACADEMIC & IIT-IIM INCUBATORS ─── */}
      <div className="mb-4 sm:mb-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-2 sm:mb-2.5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-2 border-b border-slate-200/80 pb-1.5 sm:pb-2">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-full bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-700 shrink-0 shadow-xs">
                <GraduationCap className="w-3.5 h-3.5" />
              </div>
              <h3 className="font-black text-[11px] sm:text-xs text-[#0F172A] uppercase tracking-wider">
                ELITE ACADEMIC &amp; RESEARCH INCUBATION CELLS
              </h3>
              <span className="w-5 h-0.5 bg-[#FF5722] rounded-full hidden sm:inline-block" />
            </div>
            <p className="text-[11px] sm:text-xs text-slate-500 font-medium">
              Harnessing world-class R&amp;D laboratories, institutional mentorship &amp; premier campus hubs.
            </p>
          </div>
        </div>

        <div className="relative group/marquee">
          {/* Gradient Edge Masks */}
          <div className="absolute left-0 top-0 bottom-0 w-12 sm:w-24 z-10 pointer-events-none bg-gradient-to-r from-[#F8FAFC] via-[#F8FAFC]/80 to-transparent" />
          <div className="absolute right-0 top-0 bottom-0 w-12 sm:w-24 z-10 pointer-events-none bg-gradient-to-l from-[#F8FAFC] via-[#F8FAFC]/80 to-transparent" />

          <div className="overflow-hidden flex py-0.5">
            <div className="flex shrink-0 animate-marquee-right hover:[animation-play-state:paused] items-center">
              {[...IIT_IIM_INCUBATORS, ...IIT_IIM_INCUBATORS, ...IIT_IIM_INCUBATORS].map((item, idx) => (
                <div
                  key={`iit-${idx}`}
                  className="group flex items-center justify-center shrink-0 mx-2 sm:mx-2.5 rounded-xl sm:rounded-2xl bg-white border border-slate-200/90 shadow-[0_2px_6px_rgba(0,0,0,0.03)] hover:shadow-md hover:border-orange-300 hover:-translate-y-0.5 transition-all duration-300 min-w-[155px] sm:min-w-[175px] h-[66px] sm:h-[72px] px-4 py-2 cursor-default"
                >
                  <img
                    src={item.src}
                    alt={item.name}
                    className="max-w-[115px] max-h-[42px] w-auto h-auto object-contain mix-blend-multiply opacity-80 group-hover:opacity-100 transition-opacity duration-300"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ─── ROW 3: INNOVATION HUBS & VENTURE ACCELERATORS ─── */}
      <div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-2 sm:mb-2.5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-2 border-b border-slate-200/80 pb-1.5 sm:pb-2">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-full bg-rose-50 border border-rose-100 flex items-center justify-center text-rose-600 shrink-0 shadow-xs">
                <Rocket className="w-3.5 h-3.5" />
              </div>
              <h3 className="font-black text-[11px] sm:text-xs text-[#0F172A] uppercase tracking-wider">
                TECH HUBS &amp; INDUSTRY ACCELERATORS
              </h3>
              <span className="w-5 h-0.5 bg-[#FF5722] rounded-full hidden sm:inline-block" />
            </div>
            <p className="text-[11px] sm:text-xs text-slate-500 font-medium">
              Unlocking market access, technological prototyping &amp; growth capital ecosystems.
            </p>
          </div>
        </div>

        <div className="relative group/marquee">
          {/* Gradient Edge Masks */}
          <div className="absolute left-0 top-0 bottom-0 w-12 sm:w-24 z-10 pointer-events-none bg-gradient-to-r from-[#F8FAFC] via-[#F8FAFC]/80 to-transparent" />
          <div className="absolute right-0 top-0 bottom-0 w-12 sm:w-24 z-10 pointer-events-none bg-gradient-to-l from-[#F8FAFC] via-[#F8FAFC]/80 to-transparent" />

          <div className="overflow-hidden flex py-0.5">
            <div className="flex shrink-0 animate-marquee-left hover:[animation-play-state:paused] items-center">
              {[...INNOVATION_HUBS, ...INNOVATION_HUBS, ...INNOVATION_HUBS].map((item, idx) => (
                <div
                  key={`hub-${idx}`}
                  className="group flex items-center justify-center shrink-0 mx-2 sm:mx-2.5 rounded-xl sm:rounded-2xl bg-white border border-slate-200/90 shadow-[0_2px_6px_rgba(0,0,0,0.03)] hover:shadow-md hover:border-orange-300 hover:-translate-y-0.5 transition-all duration-300 min-w-[155px] sm:min-w-[175px] h-[66px] sm:h-[72px] px-4 py-2 cursor-default"
                >
                  <img
                    src={item.src}
                    alt={item.name}
                    className="max-w-[115px] max-h-[42px] w-auto h-auto object-contain mix-blend-multiply opacity-80 group-hover:opacity-100 transition-opacity duration-300"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ─── BOTTOM 4-COLUMN STATS STRIP ─── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 sm:mt-10 pt-5 border-t border-slate-200/80">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">

          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-orange-50 border border-orange-100 flex items-center justify-center text-[#FF5722] shrink-0 shadow-xs">
              <Users className="w-4 h-4" />
            </div>
            <div>
              <div className="font-black text-slate-900 text-base sm:text-lg leading-tight">150+</div>
              <div className="text-[10.5px] font-bold text-slate-500 uppercase tracking-wider">Institutional Partners</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 shrink-0 shadow-xs">
              <TrendingUp className="w-4 h-4" />
            </div>
            <div>
              <div className="font-black text-slate-900 text-base sm:text-lg leading-tight">₹25+ Cr</div>
              <div className="text-[10.5px] font-bold text-slate-500 uppercase tracking-wider">Capital &amp; Grants Facilitated</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 shrink-0 shadow-xs">
              <Handshake className="w-4 h-4" />
            </div>
            <div>
              <div className="font-black text-slate-900 text-base sm:text-lg leading-tight">100%</div>
              <div className="text-[10.5px] font-bold text-slate-500 uppercase tracking-wider">Application Advisory</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-amber-50 border border-amber-100 flex items-center justify-center text-amber-600 shrink-0 shadow-xs">
              <Sprout className="w-4 h-4" />
            </div>
            <div>
              <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider leading-none">Comprehensive Guidance</div>
              <div className="font-black text-orange-600 text-xs sm:text-sm leading-snug tracking-tight uppercase">Idea to Market Scale</div>
            </div>
          </div>

        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 h-px pointer-events-none bg-gradient-to-r from-transparent via-orange-500/15 to-transparent" />
    </section>
  );
}

export default IncubatorsNetworkSection;
