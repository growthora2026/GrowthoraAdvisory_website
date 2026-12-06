'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  ShieldCheck, FileText, Settings, Briefcase, Zap,
  ArrowRight, ArrowLeft, CheckCircle, ChevronDown, ChevronUp,
  Landmark, Award, Sparkles, Clock, ChevronRight, TrendingUp,
  BarChart3, Building2, Check, Lock, Scale, FileCheck
} from 'lucide-react';
import { IPO_CATEGORY_DATA, IPO_SERVICES_DATA } from '@/data/ipoData';
import { ConsultationModal } from '@/components/ConsultationModal';
import { AskGrowthoraModal } from '@/components/AskGrowthoraModal';

export default function IpoClient() {
  const router = useRouter();
  const [activeServiceSlug, setActiveServiceSlug] = useState('ipo-readiness-assessment');
  const [sidebarExpanded, setSidebarExpanded] = useState(true);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);
  const [isAskOpen, setIsAskOpen] = useState(false);

  const servicesList = IPO_CATEGORY_DATA.servicesList;
  const activeServiceData = (IPO_SERVICES_DATA as Record<string, any>)[activeServiceSlug] || IPO_SERVICES_DATA['ipo-readiness-assessment'];

  const handleSelectService = (slug: string) => {
    setActiveServiceSlug(slug);
    const element = document.getElementById('active-ipo-content');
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
              href="/"
              className="inline-flex items-center gap-2 text-sm font-medium text-slate-400 hover:text-white transition-colors"
            >
              <ArrowLeft size={16} /> Home / Services / IPO
            </Link>

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-400 text-xs font-semibold uppercase tracking-wider">
              <Zap size={14} className="text-orange-400" />
              <span>Growthora Advisory</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight">
              IPO & Capital <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-300">Markets Advisory</span>
            </h1>

            <p className="text-lg sm:text-xl text-orange-400 font-semibold leading-relaxed">
              From IPO readiness to listing, we help ambitious businesses prepare, structure, and execute their journey to the public markets.
            </p>

            <p className="text-base text-slate-300 max-w-2xl leading-relaxed">
              End-to-end capital market advisory — from DRHP preparation and merchant banker coordination to SEBI approvals, book building, and post-listing corporate governance.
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
                  const el = document.getElementById('ipo-services-section');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white font-medium text-sm transition-all"
              >
                <span>Explore IPO Services</span>
              </button>
            </div>
          </div>

          {/* Premium Isometric Diagram */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl p-6 bg-gradient-to-br from-[#0F172A] via-[#1E1B4B] to-[#31103F] border border-white/15 shadow-2xl text-white space-y-5">
              <div className="flex justify-between items-center pb-2 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-orange-500/20 flex items-center justify-center text-orange-400">
                    <BarChart3 size={22} />
                  </div>
                  <div>
                    <div className="font-bold text-sm tracking-wide">BSE & NSE IPO ROADMAP</div>
                    <div className="text-xs text-slate-400">Capital Markets & Public Listing</div>
                  </div>
                </div>
                <span className="bg-emerald-500 text-white text-xs font-bold px-2.5 py-1 rounded-full">
                  SEBI READY
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="bg-white/5 border border-white/10 rounded-xl p-3.5">
                  <div className="text-orange-400 font-bold mb-1">01 / READINESS</div>
                  <div className="font-semibold text-slate-100">Audit & Restructuring</div>
                  <div className="text-slate-400 mt-1">3-Yr Restated Books</div>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-xl p-3.5">
                  <div className="text-purple-400 font-bold mb-1">02 / PROSPECTUS</div>
                  <div className="font-semibold text-slate-100">DRHP & SEBI Filing</div>
                  <div className="text-slate-400 mt-1">Intermediary Vetting</div>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-xl p-3.5">
                  <div className="text-sky-400 font-bold mb-1">03 / BOOK BUILDING</div>
                  <div className="font-semibold text-slate-100">Roadshows & Pricing</div>
                  <div className="text-slate-400 mt-1">Anchor Allocation</div>
                </div>
                <div className="bg-orange-500/20 border border-orange-500/40 rounded-xl p-3.5">
                  <div className="text-orange-300 font-bold mb-1">04 / LISTING</div>
                  <div className="font-semibold text-white">Bell Ringing & Trading</div>
                  <div className="text-orange-200 mt-1">BSE SME / NSE Emerge</div>
                </div>
              </div>

              <div className="pt-2 border-t border-white/10 flex items-center justify-between text-xs text-slate-300">
                <span className="flex items-center gap-1.5"><Building2 size={14} className="text-orange-400" /> Corporate Headquarters</span>
                <span className="flex items-center gap-1.5"><TrendingUp size={14} className="text-emerald-400" /> 100% Growth Roadmap</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. MAIN SECTION: SIDEBAR + DETAILED ACTIVE IPO VIEW */}
      <section id="ipo-services-section" className="py-20 px-6 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-100 text-orange-600 text-xs font-bold uppercase tracking-wider mb-4">
              <Landmark size={14} /> Capital Markets
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
              IPO & Capital Markets Practice
            </h2>
            <p className="text-slate-600 text-base sm:text-lg">
              Select an IPO practice area from the sidebar to view readiness requirements, execution stages, key deliverables, and advisory roadmap.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* LEFT SIDEBAR IPO SERVICES */}
            <aside className="lg:col-span-4 bg-white border border-stone-200/80 rounded-2xl p-5 shadow-sm sticky top-28">
              <div
                onClick={() => setSidebarExpanded(!sidebarExpanded)}
                className="flex justify-between items-center pb-4 mb-4 border-b border-slate-100 cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  <Landmark size={18} className="text-orange-500" />
                  <span className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                    IPO Services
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
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all ${isActive
                            ? 'bg-orange-50 text-orange-600 font-semibold border border-orange-200/60'
                            : 'text-slate-600 hover:bg-slate-50 font-medium'
                          }`}
                      >
                        <span className={`text-xs font-bold px-2 py-0.5 rounded-md ${isActive ? 'bg-orange-500 text-white' : 'bg-slate-100 text-slate-500'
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

            {/* RIGHT DETAILED ACTIVE IPO VIEW */}
            <main id="active-ipo-content" className="lg:col-span-8">
              <div className="bg-white border border-stone-200/80 rounded-2xl p-8 shadow-sm space-y-8">
                {/* Header Row */}
                <div className="flex flex-wrap justify-between items-start gap-4">
                  <div>
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-100 text-orange-600 text-xs font-bold mb-3">
                      <Sparkles size={14} /> IPO PRACTICE {activeServiceData.id}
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
                    Start Assessment
                  </button>
                </div>

                {/* 1. Journey stages */}
                <div className="bg-[#FAF9F6] rounded-xl p-6 border border-stone-200/70 space-y-4">
                  <div className="flex items-center gap-2">
                    <TrendingUp size={20} className="text-orange-500" />
                    <h3 className="font-bold text-slate-900 text-lg">Your IPO Journey</h3>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                    {activeServiceData.journeyStages.map((stage: any, idx: number) => (
                      <div key={idx} className="bg-white rounded-xl p-4 border border-stone-200/60">
                        <span className="text-xs font-bold text-orange-500 block mb-1">
                          Stage {stage.num}
                        </span>
                        <h4 className="font-bold text-slate-900 text-sm mb-1">{stage.title}</h4>
                        <p className="text-xs text-slate-600">{stage.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 2. Key Readiness Areas */}
                <div>
                  <h4 className="text-lg font-bold text-slate-900 mb-3">Key IPO Readiness Areas</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {activeServiceData.readinessAreas.map((area: string, idx: number) => (
                      <div key={idx} className="flex items-center gap-2.5 p-3.5 rounded-xl bg-white border border-stone-200/70 text-sm font-semibold text-slate-800">
                        <Check size={16} className="text-orange-500 shrink-0" />
                        <span>{area}</span>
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

                {/* 4. Support Process */}
                <div>
                  <h4 className="text-lg font-bold text-slate-900 mb-3">Growthora Support Process</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {activeServiceData.process.map((step: any, idx: number) => (
                      <div key={idx} className="p-4 rounded-xl bg-white border border-stone-200/70 shadow-sm">
                        <span className="text-xs font-bold text-orange-500 block mb-1">
                          Step 0{step.step}
                        </span>
                        <h5 className="font-bold text-slate-900 text-sm mb-1">{step.title}</h5>
                        <p className="text-xs text-slate-600">{step.desc}</p>
                      </div>
                    ))}
                  </div>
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
                    Start Your IPO Readiness Assessment →
                  </button>
                </div>
              </div>
            </main>
          </div>
        </div>
      </section>

      {/* 3. CAPITAL MARKET EXCELLENCE */}
      <section className="py-20 bg-white border-y border-stone-200/60 px-6 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">Capital Market Excellence</h2>
            <p className="text-slate-600">Built around rigorous SEBI compliance and institutional credibility.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { num: '01', title: 'BSE & NSE Platform Expertise', desc: 'Specialized guidance across BSE SME, NSE Emerge, and Mainboard equity listing requirements.' },
              { num: '02', title: 'Intermediary Network', desc: 'Direct coordination with SEBI-registered Category-I Merchant Bankers, Peer Reviewed Auditors & Legal Counsels.' },
              { num: '03', title: 'Governance & Structuring', desc: 'Strengthening board composition, internal financial controls (IFC), and capital structure prior to DRHP filing.' },
              { num: '04', title: 'Post-Listing Stewardship', desc: 'Continuous compliance management for LODR, quarterly investor disclosures, and secretarial audits.' }
            ].map((card, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-[#FAF9F6] border border-stone-200/70 hover:border-orange-300 transition-colors">
                <span className="text-3xl font-bold text-orange-500/30 mb-3 block">{card.num}</span>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{card.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. PROCESS TIMELINE */}
      <section className="py-20 px-6 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">End-to-End Execution Process</h2>
            <p className="text-slate-600">From preliminary readiness audit to closing bell on the exchange floor.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { num: '01', title: 'Readiness & Diagnostic Audit', desc: 'Financial, legal, and secretarial audit to identify listing eligibility and gaps.' },
              { num: '02', title: 'Capital Structuring', desc: 'Restructuring share capital, bonus issues, and corporate entity cleanup.' },
              { num: '03', title: 'Intermediary Onboarding', desc: 'Appointing Merchant Bankers, Legal Counsels, Registrar & Peer Auditors.' },
              { num: '04', title: 'DRHP Drafting', desc: 'Preparing draft offer documents and business story with legal vetting.' },
              { num: '05', title: 'SEBI & Exchange Filing', desc: 'Submitting DRHP to SEBI / Stock Exchanges for observations and approvals.' },
              { num: '06', title: 'Roadshows & Book Building', desc: 'Investor presentation, anchor placement, and public issue marketing.' },
              { num: '07', title: 'Allotment & Stock Listing', desc: 'Finalizing issue pricing, share allotment, and formal exchange trading.' },
              { num: '08', title: 'Post-Listing LODR Compliance', desc: 'Quarterly secretarial filings, SEBI compliance, and investor relations.' },
            ].map((step, idx) => (
              <div key={idx} className="bg-white p-6 rounded-2xl border border-stone-200/80 shadow-sm flex flex-col justify-between">
                <span className="text-xs font-bold text-orange-500 bg-orange-50 px-2.5 py-1 rounded-md w-fit mb-3">
                  Step {step.num}
                </span>
                <h4 className="text-base font-bold text-slate-900 mb-2">{step.title}</h4>
                <p className="text-xs text-slate-600 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FAQ */}
      <section className="py-20 bg-white border-t border-stone-200/60 px-6 sm:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">IPO Advisory FAQs</h2>
            <p className="text-slate-600">Common questions regarding SME IPO, Mainboard listing, and SEBI regulations.</p>
          </div>

          <div className="space-y-4">
            {IPO_CATEGORY_DATA.faqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={idx} className="border border-stone-200/80 rounded-2xl overflow-hidden bg-[#FAF9F6]">
                  <button
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full p-6 text-left font-bold text-slate-900 flex justify-between items-center gap-4 hover:text-orange-500 transition-colors"
                  >
                    <span>{faq.q}</span>
                    {isOpen ? <ChevronUp size={20} className="text-orange-500 shrink-0" /> : <ChevronDown size={20} className="text-slate-400 shrink-0" />}
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-6 text-sm text-slate-600 leading-relaxed border-t border-stone-200/50 pt-4">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. BOTTOM CONSULTATION CTA */}
      <section className="py-20 bg-[#0D1836] text-white px-6 sm:px-8 text-center relative overflow-hidden">
        <div className="max-w-3xl mx-auto relative z-10 space-y-6">
          <h2 className="text-3xl sm:text-4xl font-bold text-white leading-tight">
            Planning an IPO for your business?
          </h2>
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Talk to our advisory team and understand the right path to the public markets.
          </p>
          <div className="pt-4">
            <button
              onClick={() => { router.push('/book-consultation'); }}
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 text-white font-semibold text-base hover:from-orange-600 hover:to-amber-600 transition-all shadow-xl shadow-orange-500/25"
            >
              <span>Book a Consultation</span>
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </section>

      <ConsultationModal
        isOpen={isConsultationOpen}
        onClose={() => setIsConsultationOpen(false)}
        selectedService={{ title: 'IPO Advisory & Exchange Listing', category: 'IPO' }}
      />

      <AskGrowthoraModal
        isOpen={isAskOpen}
        onClose={() => setIsAskOpen(false)}
      />
    </div>
  );
}
