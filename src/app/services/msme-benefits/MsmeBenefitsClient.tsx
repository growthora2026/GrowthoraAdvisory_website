'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  ShieldCheck, FileText, Settings, Briefcase, Zap,
  ArrowRight, ArrowLeft, CheckCircle, ChevronDown, ChevronUp,
  Landmark, Award, Sparkles, Clock, ChevronRight
} from 'lucide-react';
import { MSME_DATA, MSME_CATEGORY_DATA } from '@/data/msmeData';
import { ConsultationModal } from '@/components/ConsultationModal';
import { AskGrowthoraModal } from '@/components/AskGrowthoraModal';

export default function MsmeBenefitsClient() {
  const router = useRouter();
  const [activeSchemeSlug, setActiveSchemeSlug] = useState('electricity-duty-exemption');
  const [sidebarExpanded, setSidebarExpanded] = useState(true);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);
  const [isAskOpen, setIsAskOpen] = useState(false);

  const schemesList = MSME_CATEGORY_DATA.schemesList;
  const activeSchemeData = (MSME_DATA as Record<string, any>)[activeSchemeSlug] || MSME_DATA['electricity-duty-exemption'];

  const handleSelectScheme = (slug: string) => {
    setActiveSchemeSlug(slug);
    const element = document.getElementById('active-scheme-content');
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
              <ArrowLeft size={16} /> Home / Services / MSME Benefits
            </Link>

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-400 text-xs font-semibold uppercase tracking-wider">
              <Zap size={14} className="text-orange-400" />
              <span>Growthora Advisory</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight">
              MSME Government <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-300">Benefits & Schemes</span>
            </h1>

            <p className="text-lg sm:text-xl text-orange-400 font-semibold leading-relaxed">
              Every loan subsidy, capital grant, and state incentive identified, applied for, and secured end to end.
            </p>

            <p className="text-base text-slate-300 max-w-2xl leading-relaxed">
              We identify and unlock every government scheme, subsidy, and incentive your MSME is eligible for — from capital grants and interest subventions to state-level duty exemptions.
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
                  const el = document.getElementById('msme-schemes-section');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white font-medium text-sm transition-all"
              >
                <span>Explore Government Schemes</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/10 bg-slate-900/60 group">
              <img
                src="/services/msme_hero.jpg?v=2"
                alt="MSME Government Benefits Advisory"
                className="w-full h-80 lg:h-96 object-cover transform group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D1836] via-transparent to-transparent opacity-60" />
            </div>
          </div>
        </div>
      </section>

      {/* 2. MAIN SECTION: SIDEBAR + DETAILED ACTIVE SCHEME */}
      <section id="msme-schemes-section" className="py-20 px-6 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-100 text-orange-600 text-xs font-bold uppercase tracking-wider mb-4">
              <Landmark size={14} /> Subsidies & Grants
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
              Government MSME Schemes & Subsidies
            </h2>
            <p className="text-slate-600 text-base sm:text-lg">
              Select a government scheme from the sidebar to view eligibility, capital subsidies, required documents, and execution roadmap.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* LEFT SIDEBAR SCHEMES */}
            <aside className="lg:col-span-4 bg-white border border-stone-200/80 rounded-2xl p-5 shadow-sm sticky top-28">
              <div
                onClick={() => setSidebarExpanded(!sidebarExpanded)}
                className="flex justify-between items-center pb-4 mb-4 border-b border-slate-100 cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  <Landmark size={18} className="text-orange-500" />
                  <span className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                    Government Schemes
                  </span>
                </div>
                <button type="button" className="text-slate-400">
                  {sidebarExpanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                </button>
              </div>

              {sidebarExpanded && (
                <div className="space-y-2">
                  {schemesList.map((item: any) => {
                    const isActive = activeSchemeSlug === item.slug;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleSelectScheme(item.slug)}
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

            {/* RIGHT DETAILED SCHEME CONTENT */}
            <main id="active-scheme-content" className="lg:col-span-8">
              <div className="bg-white border border-stone-200/80 rounded-2xl p-8 shadow-sm space-y-8">
                {/* Header Row */}
                <div className="flex flex-wrap justify-between items-start gap-4">
                  <div>
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-100 text-orange-600 text-xs font-bold mb-3">
                      <Sparkles size={14} /> SCHEME 0{activeSchemeData.id}
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-1">
                      {activeSchemeData.title}
                    </h2>
                    <h3 className="text-base font-semibold text-orange-500">
                      {activeSchemeData.subtitle}
                    </h3>
                  </div>

                  <Link
                    href={`/services/msme-benefits/${activeSchemeData.slug}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-semibold text-sm transition-colors"
                  >
                    <span>View Details</span>
                    <ArrowRight size={16} />
                  </Link>
                </div>

                {/* Hero graphic */}
                <div className="w-full rounded-xl overflow-hidden bg-slate-50 border border-slate-100 h-64 sm:h-72 flex items-center justify-center">
                  <img
                    src={activeSchemeData.heroImage}
                    alt={activeSchemeData.title}
                    className="w-full h-full object-contain p-4"
                  />
                </div>

                {/* Overview */}
                <div>
                  <h4 className="text-lg font-bold text-slate-900 mb-2">Scheme Summary</h4>
                  <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                    {activeSchemeData.overview.whatItIs}
                  </p>
                </div>

                {/* Key Benefits */}
                <div>
                  <h4 className="text-lg font-bold text-slate-900 mb-3">Key Benefits</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {activeSchemeData.overview.benefits.map((benefit: string, idx: number) => (
                      <div key={idx} className="flex items-start gap-2.5 p-3.5 rounded-xl bg-[#FAF9F6] border border-stone-200/60 text-sm text-slate-700">
                        <CheckCircle size={16} className="text-orange-500 shrink-0 mt-0.5" />
                        <span>{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Documents */}
                <div>
                  <h4 className="text-lg font-bold text-slate-900 mb-3">Required Documentation & Inputs</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {activeSchemeData.documents.map((doc: string, idx: number) => (
                      <div key={idx} className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-600">
                        <FileText size={16} className="text-slate-400 shrink-0" />
                        <span>{doc}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Support Process */}
                <div>
                  <h4 className="text-lg font-bold text-slate-900 mb-3">Growthora Support Process</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {activeSchemeData.process.map((step: any, idx: number) => (
                      <div key={idx} className="p-4 rounded-xl bg-[#FAF9F6] border border-stone-200/60">
                        <span className="text-xs font-bold text-orange-500 block mb-1">
                          Step {step.step}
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
                    <span>Expected Timeline: <strong className="text-slate-800">{activeSchemeData.timeline}</strong></span>
                  </div>

                  <button
                    onClick={() => { router.push('/book-consultation'); }}
                    className="px-6 py-3 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 text-white font-semibold text-sm hover:from-orange-600 hover:to-amber-600 transition-all shadow-md shadow-orange-500/20"
                  >
                    Apply for This Scheme
                  </button>
                </div>
              </div>
            </main>
          </div>

          {/* ALL 6 SCHEMES GRID DISPLAY */}
          <div className="mt-20">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <h2 className="text-3xl font-bold text-slate-900 mb-3">All MSME Government Schemes</h2>
              <p className="text-slate-600">Explore comprehensive details on each incentive programme.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {schemesList.map((item: any) => {
                const sData = (MSME_DATA as Record<string, any>)[item.slug];
                if (!sData) return null;
                return (
                  <div
                    key={item.id}
                    onClick={() => {
                      setActiveSchemeSlug(item.slug);
                      router.push(`/services/msme-benefits/${item.slug}`);
                    }}
                    className="bg-white rounded-2xl border border-stone-200/80 p-6 flex flex-col justify-between cursor-pointer transition-all duration-300 hover:shadow-xl hover:border-orange-300 hover:-translate-y-1 group"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-xs font-bold px-2.5 py-1 rounded-md bg-orange-100 text-orange-600">
                          {item.id}
                        </span>
                        <div className="w-10 h-10 rounded-xl bg-orange-50 flex items-center justify-center text-orange-500 group-hover:bg-orange-500 group-hover:text-white transition-colors">
                          <Landmark size={20} />
                        </div>
                      </div>

                      <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-orange-600 transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-slate-600 text-sm leading-relaxed mb-6">
                        {sData.description.substring(0, 110)}...
                      </p>
                    </div>

                    <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-orange-500 font-semibold text-sm">
                      <span>View Details</span>
                      <ArrowRight size={16} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 3. WHY MSME BENEFITS MATTER */}
      <section className="py-20 bg-white border-y border-stone-200/60 px-6 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
              Maximize Government Financial Assistance
            </h2>
            <p className="text-slate-600">Unlock capital incentives, tax relief, and institutional credit support.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { num: '01', title: 'Capital Grants & Subsidies', desc: 'Secure up to 35% capital subsidies for plant machinery, technology upgrading, and food processing units.' },
              { num: '02', title: '3% Interest Subvention', desc: 'Reduce annual debt servicing costs under Agriculture Infrastructure Fund and Animal Husbandry schemes.' },
              { num: '03', title: 'State Tax Exemptions', desc: 'Unlock 100% Electricity Duty Exemption and state SGST reimbursements for industrial investments.' },
              { num: '04', title: 'Credit Guarantee Access', desc: 'Access collateral-free bank credit options backed by central credit guarantee trusts.' }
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

      {/* 4. WHY GROWTHORA */}
      <section className="py-20 px-6 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">Why Founders Choose Growthora</h2>
            <p className="text-slate-600">Full-lifecycle subsidy support from audit to bank disbursement.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              "Complete Scheme Eligibility Audit",
              "Bankable DPR & Project Modeling",
              "Government Portal Application Filing",
              "Nodal Bank & Committee Coordination",
              "Disbursement & Subsidy Release",
              "One Dedicated Advisory Practice"
            ].map((reason, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-white border border-stone-200/80 shadow-sm flex items-center gap-4">
                <ShieldCheck size={24} className="text-orange-500 shrink-0" />
                <h4 className="font-bold text-slate-900 text-base">{reason}</h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FAQ */}
      <section className="py-20 bg-white border-t border-stone-200/60 px-6 sm:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">MSME Schemes FAQs</h2>
            <p className="text-slate-600">Common questions about government subsidies, eligibility, and processing timelines.</p>
          </div>

          <div className="space-y-4">
            {MSME_CATEGORY_DATA.faqs.map((faq, idx) => {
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
            Not sure which MSME scheme applies to your business?
          </h2>
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Consult our MSME government incentive specialists to map your business to eligible capital grants, interest subventions, and industrial schemes.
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
        selectedService={{ title: 'MSME Government Schemes & Capital Subsidies', category: 'MSME BENEFITS' }}
      />

      <AskGrowthoraModal
        isOpen={isAskOpen}
        onClose={() => setIsAskOpen(false)}
      />
    </div>
  );
}
