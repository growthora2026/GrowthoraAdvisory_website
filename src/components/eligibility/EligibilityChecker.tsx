'use client';

import React, { useState, useEffect, useMemo } from 'react';
import {
  Check,
  ArrowRight,
  ArrowLeft,
  Building2,
  Sparkles,
  ShieldCheck,
  TrendingUp,
  FileText,
  Share2,
  Printer,
  ExternalLink,
  AlertCircle,
  CheckCircle2,
  RefreshCw,
  Phone,
  Briefcase,
  MapPin,
  IndianRupee,
  Globe,
  Award,
  Zap,
  Lock,
  Unlock,
  Coins,
  Landmark,
  Factory,
  Laptop,
  Tractor,
  Layers,
  HelpCircle,
  Users,
  Compass,
  ArrowUpRight,
  Info,
  Percent,
} from 'lucide-react';
import { ELIGIBILITY_LOOKUPS } from '@/data/eligibilityLookups';
import {
  runEligibility,
  type IntakeProfile,
  type EligibilityAssessment,
  type SchemeMatchResult,
} from '@/lib/eligibilityEngine';
import { SITE } from '@/lib/site';
import { BusinessTools } from '@/components/suchna/BusinessTools';
import { CalculatorModals } from '@/components/suchna/CalculatorModals';

const STEPS = [
  { id: 1, title: 'Business Profile', desc: 'Basic info & legal entity', icon: Building2 },
  { id: 2, title: 'Sector & Location', desc: 'Industry, state & purpose', icon: Compass },
  { id: 3, title: 'Registrations', desc: 'Udyam, GST, DPIIT & licences', icon: ShieldCheck },
  { id: 4, title: 'Financial Scale', desc: 'Turnover & funding goal', icon: IndianRupee },
  { id: 5, title: 'Digital Presence', desc: 'Online links & website', icon: Globe },
  { id: 6, title: 'Review & Match', desc: 'Run intelligence engine', icon: Sparkles },
];

const INITIAL_PROFILE: IntakeProfile = {
  clientName: '',
  businessName: '',
  mobile: '',
  email: '',
  entityType: 'Proprietorship',
  businessStage: 'Existing',
  promoterCategory: 'General',
  sector: 'Manufacturing',
  state: 'Delhi',
  district: '',
  fundingPurpose: 'Subsidy',
  udyam: 'Yes',
  dpiit: 'No',
  gst: 'Yes',
  iec: 'No',
  gem: 'No',
  fssai: 'No',
  businessAge: 2,
  annualTurnover: 2500000,
  projectCost: 5000000,
  website: '',
  social: {
    instagram: '',
    facebook: '',
    linkedin: '',
    youtube: '',
    x: '',
  },
  documents: [],
  consent: true,
};

function formatIndianCurrency(amount: number): string {
  if (amount >= 10000000) {
    const cr = amount / 10000000;
    return `₹${cr % 1 === 0 ? cr : cr.toFixed(2)} Crore`;
  }
  if (amount >= 100000) {
    const lk = amount / 100000;
    return `₹${lk % 1 === 0 ? lk : lk.toFixed(1)} Lakh`;
  }
  return `₹${amount.toLocaleString('en-IN')}`;
}

export default function EligibilityChecker() {
  const [step, setStep] = useState(0);
  const [profile, setProfile] = useState<IntakeProfile>(INITIAL_PROFILE);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [assessment, setAssessment] = useState<EligibilityAssessment | null>(null);
  const [filterCategory, setFilterCategory] = useState<'all' | 'now' | 'action'>('all');
  const [copiedLink, setCopiedLink] = useState(false);
  const [leadSaved, setLeadSaved] = useState(false);
  const [activeToolModal, setActiveToolModal] = useState<string | null>(null);

  // Restore draft or previous assessment from localStorage on mount
  useEffect(() => {
    try {
      const savedResult = localStorage.getItem('growthora_eligibility_result');
      if (savedResult) {
        setAssessment(JSON.parse(savedResult));
      }
      const savedDraft = localStorage.getItem('growthora_eligibility_draft');
      if (savedDraft) {
        setProfile((prev) => ({ ...prev, ...JSON.parse(savedDraft) }));
      }
    } catch {
      // ignore storage parsing error
    }
  }, []);

  // Auto-save draft to localStorage
  const updateProfile = (updates: Partial<IntakeProfile>) => {
    setProfile((prev) => {
      const next = { ...prev, ...updates };
      try {
        localStorage.setItem('growthora_eligibility_draft', JSON.stringify(next));
      } catch {
        // ignore quota errors
      }
      return next;
    });
  };

  const validateCurrentStep = (): boolean => {
    const errs: Record<string, string> = {};

    if (step === 0) {
      if (!profile.clientName || profile.clientName.trim().length < 2) {
        errs.clientName = 'Please enter your full name';
      }
      if (!profile.mobile || !/^[6-9]\d{9}$/.test(profile.mobile.trim())) {
        errs.mobile = 'Enter a valid 10-digit Indian mobile number';
      }
      if (profile.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(profile.email.trim())) {
        errs.email = 'Enter a valid email address';
      }
      if (!profile.entityType) {
        errs.entityType = 'Select your entity type';
      }
      if (!profile.businessStage) {
        errs.businessStage = 'Select your business stage';
      }
    } else if (step === 1) {
      if (!profile.promoterCategory) errs.promoterCategory = 'Select promoter category';
      if (!profile.sector) errs.sector = 'Select primary sector';
      if (!profile.state) errs.state = 'Select state or UT';
      if (!profile.fundingPurpose) errs.fundingPurpose = 'Select funding purpose';
    } else if (step === 3) {
      if (profile.businessAge < 0) errs.businessAge = 'Business age cannot be negative';
      if (profile.annualTurnover < 0) errs.annualTurnover = 'Turnover cannot be negative';
      if (profile.projectCost < 0) errs.projectCost = 'Project cost cannot be negative';
    } else if (step === 5) {
      if (!profile.consent) {
        errs.consent = 'Consent is required to generate your assessment report';
      }
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleNext = () => {
    if (validateCurrentStep()) {
      setStep((prev) => Math.min(prev + 1, STEPS.length - 1));
      window.scrollTo({ top: 320, behavior: 'smooth' });
    }
  };

  const handleBack = () => {
    setStep((prev) => Math.max(prev - 1, 0));
    window.scrollTo({ top: 320, behavior: 'smooth' });
  };

  const handleSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!validateCurrentStep()) return;

    setIsSubmitting(true);
    try {
      // 1. Run eligibility match scoring engine
      const result = runEligibility(profile);
      setAssessment(result);

      try {
        localStorage.setItem('growthora_eligibility_result', JSON.stringify(result));
      } catch {
        // ignore
      }

      // 2. Submit lead directly to Sanity CMS via /api/eligibility
      try {
        const response = await fetch('/api/eligibility', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            profile,
            assessment: result,
            sourceUrl: typeof window !== 'undefined' ? window.location.href : '/check-your-elegibality',
          }),
        });
        if (response.ok) {
          setLeadSaved(true);
        }
      } catch (err) {
        console.warn('Lead capture notice:', err);
      }

      window.scrollTo({ top: 120, behavior: 'smooth' });
    } catch (err: unknown) {
      console.error(err);
      setErrors({ form: err instanceof Error ? err.message : 'Error generating report' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleRetake = () => {
    setAssessment(null);
    setLeadSaved(false);
    try {
      localStorage.removeItem('growthora_eligibility_result');
    } catch {
      // ignore
    }
    setStep(0);
    window.scrollTo({ top: 320, behavior: 'smooth' });
  };

  const handleShare = async () => {
    if (typeof window === 'undefined') return;
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: `Growthora Scheme Eligibility Assessment - ${profile.businessName || profile.clientName}`,
          text: `Check your company's government scheme eligibility score on Growthora.`,
          url,
        });
      } catch {
        // dismissed
      }
    } else {
      await navigator.clipboard.writeText(url);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 3000);
    }
  };

  const filteredMatches = useMemo(() => {
    if (!assessment) return [];
    if (filterCategory === 'all') return assessment.top15;
    if (filterCategory === 'now') {
      return assessment.results.filter((s) => s.status === 'Eligible Now');
    }
    if (filterCategory === 'action') {
      return assessment.results.filter((s) => s.status === 'Eligible After Action');
    }
    return assessment.top15;
  }, [assessment, filterCategory]);

  return (
    <div className="w-full min-h-screen bg-[#FDFBF7] text-[#0F172A] font-sans antialiased selection:bg-[#B8643C] selection:text-white pb-24">
      {/* ══════════════════════════════════════════════════════════════
          HERO BANNER: Premium Dark Mesh with Glowing Copper Accents
      ══════════════════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#1C0917] via-[#2F1326] to-[#12050E] text-white pt-32 pb-24 px-4 sm:px-6 lg:px-8 border-b border-[#B8643C]/30">
        {/* Ambient Glows & Dot Grid */}
        <div className="absolute inset-0 bg-[radial-gradient(#E08A5B_1px,transparent_1px)] [background-size:28px_28px] opacity-15 pointer-events-none" />
        <div className="absolute top-1/4 -right-20 w-96 h-96 bg-[#B8643C]/25 rounded-full blur-[110px] pointer-events-none" />
        <div className="absolute -bottom-10 -left-10 w-96 h-96 bg-[#E08A5B]/15 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-5xl mx-auto relative z-10 text-center">
          {/* Top Feature Pill */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 text-xs font-bold tracking-wider uppercase text-[#F5D0C0] mb-6 shadow-lg shadow-black/20">
            <span className="flex h-2 w-2 rounded-full bg-[#E08A5B] animate-ping" />
            <Sparkles className="w-3.5 h-3.5 text-[#E08A5B]" />
            National MSME &amp; Startup Intelligence Engine 2026
          </div>

          {/* Main Title */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black font-serif tracking-tight text-white mb-6 leading-[1.15]">
            Check Your Company <br className="hidden sm:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FDE8DF] via-[#E08A5B] to-[#F5B592]">
              Government Scheme Eligibility
            </span>
          </h1>

          {/* Subtitle */}
          <p className="max-w-3xl mx-auto text-sm sm:text-lg text-[#E3D1C9] font-normal leading-relaxed mb-10">
            Instant deterministic matching against <strong>100+ active Central &amp; State subsidy, grant, loan, and tender schemes</strong>.
            Discover what your business qualifies for, view missing certificates, and unlock non-refundable government support.
          </p>

          {/* 4 Feature Badges */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-4xl mx-auto text-left">
            {[
              { title: '100+ Schemes Indexed', desc: 'Central & State databases', icon: Landmark },
              { title: 'Deterministic Match', desc: 'Zero manual guesswork', icon: Zap },
              { title: 'Official 2026 Rules', desc: 'PMEGP, CGTMSE, SISFS, ZED', icon: ShieldCheck },
              { title: '2-Minute Instant Report', desc: 'Score & action roadmap', icon: Award },
            ].map((f, i) => (
              <div
                key={i}
                className="p-3.5 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 flex items-center gap-3 hover:bg-white/10 transition"
              >
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#B8643C] to-[#E08A5B] flex items-center justify-center shrink-0 shadow-sm text-white">
                  <f.icon className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <h4 className="text-xs font-bold text-white truncate">{f.title}</h4>
                  <p className="text-[11px] text-[#C4B2AA] truncate">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════
          MAIN CONTENT CONTAINER
      ══════════════════════════════════════════════════════════════ */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-20">
        {!assessment ? (
          /* ──────────────────────────────────────────────────────────
             WIZARD CARD (INPUT STEPS 1-6)
          ────────────────────────────────────────────────────────── */
          <div className="bg-white rounded-3xl shadow-2xl shadow-stone-900/10 border border-[#E9DFD8] overflow-hidden">
            {/* Wizard Header & Stepper Bar */}
            <div className="bg-gradient-to-b from-[#FAF5F0] to-[#F5ECE3] border-b border-[#E9DFD8] p-6 sm:p-8">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#B8643C]/10 text-[#B8643C] text-[11px] font-extrabold uppercase tracking-widest">
                      Step {step + 1} of {STEPS.length}
                    </span>
                    <span className="text-xs font-semibold text-[#8A756D]">
                      {Math.round(((step + 1) / STEPS.length) * 100)}% Completed
                    </span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold font-serif text-[#2B1123] mt-1.5">
                    {STEPS[step].title}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#705851] mt-0.5">{STEPS[step].desc}</p>
                </div>

                {/* Progress Bar Display */}
                <div className="w-full sm:w-44 h-2.5 bg-[#E4D7CF] rounded-full overflow-hidden p-0.5">
                  <div
                    className="h-full bg-gradient-to-r from-[#B8643C] via-[#E08A5B] to-[#F3B08C] rounded-full transition-all duration-500 shadow-sm"
                    style={{ width: `${((step + 1) / STEPS.length) * 100}%` }}
                  />
                </div>
              </div>

              {/* Step Navigation Pills for Desktop */}
              <div className="hidden md:grid grid-cols-6 gap-2 pt-3 border-t border-[#E0D0C4]/70">
                {STEPS.map((s, idx) => {
                  const isDone = step > idx;
                  const isCurrent = step === idx;
                  const StepIcon = s.icon;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => {
                        if (isDone) setStep(idx);
                      }}
                      disabled={!isDone}
                      className={`text-left p-2.5 rounded-2xl text-xs transition-all flex items-center gap-2.5 ${
                        isCurrent
                          ? 'bg-white shadow-md border-2 border-[#B8643C] text-[#2B1123] font-bold ring-2 ring-[#B8643C]/10'
                          : isDone
                          ? 'text-[#475569] hover:bg-white/80 cursor-pointer font-semibold'
                          : 'text-[#94A3B8] opacity-50 cursor-not-allowed'
                      }`}
                    >
                      <span
                        className={`w-6 h-6 rounded-xl flex items-center justify-center text-[11px] shrink-0 font-bold transition ${
                          isDone
                            ? 'bg-[#2B1123] text-white shadow-xs'
                            : isCurrent
                            ? 'bg-gradient-to-br from-[#B8643C] to-[#E08A5B] text-white shadow-xs'
                            : 'bg-[#E2E8F0] text-[#64748B]'
                        }`}
                      >
                        {isDone ? <Check className="w-3.5 h-3.5" /> : <StepIcon className="w-3.5 h-3.5" />}
                      </span>
                      <span className="truncate">{s.title}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Wizard Form Body */}
            <form onSubmit={handleSubmit} className="p-6 sm:p-10">
              {/* ──────────────────────────────────────────────────────
                  STEP 1: Business Profile & Entity Type
              ────────────────────────────────────────────────────── */}
              {step === 0 && (
                <div className="space-y-8 animate-fadeIn">
                  <div>
                    <h3 className="text-base font-bold text-[#2B1123] mb-4 flex items-center gap-2">
                      <Building2 className="w-4 h-4 text-[#B8643C]" />
                      Founder &amp; Contact Details
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-[#705851] mb-2">
                          Your Full Name <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          value={profile.clientName}
                          onChange={(e) => updateProfile({ clientName: e.target.value })}
                          placeholder="e.g. Ramesh Patel"
                          className={`w-full px-4 py-3.5 rounded-2xl border bg-[#FDFBF9] text-[#0F172A] font-medium placeholder-[#A89891] focus:outline-none focus:ring-2 focus:ring-[#B8643C] focus:bg-white transition ${
                            errors.clientName ? 'border-red-500 bg-red-50/20' : 'border-[#E2D5CD]'
                          }`}
                        />
                        {errors.clientName && (
                          <p className="text-xs text-red-500 font-semibold mt-1.5 flex items-center gap-1">
                            <AlertCircle className="w-3 h-3" /> {errors.clientName}
                          </p>
                        )}
                      </div>

                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-[#705851] mb-2">
                          Business / Enterprise Name
                        </label>
                        <input
                          type="text"
                          value={profile.businessName || ''}
                          onChange={(e) => updateProfile({ businessName: e.target.value })}
                          placeholder="e.g. Patel Engineering Works"
                          className="w-full px-4 py-3.5 rounded-2xl border border-[#E2D5CD] bg-[#FDFBF9] text-[#0F172A] font-medium placeholder-[#A89891] focus:outline-none focus:ring-2 focus:ring-[#B8643C] focus:bg-white transition"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-[#705851] mb-2">
                          WhatsApp Mobile Number <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                          <span className="absolute left-4 top-3.5 text-sm font-bold text-[#8A756D]">
                            +91
                          </span>
                          <input
                            type="tel"
                            maxLength={10}
                            value={profile.mobile}
                            onChange={(e) =>
                              updateProfile({ mobile: e.target.value.replace(/\D/g, '') })
                            }
                            placeholder="10-digit mobile number"
                            className={`w-full pl-14 pr-4 py-3.5 rounded-2xl border bg-[#FDFBF9] text-[#0F172A] font-medium placeholder-[#A89891] focus:outline-none focus:ring-2 focus:ring-[#B8643C] focus:bg-white transition ${
                              errors.mobile ? 'border-red-500 bg-red-50/20' : 'border-[#E2D5CD]'
                            }`}
                          />
                        </div>
                        {errors.mobile && (
                          <p className="text-xs text-red-500 font-semibold mt-1.5 flex items-center gap-1">
                            <AlertCircle className="w-3 h-3" /> {errors.mobile}
                          </p>
                        )}
                      </div>

                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-[#705851] mb-2">
                          Email Address (Optional)
                        </label>
                        <input
                          type="email"
                          value={profile.email || ''}
                          onChange={(e) => updateProfile({ email: e.target.value })}
                          placeholder="ramesh@patelworks.in"
                          className={`w-full px-4 py-3.5 rounded-2xl border bg-[#FDFBF9] text-[#0F172A] font-medium placeholder-[#A89891] focus:outline-none focus:ring-2 focus:ring-[#B8643C] focus:bg-white transition ${
                            errors.email ? 'border-red-500 bg-red-50/20' : 'border-[#E2D5CD]'
                          }`}
                        />
                        {errors.email && (
                          <p className="text-xs text-red-500 font-semibold mt-1.5 flex items-center gap-1">
                            <AlertCircle className="w-3 h-3" /> {errors.email}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Entity Type Selection Cards */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#705851] mb-3">
                      Select Legal Entity Type <span className="text-red-500">*</span>
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {ELIGIBILITY_LOOKUPS.entityType.map((type) => {
                        const isSelected = profile.entityType === type;
                        return (
                          <button
                            key={type}
                            type="button"
                            onClick={() => updateProfile({ entityType: type })}
                            className={`p-3.5 rounded-2xl border text-left transition-all flex flex-col justify-between ${
                              isSelected
                                ? 'bg-[#FAF2EC] border-2 border-[#B8643C] shadow-md ring-2 ring-[#B8643C]/10'
                                : 'bg-[#FDFBF9] border-[#E2D5CD] hover:bg-white hover:border-[#B8643C]/40'
                            }`}
                          >
                            <span className="text-xs font-bold text-[#2B1123] mb-1 flex items-center justify-between">
                              {type}
                              {isSelected && <Check className="w-3.5 h-3.5 text-[#B8643C]" />}
                            </span>
                            <span className="text-[11px] text-[#8A756D]">
                              {type === 'Proprietorship'
                                ? 'Single founder'
                                : type === 'Private Limited'
                                ? 'Corporate entity'
                                : type === 'LLP'
                                ? 'Limited liability'
                                : 'Registered unit'}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Business Stage Selection Cards */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#705851] mb-3">
                      Current Business Stage <span className="text-red-500">*</span>
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {[
                        { key: 'Idea', label: 'Idea Stage', sub: 'Pre-incorporation / Planning' },
                        { key: 'New', label: 'New Enterprise', sub: 'Under 2 years operation' },
                        { key: 'Existing', label: 'Existing Unit', sub: '2-5 years steady revenue' },
                        { key: 'Growth', label: 'Growth / Scale', sub: '5+ years capex expansion' },
                      ].map((stg) => {
                        const isSelected = profile.businessStage === stg.key;
                        return (
                          <button
                            key={stg.key}
                            type="button"
                            onClick={() => updateProfile({ businessStage: stg.key })}
                            className={`p-3.5 rounded-2xl border text-left transition-all ${
                              isSelected
                                ? 'bg-[#FAF2EC] border-2 border-[#B8643C] shadow-md ring-2 ring-[#B8643C]/10'
                                : 'bg-[#FDFBF9] border-[#E2D5CD] hover:bg-white hover:border-[#B8643C]/40'
                            }`}
                          >
                            <span className="text-xs font-bold text-[#2B1123] flex items-center justify-between mb-1">
                              {stg.label}
                              {isSelected && <Check className="w-3.5 h-3.5 text-[#B8643C]" />}
                            </span>
                            <span className="text-[11px] text-[#8A756D]">{stg.sub}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* ──────────────────────────────────────────────────────
                  STEP 2: Sector, Location & Funding Purpose
              ────────────────────────────────────────────────────── */}
              {step === 1 && (
                <div className="space-y-8 animate-fadeIn">
                  {/* Primary Sector Cards */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#705851] mb-3">
                      Select Primary Sector <span className="text-red-500">*</span>
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                      {ELIGIBILITY_LOOKUPS.sector.map((sec) => {
                        const isSelected = profile.sector === sec;
                        return (
                          <button
                            key={sec}
                            type="button"
                            onClick={() => updateProfile({ sector: sec })}
                            className={`p-3 rounded-2xl border text-center transition-all flex flex-col items-center justify-center gap-1.5 ${
                              isSelected
                                ? 'bg-[#FAF2EC] border-2 border-[#B8643C] shadow-md text-[#2B1123]'
                                : 'bg-[#FDFBF9] border-[#E2D5CD] hover:bg-white text-[#705851]'
                            }`}
                          >
                            <span className="text-xs font-bold leading-tight">{sec}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Promoter Category */}
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#705851]">
                        Promoter Category <span className="text-red-500">*</span>
                      </label>
                      <span className="text-[11px] font-bold text-[#B8643C] bg-[#FAF2EC] px-2.5 py-0.5 rounded-full">
                        ✨ Unlocks +15% Special Subsidy
                      </span>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {ELIGIBILITY_LOOKUPS.promoterCategory.map((cat) => {
                        const isSelected = profile.promoterCategory === cat;
                        return (
                          <button
                            key={cat}
                            type="button"
                            onClick={() => updateProfile({ promoterCategory: cat })}
                            className={`p-3 rounded-2xl border text-left transition-all ${
                              isSelected
                                ? 'bg-[#FAF2EC] border-2 border-[#B8643C] shadow-md font-bold text-[#2B1123]'
                                : 'bg-[#FDFBF9] border-[#E2D5CD] hover:bg-white text-[#705851]'
                            }`}
                          >
                            <div className="flex items-center justify-between text-xs">
                              <span>{cat}</span>
                              {isSelected && <Check className="w-3.5 h-3.5 text-[#B8643C]" />}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* State & District */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#705851] mb-2">
                        State / Union Territory <span className="text-red-500">*</span>
                      </label>
                      <select
                        value={profile.state}
                        onChange={(e) => updateProfile({ state: e.target.value })}
                        className="w-full px-4 py-3.5 rounded-2xl border border-[#E2D5CD] bg-[#FDFBF9] text-[#0F172A] font-medium focus:outline-none focus:ring-2 focus:ring-[#B8643C] focus:bg-white transition cursor-pointer"
                      >
                        {ELIGIBILITY_LOOKUPS.state.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#705851] mb-2">
                        City / District (Optional)
                      </label>
                      <input
                        type="text"
                        value={profile.district || ''}
                        onChange={(e) => updateProfile({ district: e.target.value })}
                        placeholder="e.g. Pune, Jaipur, Indore"
                        className="w-full px-4 py-3.5 rounded-2xl border border-[#E2D5CD] bg-[#FDFBF9] text-[#0F172A] font-medium placeholder-[#A89891] focus:outline-none focus:ring-2 focus:ring-[#B8643C] focus:bg-white transition"
                      />
                    </div>
                  </div>

                  {/* Primary Funding Purpose */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#705851] mb-3">
                      Primary Funding Need / Purpose <span className="text-red-500">*</span>
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      {[
                        { key: 'Subsidy', label: 'Government Capital Subsidy', sub: 'PMEGP, ZED, state incentives' },
                        { key: 'Loan', label: 'Collateral-Free Loan', sub: 'CGTMSE, Mudra, bank credit' },
                        { key: 'Grant', label: 'Equity-Free Grant', sub: 'SISFS, Startup India, NIDHI' },
                        { key: 'Working Capital', label: 'Working Capital', sub: 'Inventory, CC / OD limits' },
                        { key: 'Capex', label: 'Machinery & Capex', sub: 'Plant expansion, technology upgrade' },
                        { key: 'Procurement', label: 'Govt Tenders (GeM)', sub: 'EMD waiver, purchase quotas' },
                      ].map((item) => {
                        const isSelected = profile.fundingPurpose === item.key;
                        return (
                          <button
                            key={item.key}
                            type="button"
                            onClick={() => updateProfile({ fundingPurpose: item.key })}
                            className={`p-3.5 rounded-2xl border text-left transition-all ${
                              isSelected
                                ? 'bg-[#FAF2EC] border-2 border-[#B8643C] shadow-md ring-2 ring-[#B8643C]/10'
                                : 'bg-[#FDFBF9] border-[#E2D5CD] hover:bg-white'
                            }`}
                          >
                            <span className="text-xs font-bold text-[#2B1123] flex items-center justify-between mb-1">
                              {item.label}
                              {isSelected && <Check className="w-3.5 h-3.5 text-[#B8643C]" />}
                            </span>
                            <span className="text-[11px] text-[#8A756D]">{item.sub}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* ──────────────────────────────────────────────────────
                  STEP 3: Government Registrations Checklist
              ────────────────────────────────────────────────────── */}
              {step === 2 && (
                <div className="space-y-6 animate-fadeIn">
                  <div className="bg-[#FAF4ED] p-4.5 rounded-2xl border border-[#E9DFD8] text-xs text-[#705851] flex items-start gap-3">
                    <ShieldCheck className="w-5 h-5 text-[#B8643C] shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-[#2B1123]">Registrations act as eligibility gates:</strong>{' '}
                      Schemes like PMEGP, CGTMSE, ZED, and PM Vishwakarma verify these certifications.
                      Missing ones will be flagged as quick wins you can complete to unlock more schemes.
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                      {
                        key: 'udyam' as const,
                        name: 'Udyam Registration',
                        sub: 'Ministry of MSME official certificate',
                        tag: 'Unlocks PMEGP, Mudra & Subsidies',
                      },
                      {
                        key: 'gst' as const,
                        name: 'GST Registration',
                        sub: 'Active Goods & Services Tax Number',
                        tag: 'Bank Loan & Billing Requirement',
                      },
                      {
                        key: 'dpiit' as const,
                        name: 'DPIIT Recognition',
                        sub: 'Official Startup India certification',
                        tag: 'Unlocks Tax Exemption & Seed Fund',
                      },
                      {
                        key: 'gem' as const,
                        name: 'GeM Portal Registration',
                        sub: 'Government e-Marketplace vendor',
                        tag: 'Mandatory for Public Tenders',
                      },
                      {
                        key: 'iec' as const,
                        name: 'Import Export Code (IEC)',
                        sub: 'DGFT issued export license',
                        tag: 'Export Subsidies & Rebates',
                      },
                      {
                        key: 'fssai' as const,
                        name: 'FSSAI / Sector Licence',
                        sub: 'Food license or factory compliance',
                        tag: 'Industry Specific Grant Fit',
                      },
                    ].map((reg) => {
                      const isYes = profile[reg.key] === 'Yes';
                      return (
                        <div
                          key={reg.key}
                          className={`p-4.5 rounded-2xl border transition-all flex items-center justify-between gap-4 ${
                            isYes
                              ? 'bg-[#F9FAF4] border-[#84CC16]/60 shadow-sm ring-1 ring-[#84CC16]/20'
                              : 'bg-[#FDFBF9] border-[#E2D5CD]'
                          }`}
                        >
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <h3 className="text-sm font-bold text-[#2B1123] truncate">{reg.name}</h3>
                              {isYes ? (
                                <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                                  <Check className="w-2.5 h-2.5" /> Active
                                </span>
                              ) : (
                                <span className="inline-flex items-center gap-1 text-[10px] font-bold text-amber-700 bg-amber-100 px-2 py-0.5 rounded-full">
                                  Pending
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-[#8A756D] mt-0.5">{reg.sub}</p>
                            <span className="text-[10px] font-semibold text-[#B8643C] block mt-1">
                              • {reg.tag}
                            </span>
                          </div>

                          <div className="inline-flex rounded-xl p-1 bg-[#F1E8DF] border border-[#E0D0C4] shrink-0">
                            <button
                              type="button"
                              onClick={() => updateProfile({ [reg.key]: 'Yes' })}
                              className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all ${
                                isYes
                                  ? 'bg-[#2B1123] text-white shadow-xs'
                                  : 'text-[#705851] hover:text-[#2B1123]'
                              }`}
                            >
                              Yes
                            </button>
                            <button
                              type="button"
                              onClick={() => updateProfile({ [reg.key]: 'No' })}
                              className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all ${
                                !isYes
                                  ? 'bg-white text-[#2B1123] shadow-xs'
                                  : 'text-[#705851] hover:text-[#2B1123]'
                              }`}
                            >
                              No
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* ──────────────────────────────────────────────────────
                  STEP 4: Financial Metrics & Project Scale
              ────────────────────────────────────────────────────── */}
              {step === 3 && (
                <div className="space-y-8 animate-fadeIn">
                  {/* Annual Turnover with Quick Preset Chips */}
                  <div className="p-5 rounded-2xl bg-[#FAF5F0] border border-[#E9DFD8]">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                      <label className="text-xs font-bold uppercase tracking-wider text-[#705851]">
                        Annual Turnover (Last FY) <span className="text-red-500">*</span>
                      </label>
                      <span className="text-lg font-black text-[#2B1123] font-serif">
                        {formatIndianCurrency(profile.annualTurnover)}
                      </span>
                    </div>

                    <div className="relative mb-3">
                      <span className="absolute left-4 top-3.5 text-sm font-bold text-[#8A756D]">
                        ₹
                      </span>
                      <input
                        type="number"
                        min={0}
                        step={100000}
                        value={profile.annualTurnover}
                        onChange={(e) =>
                          updateProfile({ annualTurnover: Math.max(0, Number(e.target.value)) })
                        }
                        className="w-full pl-10 pr-4 py-3.5 rounded-xl border border-[#E2D5CD] bg-white text-[#0F172A] font-bold focus:outline-none focus:ring-2 focus:ring-[#B8643C]"
                      />
                    </div>

                    {/* Quick Preset Buttons */}
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[11px] font-semibold text-[#8A756D]">Quick select:</span>
                      {[1000000, 2500000, 5000000, 10000000, 50000000].map((val) => (
                        <button
                          key={val}
                          type="button"
                          onClick={() => updateProfile({ annualTurnover: val })}
                          className={`px-2.5 py-1 rounded-lg text-xs font-bold transition ${
                            profile.annualTurnover === val
                              ? 'bg-[#B8643C] text-white shadow-xs'
                              : 'bg-white border border-[#E0D0C4] text-[#705851] hover:bg-[#FAF2EC]'
                          }`}
                        >
                          {formatIndianCurrency(val)}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Project Cost / Funding Need with Quick Chips */}
                  <div className="p-5 rounded-2xl bg-[#FAF5F0] border border-[#E9DFD8]">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                      <label className="text-xs font-bold uppercase tracking-wider text-[#705851]">
                        Estimated Project / Funding Requirement <span className="text-red-500">*</span>
                      </label>
                      <span className="text-lg font-black text-[#B8643C] font-serif">
                        {formatIndianCurrency(profile.projectCost)}
                      </span>
                    </div>

                    <div className="relative mb-3">
                      <span className="absolute left-4 top-3.5 text-sm font-bold text-[#8A756D]">
                        ₹
                      </span>
                      <input
                        type="number"
                        min={0}
                        step={100000}
                        value={profile.projectCost}
                        onChange={(e) =>
                          updateProfile({ projectCost: Math.max(0, Number(e.target.value)) })
                        }
                        className="w-full pl-10 pr-4 py-3.5 rounded-xl border border-[#E2D5CD] bg-white text-[#0F172A] font-bold focus:outline-none focus:ring-2 focus:ring-[#B8643C]"
                      />
                    </div>

                    {/* Quick Preset Buttons */}
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[11px] font-semibold text-[#8A756D]">Quick select:</span>
                      {[1000000, 2500000, 5000000, 10000000, 20000000, 50000000].map((val) => (
                        <button
                          key={val}
                          type="button"
                          onClick={() => updateProfile({ projectCost: val })}
                          className={`px-2.5 py-1 rounded-lg text-xs font-bold transition ${
                            profile.projectCost === val
                              ? 'bg-[#B8643C] text-white shadow-xs'
                              : 'bg-white border border-[#E0D0C4] text-[#705851] hover:bg-[#FAF2EC]'
                          }`}
                        >
                          {formatIndianCurrency(val)}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Business Age in Years */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#705851] mb-2">
                      Years of Operational History <span className="text-red-500">*</span>
                    </label>
                    <div className="flex items-center gap-3">
                      {[0, 1, 2, 3, 5, 10].map((years) => (
                        <button
                          key={years}
                          type="button"
                          onClick={() => updateProfile({ businessAge: years })}
                          className={`px-4 py-2.5 rounded-xl border text-xs font-bold transition ${
                            profile.businessAge === years
                              ? 'bg-[#2B1123] text-white shadow-sm'
                              : 'bg-[#FDFBF9] border-[#E2D5CD] text-[#705851] hover:bg-white'
                          }`}
                        >
                          {years === 0 ? 'Brand New (0 Yrs)' : `${years}+ Years`}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* ──────────────────────────────────────────────────────
                  STEP 5: Digital Presence (Optional)
              ────────────────────────────────────────────────────── */}
              {step === 4 && (
                <div className="space-y-6 animate-fadeIn">
                  <div className="p-4 rounded-2xl bg-[#FAF5F0] border border-[#E9DFD8] text-xs text-[#705851] flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <Globe className="w-4 h-4 text-[#B8643C]" />
                      <span>This step is optional. Adding your web links unlocks digital presence scoring.</span>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#705851] mb-2">
                      Company Website
                    </label>
                    <div className="relative">
                      <Globe className="w-4 h-4 absolute left-4 top-3.5 text-[#8A756D]" />
                      <input
                        type="url"
                        value={profile.website || ''}
                        onChange={(e) => updateProfile({ website: e.target.value })}
                        placeholder="https://yourcompany.com"
                        className="w-full pl-11 pr-4 py-3.5 rounded-2xl border border-[#E2D5CD] bg-[#FDFBF9] text-[#0F172A] font-medium placeholder-[#A89891] focus:outline-none focus:ring-2 focus:ring-[#B8643C] focus:bg-white transition"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                      { key: 'linkedin' as const, name: 'LinkedIn Company Page', ph: 'linkedin.com/company/...' },
                      { key: 'instagram' as const, name: 'Instagram Business', ph: 'instagram.com/yourhandle' },
                      { key: 'facebook' as const, name: 'Facebook Page', ph: 'facebook.com/yourpage' },
                      { key: 'youtube' as const, name: 'YouTube Channel', ph: 'youtube.com/@channel' },
                    ].map((soc) => (
                      <div key={soc.key}>
                        <label className="block text-xs font-semibold text-[#2B1123] mb-1.5">
                          {soc.name}
                        </label>
                        <input
                          type="url"
                          value={profile.social?.[soc.key] || ''}
                          onChange={(e) =>
                            updateProfile({
                              social: { ...profile.social, [soc.key]: e.target.value },
                            })
                          }
                          placeholder={soc.ph}
                          className="w-full px-4 py-3 rounded-xl border border-[#E2D5CD] bg-[#FDFBF9] text-xs text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#B8643C] transition"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* ──────────────────────────────────────────────────────
                  STEP 6: Review Summary & Engine Run
              ────────────────────────────────────────────────────── */}
              {step === 5 && (
                <div className="space-y-6 animate-fadeIn">
                  <div className="p-6 rounded-3xl bg-gradient-to-br from-[#FAF5F0] to-[#F5ECE3] border border-[#E9DFD8] space-y-5">
                    <div className="flex items-center justify-between pb-3 border-b border-[#E0D0C4]">
                      <h3 className="text-base font-bold text-[#2B1123] flex items-center gap-2 font-serif">
                        <FileText className="w-4 h-4 text-[#B8643C]" />
                        Executive Profile Summary
                      </h3>
                      <span className="text-xs font-bold text-[#B8643C] bg-white px-3 py-1 rounded-full border border-[#E0D0C4]">
                        Ready to Assess
                      </span>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs">
                      <div>
                        <span className="text-[#8A756D] block">Applicant:</span>
                        <strong className="text-[#2B1123] text-sm">{profile.clientName}</strong>
                      </div>
                      <div>
                        <span className="text-[#8A756D] block">Business:</span>
                        <strong className="text-[#2B1123] text-sm">{profile.businessName || 'Not specified'}</strong>
                      </div>
                      <div>
                        <span className="text-[#8A756D] block">Mobile:</span>
                        <strong className="text-[#2B1123] text-sm">+91 {profile.mobile}</strong>
                      </div>
                      <div>
                        <span className="text-[#8A756D] block">Entity &amp; Stage:</span>
                        <strong className="text-[#2B1123]">{profile.entityType} • {profile.businessStage}</strong>
                      </div>
                      <div>
                        <span className="text-[#8A756D] block">Sector &amp; State:</span>
                        <strong className="text-[#2B1123]">{profile.sector}, {profile.state}</strong>
                      </div>
                      <div>
                        <span className="text-[#8A756D] block">Funding Goal:</span>
                        <strong className="text-[#B8643C] font-extrabold">{formatIndianCurrency(profile.projectCost)} ({profile.fundingPurpose})</strong>
                      </div>
                    </div>

                    {/* Active Registrations Preview */}
                    <div className="border-t border-[#E0D0C4] pt-3 text-xs flex flex-wrap gap-2 text-[#705851]">
                      <span className="font-semibold text-[#2B1123]">Registrations verified:</span>
                      {Object.entries({
                        Udyam: profile.udyam,
                        GST: profile.gst,
                        DPIIT: profile.dpiit,
                        GeM: profile.gem,
                        IEC: profile.iec,
                        FSSAI: profile.fssai,
                      })
                        .filter(([, v]) => v === 'Yes')
                        .map(([k]) => (
                          <span
                            key={k}
                            className="px-2.5 py-0.5 rounded-md bg-[#EBF7D4] text-[#3F6212] font-bold text-[11px] border border-[#D9F99D]"
                          >
                            ✓ {k}
                          </span>
                        ))}
                    </div>
                  </div>

                  <label className="flex items-start gap-3 p-4 rounded-2xl border border-[#E2D5CD] bg-[#FDFBF9] cursor-pointer hover:bg-white transition">
                    <input
                      type="checkbox"
                      checked={profile.consent || false}
                      onChange={(e) => updateProfile({ consent: e.target.checked })}
                      className="mt-1 w-4 h-4 text-[#B8643C] rounded border-gray-300 focus:ring-[#B8643C]"
                    />
                    <span className="text-xs text-[#705851] leading-relaxed">
                      I authorize Growthora to analyze my business parameters against official Government scheme databases and generate an actionable eligibility roadmap.
                    </span>
                  </label>
                  {errors.consent && <p className="text-xs text-red-500 font-bold">{errors.consent}</p>}
                </div>
              )}

              {/* Wizard Navigation Action Buttons */}
              <div className="flex items-center justify-between pt-8 border-t border-[#E9DFD8] mt-8">
                {step > 0 ? (
                  <button
                    type="button"
                    onClick={handleBack}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold text-[#705851] hover:text-[#2B1123] hover:bg-[#F3EBE5] transition cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" /> Back
                  </button>
                ) : (
                  <span />
                )}

                {step < STEPS.length - 1 ? (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex items-center gap-2 px-7 py-3 rounded-2xl text-sm font-bold bg-[#2B1123] text-white hover:bg-[#3E1A33] shadow-lg shadow-black/10 transition cursor-pointer group"
                  >
                    Continue <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleSubmit()}
                    disabled={isSubmitting}
                    className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-2xl text-sm font-extrabold bg-gradient-to-r from-[#B8643C] via-[#C9754C] to-[#B8643C] text-white hover:opacity-95 shadow-xl shadow-[#B8643C]/20 transition disabled:opacity-50 cursor-pointer group"
                  >
                    {isSubmitting ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin" />
                        Running Scheme Match Engine...
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4" />
                        Generate My Assessment Report
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </>
                    )}
                  </button>
                )}
              </div>
            </form>
          </div>
        ) : (
          /* ──────────────────────────────────────────────────────────
             ASSESSMENT REPORT VIEW (GENERATED RESULTS)
          ────────────────────────────────────────────────────────── */
          <div className="space-y-8 animate-fadeIn">
            {/* Header Card */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-[#E9DFD8] flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EBF7D4] text-[#3F6212] text-xs font-bold uppercase tracking-wider border border-[#D9F99D]">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Assessment Completed
                  </div>
                  {leadSaved && (
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-300 text-emerald-800 text-xs font-semibold">
                      <Check className="w-3.5 h-3.5 text-emerald-600" /> Details Saved to Sanity CRM
                    </div>
                  )}
                </div>

                <h2 className="text-2xl sm:text-3xl font-black font-serif text-[#2B1123]">
                  Assessment Report for {profile.businessName || profile.clientName}
                </h2>
                <p className="text-xs sm:text-sm text-[#705851] mt-1">
                  Profile: {profile.entityType} • {profile.sector} • {profile.state} • {formatIndianCurrency(profile.projectCost)} funding requirement
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleShare}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold border border-[#D5C7BD] text-[#2B1123] hover:bg-[#FAF4ED] transition cursor-pointer"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  {copiedLink ? 'Link Copied!' : 'Share'}
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold border border-[#D5C7BD] text-[#2B1123] hover:bg-[#FAF4ED] transition cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" /> Print / PDF
                </button>
                <button
                  type="button"
                  onClick={handleRetake}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold bg-[#2B1123] text-white hover:bg-[#3E1A33] transition cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" /> Retake
                </button>
              </div>
            </div>

            {/* Scorecard Metrics Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {/* Overall Readiness Score Card */}
              <div className="bg-gradient-to-br from-[#1F0A19] via-[#2F1326] to-[#12050E] text-white p-6 rounded-3xl shadow-xl border border-[#B8643C]/30 flex flex-col justify-between">
                <div>
                  <span className="text-xs uppercase tracking-wider text-[#EAD0C4] font-bold">
                    Scheme Readiness Score
                  </span>
                  <div className="mt-3 flex items-baseline gap-2">
                    <span className="text-5xl font-black font-serif text-[#F3B08C]">
                      {assessment.overallReadiness}
                    </span>
                    <span className="text-xl text-[#EAD0C4] font-bold">%</span>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-white/10 text-[11px] text-[#D8C7C0]">
                  Evaluated across sector, turnover, capex fit, and active registrations.
                </div>
              </div>

              {/* Eligible NOW Card */}
              <div className="bg-white p-6 rounded-3xl shadow-md border-2 border-emerald-400/60 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs uppercase tracking-wider text-emerald-800 font-extrabold">
                      Eligible Now
                    </span>
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                  </div>
                  <div className="mt-3 text-4xl font-black text-slate-900 font-serif">
                    {assessment.counts.eligibleNow}
                  </div>
                </div>
                <p className="mt-3 text-xs text-slate-500">
                  Matches your verified registrations &amp; criteria immediately.
                </p>
              </div>

              {/* Eligible After Action Card */}
              <div className="bg-white p-6 rounded-3xl shadow-md border-2 border-amber-400/60 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs uppercase tracking-wider text-amber-800 font-extrabold">
                      Eligible After Action
                    </span>
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                  </div>
                  <div className="mt-3 text-4xl font-black text-slate-900 font-serif">
                    {assessment.counts.afterAction}
                  </div>
                </div>
                <p className="mt-3 text-xs text-slate-500">
                  Unlockable by completing 1 or 2 pending certificates.
                </p>
              </div>

              {/* Potential Extra Unlocks */}
              <div className="bg-gradient-to-br from-[#FAF5F0] to-[#F5ECE3] p-6 rounded-3xl shadow-md border border-[#E0D0C4] flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs uppercase tracking-wider text-[#B8643C] font-extrabold">
                      Extra Potential
                    </span>
                    <Sparkles className="w-4 h-4 text-[#B8643C]" />
                  </div>
                  <div className="mt-3 text-4xl font-black text-[#B8643C] font-serif">
                    +{assessment.potential.additionalSchemes}
                  </div>
                </div>
                <p className="mt-3 text-xs text-[#705851]">
                  Additional grants available once full compliance is completed.
                </p>
              </div>
            </div>

            {/* Quick Wins / Compliance Roadmap */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-[#E9DFD8]">
              <div className="mb-6">
                <span className="text-xs font-bold uppercase tracking-wider text-[#B8643C]">
                  Actionable Intelligence
                </span>
                <h3 className="text-xl sm:text-2xl font-bold font-serif text-[#2B1123] mt-0.5">
                  Quick Wins to Unlock More Subsidies
                </h3>
                <p className="text-xs sm:text-sm text-[#705851]">
                  See which certificate unlocks additional subsidy schemes for your enterprise.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {Object.entries(assessment.readinessFlags).map(([key, flag]) => (
                  <div
                    key={key}
                    className={`p-4.5 rounded-2xl border transition-all ${
                      flag.missing
                        ? 'bg-[#FFFBF5] border-[#FBD38D]'
                        : 'bg-[#F9FAF4] border-[#84CC16]/40'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <strong className="text-sm font-bold text-[#2B1123]">{key}</strong>
                      <span
                        className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                          flag.missing
                            ? 'bg-[#FEEBC8] text-[#C05621]'
                            : 'bg-[#DCFCE7] text-[#166534]'
                        }`}
                      >
                        {flag.missing ? 'Missing' : 'In Place'}
                      </span>
                    </div>

                    <p className="text-xs text-[#705851] mt-2 leading-relaxed">
                      {flag.missing ? (
                        flag.unlocks > 0 ? (
                          <>
                            Acquiring this unlocks{' '}
                            <span className="font-bold text-[#B8643C]">
                              +{flag.unlocks} additional schemes
                            </span>
                            .
                          </>
                        ) : (
                          'Recommended documentation for smooth approval.'
                        )
                      ) : (
                        'Active registration. Qualifies your business for relevant benefits.'
                      )}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Ranked Matched Schemes Section */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-[#E9DFD8]">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6 pb-4 border-b border-[#E9DFD8]">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#B8643C]">
                    Matching Schemes
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold font-serif text-[#2B1123]">
                    Recommended Schemes for Your Company
                  </h3>
                  <p className="text-xs sm:text-sm text-[#705851] mt-0.5">
                    Ranked by eligibility score, funding fit, and subsidy percentage.
                  </p>
                </div>

                {/* Filter Tabs */}
                <div className="flex items-center gap-1.5 p-1 bg-[#FAF5F0] rounded-xl border border-[#E0D0C4] text-xs">
                  <button
                    type="button"
                    onClick={() => setFilterCategory('all')}
                    className={`px-3 py-1.5 rounded-lg font-bold transition cursor-pointer ${
                      filterCategory === 'all'
                        ? 'bg-[#2B1123] text-white shadow-xs'
                        : 'text-[#705851] hover:text-[#2B1123]'
                    }`}
                  >
                    Top Recommended ({assessment.top15.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setFilterCategory('now')}
                    className={`px-3 py-1.5 rounded-lg font-bold transition cursor-pointer ${
                      filterCategory === 'now'
                        ? 'bg-[#2B1123] text-white shadow-xs'
                        : 'text-[#705851] hover:text-[#2B1123]'
                    }`}
                  >
                    Eligible Now ({assessment.counts.eligibleNow})
                  </button>
                  <button
                    type="button"
                    onClick={() => setFilterCategory('action')}
                    className={`px-3 py-1.5 rounded-lg font-bold transition cursor-pointer ${
                      filterCategory === 'action'
                        ? 'bg-[#2B1123] text-white shadow-xs'
                        : 'text-[#705851] hover:text-[#2B1123]'
                    }`}
                  >
                    After Action ({assessment.counts.afterAction})
                  </button>
                </div>
              </div>

              {/* Scheme Cards List */}
              <div className="space-y-4">
                {filteredMatches.map((scheme, idx) => (
                  <SchemeCard key={scheme.schemeId} scheme={scheme} rank={idx + 1} />
                ))}

                {filteredMatches.length === 0 && (
                  <div className="p-8 text-center text-[#705851] bg-[#FAF5F0] rounded-2xl border border-[#E9DFD8]">
                    No schemes in this filter. Check the Top Recommended view.
                  </div>
                )}
              </div>
            </div>

            {/* Direct Expert Consultation Card */}
            <div className="bg-gradient-to-r from-[#1F0A19] via-[#35152B] to-[#1F0A19] text-white p-8 sm:p-10 rounded-3xl shadow-2xl border border-[#B8643C]/40 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="space-y-2 text-center md:text-left">
                <span className="text-xs uppercase font-extrabold tracking-wider text-[#F3B08C]">
                  Official Growthora MSME Advisory
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold font-serif text-white">
                  Want Growthora to file &amp; manage your scheme applications?
                </h3>
                <p className="text-sm text-[#D8C7C0] max-w-xl">
                  Our certified consultants handle DPR preparation, bank coordination, portal filing, and subsidy sanctioning end-to-end.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0 w-full sm:w-auto">
                <a
                  href={`https://wa.me/${SITE.phone.replace(/\D/g, '')}?text=Hi%20Growthora%20Team%2C%20I%20completed%20the%20Eligibility%20Assessment%20for%20my%20business%20(${encodeURIComponent(
                    profile.businessName || profile.clientName
                  )})%20with%20readiness%20score%20${assessment.overallReadiness}%25.%20I%20would%20like%20to%20discuss%20the%20recommended%20schemes.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl font-bold bg-[#25D366] text-white hover:bg-[#20BE5A] shadow-lg transition"
                >
                  <Phone className="w-4 h-4" /> Chat on WhatsApp
                </a>
                <a
                  href="/contact"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl font-bold bg-white text-[#2B1123] hover:bg-[#FAF5F0] shadow-lg transition"
                >
                  Book Free Call <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ══════════════════════════════════════════════════════════════
          MORE BUSINESS TOOLS & CALCULATORS (FROM BUSINESS SUCHNA)
      ══════════════════════════════════════════════════════════════ */}
      <section className="mt-20 pt-12 border-t border-[#E9DFD8] bg-[#FAF6F0]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-8">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white border border-[#E0D0C4] text-xs font-bold uppercase tracking-wider text-[#B8643C] mb-2 shadow-2xs">
            <Sparkles className="w-3.5 h-3.5 text-[#E08A5B]" /> Free MSME Financial Suite
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold font-serif text-[#2B1123]">
            More Business Calculators &amp; Financial Tools
          </h2>
          <p className="text-xs sm:text-sm text-[#705851] max-w-2xl mx-auto mt-1.5">
            Plan your project funding, calculate government subsidies, loan EMIs, GST breakdown, break-even units, and startup valuation with our interactive decision tools.
          </p>
        </div>

        <BusinessTools onOpenTool={(toolName) => setActiveToolModal(toolName)} />

        <CalculatorModals
          activeModal={activeToolModal}
          onClose={() => setActiveToolModal(null)}
        />
      </section>
    </div>
  );
}

function SchemeCard({ scheme, rank }: { scheme: SchemeMatchResult; rank: number }) {
  const isNow = scheme.status === 'Eligible Now';
  const isAction = scheme.status === 'Eligible After Action';

  return (
    <div
      className={`p-6 rounded-3xl border transition-all ${
        isNow
          ? 'bg-white border-emerald-300 hover:border-emerald-500 shadow-sm'
          : isAction
          ? 'bg-white border-amber-300 hover:border-amber-500 shadow-sm'
          : 'bg-[#FAF5F0] border-[#E9DFD8] opacity-80'
      }`}
    >
      <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
        <div className="space-y-2.5 flex-1 min-w-0">
          {/* Badge Chips */}
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="font-extrabold text-[#B8643C] bg-[#FAF2EC] px-2.5 py-0.5 rounded-lg border border-[#E0D0C4]">
              #{String(rank).padStart(2, '0')}
            </span>
            <span className="px-2.5 py-0.5 rounded-lg bg-[#FAF4ED] text-[#705851] font-semibold border border-[#E0D0C4]">
              {scheme.category || 'Scheme'}
            </span>
            <span className="px-2.5 py-0.5 rounded-lg bg-[#FAF4ED] text-[#705851] font-semibold border border-[#E0D0C4]">
              {scheme.level || 'Central'}
            </span>
            <span
              className={`px-2.5 py-0.5 rounded-lg text-xs font-bold ${
                isNow
                  ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                  : isAction
                  ? 'bg-amber-100 text-amber-800 border border-amber-200'
                  : 'bg-gray-100 text-gray-700'
              }`}
            >
              {scheme.status}
            </span>
          </div>

          {/* Scheme Name */}
          <h4 className="text-lg sm:text-xl font-extrabold text-[#2B1123] font-serif">
            {scheme.name}
          </h4>

          {/* Benefits Bullet */}
          {scheme.benefits && scheme.benefits.length > 0 && (
            <div className="text-xs sm:text-sm text-slate-700 leading-relaxed bg-[#FAF6F0] p-3 rounded-xl border border-[#EADBCE]">
              <strong className="text-[#2B1123]">Benefits: </strong>
              {scheme.benefits.join(' • ')}
            </div>
          )}

          {/* Key Documents Chips */}
          {scheme.documentsRequired && scheme.documentsRequired.length > 0 && (
            <div className="pt-1 text-xs text-[#705851] flex flex-wrap items-center gap-1.5">
              <span className="font-bold text-[#2B1123]">Key Documents:</span>
              {scheme.documentsRequired.slice(0, 4).map((doc, i) => (
                <span
                  key={i}
                  className="px-2.5 py-0.5 rounded-md bg-[#F1E8DF] text-[#705851] text-[11px] font-medium"
                >
                  {doc}
                </span>
              ))}
            </div>
          )}

          {/* Action To Unlock */}
          {scheme.actions && scheme.actions.length > 0 && (
            <div className="pt-1 text-xs">
              <span className="font-bold text-[#B8643C]">Action to unlock: </span>
              <span className="text-[#705851]">{scheme.actions.join(', ')}</span>
            </div>
          )}
        </div>

        {/* Score & Apply CTA Box */}
        <div className="flex flex-row lg:flex-col items-center lg:items-end justify-between gap-3 shrink-0 pt-4 lg:pt-0 border-t lg:border-t-0 border-[#E9DFD8]">
          <div className="text-left lg:text-right">
            <span className="text-[10px] uppercase font-bold text-[#8A756D] block">Match Score</span>
            <div className="text-2xl font-black text-[#2B1123] font-serif">
              {scheme.score}
              <span className="text-xs font-normal text-[#8A756D]">/{scheme.maxScore}</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {scheme.officialUrl && (
              <a
                href={scheme.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-bold text-[#B8643C] hover:underline"
              >
                Portal <ExternalLink className="w-3 h-3" />
              </a>
            )}
            <a
              href="/contact"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-[#2B1123] text-white hover:bg-[#3E1A33] transition shadow-xs"
            >
              Apply With Us
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
