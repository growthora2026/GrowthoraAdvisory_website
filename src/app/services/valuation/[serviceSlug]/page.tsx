'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { 
  ShieldCheck, FileText, Settings, Briefcase, Zap, 
  ArrowRight, ArrowLeft, CheckCircle, ChevronDown, ChevronUp,
  Landmark, Award, Sparkles, Clock, ChevronRight, TrendingUp,
  BarChart3, Building2, Check, Lock, Scale, FileCheck,
  Calculator, PieChart, DollarSign, Layers
} from 'lucide-react';
import { VALUATION_CATEGORY_DATA, VALUATION_SERVICES_DATA } from '@/data/valuationData';
import { ConsultationModal } from '@/components/ConsultationModal';
import { AskGrowthoraModal } from '@/components/AskGrowthoraModal';

export default function ValuationSlugPage() {
  const router = useRouter();
  const params = useParams();
  const rawSlug = typeof params?.serviceSlug === 'string' ? params.serviceSlug : 'business-valuation';

  const [activeServiceSlug, setActiveServiceSlug] = useState(rawSlug);
  const [sidebarExpanded, setSidebarExpanded] = useState(true);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);
  const [isAskOpen, setIsAskOpen] = useState(false);

  useEffect(() => {
    if (rawSlug && (VALUATION_SERVICES_DATA as Record<string, any>)[rawSlug]) {
      setActiveServiceSlug(rawSlug);
    }
    window.scrollTo(0, 0);
  }, [rawSlug]);

  const servicesList = VALUATION_CATEGORY_DATA.servicesList;
  const activeServiceData = (VALUATION_SERVICES_DATA as Record<string, any>)[activeServiceSlug] || VALUATION_SERVICES_DATA['business-valuation'];

  const handleSelectService = (slug: string) => {
    setActiveServiceSlug(slug);
    const element = document.getElementById('active-valuation-content');
    if (element) {
      const yOffset = -90;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-slate-800">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-[#0D1836] text-white pt-28 pb-20 px-6 sm:px-8">
        <div className="absolute inset-0 opacity-15 pointer-events-none bg-[radial-gradient(#FF7200_1px,transparent_1px)] [background-size:24px_24px]" />
        <div className="absolute top-1/4 -right-20 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <Link
              href="/services/valuation"
              className="inline-flex items-center gap-2 text-sm font-medium text-slate-400 hover:text-white transition-colors"
            >
              <ArrowLeft size={16} /> Home / Services / Valuation
            </Link>

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-400 text-xs font-semibold uppercase tracking-wider">
              <Zap size={14} className="text-orange-400" />
              <span>Growthora Advisory</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight">
              Defensible <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-300">Valuation Practice</span>
            </h1>

            <p className="text-lg sm:text-xl text-orange-400 font-semibold leading-relaxed">
              Know what your business is truly worth — with a structured, defensible valuation built for decisions, fundraising, compliance and growth.
            </p>

            <p className="text-base text-slate-300 max-w-2xl leading-relaxed">
              Independent valuation reports, DCF financial modeling, and regulatory compliance certificates accepted by investors, tax authorities, and global institutions.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <button 
                onClick={() => { router.push('/book-consultation'); }}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 text-white font-semibold text-sm hover:from-orange-600 hover:to-amber-600 transition-all shadow-lg shadow-orange-500/20"
              >
                <span>Book a Free Consultation</span>
                <ArrowRight size={18} />
              </button>

              <button
                onClick={() => {
                  const el = document.getElementById('active-valuation-content');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white font-medium text-sm transition-all"
              >
                <span>Explore Details</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl p-6 bg-gradient-to-br from-[#0A0F1D] via-[#17102B] to-[#2A123D] border border-white/15 shadow-2xl text-white space-y-5">
              <div className="flex justify-between items-center pb-2 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-orange-500/20 flex items-center justify-center text-orange-400">
                    <Calculator size={22} />
                  </div>
                  <div>
                    <div className="font-bold text-sm tracking-wide">VALUATION ENGINE</div>
                    <div className="text-xs text-slate-400">Financial Modeling & Defense</div>
                  </div>
                </div>
                <span className="bg-gradient-to-r from-orange-500 to-amber-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md shadow-orange-500/30">
                  BUSINESS VALUE
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="bg-white/5 border border-white/10 rounded-xl p-3.5">
                  <div className="text-orange-400 font-bold mb-1">01 / INCOME</div>
                  <div className="font-semibold text-slate-100">DCF Cash-Flow Model</div>
                  <div className="text-slate-400 mt-1">WACC & Terminal Value</div>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-xl p-3.5">
                  <div className="text-purple-400 font-bold mb-1">02 / MARKET</div>
                  <div className="font-semibold text-slate-100">Peer & Deal Multiples</div>
                  <div className="text-slate-400 mt-1">EV/EBITDA Multiples</div>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-xl p-3.5">
                  <div className="text-sky-400 font-bold mb-1">03 / ASSET</div>
                  <div className="font-semibold text-slate-100">Adjusted NAV Method</div>
                  <div className="text-slate-400 mt-1">Intangible Valuation</div>
                </div>
                <div className="bg-orange-500/20 border border-orange-500/40 rounded-xl p-3.5">
                  <div className="text-orange-300 font-bold mb-1">04 / COMPLIANCE</div>
                  <div className="font-semibold text-white">Registered Valuer</div>
                  <div className="text-orange-200 mt-1">Sec 56(2)(xviib) & FEMA</div>
                </div>
              </div>

              <div className="pt-2 border-t border-white/10 flex items-center justify-between text-xs text-slate-300">
                <span className="flex items-center gap-1.5"><Building2 size={14} className="text-orange-400" /> Corporate & Startup Valuations</span>
                <span className="flex items-center gap-1.5"><TrendingUp size={14} className="text-emerald-400" /> 100% Defensible Reports</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. MAIN SECTION: SIDEBAR + DETAILED ACTIVE VIEW */}
      <section id="valuation-services-section" className="py-20 px-6 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* LEFT SIDEBAR */}
            <aside className="lg:col-span-4 bg-white border border-stone-200/80 rounded-2xl p-5 shadow-sm sticky top-28">
              <div 
                onClick={() => setSidebarExpanded(!sidebarExpanded)}
                className="flex justify-between items-center pb-4 mb-4 border-b border-slate-100 cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  <Calculator size={18} className="text-orange-500" />
                  <span className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                    Valuation Services
                  </span>
                </div>
                <button type="button" className="text-slate-400">
                  {sidebarExpanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                </button>
              </div>

              {sidebarExpanded && (
                <div className="space-y-2">
                  {servicesList.map((item: any) => {
                    const isActive = activeServiceSlug === item.slug;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleSelectService(item.slug)}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all ${
                          isActive
                            ? 'bg-orange-50 text-orange-600 font-semibold border border-orange-200/60'
                            : 'text-slate-600 hover:bg-slate-50 font-medium'
                        }`}
                      >
                        <span className={`text-xs font-bold px-2 py-0.5 rounded-md ${
                          isActive ? 'bg-orange-500 text-white' : 'bg-slate-100 text-slate-500'
                        }`}>
                          {item.id}
                        </span>
                        <span className="flex-1 text-sm">{item.title}</span>
                        {isActive && <ChevronRight size={16} className="text-orange-500 shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              )}
            </aside>

            {/* RIGHT DETAILED ACTIVE VIEW */}
            <main id="active-valuation-content" className="lg:col-span-8">
              <div className="bg-white border border-stone-200/80 rounded-2xl p-8 shadow-sm space-y-8">
                {/* Header Row */}
                <div className="flex flex-wrap justify-between items-start gap-4">
                  <div>
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-100 text-orange-600 text-xs font-bold mb-3">
                      <Sparkles size={14} /> VALUATION PRACTICE {activeServiceData.id}
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-2">
                      {activeServiceData.subtitle}
                    </h2>
                    <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                      {activeServiceData.description}
                    </p>
                  </div>

                  <button 
                    onClick={() => { router.push('/book-consultation'); }}
                    className="px-5 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-semibold text-sm transition-colors shrink-0"
                  >
                    Get Business Valued
                  </button>
                </div>

                {/* 1. Valuation Approaches */}
                <div>
                  <h3 className="font-bold text-slate-900 text-lg mb-3">Choose the Right Valuation Approach</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                    {(activeServiceData.approaches || VALUATION_CATEGORY_DATA.valuationApproaches).map((app: any, idx: number) => (
                      <div key={idx} className="bg-[#FAF9F6] rounded-xl p-4 border border-stone-200/60">
                        <span className="text-xs font-bold text-orange-500 block mb-1">
                          Method {app.id}
                        </span>
                        <h4 className="font-bold text-slate-900 text-sm mb-1">{app.name}</h4>
                        <p className="text-xs text-slate-600">{app.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 2. Applications */}
                <div>
                  <h4 className="text-lg font-bold text-slate-900 mb-3">Where Valuation Helps</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {(activeServiceData.applications || VALUATION_CATEGORY_DATA.whereValuationHelps).map((item: string, idx: number) => (
                      <div key={idx} className="flex items-center gap-2.5 p-3.5 rounded-xl bg-white border border-stone-200/70 text-sm font-semibold text-slate-800">
                        <Check size={16} className="text-orange-500 shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 3. Deliverables */}
                <div>
                  <h4 className="text-lg font-bold text-slate-900 mb-3">Key Deliverables & Outputs</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {activeServiceData.deliverables.map((del: string, idx: number) => (
                      <div key={idx} className="flex items-start gap-2.5 p-3.5 rounded-xl bg-[#FAF9F6] border border-stone-200/60 text-sm text-slate-700">
                        <FileCheck size={16} className="text-orange-500 shrink-0 mt-0.5" />
                        <span>{del}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 4. Valuation Process */}
                <div className="bg-[#FAF9F6] rounded-xl p-6 border border-stone-200/70 space-y-4">
                  <div className="flex items-center gap-2">
                    <TrendingUp size={20} className="text-orange-500" />
                    <h3 className="font-bold text-slate-900 text-lg">Our Valuation Process</h3>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                    {VALUATION_CATEGORY_DATA.valuationProcess.map((proc: any, idx: number) => (
                      <div key={idx} className="bg-white rounded-xl p-4 border border-stone-200/60">
                        <span className="text-xs font-bold text-orange-500 block mb-1">
                          Step {proc.stage}
                        </span>
                        <h4 className="font-bold text-slate-900 text-sm mb-1">{proc.title}</h4>
                        <p className="text-xs text-slate-600">{proc.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 5. Highlight Banner */}
                <div className="bg-gradient-to-r from-[#0D1836] to-slate-900 text-white rounded-xl p-6 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <span className="bg-orange-500/20 text-orange-400 text-xs font-bold px-2.5 py-1 rounded-full inline-block mb-2">
                      DEFENSIBLE & ACCURATE
                    </span>
                    <h4 className="text-lg font-bold text-white mb-1">Built for Real Business Decisions</h4>
                    <p className="text-slate-300 text-xs max-w-xl">
                      Not just a number. A defensible valuation that helps founders, investors and stakeholders make confident strategic moves.
                    </p>
                  </div>
                  <button 
                    onClick={() => { router.push('/book-consultation'); }}
                    className="px-5 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-semibold text-sm transition-colors shrink-0"
                  >
                    Get Your Business Valued →
                  </button>
                </div>

                {/* Bottom Card Actions */}
                <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-2 text-sm text-slate-500">
                    <Clock size={16} className="text-orange-500" />
                    <span>Expected Timeline: <strong className="text-slate-800">{activeServiceData.timeline}</strong></span>
                  </div>

                  <button 
                    onClick={() => { router.push('/book-consultation'); }}
                    className="px-6 py-3 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 text-white font-semibold text-sm hover:from-orange-600 hover:to-amber-600 transition-all shadow-md shadow-orange-500/20"
                  >
                    Get Your Business Valued →
                  </button>
                </div>
              </div>
            </main>
          </div>
        </div>
      </section>

      <ConsultationModal
        isOpen={isConsultationOpen}
        onClose={() => setIsConsultationOpen(false)}
        selectedService={{ title: 'Valuation & Financial Modeling', category: 'VALUATION' }}
      />

      <AskGrowthoraModal
        isOpen={isAskOpen}
        onClose={() => setIsAskOpen(false)}
      />
    </div>
  );
}
