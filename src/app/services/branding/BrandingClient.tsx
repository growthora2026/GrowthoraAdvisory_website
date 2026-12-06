'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  ArrowLeft, ArrowRight, Check, CheckCircle, ChevronDown, ChevronUp,
  Clock, Award, FileText, ShieldCheck, Users, Globe, Zap, Star, Sparkles
} from 'lucide-react';
import Image from 'next/image';
import { motion } from 'motion/react';
import { BRANDING_DATA } from '@/data/brandingData';
import { ConsultationModal } from '@/components/ConsultationModal';
import { AskGrowthoraModal } from '@/components/AskGrowthoraModal';

const WHY_GROWTHORA = [
  { title: 'Strategic Positioning', icon: Star, desc: 'Differentiating your business from competitors with clear value messaging.' },
  { title: 'End-to-End Execution', icon: CheckCircle, desc: 'From vector design system to responsive Next.js deployment and ads.' },
  { title: 'Commercial Focus', icon: Award, desc: 'Designs built to win enterprise clients, bank appraisals, and VC trust.' },
  { title: 'Transparent Process', icon: Globe, desc: 'Clear sprint milestones, weekly iterations, and direct designer access.' },
  { title: 'High-Conversion Architecture', icon: Zap, desc: 'Ultra-fast web platforms optimized for Google Core Web Vitals and SEO.' },
  { title: 'Dedicated Creative Team', icon: Users, desc: 'Full stack team of brand strategists, UI/UX designers, and developers.' },
];

const SIDEBAR_ITEMS = [
  { key: 'logoDesign', label: 'Logo & Brand Identity' },
  { key: 'websiteDev', label: 'Next.js Website Development' },
  { key: 'seo', label: 'Search Engine Optimization (SEO)' },
  { key: 'socialMedia', label: 'Social & Brand Positioning' },
  { key: 'adsLeadGen', label: 'Performance Ads & Lead Gen' },
  { key: 'brandingSolutions', label: 'Full-Stack Branding Suite' },
];

export default function BrandingClient() {
  const router = useRouter();
  const [activeKey, setActiveKey] = useState<string>('logoDesign');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const [isConsultationOpen, setIsConsultationOpen] = useState<boolean>(false);
  const [isAskOpen, setIsAskOpen] = useState<boolean>(false);

  const handleSelect = (key: string) => {
    setActiveKey(key);
    setOpenFaqIndex(null);
  };

  const svc = (BRANDING_DATA as any)[activeKey];

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-stone-800 antialiased">
      {/* ── 1. HERO SECTION ── */}
      <section className="relative pt-28 pb-16 lg:pt-32 lg:pb-20 overflow-hidden bg-gradient-to-b from-stone-50 via-[#FAF6F0] to-white border-b border-stone-200/70">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-orange-400/10 rounded-full blur-3xl pointer-events-none -z-10" />
        <div className="container px-4 mx-auto max-w-[1280px]">

          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-xs font-bold text-stone-500 hover:text-orange-600 mb-6 transition-colors group"
          >
            <ArrowLeft size={15} className="group-hover:-translate-x-1 transition-transform" />
            <span>Back to All Practice Areas</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Left Column: Heading & Content */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-50 border border-orange-200/80 text-orange-600 font-bold text-xs tracking-wider uppercase mb-5 shadow-xs">
                <Zap className="w-3.5 h-3.5 text-orange-500 fill-orange-500" />
                <span>PRACTICE 04 • IDENTITY, WEB &amp; MARKET CONVERSION</span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#0D1836] tracking-tight leading-[1.15] mb-4">
                Brand Identity, High-Performance Web <br className="hidden sm:inline" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-500">
                  &amp; Growth Marketing
                </span>
              </h1>

              <p className="text-base sm:text-lg text-stone-600 leading-relaxed mb-8 max-w-2xl">
                Logos, enterprise visual design systems, Next.js web platforms, SEO distribution, and performance ads — everything your business needs to build instant authority and attract customers.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => setIsConsultationOpen(true)}
                  className="px-7 py-3.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 text-white font-bold text-sm shadow-md hover:shadow-orange-500/25 hover:-translate-y-0.5 transition-all flex items-center gap-2 cursor-pointer"
                >
                  <span>Book Brand Strategy Call</span>
                  <ArrowRight size={16} />
                </button>

                <button
                  type="button"
                  onClick={() => setIsAskOpen(true)}
                  className="px-6 py-3.5 rounded-xl bg-white text-[#0D1836] font-bold text-sm border border-stone-200 hover:bg-stone-50 hover:border-stone-300 transition-all flex items-center gap-2 shadow-xs cursor-pointer"
                >
                  <span>Ask Growthora AI</span>
                </button>
              </div>

              {/* 3 Value Pills */}
              <div className="mt-8 flex flex-wrap items-center gap-3 text-xs font-semibold text-stone-500">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-stone-100 border border-stone-200 text-stone-700">
                  <CheckCircle size={14} className="text-orange-500" /> Vector Design Systems
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-stone-100 border border-stone-200 text-stone-700">
                  <CheckCircle size={14} className="text-orange-500" /> Next.js &amp; Tailwind UI
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-stone-100 border border-stone-200 text-stone-700">
                  <CheckCircle size={14} className="text-orange-500" /> ROI Performance Ads
                </span>
              </div>
            </div>

            {/* Right Column: Hero Visual Showcase */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="relative w-full max-w-[500px]">
                {/* Back ambient glow */}
                <div
                  aria-hidden="true"
                  className="absolute -inset-2 bg-gradient-to-tr from-orange-400/25 via-amber-300/20 to-orange-500/25 rounded-[32px] blur-xl opacity-80"
                />

                {/* Main 3D Card Shell */}
                <div className="relative w-full aspect-[16/10] sm:aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-stone-900 group">
                  <Image
                    src="/images/branding-hero-showcase.jpg"
                    alt="Growthora Brand Design Studio & Digital Marketing Showcase"
                    fill
                    priority
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                    sizes="(max-width: 768px) 100vw, 500px"
                  />

                  {/* Subtle Gradient vignette */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/10" />

                  {/* Floating Badge Top-Left */}
                  <div className="absolute top-3.5 left-3.5 flex items-center gap-2 rounded-xl bg-white/95 backdrop-blur-md px-3 py-2 shadow-lg border border-white/70">
                    <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-orange-100 text-[#EA580C]">
                      <Sparkles size={13} />
                    </span>
                    <span className="text-[11px] font-bold text-stone-800">
                      Brand System &amp; Web
                    </span>
                  </div>

                  {/* Floating Badge Bottom-Right */}
                  <div className="absolute bottom-3.5 right-3.5 flex items-center gap-2 rounded-xl bg-white/95 backdrop-blur-md px-3.5 py-2 shadow-lg border border-white/70">
                    <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-[11px] font-extrabold text-stone-800">
                      High-Conversion Ready
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. INTERACTIVE BRANDING SUITE (SIDEBAR + CONTENT) ── */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="container px-4 mx-auto max-w-[1240px]">

          {/* Mobile Pill Horizontal Nav */}
          <div className="lg:hidden flex items-center gap-2 overflow-x-auto pb-4 mb-8 custom-scrollbar">
            {SIDEBAR_ITEMS.map((item, idx) => {
              const isActive = activeKey === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => handleSelect(item.key)}
                  className={`px-4 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-2 ${isActive
                      ? 'bg-orange-500 text-white shadow-md'
                      : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                    }`}
                >
                  <span>{String(idx + 1).padStart(2, '0')}</span>
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">

            {/* Desktop Sticky Sidebar */}
            <aside className="hidden lg:block lg:col-span-4">
              <div className="sticky top-28 space-y-6">

                <div className="bg-[#FAF9F6] border border-stone-200/80 rounded-2xl p-4 shadow-xs">
                  <div className="text-xs font-bold text-stone-400 tracking-wider uppercase px-4 py-2">
                    BRANDING SERVICES
                  </div>
                  <nav className="space-y-1.5" role="tablist">
                    {SIDEBAR_ITEMS.map((item, idx) => {
                      const isActive = activeKey === item.key;
                      return (
                        <button
                          key={item.key}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          onClick={() => handleSelect(item.key)}
                          className={`w-full text-left px-4 py-3 rounded-xl text-sm font-bold transition-all flex items-center justify-between ${isActive
                              ? 'bg-white text-orange-600 shadow-sm border border-stone-200/80'
                              : 'text-stone-600 hover:bg-white/60 hover:text-stone-900'
                            }`}
                        >
                          <div className="flex items-center gap-3">
                            <span className={`text-xs font-mono font-bold ${isActive ? 'text-orange-500' : 'text-stone-400'}`}>
                              {String(idx + 1).padStart(2, '0')}
                            </span>
                            <span>{item.label}</span>
                          </div>
                          {isActive && <span className="w-2 h-2 rounded-full bg-orange-500" />}
                        </button>
                      );
                    })}
                  </nav>
                </div>

                {/* Sidebar Consultation Callout */}
                <div className="bg-gradient-to-br from-[#0D1836] to-[#152347] text-white rounded-2xl p-6 shadow-md">
                  <h4 className="text-base font-bold mb-2">Need a Custom Brand Strategy?</h4>
                  <p className="text-xs text-stone-300 leading-relaxed mb-4">
                    Speak directly with a creative director to scope your brand identity or web platform.
                  </p>
                  <button
                    type="button"
                    onClick={() => setIsConsultationOpen(true)}
                    className="w-full py-3 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs shadow-md transition-colors flex items-center justify-center gap-2"
                  >
                    <span>Book Strategy Call</span>
                    <ArrowRight size={14} />
                  </button>
                </div>

              </div>
            </aside>

            {/* Main Content Panel */}
            <main className="lg:col-span-8 space-y-12">

              {/* Service Hero Image */}
              <div className="relative rounded-2xl overflow-hidden aspect-[16/9] border border-stone-200/80 shadow-md">
                <img
                  src={svc.image}
                  alt={svc.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between">
                  <span className="px-3.5 py-1.5 rounded-lg bg-black/60 backdrop-blur-md text-white text-xs font-bold uppercase tracking-wider">
                    {String(SIDEBAR_ITEMS.findIndex(i => i.key === activeKey) + 1).padStart(2, '0')} — BRANDING &amp; GROWTH
                  </span>
                </div>
              </div>

              {/* Overview & Key Benefits */}
              <div className="bg-[#FAF9F6] border border-stone-200/80 rounded-2xl p-7 sm:p-9">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-stone-200/60 text-stone-700 text-xs font-bold uppercase tracking-wider mb-4">
                  <Sparkles size={13} className="text-orange-500" />
                  <span>Service Overview</span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-bold text-[#0D1836] mb-2">{svc.title}</h2>
                <p className="text-base font-semibold text-orange-600 mb-4">{svc.subtitle}</p>
                <p className="text-stone-600 text-sm sm:text-base leading-relaxed mb-8">{svc.description}</p>

                {/* Key Benefits */}
                <h3 className="text-base font-bold text-[#0D1836] mb-4">Core Commercial Advantages</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {svc.benefits?.map((b: any, idx: number) => (
                    <div key={idx} className="bg-white border border-stone-200/70 rounded-xl p-4 shadow-xs">
                      <div className="flex items-center gap-2 font-bold text-sm text-[#0D1836] mb-1">
                        <Check className="w-4 h-4 text-orange-500 font-bold" />
                        <span>{b.title}</span>
                      </div>
                      <p className="text-xs text-stone-500 leading-relaxed pl-6">{b.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* What You Get */}
              <div className="bg-white border border-stone-200/80 rounded-2xl p-7 sm:p-9 shadow-xs">
                <h2 className="text-2xl font-bold text-[#0D1836] mb-6">Included in This Service</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {svc.whatYouGet?.map((item: string, idx: number) => (
                    <div key={idx} className="flex items-start gap-3 p-3.5 rounded-xl bg-[#FAF9F6] border border-stone-200/70 text-sm text-stone-700">
                      <Check className="w-4 h-4 text-orange-500 shrink-0 mt-0.5 font-bold" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Process Steps */}
              <div className="bg-[#FAF9F6] border border-stone-200/80 rounded-2xl p-7 sm:p-9">
                <h2 className="text-2xl font-bold text-[#0D1836] mb-6">Creative &amp; Technical Execution Flow</h2>
                <div className="space-y-4">
                  {svc.process?.map((step: any, idx: number) => (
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

              {/* Ideal For & Timeline */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

                {/* Ideal For */}
                <div className="bg-white border border-stone-200/80 rounded-2xl p-6 shadow-xs">
                  <h3 className="text-lg font-bold text-[#0D1836] mb-4">Who Is This For?</h3>
                  <ul className="space-y-2.5">
                    {svc.whoIsItFor?.map((item: string, idx: number) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-stone-600">
                        <CheckCircle className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Timeline */}
                <div className="bg-[#FFF7ED] border border-orange-200/80 rounded-2xl p-6 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-orange-700 font-bold text-sm mb-3">
                      <Clock size={18} />
                      <span>Expected Sprint Timeline</span>
                    </div>
                    <p className="text-sm text-stone-700 leading-relaxed font-medium">
                      {svc.timeline}
                    </p>
                  </div>
                  <p className="text-[11px] text-orange-600/80 italic mt-4">
                    *Timelines scoped around focused sprint milestones and asset readiness.
                  </p>
                </div>

              </div>

              {/* FAQs */}
              {svc.faqs && svc.faqs.length > 0 && (
                <div>
                  <h2 className="text-2xl font-bold text-[#0D1836] mb-6">Frequently Asked Questions</h2>
                  <div className="space-y-3.5">
                    {svc.faqs.map((faq: any, idx: number) => {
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

              {/* Final CTA within Content */}
              <div className="bg-gradient-to-br from-[#0D1836] via-[#152347] to-[#0A1229] rounded-3xl p-8 sm:p-12 text-white text-center shadow-xl relative overflow-hidden">
                <div className="absolute top-0 right-1/4 w-72 h-72 bg-orange-500/15 rounded-full blur-3xl pointer-events-none" />
                <h3 className="text-2xl sm:text-3xl font-bold mb-3">Ready to Build Your Brand?</h3>
                <p className="text-stone-300 text-sm max-w-xl mx-auto mb-6 leading-relaxed">
                  Tell us about your business goals. Growthora will put together the right visual strategy and technical platform to help you convert customers.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-4">
                  <button
                    type="button"
                    onClick={() => setIsConsultationOpen(true)}
                    className="px-7 py-3.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 text-white font-bold text-sm shadow-md hover:shadow-orange-500/25 hover:-translate-y-0.5 transition-all"
                  >
                    Book a Free Consultation
                  </button>
                  <Link
                    href="/contact"
                    className="px-7 py-3.5 rounded-xl bg-white/10 text-white font-bold text-sm border border-white/20 hover:bg-white/20 transition-all backdrop-blur-xs"
                  >
                    Talk to an Expert
                  </Link>
                </div>
              </div>

            </main>

          </div>
        </div>
      </section>

      {/* Modals */}
      <ConsultationModal
        isOpen={isConsultationOpen}
        onClose={() => setIsConsultationOpen(false)}
        selectedService={{ title: svc ? svc.title : 'Branding & Growth Marketing', category: 'BRANDING' }}
      />

      <AskGrowthoraModal
        isOpen={isAskOpen}
        onClose={() => setIsAskOpen(false)}
      />
    </div>
  );
}
