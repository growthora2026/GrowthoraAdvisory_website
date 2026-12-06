'use client';

import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { 
  ArrowLeft, CheckCircle, ArrowRight, ShieldCheck, FileText, 
  ChevronDown, ChevronUp, Sparkles, Landmark 
} from 'lucide-react';
import { MSME_DATA } from '@/data/msmeData';
import { ConsultationModal } from '@/components/ConsultationModal';
import { AskGrowthoraModal } from '@/components/AskGrowthoraModal';
import { FundingSolutionPopup } from '@/components/FundingSolutionPopup';

export default function MsmeDetailPage() {
  const { schemeSlug } = useParams();
  const router = useRouter();
  const slugKey = typeof schemeSlug === 'string' ? schemeSlug : '';
  const detailData = (MSME_DATA as Record<string, any>)[slugKey];

  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);
  const [isAskOpen, setIsAskOpen] = useState(false);
  const [isFundingModalOpen, setIsFundingModalOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [schemeSlug]);

  if (!detailData) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center bg-[#FAF9F6] text-center px-4 py-20">
        <h2 className="text-3xl font-bold text-slate-900 mb-2">MSME Scheme Not Found</h2>
        <p className="text-slate-600 mb-6">The requested government scheme does not exist.</p>
        <Link
          href="/services/msme-benefits"
          className="px-6 py-3 rounded-xl bg-orange-500 text-white font-semibold hover:bg-orange-600 transition-colors"
        >
          Return to MSME Benefits
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-slate-800">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-[#0D1836] text-white pt-28 pb-16 px-6 sm:px-8">
        <div className="absolute inset-0 opacity-15 pointer-events-none bg-[radial-gradient(#FF7200_1px,transparent_1px)] [background-size:24px_24px]" />
        
        <div className="max-w-7xl mx-auto relative z-10">
          <Link
            href="/services/msme-benefits"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-400 hover:text-white transition-colors mb-6"
          >
            <ArrowLeft size={16} /> Back to MSME Benefits
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-400 text-xs font-semibold uppercase tracking-wider">
                <Landmark size={14} className="text-orange-400" />
                <span>GOVERNMENT SCHEME ADVISORY</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight">
                {detailData.title}
              </h1>

              <p className="text-lg text-orange-400 font-medium">
                {detailData.subtitle}
              </p>

              <p className="text-slate-300 text-base leading-relaxed max-w-2xl">
                {detailData.description}
              </p>

              <div className="pt-2">
                <button
                  onClick={() => setIsFundingModalOpen(true)}
                  className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 text-white font-semibold text-sm hover:from-orange-600 hover:to-amber-600 transition-all shadow-lg shadow-orange-500/20"
                >
                  Apply For Scheme & Check Eligibility
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/10 bg-slate-900/60 group">
                <img
                  src={detailData.heroImage}
                  alt={detailData.title}
                  className="w-full h-80 object-contain p-4 transform group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. MAIN CONTENT + SIDEBAR */}
      <section className="py-16 px-6 sm:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 space-y-12">
            {/* Overview */}
            <div className="bg-white p-8 rounded-2xl border border-stone-200/80 shadow-sm space-y-6">
              <h2 className="text-2xl font-bold text-slate-900 border-b border-slate-100 pb-4">
                Scheme Overview
              </h2>
              <div className="space-y-4 text-slate-600 text-sm sm:text-base leading-relaxed">
                <p><strong className="text-slate-900 font-semibold">What it is:</strong> {detailData.overview.whatItIs}</p>
                <p><strong className="text-slate-900 font-semibold">Why it's important:</strong> {detailData.overview.whyImportant}</p>
                <p><strong className="text-slate-900 font-semibold">Who needs it:</strong> {detailData.overview.whoNeedsIt}</p>
              </div>

              <div className="pt-4">
                <h3 className="text-lg font-bold text-slate-900 mb-4">Key Benefits & Subsidies</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {detailData.overview.benefits.map((benefit: string, idx: number) => (
                    <div key={idx} className="flex items-start gap-2.5 p-3 rounded-xl bg-orange-50/50 border border-orange-100 text-sm text-slate-700">
                      <CheckCircle size={16} className="text-orange-500 shrink-0 mt-0.5" />
                      <span>{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* What You Get */}
            <div className="bg-white p-8 rounded-2xl border border-stone-200/80 shadow-sm space-y-4">
              <h2 className="text-2xl font-bold text-slate-900 border-b border-slate-100 pb-4">
                What You Get with Growthora
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {detailData.whatYouGet.map((item: string, idx: number) => (
                  <li key={idx} className="flex items-start gap-2.5 p-3 rounded-xl bg-[#FAF9F6] border border-stone-200/70 text-sm text-slate-700">
                    <ArrowRight size={16} className="text-orange-500 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Documents Required */}
            <div className="bg-white p-8 rounded-2xl border border-stone-200/80 shadow-sm space-y-4">
              <h2 className="text-2xl font-bold text-slate-900 border-b border-slate-100 pb-4">
                Required Documentation
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {detailData.documents.map((doc: string, idx: number) => (
                  <div key={idx} className="flex items-center gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-700 font-medium">
                    <FileText size={18} className="text-slate-400 shrink-0" />
                    <span>{doc}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Process */}
            <div className="bg-white p-8 rounded-2xl border border-stone-200/80 shadow-sm space-y-6">
              <h2 className="text-2xl font-bold text-slate-900 border-b border-slate-100 pb-4">
                Application & Clearance Process
              </h2>
              <div className="space-y-4 pt-2">
                {detailData.process.map((step: any, idx: number) => (
                  <div key={idx} className="flex items-start gap-4 p-4 rounded-xl bg-[#FAF9F6] border border-stone-200/60">
                    <span className="w-8 h-8 rounded-lg bg-orange-500 text-white font-bold flex items-center justify-center shrink-0 text-sm">
                      {step.step}
                    </span>
                    <div>
                      <h4 className="font-bold text-slate-900 text-base">{step.title}</h4>
                      <p className="text-sm text-slate-600 mt-1">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* FAQs */}
            <div className="bg-white p-8 rounded-2xl border border-stone-200/80 shadow-sm space-y-4">
              <h2 className="text-2xl font-bold text-slate-900 border-b border-slate-100 pb-4">
                Frequently Asked Questions
              </h2>
              <div className="space-y-3 pt-2">
                {detailData.faqs.map((faq: any, idx: number) => {
                  const isOpen = openFaqIndex === idx;
                  return (
                    <div key={idx} className="border border-stone-200/80 rounded-xl overflow-hidden bg-[#FAF9F6]">
                      <button
                        onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                        className="w-full p-4 text-left font-bold text-slate-900 flex justify-between items-center gap-4 hover:text-orange-500 transition-colors text-sm sm:text-base"
                      >
                        <span>{faq.q}</span>
                        {isOpen ? <ChevronUp size={18} className="text-orange-500 shrink-0" /> : <ChevronDown size={18} className="text-slate-400 shrink-0" />}
                      </button>
                      {isOpen && (
                        <div className="px-4 pb-4 text-sm text-slate-600 leading-relaxed border-t border-stone-200/50 pt-3">
                          {faq.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-4">
            <div className="sticky top-28">
              <FundingSolutionPopup />
            </div>
          </div>
        </div>
      </section>

      <ConsultationModal
        isOpen={isConsultationOpen}
        onClose={() => setIsConsultationOpen(false)}
        selectedService={{ title: detailData.title, category: 'MSME BENEFITS' }}
      />

      <AskGrowthoraModal
        isOpen={isAskOpen}
        onClose={() => setIsAskOpen(false)}
      />

      {isFundingModalOpen && (
        <FundingSolutionPopup isModal={true} onClose={() => setIsFundingModalOpen(false)} />
      )}
    </div>
  );
}
