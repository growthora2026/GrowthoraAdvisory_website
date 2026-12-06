'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import {
  ShieldCheck, FileText, Settings, Briefcase, Zap, Compass, Users, MapPin,
  Building, ArrowRight, ArrowLeft, CheckCircle, ChevronDown, ChevronUp, Sparkles, Check
} from 'lucide-react';
import { DETAILED_SERVICES_DATA } from '@/data/detailedServicesData';
import { ConsultationModal } from '@/components/ConsultationModal';
import { AskGrowthoraModal } from '@/components/AskGrowthoraModal';

export default function RegistrationClient() {
  const router = useRouter();
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);
  const [isAskOpen, setIsAskOpen] = useState(false);

  const servicesList = [
    { id: '01', slug: 'llp', icon: Users },
    { id: '02', slug: 'proprietorship', icon: Briefcase },
    { id: '03', slug: 'private-limited-company', icon: Building },
    { id: '04', slug: 'partnership', icon: Users },
    { id: '05', slug: 'trademark', icon: ShieldCheck },
    { id: '06', slug: 'gst-registration', icon: FileText },
    { id: '07', slug: 'msme-udyam', icon: Settings },
    { id: '08', slug: 'gem-registration', icon: Compass },
    { id: '09', slug: 'company-registration', icon: MapPin },
  ];

  const faqs = [
    { q: "Which business registration is right for me?", a: "It depends on your scale, capital, and risk appetite. Solo founders might prefer OPC or Proprietorship, while scalable startups should opt for a Private Limited Company." },
    { q: "What documents are generally required?", a: "Common documents include PAN, Aadhaar, address proofs, and bank statements. Exact requirements depend on the specific registration type." },
    { q: "Can Growthora help choose the business structure?", a: "Absolutely! Our practicing CA/CS experts will analyze your business model and advise you on the optimal corporate structure." },
    { q: "How long does registration take?", a: "Timelines vary. Proprietorships (via MSME/GST) can take 3-7 days, while Company Incorporation takes 7-10 days depending on government approvals." },
    { q: "Can registration be completed online?", a: "Yes, 100% of the registration process is completed online via digital signatures (DSC) and MCA/Govt portals." },
    { q: "What happens after registration?", a: "You will need to open a corporate bank account and handle post-incorporation compliances, which Growthora fully supports end-to-end." },
    { q: "Do different registrations have different compliance requirements?", a: "Yes. Private Limited Companies have mandatory statutory audit and ROC filings, whereas Proprietorships have minimal regulatory burden." }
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
                <span>PRACTICE 01 • SPICe+ MCA FLOW</span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#0D1836] tracking-tight leading-[1.15] mb-4">
                Business Registration <br className="hidden sm:inline" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-500">
                  &amp; Legal Setup
                </span>
              </h1>

              <p className="text-base sm:text-lg text-stone-600 leading-relaxed mb-8 max-w-xl">
                From choosing the right legal entity to SPICe+ MCA filings, GST, MSME, and IP protection — Growthora’s practicing CS &amp; CAs build an airtight, bank-ready foundation for your business.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => setIsConsultationOpen(true)}
                  className="px-7 py-3.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 text-white font-bold text-sm shadow-md hover:shadow-orange-500/25 hover:-translate-y-0.5 transition-all flex items-center gap-2"
                >
                  <span>Book a Free Consultation</span>
                  <ArrowRight size={16} />
                </button>

                <a
                  href="#registration-services"
                  className="px-6 py-3.5 rounded-xl bg-white text-[#0D1836] font-bold text-sm border border-stone-200 hover:bg-stone-50 hover:border-stone-300 transition-all flex items-center gap-2 shadow-xs"
                >
                  <span>Explore 9 Registrations</span>
                  <ChevronDown size={16} className="text-stone-400" />
                </a>
              </div>
            </div>

            {/* Right Visual */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-[460px] aspect-[4/3] rounded-2xl overflow-hidden border border-stone-200/80 shadow-xl bg-white p-2">
                <img
                  src="/services/reg_hero.png"
                  alt="Business Registration Setup"
                  className="w-full h-full object-cover rounded-xl"
                />
                <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-black/5 pointer-events-none" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. SERVICES GRID ── */}
      <section className="py-16 sm:py-20 bg-white" id="registration-services">
        <div className="container px-4 mx-auto max-w-[1240px]">
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-stone-100 text-stone-600 text-xs font-semibold uppercase tracking-wider mb-3">
              <Sparkles size={13} className="text-orange-500" />
              <span>Available Entities &amp; Filings</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#0D1836] tracking-tight">
              Choose Your Registration
            </h2>
            <p className="text-stone-500 text-sm sm:text-base mt-2">
              Select the structure that fits your business model for end-to-end guidance from documentation to incorporation certificates.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {servicesList.map((item) => {
              const serviceData = (DETAILED_SERVICES_DATA as Record<string, any>)[item.slug];
              if (!serviceData) return null;
              const Icon = item.icon;
              return (
                <Link
                  key={item.id}
                  href={`/services/registration/${item.slug}`}
                  className="group relative bg-[#FAF9F6] border border-stone-200/80 rounded-2xl p-6 hover:bg-white hover:border-orange-300 hover:shadow-xl hover:-translate-y-1 transition-all flex flex-col justify-between overflow-hidden"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="w-9 h-9 rounded-xl bg-orange-100 text-orange-600 font-bold text-xs flex items-center justify-center">
                        {item.id}
                      </span>
                      <div className="w-8 h-8 rounded-full bg-stone-100 group-hover:bg-orange-500 group-hover:text-white text-stone-400 flex items-center justify-center transition-colors">
                        <Icon size={16} />
                      </div>
                    </div>

                    <h3 className="text-lg font-bold text-[#0D1836] group-hover:text-orange-600 transition-colors mb-2">
                      {serviceData.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-stone-500 leading-relaxed line-clamp-2">
                      {serviceData.description}
                    </p>
                  </div>

                  <div className="pt-5 mt-5 border-t border-stone-200/60 flex items-center justify-between">
                    <span className="text-xs font-bold text-orange-600 group-hover:underline">
                      View Filing Blueprint
                    </span>
                    <ArrowRight size={15} className="text-orange-500 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 3. WHY REGISTRATION MATTERS ── */}
      <section className="py-16 sm:py-20 bg-[#F5F2EC] border-y border-stone-200/70">
        <div className="container px-4 mx-auto max-w-[1240px]">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#0D1836] tracking-tight">
              Build a Strong Business Foundation
            </h2>
            <p className="text-stone-500 text-sm sm:text-base mt-2">
              Why early compliance decisions create long-term enterprise value.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { num: '01', title: 'Choose Right Structure', desc: 'Selecting optimal legal entity protects personal assets and aligns with tax strategy.' },
              { num: '02', title: 'Essential Filings', desc: 'Secure PAN, TAN, GST, and MSME registrations to operate fully within statutory laws.' },
              { num: '03', title: 'Zero Penalty Compliance', desc: 'Prevent heavy MCA fines and ROC compounding fees by starting with strict governance.' },
              { num: '04', title: 'Funding & Tender Ready', desc: 'A formal structure enables corporate bank accounts, CGTMSE collateral-free loans, and grants.' }
            ].map((card, idx) => (
              <div key={idx} className="bg-white border border-stone-200/80 rounded-2xl p-6 shadow-xs">
                <span className="text-2xl font-black text-orange-500/80 mb-3 block">{card.num}</span>
                <h4 className="text-base font-bold text-[#0D1836] mb-2">{card.title}</h4>
                <p className="text-xs sm:text-sm text-stone-500 leading-relaxed">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 4. PROCESS FLOW ── */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="container px-4 mx-auto max-w-[1240px]">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#0D1836] tracking-tight">
              8-Step End-to-End Execution Flow
            </h2>
            <p className="text-stone-500 text-sm sm:text-base mt-2">
              From advisory to certificate issuance — monitored in real time.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { num: '01', title: 'Advisory Consultation', desc: 'Expert assessment of your business model and tax implications.' },
              { num: '02', title: 'Structure Selection', desc: 'Choosing LLP, Pvt Ltd, OPC or Proprietorship based on growth goals.' },
              { num: '03', title: 'Document Collection', desc: 'Collecting promoter KYC and registered office proofs digitally.' },
              { num: '04', title: 'Verification & DSC', desc: 'DSC procurement and Director DIN generation with complete check.' },
              { num: '05', title: 'Charter Drafting', desc: 'Drafting custom MOA, AOA, and Partnership deeds with expert lawyers.' },
              { num: '06', title: 'Government Filing', desc: 'Submitting SPICe+ forms directly on the MCA & state portals.' },
              { num: '07', title: 'Certificate Issuance', desc: 'Receiving Certificate of Incorporation (COI), PAN & TAN.' },
              { num: '08', title: 'Post-Setup Advisory', desc: 'Bank account opening, GST & Udyam linkage, and ongoing compliances.' },
            ].map((step, idx) => (
              <div key={idx} className="bg-[#FAF9F6] border border-stone-200/80 rounded-xl p-5 relative">
                <div className="w-8 h-8 rounded-lg bg-orange-500 text-white font-bold text-xs flex items-center justify-center mb-3 shadow-xs">
                  {step.num}
                </div>
                <h4 className="text-sm font-bold text-[#0D1836] mb-1.5">{step.title}</h4>
                <p className="text-xs text-stone-500 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 5. WHO IS IT FOR & DOCUMENTATION ── */}
      <section className="py-16 sm:py-20 bg-[#FAF6F0] border-t border-stone-200/70">
        <div className="container px-4 mx-auto max-w-[1240px]">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

            {/* Who Is It For */}
            <div className="bg-white border border-stone-200/80 rounded-2xl p-7 sm:p-9 shadow-xs">
              <h3 className="text-xl font-bold text-[#0D1836] mb-5">
                Who Is Registration Support For?
              </h3>
              <ul className="space-y-3.5">
                {[
                  "First-time founders starting their first venture",
                  "Early-stage tech startups preparing for VC & angel equity",
                  "Small & medium enterprises formalizing their operations",
                  "Family businesses transitioning from partnership to Pvt Ltd",
                  "E-commerce sellers requiring mandatory GST and brand trademark",
                  "Manufacturers and contractors bidding for GeM / Govt tenders",
                  "Businesses applying for bank debt and PMFME/PMEGP subsidies"
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-stone-600">
                    <CheckCircle className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Documentation Required */}
            <div className="bg-[#0D1836] text-white rounded-2xl p-7 sm:p-9 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />
              <h3 className="text-xl font-bold text-white mb-2">
                Standard Documents Required
              </h3>
              <p className="text-stone-300 text-xs sm:text-sm mb-6 leading-relaxed">
                Exact documents vary by entity structure. 100% digital submission with zero physical paperwork:
              </p>
              <ul className="space-y-3.5">
                {[
                  "Promoter KYC: PAN Card, Aadhaar Card, Passport / Voter ID",
                  "Address Proof: Latest electricity bill, bank statement, or telephone bill",
                  "Registered Office Proof: Electricity bill + Rent agreement + Landlord NOC",
                  "Photographs: Passport-size photograph of all proposed directors",
                  "Digital Signature Certificate (DSC) for authorized signatories",
                  "Specimen signatures and consent letters (DIR-2 / INC-9)"
                ].map((doc, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-stone-200">
                    <FileText className="w-5 h-5 text-orange-400 shrink-0 mt-0.5" />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>
      </section>

      {/* ── 6. FAQ SECTION ── */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="container px-4 mx-auto max-w-[860px]">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#0D1836] tracking-tight">
              Registration FAQs
            </h2>
            <p className="text-stone-500 text-sm sm:text-base mt-2">
              Common questions answered by our Company Secretarial practice.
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

      {/* ── 7. FINAL CTA BANNER ── */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="container px-4 mx-auto max-w-[1100px]">
          <div className="bg-gradient-to-br from-[#0D1836] via-[#152347] to-[#0A1229] rounded-3xl p-8 sm:p-14 text-white text-center shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-1/4 w-72 h-72 bg-orange-500/15 rounded-full blur-3xl pointer-events-none" />
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight mb-4">
              Ready to Register Your Business?
            </h2>
            <p className="text-stone-300 text-sm sm:text-base max-w-xl mx-auto mb-8 leading-relaxed">
              Choose the right structure, complete filings seamlessly, and set up your compliance base with Growthora.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => setIsConsultationOpen(true)}
                className="px-8 py-4 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 text-white font-bold text-sm shadow-lg hover:shadow-orange-500/25 hover:-translate-y-0.5 transition-all"
              >
                Book a Free Consultation
              </button>
              <Link
                href="/contact"
                className="px-8 py-4 rounded-xl bg-white/10 text-white font-bold text-sm border border-white/20 hover:bg-white/20 transition-all backdrop-blur-xs"
              >
                Talk to an Expert
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Modals */}
      <ConsultationModal
        isOpen={isConsultationOpen}
        onClose={() => setIsConsultationOpen(false)}
        selectedService={{ title: 'Business Registration & Setup', category: 'REGISTRATION' }}
      />

      <AskGrowthoraModal
        isOpen={isAskOpen}
        onClose={() => setIsAskOpen(false)}
      />
    </div>
  );
}
