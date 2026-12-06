'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  ShieldCheck, FileText, Settings, Briefcase, Zap, Building,
  ArrowRight, ArrowLeft, CheckCircle, ChevronDown, ChevronUp,
  Scale, FileSignature, Award, Calculator, Lock, Scroll, Sparkles
} from 'lucide-react';
import { LEGAL_CA_DATA, LEGAL_CA_CATEGORY_DATA } from '@/data/legalCaData';
import { ConsultationModal } from '@/components/ConsultationModal';
import { AskGrowthoraModal } from '@/components/AskGrowthoraModal';

export default function LegalCaCategoryPage() {
  const router = useRouter();
  const [activeCategorySlug, setActiveCategorySlug] = useState('post-registration-compliance');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);
  const [isAskOpen, setIsAskOpen] = useState(false);

  const sidebarCategories = [
    { id: '01', slug: 'post-registration-compliance', label: 'Post Registration Compliance', icon: Scroll },
    { id: '02', slug: 'legal-compliance', label: 'Legal Compliance', icon: Scale },
    { id: '03', slug: 'licence-registrations', label: 'Licence Registrations', icon: Award },
    { id: '04', slug: 'agreement-drafting', label: 'Agreement Drafting', icon: FileSignature },
    { id: '05', slug: 'patent-ip', label: 'Patent & IP', icon: Lock },
    { id: '06', slug: 'accounting-ca-services', label: 'Accounting & CA Services', icon: Calculator }
  ];

  const handleSelectSidebar = (slug: string) => {
    setActiveCategorySlug(slug);
    const targetEl = document.getElementById(`card-${slug}`);
    if (targetEl) {
      const yOffset = -100;
      const y = targetEl.getBoundingClientRect().top + window.pageYOffset + yOffset;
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
              <ArrowLeft size={16} /> Home / Services / Legal & CA
            </Link>

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-400 text-xs font-semibold uppercase tracking-wider">
              <Zap size={14} className="text-orange-400" />
              <span>Growthora Advisory</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight">
              Legal & CA <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-300">Advisory</span>
            </h1>

            <p className="text-lg sm:text-xl text-orange-400 font-semibold leading-relaxed">
              Agreements, IP, compliance, and CA advisory support — keeping your business protected, compliant, and statutory-ready.
            </p>

            <p className="text-base text-slate-300 max-w-2xl leading-relaxed">
              From corporate compliance filings and custom commercial agreements to IP trademark protection and Chartered Accountant support, Growthora keeps your business audit-ready.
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
                  const el = document.getElementById('legal-ca-services');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white font-medium text-sm transition-all"
              >
                <span>Explore Legal & CA Services</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/10 bg-slate-900/60 backdrop-blur-sm group">
              <img
                src="/services/legal_hero.jpg"
                alt="Legal & CA Advisory Practice"
                className="w-full h-80 lg:h-96 object-cover transform group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D1836] via-transparent to-transparent opacity-60" />
            </div>
          </div>
        </div>
      </section>

      {/* 2. MAIN SECTION WITH SIDEBAR & CARDS GRID */}
      <section id="legal-ca-services" className="py-20 px-6 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-100 text-orange-600 text-xs font-bold uppercase tracking-wider mb-4">
              <Sparkles size={14} /> Practice Categories
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
              Legal & CA Services
            </h2>
            <p className="text-slate-600 text-base sm:text-lg">
              Comprehensive legal, CA, taxation, and intellectual property solutions tailored for business founders and enterprises.
            </p>
          </div>

          {/* Interactive Layout: Sidebar + Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* LEFT SIDEBAR CATEGORY NAVIGATION */}
            <aside className="lg:col-span-4 bg-white border border-stone-200/80 rounded-2xl p-5 shadow-sm sticky top-28">
              <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 px-3">
                Practice Categories
              </div>
              <div className="space-y-2">
                {sidebarCategories.map((cat) => {
                  const isActive = activeCategorySlug === cat.slug;
                  const Icon = cat.icon;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => handleSelectSidebar(cat.slug)}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all ${isActive
                          ? 'bg-orange-50 text-orange-600 font-semibold border border-orange-200/60'
                          : 'text-slate-600 hover:bg-slate-50 font-medium'
                        }`}
                    >
                      <span className={`text-xs font-bold px-2 py-0.5 rounded-md ${isActive ? 'bg-orange-500 text-white' : 'bg-slate-100 text-slate-500'
                        }`}>
                        {cat.id}
                      </span>
                      <Icon size={18} className={isActive ? 'text-orange-500' : 'text-slate-400'} />
                      <span className="flex-1 text-sm">{cat.label}</span>
                      {isActive && <span className="w-2 h-2 rounded-full bg-orange-500" />}
                    </button>
                  );
                })}
              </div>
            </aside>

            {/* RIGHT CARDS GRID */}
            <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
              {sidebarCategories.map((cat) => {
                const serviceData = (LEGAL_CA_DATA as Record<string, any>)[cat.slug];
                if (!serviceData) return null;
                const isActiveCard = activeCategorySlug === cat.slug;
                return (
                  <div
                    id={`card-${cat.slug}`}
                    key={cat.id}
                    onClick={() => {
                      setActiveCategorySlug(cat.slug);
                      router.push(`/services/legal-ca/${cat.slug}`);
                    }}
                    className={`bg-white rounded-2xl border p-6 flex flex-col justify-between cursor-pointer transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${isActiveCard
                        ? 'border-orange-500 ring-2 ring-orange-500/20 shadow-lg shadow-orange-500/5'
                        : 'border-stone-200/80 hover:border-orange-300'
                      }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-xs font-bold px-2.5 py-1 rounded-md bg-orange-100 text-orange-600">
                          {cat.id}
                        </span>
                        <div className="w-10 h-10 rounded-xl bg-orange-50 flex items-center justify-center text-orange-500">
                          <Scale size={20} />
                        </div>
                      </div>

                      <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-orange-600 transition-colors">
                        {serviceData.title}
                      </h3>
                      <p className="text-slate-600 text-sm leading-relaxed mb-6">
                        {serviceData.description.substring(0, 110)}...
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

      {/* 3. WHY LEGAL & CA MATTERS */}
      <section className="py-20 bg-white border-y border-stone-200/60 px-6 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
              Protect & Scale Your Enterprise
            </h2>
            <p className="text-slate-600">
              Four pillars to ensure your business remains legally sound and audit-ready at every stage.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { num: '01', title: 'Maintain Statutory Standing', desc: 'Keep your company fully compliant with ROC, tax, and labor law regulations without risk of penalties.' },
              { num: '02', title: 'Secure IP & Brand Value', desc: 'Register trademarks, patents, and copyrights to build exclusive, defensible intangible assets.' },
              { num: '03', title: 'Water-Tight Agreements', desc: 'Protect business revenue, equity, and IP with professionally drafted contracts and NDAs.' },
              { num: '04', title: 'Audit-Ready Financials', desc: 'Ensure your accounting, GST, and Income Tax returns are structured for investor and lender due diligence.' }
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
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
              End-to-End Execution Process
            </h2>
            <p className="text-slate-600">
              A structured 8-step roadmap to handle your legal and CA mandates seamlessly.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { num: '01', title: 'Scope Assessment', desc: 'Analyzing legal or CA requirements based on entity type and stage.' },
              { num: '02', title: 'Document Verification', desc: 'Gathering identity proofs, financial records, and previous filings.' },
              { num: '03', title: 'Drafting & Vetting', desc: 'Preparing agreements, ROC returns, or tax filings with CA/legal experts.' },
              { num: '04', title: 'Client Approval', desc: 'Sharing drafts with founders for feedback and sign-off.' },
              { num: '05', title: 'Statutory Portal Filing', desc: 'Submitting applications directly to MCA, Income Tax, GST, or IPO portals.' },
              { num: '06', title: 'Clarification Support', desc: 'Managing officer queries, objections, or examination replies.' },
              { num: '07', title: 'Certificate Approval', desc: 'Receiving approved filings, licenses, or trademark certificates.' },
              { num: '08', title: 'Ongoing Governance', desc: 'Continuous compliance tracking and automated renewal alerts.' },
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

      {/* 5. WHO IS IT FOR & DELIVERABLES */}
      <section className="py-20 bg-white border-y border-stone-200/60 px-6 sm:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div className="bg-[#FAF9F6] p-8 rounded-2xl border border-stone-200/80">
            <h3 className="text-2xl font-bold text-slate-900 mb-6">Who Is Legal & CA Support For?</h3>
            <ul className="space-y-4">
              {[
                "Newly incorporated Private Limiteds & LLPs needing post-registration filings",
                "Founders onboarding partners, investors, or key employees",
                "Companies requiring monthly bookkeeping, GST, and ITR filings",
                "Brand owners and innovators protecting Trademarks & Patents",
                "Businesses receiving legal or statutory notices",
                "Enterprises seeking operating licenses (IEC, Shop Act, FSSAI)",
                "Teams preparing for due diligence or financial audits"
              ].map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-slate-700">
                  <CheckCircle size={18} className="text-orange-500 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-[#0D1836] text-white p-8 rounded-2xl border border-white/10">
            <h3 className="text-2xl font-bold text-white mb-2">Core Deliverables & Filings</h3>
            <p className="text-slate-300 text-sm mb-6">Key legal and statutory records provided by our practice:</p>
            <ul className="space-y-4">
              {[
                "INC-20A, ADT-1, AOC-4 & MGT-7 ROC Acknowledgments",
                "Water-tight NDAs, MSAs, & Founder Shareholder Agreements",
                "Trademark & Patent Filing Certificates (Form TM-A / IPO)",
                "Monthly Balance Sheets, P&L, & GST Return Summaries",
                "Government Operating Licenses (IEC, Gumasta, FSSAI)",
                "Income Tax Return (ITR) & Audit Clearance Reports"
              ].map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-slate-200">
                  <FileText size={18} className="text-orange-400 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 6. WHY GROWTHORA */}
      <section className="py-20 px-6 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">Why Founders Choose Growthora</h2>
            <p className="text-slate-600">Built for speed, compliance accuracy, and transparent pricing.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              "Qualified Legal & CA Professionals",
              "Zero-Delay Statutory Filings",
              "Custom Water-Tight Agreements",
              "Transparent Pricing & No Hidden Fees",
              "End-to-End Audit & Tax Support",
              "One Dedicated Advisory Team"
            ].map((reason, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-white border border-stone-200/80 shadow-sm flex items-center gap-4">
                <ShieldCheck size={24} className="text-orange-500 shrink-0" />
                <h4 className="font-bold text-slate-900 text-base">{reason}</h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FAQ */}
      <section className="py-20 bg-white border-t border-stone-200/60 px-6 sm:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">Legal & CA FAQs</h2>
            <p className="text-slate-600">Common questions regarding corporate compliance, contracts, and CA advisory.</p>
          </div>

          <div className="space-y-4">
            {LEGAL_CA_CATEGORY_DATA.faqs.map((faq, idx) => {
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

      {/* 8. BOTTOM CONSULTATION CTA */}
      <section className="py-20 bg-[#0D1836] text-white px-6 sm:px-8 text-center relative overflow-hidden">
        <div className="max-w-3xl mx-auto relative z-10 space-y-6">
          <h2 className="text-3xl sm:text-4xl font-bold text-white leading-tight">
            Not sure which legal or CA service applies to your business?
          </h2>
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Speak with our corporate legal and CA advisors to get clarity on your statutory compliance, agreement requirements, and tax structure.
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
        selectedService={{ title: 'Legal, CA & Corporate Compliance', category: 'LEGAL & CA' }}
      />

      <AskGrowthoraModal
        isOpen={isAskOpen}
        onClose={() => setIsAskOpen(false)}
      />
    </div>
  );
}
