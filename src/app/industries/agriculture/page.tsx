'use client';

import React, { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Award,
  Users,
  Leaf,
  AlertTriangle,
  Sparkles,
  ExternalLink,
  ChevronRight,
  HelpCircle,
  Wheat
} from 'lucide-react';

import { ConsultationModal } from '@/components/ConsultationModal';
import { AskGrowthoraModal } from '@/components/AskGrowthoraModal';
import { AGRICULTURE_PAGE_DATA } from '@/data/agricultureData';
import { INDUSTRIES_DATA } from '@/data/industriesData';

const RegIcon = ({ iconName, size = 22 }: { iconName: string; size?: number }) => {
  const iconMap: Record<string, any> = {
    Award,
    ShieldCheck,
    CheckCircle2,
    Users,
    Leaf
  };
  const Component = iconMap[iconName] || Award;
  return <Component size={size} />;
};

export default function AgriculturePage() {
  const router = useRouter();
  const params = useParams();
  const industrySlug = params?.industrySlug as string;
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);
  const [isAskOpen, setIsAskOpen] = useState(false);
  const [selectedServiceForModal, setSelectedServiceForModal] = useState<any>(null);

  const {
    hero,
    overview,
    registrations,
    painPoints,
    departments,
    schemes,
    fundingCta
  } = AGRICULTURE_PAGE_DATA;

  const currentSlug = industrySlug || 'agriculture';
  const matchedIndustry = INDUSTRIES_DATA.find((ind) => ind.slug === currentSlug) || INDUSTRIES_DATA[0];

  const heroTitle = currentSlug === 'agriculture'
    ? hero.title
    : `${matchedIndustry.name} - Advisory, Funding & Growth`;

  const heroDescription = currentSlug === 'agriculture'
    ? hero.description
    : matchedIndustry.description;

  const heroEyebrow = matchedIndustry ? matchedIndustry.name.toUpperCase() : 'AGRICULTURE';
  const heroImage = matchedIndustry ? matchedIndustry.image : '/industries/agriculture.jpg';

  const handleOpenConsultation = (customTitle: string | null = null) => {
    if (customTitle) {
      setSelectedServiceForModal({
        id: 'agri-consult',
        navLabel: customTitle,
        title: customTitle,
        categoryName: `${matchedIndustry.name} Industry`
      });
    } else {
      setSelectedServiceForModal({
        id: 'agri-gen',
        navLabel: `${matchedIndustry.name} Advisory`,
        title: `${matchedIndustry.name} Industry Advisory & Funding`,
        categoryName: `${matchedIndustry.name} Industry`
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
    if (scheme.route) {
      router.push(scheme.route);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      handleOpenConsultation(`Scheme: ${scheme.title}`);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-slate-800">
      {/* 1. INDUSTRY HERO */}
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
              <span className="text-orange-400 font-medium">{matchedIndustry ? matchedIndustry.name : 'Agriculture'}</span>
            </nav>

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-400 text-xs font-semibold uppercase tracking-wider">
              <Sparkles size={14} className="text-orange-400" />
              <span>{heroEyebrow}</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight">
              {heroTitle}
            </h1>

            <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
              {heroDescription}
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <button
                type="button"
                onClick={() => {
                  const el = document.getElementById('agri-schemes-section');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 text-white font-semibold text-sm hover:from-orange-600 hover:to-amber-600 transition-all shadow-lg shadow-orange-500/20"
              >
                <span>Explore {matchedIndustry ? matchedIndustry.name : 'Agriculture'} Schemes</span>
                <ArrowRight size={18} />
              </button>

              <button
                type="button"
                onClick={() => handleOpenConsultation()}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white font-medium text-sm transition-all"
              >
                <span>Book a Consultation</span>
                <ArrowRight size={16} />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/10 bg-slate-900/60 group">
              <img
                src={heroImage}
                alt={heroTitle}
                className="w-full h-80 lg:h-96 object-cover transform group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D1836] via-transparent to-transparent opacity-60" />
            </div>
          </div>
        </div>
      </section>

      {/* 2. HOW THE WORK RUNS FOR AGRICULTURE (OVERVIEW & STATS) */}
      <section className="py-20 px-6 sm:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-100 text-orange-600 text-xs font-bold uppercase tracking-wider">
              <Sparkles size={14} /> Industry Overview
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight">
              {overview.heading}
            </h2>
            <div className="space-y-4 text-slate-600 leading-relaxed text-sm sm:text-base">
              {overview.paragraphs.map((p: string, idx: number) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-4">
            {matchedIndustry && matchedIndustry.metrics ? (
              <>
                <div className="bg-white p-6 rounded-2xl border border-stone-200/80 shadow-sm">
                  <span className="text-2xl sm:text-3xl font-bold text-orange-500 block">{matchedIndustry.metrics.gdpFull}</span>
                  <span className="text-xs text-slate-500 uppercase font-semibold tracking-wider mt-1 block">GDP / GVA Contribution</span>
                </div>
                <div className="bg-white p-6 rounded-2xl border border-stone-200/80 shadow-sm">
                  <span className="text-2xl sm:text-3xl font-bold text-orange-500 block">{matchedIndustry.metrics.growthFull}</span>
                  <span className="text-xs text-slate-500 uppercase font-semibold tracking-wider mt-1 block">5-Year Avg Growth</span>
                </div>
                <div className="bg-white p-6 rounded-2xl border border-stone-200/80 shadow-sm">
                  <span className="text-2xl sm:text-3xl font-bold text-orange-500 block">{matchedIndustry.metrics.workforceFull}</span>
                  <span className="text-xs text-slate-500 uppercase font-semibold tracking-wider mt-1 block">National Workforce</span>
                </div>
              </>
            ) : (
              overview.stats.map((stat: any, idx: number) => (
                <div key={idx} className="bg-white p-6 rounded-2xl border border-stone-200/80 shadow-sm">
                  <span className="text-2xl sm:text-3xl font-bold text-orange-500 block">{stat.value}</span>
                  <span className="text-xs text-slate-500 uppercase font-semibold tracking-wider mt-1 block">{stat.label}</span>
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      {/* 3. REGISTRATIONS AGRICULTURE BUSINESSES USUALLY NEED */}
      <section className="py-20 bg-white border-y border-stone-200/60 px-6 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-100 text-orange-600 text-xs font-bold uppercase tracking-wider mb-4">
              <Sparkles size={14} /> Regulatory Requirement
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
              {registrations.heading}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {registrations.items.map((item: any) => (
              <div key={item.id} className="p-6 rounded-2xl bg-[#FAF9F6] border border-stone-200/80 shadow-sm hover:border-orange-300 transition-colors">
                <div className="w-12 h-12 rounded-xl bg-orange-100 flex items-center justify-center text-orange-600 mb-4">
                  <RegIcon iconName={item.icon} size={22} />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{item.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. WHERE AGRICULTURE BUSINESSES USUALLY GET STUCK (PAIN POINTS) */}
      <section className="py-20 px-6 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-100 text-rose-600 text-xs font-bold uppercase tracking-wider mb-4">
              <AlertTriangle size={14} /> Common Bottlenecks
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
              {painPoints.heading}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {painPoints.items.map((pain: any) => (
              <div key={pain.id} className="p-6 rounded-2xl bg-white border border-stone-200/80 shadow-sm hover:border-rose-300 transition-colors">
                <h3 className="text-base font-bold text-slate-900 mb-2">{pain.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{pain.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. DEPARTMENTS ENGAGED */}
      <section className="py-20 bg-[#0D1836] text-white px-6 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/20 text-orange-400 text-xs font-bold uppercase tracking-wider mb-4">
              <Sparkles size={14} /> Integrated Solutions
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              {departments.heading}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {departments.items.map((dept: any, index: number) => (
              <div key={dept.id} className="p-6 rounded-2xl bg-white/5 border border-white/10 flex flex-col justify-between hover:bg-white/10 transition-colors">
                <div>
                  <span className="text-xs font-bold text-orange-400 mb-2 block">0{index + 1}</span>
                  <h3 className="text-lg font-bold text-white mb-2">{dept.name}</h3>
                  <p className="text-xs text-slate-300 leading-relaxed mb-6">{dept.description}</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleDepartmentClick(dept)}
                  className="inline-flex items-center gap-2 text-sm text-orange-400 font-semibold hover:text-orange-300 transition-colors"
                >
                  <span>Open Practice</span>
                  <ArrowRight size={15} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. AGRICULTURE SCHEMES */}
      <section id="agri-schemes-section" className="py-20 px-6 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap justify-between items-end gap-6 mb-16">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-100 text-orange-600 text-xs font-bold uppercase tracking-wider mb-4">
                <Sparkles size={14} /> Available Grants & Schemes
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">
                {schemes.heading}
              </h2>
            </div>

            <a
              href={schemes.allSchemesUrl || "/services/msme-benefits"}
              className="inline-flex items-center gap-2 text-sm font-semibold text-orange-500 hover:text-orange-600"
            >
              <span>View all schemes</span>
              <ArrowRight size={16} />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {schemes.items.map((scheme: any) => (
              <div key={scheme.id} className="bg-white rounded-2xl border border-stone-200/80 p-6 flex flex-col justify-between shadow-sm hover:shadow-xl hover:border-orange-300 transition-all">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-bold px-2.5 py-1 rounded-md bg-orange-100 text-orange-600">
                      {scheme.type}
                    </span>
                    <span className="text-xs text-slate-500">{scheme.coverage}</span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 mb-1">{scheme.title}</h3>
                  <p className="text-xs text-slate-500 mb-3">{scheme.authority}</p>
                  <div className="text-base font-bold text-orange-600 mb-6">{scheme.amount}</div>
                </div>

                {scheme.externalUrl ? (
                  <a
                    href={scheme.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-between text-sm font-semibold text-orange-500 hover:text-orange-600 pt-4 border-t border-slate-100"
                  >
                    <span>Open Details</span>
                    <ExternalLink size={15} />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleSchemeClick(scheme)}
                    className="inline-flex items-center justify-between text-sm font-semibold text-orange-500 hover:text-orange-600 pt-4 border-t border-slate-100"
                  >
                    <span>Open Details</span>
                    <ArrowRight size={16} />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FUNDING CTA BANNER */}
      <section className="py-20 bg-[#0D1836] text-white px-6 sm:px-8 text-center relative overflow-hidden">
        <div className="max-w-3xl mx-auto relative z-10 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/20 text-orange-400 text-xs font-bold uppercase tracking-wider">
            <Sparkles size={14} /> Expert Funding Advisory
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white leading-tight">
            {fundingCta.heading}
          </h2>
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            {fundingCta.supportingCopy}
          </p>

          <div className="flex flex-wrap justify-center gap-4 text-xs sm:text-sm text-slate-300 py-2">
            {fundingCta.trustPoints.map((point: string) => (
              <div key={point} className="flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-full">
                <CheckCircle2 size={16} className="text-emerald-400" />
                <span>{point}</span>
              </div>
            ))}
          </div>

          <div className="pt-4">
            <button
              type="button"
              onClick={() => handleOpenConsultation('Senior Agriculture Advisor Call')}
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
        selectedService={selectedServiceForModal}
      />

      <AskGrowthoraModal
        isOpen={isAskOpen}
        onClose={() => setIsAskOpen(false)}
      />
    </div>
  );
}
