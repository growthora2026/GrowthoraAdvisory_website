'use client';

import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  ArrowLeft, CheckCircle, ArrowRight, ShieldCheck, FileText, Settings,
  HelpCircle, ChevronDown, ChevronUp, Building, Sparkles, Check
} from 'lucide-react';
import { DETAILED_SERVICES_DATA } from '@/data/detailedServicesData';
import { ConsultationModal } from '@/components/ConsultationModal';
import { AskGrowthoraModal } from '@/components/AskGrowthoraModal';
import { FundingSolutionPopup } from '@/components/FundingSolutionPopup';

export default function ServiceDetailPage() {
  const params = useParams();
  const serviceId = params?.serviceId as string;
  const router = useRouter();
  const serviceData = (DETAILED_SERVICES_DATA as Record<string, any>)[serviceId];

  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);
  const [isAskOpen, setIsAskOpen] = useState(false);
  const [isFundingModalOpen, setIsFundingModalOpen] = useState(false);

  // If URL is invalid, redirect back to category
  useEffect(() => {
    if (!serviceData && serviceId) {
      router.push('/services/registration');
    }
  }, [serviceData, serviceId, router]);

  if (!serviceData) return null;

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-stone-800 antialiased">
      {/* ── HERO SECTION ── */}
      <section className="relative pt-28 pb-16 lg:pt-32 lg:pb-20 bg-gradient-to-b from-stone-50 via-[#FAF6F0] to-white border-b border-stone-200/70 overflow-hidden">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-orange-400/10 rounded-full blur-3xl pointer-events-none -z-10" />
        <div className="container px-4 mx-auto max-w-[1240px]">

          <Link
            href="/services/registration"
            className="inline-flex items-center gap-2 text-xs font-bold text-stone-500 hover:text-orange-600 mb-6 transition-colors group"
          >
            <ArrowLeft size={15} className="group-hover:-translate-x-1 transition-transform" />
            <span>Back to Business Registrations</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-50 border border-orange-200/80 text-orange-600 font-bold text-xs tracking-wider uppercase mb-5 shadow-xs">
                <ShieldCheck className="w-3.5 h-3.5 text-orange-500" />
                <span>GROWTHORA FILING BLUEPRINT</span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#0D1836] tracking-tight leading-[1.15] mb-3">
                {serviceData.title}
              </h1>

              <p className="text-lg font-semibold text-orange-600 mb-4">
                {serviceData.subtitle}
              </p>

              <p className="text-base text-stone-600 leading-relaxed mb-8 max-w-xl">
                {serviceData.description}
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => setIsFundingModalOpen(true)}
                  className="px-7 py-3.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 text-white font-bold text-sm shadow-md hover:shadow-orange-500/25 hover:-translate-y-0.5 transition-all flex items-center gap-2"
                >
                  <span>Book Free Consultation</span>
                  <ArrowRight size={16} />
                </button>

                <button
                  type="button"
                  onClick={() => setIsAskOpen(true)}
                  className="px-6 py-3.5 rounded-xl bg-white text-[#0D1836] font-bold text-sm border border-stone-200 hover:bg-stone-50 hover:border-stone-300 transition-all flex items-center gap-2 shadow-xs"
                >
                  <span>Ask Growthora AI</span>
                </button>
              </div>
            </div>

            {/* Right Visual */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-[460px] aspect-[4/3] rounded-2xl overflow-hidden border border-stone-200/80 shadow-xl bg-white p-2">
                {serviceData.heroImage ? (
                  <img
                    src={serviceData.heroImage}
                    alt={serviceData.title}
                    className="w-full h-full object-cover rounded-xl"
                  />
                ) : (
                  <div className="w-full h-full rounded-xl bg-stone-100 flex items-center justify-center">
                    <Building size={64} className="text-orange-500/80" />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── MAIN CONTENT & SIDEBAR ── */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="container px-4 mx-auto max-w-[1240px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">

            {/* Left Main Details Column */}
            <div className="lg:col-span-8 space-y-12">

              {/* 1. Overview */}
              <div className="bg-[#FAF9F6] border border-stone-200/80 rounded-2xl p-7 sm:p-9">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-stone-200/60 text-stone-700 text-xs font-bold uppercase tracking-wider mb-4">
                  <Sparkles size={13} className="text-orange-500" />
                  <span>Overview</span>
                </div>
                <h2 className="text-2xl font-bold text-[#0D1836] mb-4">What You Need to Know</h2>

                <div className="space-y-4 text-sm sm:text-base text-stone-600 leading-relaxed mb-6">
                  <p><strong className="text-[#0D1836]">What it is:</strong> {serviceData.overview?.whatItIs}</p>
                  <p><strong className="text-[#0D1836]">Why it's important:</strong> {serviceData.overview?.whyImportant}</p>
                  <p><strong className="text-[#0D1836]">Who needs it:</strong> {serviceData.overview?.whoNeedsIt}</p>
                </div>

                {serviceData.overview?.benefits && (
                  <div>
                    <h3 className="text-base font-bold text-[#0D1836] mb-3">Key Benefits</h3>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {serviceData.overview.benefits.map((benefit: string, idx: number) => (
                        <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-stone-600 bg-white p-3 rounded-xl border border-stone-200/60">
                          <CheckCircle className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* 2. What You Get */}
              <div className="bg-white border border-stone-200/80 rounded-2xl p-7 sm:p-9 shadow-xs">
                <h2 className="text-2xl font-bold text-[#0D1836] mb-6">What You Get with Growthora</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {serviceData.whatYouGet?.map((item: string, idx: number) => (
                    <div key={idx} className="flex items-start gap-3 p-3.5 rounded-xl bg-[#FAF9F6] border border-stone-200/70 text-sm text-stone-700">
                      <Check className="w-4 h-4 text-orange-500 shrink-0 mt-0.5 font-bold" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* 3. Documents Required */}
              <div className="bg-[#0D1836] text-white rounded-2xl p-7 sm:p-9 shadow-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />
                <h2 className="text-2xl font-bold text-white mb-2">Documents Required</h2>
                <p className="text-stone-300 text-xs sm:text-sm mb-6">
                  Simple checklist submitted 100% digitally through our portal:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {serviceData.documents?.map((doc: string, idx: number) => (
                    <div key={idx} className="flex items-start gap-3 p-3.5 rounded-xl bg-white/5 border border-white/10 text-sm text-stone-200">
                      <FileText className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
                      <span>{doc}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* 4. Process Steps */}
              <div className="bg-[#FAF9F6] border border-stone-200/80 rounded-2xl p-7 sm:p-9">
                <h2 className="text-2xl font-bold text-[#0D1836] mb-6">Filing &amp; Approval Process</h2>
                <div className="space-y-4">
                  {serviceData.process?.map((step: any, idx: number) => (
                    <div key={idx} className="flex items-start gap-4 p-4 rounded-xl bg-white border border-stone-200/80">
                      <div className="w-8 h-8 rounded-lg bg-orange-500 text-white font-bold text-xs flex items-center justify-center shrink-0">
                        {step.step}
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-[#0D1836] mb-1">{step.title}</h4>
                        <p className="text-xs sm:text-sm text-stone-500 leading-relaxed">{step.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 5. FAQs */}
              {serviceData.faqs && serviceData.faqs.length > 0 && (
                <div>
                  <h2 className="text-2xl font-bold text-[#0D1836] mb-6">Frequently Asked Questions</h2>
                  <div className="space-y-3.5">
                    {serviceData.faqs.map((faq: any, idx: number) => {
                      const isOpen = openFaqIndex === idx;
                      return (
                        <div
                          key={idx}
                          className="border border-stone-200/90 rounded-xl bg-white overflow-hidden shadow-2xs hover:border-stone-300 transition-colors"
                        >
                          <button
                            type="button"
                            onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                            className="w-full text-left px-5 py-4 flex items-center justify-between gap-4 font-bold text-stone-800 hover:text-orange-600 transition-colors text-sm"
                          >
                            <span>{faq.q}</span>
                            {isOpen ? (
                              <ChevronUp className="w-4 h-4 text-orange-500 shrink-0" />
                            ) : (
                              <ChevronDown className="w-4 h-4 text-stone-400 shrink-0" />
                            )}
                          </button>
                          {isOpen && (
                            <div className="px-5 pb-4 text-xs sm:text-sm text-stone-600 leading-relaxed border-t border-stone-100 pt-2">
                              {faq.a}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

            </div>

            {/* Right Sticky Sidebar */}
            <div className="lg:col-span-4">
              <div className="sticky top-28 space-y-6">
                <FundingSolutionPopup />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Modals */}
      <ConsultationModal
        isOpen={isConsultationOpen}
        onClose={() => setIsConsultationOpen(false)}
        selectedService={{ title: serviceData.title, category: 'REGISTRATION' }}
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
