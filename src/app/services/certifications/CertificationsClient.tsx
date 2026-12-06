'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  Award, CheckCircle, ArrowRight, ArrowLeft, ChevronDown, ChevronUp,
  FileText, ShieldCheck, Briefcase, Zap, Building2, Globe, Star, Cpu,
  UtensilsCrossed, BadgeCheck, Settings, Users, Clock, Sparkles, Check
} from 'lucide-react';
import { CERTIFICATION_DATA } from '@/data/certificationData';
import { ConsultationModal } from '@/components/ConsultationModal';
import { AskGrowthoraModal } from '@/components/AskGrowthoraModal';

export default function CertificationsClient() {
  const router = useRouter();
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);
  const [isAskOpen, setIsAskOpen] = useState(false);

  const certificationServices = [
    {
      id: '01', slug: 'startup-india', title: 'Startup India Certificate',
      icon: Zap, cardImage: CERTIFICATION_DATA.startupIndia.cardImage,
      desc: 'Get DPIIT recognition for your startup and unlock tax exemptions, self-certification benefits, fast-track IP, and exclusive government schemes.'
    },
    {
      id: '02', slug: 'section-80-iac', title: 'Section 80-IAC',
      icon: Star, cardImage: CERTIFICATION_DATA.section80IAC.cardImage,
      desc: '100% income tax deduction on profits for 3 years for eligible DPIIT-recognized startups — a massive tax holiday during critical scaling years.'
    },
    {
      id: '03', slug: 'seed-funding', title: 'SEED Funding',
      icon: Briefcase, cardImage: CERTIFICATION_DATA.seedFunding.cardImage,
      desc: 'Access the Startup India Seed Fund Scheme (SISFS) for proof of concept, prototype, and commercialization grants through empanelled incubators.'
    },
    {
      id: '04', slug: 'shram-suvidha', title: 'Shram Suvidha',
      icon: Users, cardImage: CERTIFICATION_DATA.shramSuvidha.cardImage,
      desc: 'Register and comply on the Government\'s unified labour portal — simplifying multi-law workforce compliance into a single transparent platform.'
    },
    {
      id: '05', slug: 'gem-registration', title: 'GeM Registration',
      icon: Globe, cardImage: CERTIFICATION_DATA.gemRegistration.cardImage,
      desc: 'Register as an OEM or direct seller on Government e-Marketplace and supply goods directly to central/state departments and PSUs.'
    },
    {
      id: '06', slug: 'iso', title: 'ISO Certificate',
      icon: BadgeCheck, cardImage: CERTIFICATION_DATA.iso.cardImage,
      desc: 'Obtain internationally recognized ISO certification for Quality (9001), Security (27001), Food Safety (22000), or Environmental (14001).'
    },
    {
      id: '07', slug: 'duns', title: 'DUNS Number',
      icon: Building2, cardImage: CERTIFICATION_DATA.duns.cardImage,
      desc: 'Register your global business identity with a Dun & Bradstreet DUNS Number — required for international vendor onboarding and overseas contracts.'
    },
    {
      id: '08', slug: 'zed', title: 'ZED Certification',
      icon: Cpu, cardImage: CERTIFICATION_DATA.zed.cardImage,
      desc: 'Achieve Zero Defect Zero Effect certification for manufacturing MSMEs — unlocking quality recognition, subsidies, and export concessions.'
    },
    {
      id: '09', slug: 'fssai', title: 'FSSAI License',
      icon: UtensilsCrossed, cardImage: CERTIFICATION_DATA.fssai.cardImage,
      desc: 'Obtain mandatory state/central FSSAI registration or license to legally manufacture, process, distribute, or serve food products across India.'
    }
  ];

  const faqs = [
    {
      q: 'Which certification does my business need?',
      a: 'The right certification depends on your business type, sector, target markets, and stage. Startups typically benefit from DPIIT recognition; food businesses need FSSAI; manufacturers benefit from ISO and ZED; businesses selling to government require GeM registration.'
    },
    {
      q: 'Can Growthora help identify the right certification?',
      a: 'Yes. Growthora evaluates your business profile and recommends the most valuable certifications based on your commercial roadmap and statutory requirements.'
    },
    {
      q: 'What documents are generally required?',
      a: 'Documents vary by certification. Common requirements include PAN, Aadhaar, registration certificates, address proof, and process/product quality manuals. We provide a tailored checklist for each.'
    },
    {
      q: 'How long does certification usually take?',
      a: 'Timelines vary: DPIIT recognition takes 7-10 days; ISO 9001 typically takes 2-3 weeks; FSSAI takes 10-20 days depending on state vs central authority review.'
    },
    {
      q: 'Can startups apply for these certifications?',
      a: 'Yes. Startup India Certificate, Section 80-IAC, SEED Funding, GeM Registration, DUNS Number, and ISO are all accessible to early-stage eligible ventures.'
    },
    {
      q: 'Can MSMEs get certification subsidies?',
      a: 'Absolutely. MSMEs can claim up to 80% government subsidy on ZED certifications and quality testing expenses under MSME Champions schemes.'
    },
    {
      q: 'Does Growthora guarantee certification approval?',
      a: 'Approval depends on the government body or auditing agency. Growthora prepares and audits your dossier to ensure 100% compliance with zero documentation rejections.'
    }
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
                <span>PRACTICE 03 • DPIIT, ZED &amp; QUALITY BADGES</span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#0D1836] tracking-tight leading-[1.15] mb-4">
                Certifications, Badges <br className="hidden sm:inline" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-500">
                  &amp; Quality Accreditations
                </span>
              </h1>

              <p className="text-base sm:text-lg text-stone-600 leading-relaxed mb-8 max-w-xl">
                Unlock 3-year tax holidays under Section 80-IAC, DPIIT recognition, ISO 9001/27001 accreditations, and MSME ZED ratings with zero documentation back-and-forth.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => setIsConsultationOpen(true)}
                  className="px-7 py-3.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 text-white font-bold text-sm shadow-md hover:shadow-orange-500/25 hover:-translate-y-0.5 transition-all flex items-center gap-2"
                >
                  <span>Book Free Consultation</span>
                  <ArrowRight size={16} />
                </button>

                <a
                  href="#certification-services"
                  className="px-6 py-3.5 rounded-xl bg-white text-[#0D1836] font-bold text-sm border border-stone-200 hover:bg-stone-50 hover:border-stone-300 transition-all flex items-center gap-2 shadow-xs"
                >
                  <span>Explore 9 Badges</span>
                  <ChevronDown size={16} className="text-stone-400" />
                </a>
              </div>
            </div>

            {/* Right Visual */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-[460px] aspect-[4/3] rounded-2xl overflow-hidden border border-stone-200/80 shadow-xl bg-white p-2">
                <img
                  src="/services/cert_hero.jpg"
                  alt="Business Certifications and Compliance"
                  className="w-full h-full object-cover rounded-xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. CERTIFICATION SERVICES GRID ── */}
      <section className="py-16 sm:py-20 bg-white" id="certification-services">
        <div className="container px-4 mx-auto max-w-[1240px]">
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-stone-100 text-stone-600 text-xs font-semibold uppercase tracking-wider mb-3">
              <Sparkles size={13} className="text-orange-500" />
              <span>Government Recognitions &amp; Standards</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#0D1836] tracking-tight">
              Choose Your Certification
            </h2>
            <p className="text-stone-500 text-sm sm:text-base mt-2">
              Explore recognition pathways based on your business stage, sector, and procurement requirements.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certificationServices.map((svc) => {
              const Icon = svc.icon;
              return (
                <Link
                  key={svc.id}
                  href={`/services/certifications/${svc.slug}`}
                  className="group relative bg-[#FAF9F6] border border-stone-200/80 rounded-2xl p-6 hover:bg-white hover:border-orange-300 hover:shadow-xl hover:-translate-y-1 transition-all flex flex-col justify-between overflow-hidden"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="w-9 h-9 rounded-xl bg-orange-100 text-orange-600 font-bold text-xs flex items-center justify-center">
                        {svc.id}
                      </span>
                      <div className="w-8 h-8 rounded-full bg-stone-100 group-hover:bg-orange-500 group-hover:text-white text-stone-400 flex items-center justify-center transition-colors">
                        <Icon size={16} />
                      </div>
                    </div>

                    <h3 className="text-lg font-bold text-[#0D1836] group-hover:text-orange-600 transition-colors mb-2">
                      {svc.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-stone-500 leading-relaxed line-clamp-2">
                      {svc.desc}
                    </p>
                  </div>

                  <div className="pt-5 mt-5 border-t border-stone-200/60 flex items-center justify-between">
                    <span className="text-xs font-bold text-orange-600 group-hover:underline">
                      View Certification Guide
                    </span>
                    <ArrowRight size={15} className="text-orange-500 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 3. 8-STEP PROCESS ── */}
      <section className="py-16 sm:py-20 bg-[#F5F2EC] border-y border-stone-200/70">
        <div className="container px-4 mx-auto max-w-[1240px]">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#0D1836] tracking-tight">
              From Audit to Certification
            </h2>
            <p className="text-stone-500 text-sm sm:text-base mt-2">
              Our streamlined government audit clearance flow.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { num: '01', title: 'Scheme Mapping', desc: 'Determine applicable recognitions: DPIIT, 80-IAC, ZED, or ISO standards.' },
              { num: '02', title: 'Eligibility Audit', desc: 'Verify turnover, employee counts, innovation claims, and factory setup.' },
              { num: '03', title: 'Dossier Drafting', desc: 'Draft innovation pitch decks, patent writeups, and quality SOP manuals.' },
              { num: '04', title: 'Portal Submission', desc: 'Upload validated dossiers to official national and international portals.' },
              { num: '05', title: 'Department Scrutiny', desc: 'Handle Inter-Ministerial Board (IMB) queries and clarifications.' },
              { num: '06', title: 'Auditor Inspection', desc: 'Facilitating third-party physical or desktop audit evaluations.' },
              { num: '07', title: 'Badge Issuance', desc: 'Receiving official certificate, DPIIT recognition number, and tax order.' },
              { num: '08', title: 'Annual Renewal Tracking', desc: 'Automated compliance tracking for renewal windows and audit updates.' },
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
              Certification FAQs
            </h2>
            <p className="text-stone-500 text-sm sm:text-base mt-2">
              Frequently asked questions regarding recognitions, tax holidays, and auditor visits.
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
              Get Your Business Certified
            </h2>
            <p className="text-stone-300 text-sm sm:text-base max-w-xl mx-auto mb-8 leading-relaxed">
              Unlock DPIIT startup tax holidays, ISO compliance, and GeM procurement access with Growthora.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => setIsConsultationOpen(true)}
                className="px-8 py-4 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 text-white font-bold text-sm shadow-lg hover:shadow-orange-500/25 hover:-translate-y-0.5 transition-all"
              >
                Book Free Consultation
              </button>
              <Link
                href="/contact"
                className="px-8 py-4 rounded-xl bg-white/10 text-white font-bold text-sm border border-white/20 hover:bg-white/20 transition-all backdrop-blur-xs"
              >
                Talk to a Specialist
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Modals */}
      <ConsultationModal
        isOpen={isConsultationOpen}
        onClose={() => setIsConsultationOpen(false)}
        selectedService={{ title: 'Certifications Advisory', category: 'CERTIFICATIONS' }}
      />

      <AskGrowthoraModal
        isOpen={isAskOpen}
        onClose={() => setIsAskOpen(false)}
      />
    </div>
  );
}
