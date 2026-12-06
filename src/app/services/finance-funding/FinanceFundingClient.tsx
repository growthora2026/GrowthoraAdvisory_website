'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  LineChart, Wallet, PieChart, Landmark, TrendingUp, ArrowRight, ArrowLeft,
  CheckCircle, ChevronDown, ChevronUp, FileText, Settings, ShieldCheck,
  Briefcase, Compass, Sparkles, Check, Zap
} from 'lucide-react';
import { FINANCE_FUNDING_DATA } from '@/data/financeFundingData';
import { ConsultationModal } from '@/components/ConsultationModal';
import { AskGrowthoraModal } from '@/components/AskGrowthoraModal';

export default function FinanceFundingClient() {
  const router = useRouter();
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);
  const [isAskOpen, setIsAskOpen] = useState(false);

  const grantsList = [
    { id: '01', slug: 'ivp-tn' },
    { id: '02', slug: 'global-ai-innovation-challenge' },
    { id: '03', slug: 'growth-grant' },
    { id: '04', slug: 'spark-grant' },
    { id: '05', slug: 'textile-industry' }
  ];

  const fundingCategories = [
    {
      title: "Debt Funding",
      desc: "Business Loans, Working Capital, Term Loans, Equipment / Expansion Finance, and CGTMSE Collateral-Free Structuring.",
      slug: "debt",
      icon: Wallet
    },
    {
      title: "Equity Funding",
      desc: "Equity Strategy, Investor Readiness, Funding Deck, Financial Modeling, Cap Table & Valuation Dossier.",
      slug: "equity",
      icon: PieChart
    },
    {
      title: "MSME Funding",
      desc: "MSME Funding Assessment, Government Scheme Identification, Credit Readiness, and State Subsidy Linkages.",
      slug: "msme",
      icon: Landmark
    },
    {
      title: "VC / Angel Funding",
      desc: "Pitch Deck Support, Business Model Positioning, IndAS Projections, and Investor Due Diligence Data Room.",
      slug: "vc-angel",
      icon: TrendingUp
    }
  ];

  const faqs = [
    { q: "Which funding option is right for my business?", a: "It depends on your business stage, sector, and risk profile. We assess these factors to recommend the optimal mix of debt, equity, or non-dilutive government grants." },
    { q: "Can Growthora help identify suitable government grants?", a: "Yes, we actively track and match businesses with state and central government grants like IVP, Startup India Seed Fund, BIRAC, and PMFME schemes." },
    { q: "What documents are generally required for funding?", a: "Typically: Pitch deck, 3-5 Year Financial Projections, Audited CMA Data, KYC, and a Detailed Project Report (DPR)." },
    { q: "Can startups approach investors through Growthora?", a: "Growthora provides strategic advisory to make you 100% investor-ready, building defensive valuation models and data rooms for investor meetings." },
    { q: "What is the difference between debt and equity funding?", a: "Debt is capital borrowed with interest (you retain 100% equity). Equity involves selling shares to investors (no EMI burden, but shares future upside)." },
    { q: "Can MSMEs get help identifying funding schemes?", a: "Absolutely. We specialize in mapping MSME profiles to relevant subsidies, collateral-free credit (CGTMSE up to ₹5 Cr), and technology upgrade funds." },
    { q: "Does Growthora guarantee funding approval?", a: "Funding approval depends on the sanctioning authority or investor. Growthora provides lender-grade documentation and execution support with an industry-leading 97% success rate." }
  ];

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-stone-800 antialiased">
      {/* ── 1. HERO SECTION ── */}
      <section className="relative pt-28 pb-16 lg:pt-32 lg:pb-20 overflow-hidden bg-gradient-to-b from-stone-50 via-[#FAF6F0] to-white border-b border-stone-200/70">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-orange-400/10 rounded-full blur-3xl pointer-events-none -z-10" />
        <div className="container px-4 mx-auto max-w-[1240px]">

          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-xs font-bold text-stone-500 hover:text-orange-600 mb-6 transition-colors group"
          >
            <ArrowLeft size={15} className="group-hover:-translate-x-1 transition-transform" />
            <span>Back to All Practice Areas</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-50 border border-orange-200/80 text-orange-600 font-bold text-xs tracking-wider uppercase mb-5 shadow-xs">
                <Zap className="w-3.5 h-3.5 text-orange-500 fill-orange-500" />
                <span>PRACTICE 02 • CMA &amp; CAPITAL ADVISORY</span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#0D1836] tracking-tight leading-[1.15] mb-4">
                Finance, Grants <br className="hidden sm:inline" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-500">
                  &amp; Capital Advisory
                </span>
              </h1>

              <p className="text-base sm:text-lg text-stone-600 leading-relaxed mb-8 max-w-xl">
                From non-dilutive government grants to CGTMSE collateral-free debt and venture equity — Growthora maps your capital needs and prepares bank-ready files that get sanctioned.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => setIsConsultationOpen(true)}
                  className="px-7 py-3.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 text-white font-bold text-sm shadow-md hover:shadow-orange-500/25 hover:-translate-y-0.5 transition-all flex items-center gap-2"
                >
                  <span>Book Free Funding Assessment</span>
                  <ArrowRight size={16} />
                </button>

                <a
                  href="#funding-services"
                  className="px-6 py-3.5 rounded-xl bg-white text-[#0D1836] font-bold text-sm border border-stone-200 hover:bg-stone-50 hover:border-stone-300 transition-all flex items-center gap-2 shadow-xs"
                >
                  <span>Explore 5 Grant Schemes</span>
                  <ChevronDown size={16} className="text-stone-400" />
                </a>
              </div>
            </div>

            {/* Right Visual */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-[460px] aspect-[4/3] rounded-2xl overflow-hidden border border-stone-200/80 shadow-xl bg-white p-2">
                <img
                  src="/services/ff_chart.jpg"
                  alt="Finance and Funding"
                  className="w-full h-full object-cover rounded-xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. GRANT OPPORTUNITIES & CATEGORIES ── */}
      <section className="py-16 sm:py-20 bg-white" id="funding-services">
        <div className="container px-4 mx-auto max-w-[1240px]">

          {/* Grant Schemes Section */}
          <div className="mb-16 sm:mb-20">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-stone-100 text-stone-600 text-xs font-semibold uppercase tracking-wider mb-3">
                <Sparkles size={13} className="text-orange-500" />
                <span>Active Government Grant Programs</span>
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#0D1836] tracking-tight">
                Featured Non-Dilutive Grants
              </h2>
              <p className="text-stone-500 text-sm sm:text-base mt-2">
                Claim government grant opportunities designed for technological innovation, green energy, and manufacturing.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {grantsList.map((item) => {
                const grantData = (FINANCE_FUNDING_DATA.grants as Record<string, any>)[item.slug];
                if (!grantData) return null;
                return (
                  <Link
                    key={item.id}
                    href={`/services/finance-funding/grants/${item.slug}`}
                    className="group relative bg-[#FAF9F6] border border-stone-200/80 rounded-2xl p-6 hover:bg-white hover:border-orange-300 hover:shadow-xl hover:-translate-y-1 transition-all flex flex-col justify-between overflow-hidden"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <span className="w-9 h-9 rounded-xl bg-orange-100 text-orange-600 font-bold text-xs flex items-center justify-center">
                          {item.id}
                        </span>
                        <div className="w-8 h-8 rounded-full bg-stone-100 group-hover:bg-orange-500 group-hover:text-white text-stone-400 flex items-center justify-center transition-colors">
                          <Landmark size={16} />
                        </div>
                      </div>

                      <h3 className="text-lg font-bold text-[#0D1836] group-hover:text-orange-600 transition-colors mb-2">
                        {grantData.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-stone-500 leading-relaxed line-clamp-2 mb-4">
                        {grantData.description}
                      </p>

                      <div className="p-3 rounded-lg bg-orange-50/50 border-l-3 border-orange-500 text-xs text-stone-700">
                        <strong>Eligibility:</strong> {grantData.overview?.whoNeedsIt?.substring(0, 60)}...
                      </div>
                    </div>

                    <div className="pt-5 mt-5 border-t border-stone-200/60 flex items-center justify-between">
                      <span className="text-xs font-bold text-orange-600 group-hover:underline">
                        Examine Grant Criteria
                      </span>
                      <ArrowRight size={15} className="text-orange-500 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Major Capital Categories */}
          <div>
            <div className="text-center max-w-2xl mx-auto mb-12">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#0D1836] tracking-tight">
                Major Capital Pathways
              </h2>
              <p className="text-stone-500 text-sm sm:text-base mt-2">
                Comprehensive advisory across debt, equity, MSME lending, and VC syndication.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {fundingCategories.map((cat, idx) => {
                const Icon = cat.icon;
                return (
                  <Link
                    key={idx}
                    href={`/services/finance-funding/${cat.slug}`}
                    className="group bg-white border border-stone-200/90 rounded-2xl p-7 hover:border-orange-300 hover:shadow-xl hover:-translate-y-1 transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <div className="w-12 h-12 rounded-xl bg-orange-50 border border-orange-100 text-orange-600 flex items-center justify-center">
                          <Icon size={24} />
                        </div>
                        <span className="text-xs font-bold text-stone-400">PATHWAY 0{idx + 1}</span>
                      </div>

                      <h3 className="text-xl font-bold text-[#0D1836] group-hover:text-orange-600 transition-colors mb-2">
                        {cat.title}
                      </h3>
                      <p className="text-sm text-stone-600 leading-relaxed">
                        {cat.desc}
                      </p>
                    </div>

                    <div className="pt-5 mt-6 border-t border-stone-100 flex items-center justify-between text-sm font-bold text-orange-600">
                      <span>View Structured Process</span>
                      <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>

        </div>
      </section>

      {/* ── 3. 7-STEP FUNDING JOURNEY ── */}
      <section className="py-16 sm:py-20 bg-[#F5F2EC] border-y border-stone-200/70">
        <div className="container px-4 mx-auto max-w-[1240px]">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#0D1836] tracking-tight">
              From Capital Need to Sanction
            </h2>
            <p className="text-stone-500 text-sm sm:text-base mt-2">
              Our proven credit and investor appraisal pipeline.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { num: '01', title: 'Capital Mapping', desc: 'Determine exact debt vs equity split and working capital requirement.' },
              { num: '02', title: 'Financial Audit', desc: 'Review historical balance sheets, DSCR ratios, and bank turnover.' },
              { num: '03', title: 'CMA & DPR Preparation', desc: 'Build lender-grade financial models and Detailed Project Reports.' },
              { num: '04', title: 'Scheme Optimization', desc: 'Select matching schemes: CGTMSE, SISFS, BIRAC, or Bank Term Loans.' },
              { num: '05', title: 'Bank / Investor Pitch', desc: 'Submit dossiers to partner credit desks and fund managers.' },
              { num: '06', title: 'Due Diligence & Queries', desc: 'Managing credit committee queries, inspections, and ROC filings.' },
              { num: '07', title: 'Sanction & Disbursement', desc: 'Final documentation, mortgage/charge registration, and fund release.' },
              { num: '08', title: 'Subsidy Claim Linkage', desc: 'Post-disbursement interest subvention and capital subsidy claims.' }
            ].map((step, idx) => (
              <div key={idx} className="bg-white border border-stone-200/80 rounded-xl p-5 shadow-xs">
                <div className="w-8 h-8 rounded-lg bg-orange-500 text-white font-bold text-xs flex items-center justify-center mb-3">
                  {step.num}
                </div>
                <h4 className="text-sm font-bold text-[#0D1836] mb-1.5">{step.title}</h4>
                <p className="text-xs text-stone-500 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 4. FAQ SECTION ── */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="container px-4 mx-auto max-w-[860px]">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#0D1836] tracking-tight">
              Finance &amp; Funding FAQs
            </h2>
            <p className="text-stone-500 text-sm sm:text-base mt-2">
              Common questions on loans, grants, equity, and collateral requirements.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={idx}
                  className="border border-stone-200/90 rounded-2xl bg-white overflow-hidden shadow-2xs hover:border-stone-300 transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full text-left px-6 py-4.5 flex items-center justify-between gap-4 font-bold text-stone-800 hover:text-orange-600 transition-colors"
                  >
                    <span className="text-sm sm:text-base">{faq.q}</span>
                    {isOpen ? (
                      <ChevronUp className="w-5 h-5 text-orange-500 shrink-0" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-stone-400 shrink-0" />
                    )}
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 pt-1 text-xs sm:text-sm text-stone-600 leading-relaxed border-t border-stone-100">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 5. FINAL CTA BANNER ── */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="container px-4 mx-auto max-w-[1100px]">
          <div className="bg-gradient-to-br from-[#0D1836] via-[#152347] to-[#0A1229] rounded-3xl p-8 sm:p-14 text-white text-center shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-1/4 w-72 h-72 bg-orange-500/15 rounded-full blur-3xl pointer-events-none" />
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight mb-4">
              Find Out What Capital You Qualify For
            </h2>
            <p className="text-stone-300 text-sm sm:text-base max-w-xl mx-auto mb-8 leading-relaxed">
              Book a free consultation with our senior capital advisors to map collateral-free loans, grants, and credit lines.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => setIsConsultationOpen(true)}
                className="px-8 py-4 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 text-white font-bold text-sm shadow-lg hover:shadow-orange-500/25 hover:-translate-y-0.5 transition-all"
              >
                Book Free Capital Assessment
              </button>
              <Link
                href="/contact"
                className="px-8 py-4 rounded-xl bg-white/10 text-white font-bold text-sm border border-white/20 hover:bg-white/20 transition-all backdrop-blur-xs"
              >
                Talk to a Funding Advisor
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Modals */}
      <ConsultationModal
        isOpen={isConsultationOpen}
        onClose={() => setIsConsultationOpen(false)}
        selectedService={{ title: 'Finance & Funding Advisory', category: 'FINANCE & FUNDING' }}
      />

      <AskGrowthoraModal
        isOpen={isAskOpen}
        onClose={() => setIsAskOpen(false)}
      />
    </div>
  );
}
