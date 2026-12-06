'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Award,
  Users,
  Factory,
  Building2,
  AlertTriangle,
  Sparkles,
  ExternalLink,
  ChevronRight,
  Shield
} from 'lucide-react';

import { ConsultationModal } from '@/components/ConsultationModal';
import { AskGrowthoraModal } from '@/components/AskGrowthoraModal';
import { MANUFACTURING_PAGE_DATA } from '@/data/manufacturingData';

const RegIcon = ({ iconName, size = 22 }: { iconName: string; size?: number }) => {
  const iconMap: Record<string, any> = {
    Award,
    Factory,
    ShieldCheck,
    CheckCircle2,
    Building2,
    Users
  };
  const Component = iconMap[iconName] || Award;
  return <Component size={size} />;
};

export default function ManufacturingPage() {
  const router = useRouter();
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);
  const [isAskOpen, setIsAskOpen] = useState(false);
  const [selectedServiceForModal, setSelectedServiceForModal] = useState<any>(null);

  const {
    hero,
    overview,
    registrations,
    painPoints,
    storytellerBanner,
    departments,
    schemes,
    fundingCta
  } = MANUFACTURING_PAGE_DATA;

  const handleOpenConsultation = (customTitle: string | null = null) => {
    if (customTitle) {
      setSelectedServiceForModal({
        id: 'mfg-consult',
        navLabel: customTitle,
        title: customTitle,
        categoryName: 'Manufacturing Industry'
      });
    } else {
      setSelectedServiceForModal({
        id: 'mfg-gen',
        navLabel: 'Manufacturing Advisory',
        title: 'Manufacturing Industry Advisory & Funding',
        categoryName: 'Manufacturing Industry'
      });
    }
    setIsConsultationOpen(true);
  };

  const handleDepartmentClick = (dept: any) => {
    if (dept.route) {
      router.push(dept.route);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      handleOpenConsultation(`Department: ${dept.name}`);
    }
  };

  const handleSchemeClick = (scheme: any) => {
    if (scheme.externalUrl) {
      window.open(scheme.externalUrl, '_blank', 'noopener,noreferrer');
    } else if (scheme.route) {
      router.push(scheme.route);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      handleOpenConsultation(`Scheme: ${scheme.title}`);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-slate-800">
      {/* 1. MANUFACTURING HERO SECTION */}
      <section className="relative overflow-hidden bg-[#0D1836] text-white pt-28 pb-20 px-6 sm:px-8">
        <div className="absolute inset-0 opacity-15 pointer-events-none bg-[radial-gradient(#FF7200_1px,transparent_1px)] [background-size:24px_24px]" />
        <div className="absolute top-1/4 -right-20 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <nav className="flex items-center gap-2 text-sm text-slate-400">
              <Link href="/" className="hover:text-white transition-colors">Home</Link>
              <span>/</span>
              <Link href="/industries" className="hover:text-white transition-colors">Industries</Link>
              <span>/</span>
              <span className="text-orange-400 font-medium">Manufacturing</span>
            </nav>

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-400 text-xs font-semibold uppercase tracking-wider">
              <Sparkles size={14} className="text-orange-400" />
              <span>{hero.eyebrow}</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight">
              {hero.title}
            </h1>

            <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
              {hero.description}
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <button
                type="button"
                onClick={() => handleOpenConsultation('Check What Manufacturing Qualifies For')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 text-white font-semibold text-sm hover:from-orange-600 hover:to-amber-600 transition-all shadow-lg shadow-orange-500/20"
              >
                <span>Check what manufacturing qualifies for</span>
                <ArrowRight size={18} />
              </button>

              <button
                type="button"
                onClick={() => handleOpenConsultation('Book a Manufacturing Consultation')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white font-medium text-sm transition-all"
              >
                <span>Book a consultation</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/10 bg-slate-900/60 group">
              <img
                src={hero.image}
                alt="Manufacturing Industrial Plant"
                className="w-full h-80 lg:h-96 object-cover transform group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D1836] via-transparent to-transparent opacity-60" />
            </div>
          </div>
        </div>
      </section>

      {/* 2. OVERVIEW & IMPACT STATS SECTION */}
      <section className="py-20 px-6 sm:px-8">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight">
                {overview.heading}
              </h2>
              <div className="space-y-4 text-slate-600 leading-relaxed text-sm sm:text-base">
                {overview.paragraphs.map((p: string, idx: number) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-stone-200/80 shadow-md">
                <img
                  src={overview.visualImage}
                  alt="Manufacturing Production Floor"
                  className="w-full h-72 object-cover"
                />
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {overview.stats.map((stat: any, idx: number) => (
              <div key={idx} className="bg-white p-6 rounded-2xl border border-stone-200/80 shadow-sm text-center">
                <div className="text-3xl sm:text-4xl font-bold text-orange-500 mb-2">{stat.value}</div>
                <div className="text-xs text-slate-500 uppercase font-semibold tracking-wider">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. REGISTRATIONS & PAIN POINTS SPLIT SECTION */}
      <section className="py-20 bg-white border-y border-stone-200/60 px-6 sm:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Registrations */}
          <div className="space-y-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">{registrations.heading}</h2>
            <div className="space-y-4">
              {registrations.items.map((item: any) => (
                <div key={item.id} className="p-5 rounded-2xl bg-[#FAF9F6] border border-stone-200/80 flex items-start gap-4 shadow-sm">
                  <div className="w-10 h-10 rounded-xl bg-orange-100 flex items-center justify-center text-orange-600 shrink-0">
                    <RegIcon iconName={item.icon} size={20} />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-base mb-1">{item.title}</h3>
                    <p className="text-xs text-slate-600 leading-relaxed">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Pain Points */}
          <div className="space-y-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">{painPoints.heading}</h2>
            <div className="space-y-4">
              {painPoints.items.map((item: any) => (
                <div key={item.id} className="p-5 rounded-2xl bg-[#FAF9F6] border border-rose-100 flex items-start gap-4 shadow-sm">
                  <div className="w-10 h-10 rounded-xl bg-rose-100 flex items-center justify-center text-rose-600 shrink-0">
                    <AlertTriangle size={20} />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-base mb-1">{item.title}</h3>
                    <p className="text-xs text-slate-600 leading-relaxed">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. VISUAL STORYTELLER BANNER */}
      <section className="py-20 px-6 sm:px-8">
        <div className="max-w-7xl mx-auto bg-gradient-to-r from-[#0D1836] to-slate-900 rounded-3xl p-8 sm:p-12 text-white grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-6">
            <h2 className="text-3xl sm:text-4xl font-bold text-white leading-tight">
              {storytellerBanner.heading}
            </h2>
            <p className="text-slate-300 text-base leading-relaxed">
              {storytellerBanner.subtext}
            </p>
            <button
              type="button"
              onClick={() => handleOpenConsultation('Manufacturing Expansion Advisory')}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 text-white font-semibold text-sm hover:from-orange-600 hover:to-amber-600 transition-all shadow-lg shadow-orange-500/25"
            >
              <span>Explore Industrial Subsidies</span>
              <ArrowRight size={18} />
            </button>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden border border-white/10 shadow-xl">
              <img
                src={storytellerBanner.image}
                alt="Industrial Advisory Execution"
                className="w-full h-64 object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 5. DEPARTMENTS ENGAGED */}
      <section className="py-20 bg-white border-y border-stone-200/60 px-6 sm:px-8">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-2">{departments.heading}</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {departments.items.map((dept: any) => (
              <div
                key={dept.id}
                onClick={() => handleDepartmentClick(dept)}
                className="p-6 rounded-2xl bg-[#FAF9F6] border border-stone-200/80 flex items-center justify-between gap-4 cursor-pointer hover:border-orange-300 hover:shadow-md transition-all group"
              >
                <div>
                  <h3 className="font-bold text-slate-900 text-base group-hover:text-orange-500 transition-colors mb-1">{dept.name}</h3>
                  <p className="text-xs text-slate-600">{dept.description}</p>
                </div>
                <div className="flex items-center gap-1 text-sm font-semibold text-orange-500 shrink-0">
                  <span>Open</span>
                  <ArrowRight size={16} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. SCHEMES THAT FIT MANUFACTURING */}
      <section id="mfg-schemes-section" className="py-20 px-6 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap justify-between items-end gap-6 mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">{schemes.heading}</h2>
            <a
              href={schemes.allSchemesUrl || "/services/msme-benefits"}
              className="inline-flex items-center gap-2 text-sm font-semibold text-orange-500 hover:text-orange-600"
            >
              <span>All schemes →</span>
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {schemes.items.map((scheme: any) => (
              <div
                key={scheme.id}
                onClick={() => handleSchemeClick(scheme)}
                className="bg-white rounded-2xl border border-stone-200/80 p-6 flex flex-col justify-between shadow-sm hover:shadow-xl hover:border-orange-300 cursor-pointer transition-all"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <h3 className="text-lg font-bold text-slate-900">{scheme.title}</h3>
                    <span className="text-xs font-bold px-2.5 py-1 rounded-md bg-orange-100 text-orange-600 shrink-0">
                      {scheme.type}
                    </span>
                  </div>

                  <p className="text-xs text-slate-500 mb-3">{scheme.authority}</p>
                  <div className="text-base font-bold text-orange-600 mb-6">{scheme.amount}</div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                  <span>{scheme.provider}</span>
                  <span className="inline-flex items-center gap-1 font-semibold text-orange-500">
                    <span>Open</span>
                    <ExternalLink size={13} />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FINAL STRATEGY CONSULTATION CTA BANNER */}
      <section className="py-20 bg-[#0D1836] text-white px-6 sm:px-8 text-center relative overflow-hidden">
        <div className="max-w-3xl mx-auto relative z-10 space-y-6">
          <h2 className="text-3xl sm:text-4xl font-bold text-white leading-tight">
            {fundingCta.heading}
          </h2>
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            {fundingCta.supportingCopy}
          </p>

          <div className="pt-2">
            <button
              type="button"
              onClick={() => handleOpenConsultation('Book Manufacturing Strategy Call')}
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 text-white font-semibold text-base hover:from-orange-600 hover:to-amber-600 transition-all shadow-xl shadow-orange-500/25"
            >
              <span>Book a Manufacturing Strategy Call</span>
              <ArrowRight size={18} />
            </button>
          </div>

          <div className="flex flex-wrap justify-center gap-4 text-xs sm:text-sm text-slate-300 py-2">
            {fundingCta.trustPoints.map((pt: string, i: number) => (
              <div key={i} className="flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-full">
                <CheckCircle2 size={16} className="text-emerald-400" />
                <span>{pt}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {isConsultationOpen && (
        <ConsultationModal
          isOpen={isConsultationOpen}
          onClose={() => setIsConsultationOpen(false)}
          selectedService={selectedServiceForModal}
        />
      )}

      {isAskOpen && (
        <AskGrowthoraModal
          isOpen={isAskOpen}
          onClose={() => setIsAskOpen(false)}
        />
      )}
    </div>
  );
}
