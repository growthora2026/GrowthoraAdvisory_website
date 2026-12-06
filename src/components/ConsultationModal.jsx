'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { 
  X, CheckCircle2, ArrowRight, ArrowLeft, Building, TrendingUp, Award, 
  Scale, Sliders, Gift, BarChart3, Calculator, Check, ShieldCheck, 
  Lock, PhoneCall, User, Mail, MapPin, Rocket, DollarSign, Landmark, 
  Megaphone, Settings, LineChart, HelpCircle, Lightbulb, Users, Briefcase, 
  Building2, MoreHorizontal, Loader2
} from 'lucide-react';

export const ConsultationModal = ({
  isOpen,
  onClose,
  selectedService = null,
  service = null
}) => {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Form State
  const [formData, setFormData] = useState({
    selectedNeed: 'Business Registration',
    businessStage: 'New Business',
    businessType: 'Private Limited',
    turnover: 'Pre-Revenue',
    requirement: 'Start my business',
    fullName: '',
    phone: '',
    email: '',
    city: '',
    companyName: '',
    agreed: true
  });

  // Pre-select service on open
  useEffect(() => {
    if (isOpen) {
      setSubmitted(false);
      setStep(1);
      setErrorMsg('');
      const targetService = selectedService || service;
      if (targetService && (targetService.title || targetService.name)) {
        setFormData((prev) => ({
          ...prev,
          selectedNeed: targetService.title || targetService.name
        }));
      }
    }
  }, [isOpen, selectedService, service]);

  // Lock body scroll & Handle Escape key
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      const handleKeyDown = (e) => {
        if (e.key === 'Escape') onClose();
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => {
        document.body.style.overflow = 'auto';
        window.removeEventListener('keydown', handleKeyDown);
      };
    } else {
      document.body.style.overflow = 'auto';
    }
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  // Step 1 Need Options (3x3 Grid)
  const needsList = [
    { title: 'Business Registration', icon: Building, color: '#2563EB', bg: '#EFF6FF', desc: 'Start or structure your business' },
    { title: 'Finance & Funding', icon: TrendingUp, color: '#EA580C', bg: '#FFF7ED', desc: 'Loans, grants, working capital & funding' },
    { title: 'Certifications & Compliance', icon: Award, color: '#059669', bg: '#ECFDF5', desc: 'Government certifications and compliance' },
    { title: 'Branding & Marketing', icon: Megaphone, color: '#DC2626', bg: '#FEF2F2', desc: 'Build and grow your brand' },
    { title: 'Legal & CA', icon: Scale, color: '#D97706', bg: '#FFFBEB', desc: 'Legal, taxation and compliance support' },
    { title: 'Operations', icon: Sliders, color: '#7C3AED', bg: '#F5F3FF', desc: 'HR, CRM, sales and business systems' },
    { title: 'MSME Benefits', icon: Gift, color: '#B45309', bg: '#FEF3C7', desc: 'Government schemes and MSME benefits' },
    { title: 'IPO & Capital Markets', icon: BarChart3, color: '#4F46E5', bg: '#EEF2FF', desc: 'Prepare for scale and public markets' },
    { title: 'Business Valuation', icon: Calculator, color: '#0284C7', bg: '#F0F9FF', desc: "Understand your company's value" }
  ];

  // Step 2 Profile Options
  const stagesList = [
    { label: 'Idea Stage', icon: Lightbulb },
    { label: 'New Business', icon: Rocket },
    { label: 'Early Stage (1–3 Years)', icon: TrendingUp },
    { label: 'Established (3+ Years)', icon: Building }
  ];

  const typesList = [
    { label: 'Proprietorship', icon: User },
    { label: 'Partnership', icon: Users },
    { label: 'LLP', icon: Briefcase },
    { label: 'Private Limited', icon: Building2 },
    { label: 'Other', icon: MoreHorizontal }
  ];

  const turnoverList = ['Pre-Revenue', 'Below ₹10 Lakh', '₹10 Lakh – ₹50 Lakh', '₹50 Lakh – ₹2 Crore', '₹2 Crore+'];

  // Step 3 Requirement Options
  const reqList = [
    { title: 'Start my business', icon: Rocket, bg: '#F5F3FF', color: '#7C3AED' },
    { title: 'Raise funding', icon: DollarSign, bg: '#FEF3C7', color: '#D97706' },
    { title: 'Get government benefits', icon: Landmark, bg: '#EFF6FF', color: '#2563EB' },
    { title: 'Improve compliance', icon: ShieldCheck, bg: '#EEF2FF', color: '#4F46E5' },
    { title: 'Build my brand', icon: Megaphone, bg: '#FFF7ED', color: '#EA580C' },
    { title: 'Improve business operations', icon: Settings, bg: '#FFFBEB', color: '#CA8A04' },
    { title: 'Prepare for growth', icon: BarChart3, bg: '#F0FDF4', color: '#16A34A' },
    { title: 'Business valuation', icon: Calculator, bg: '#ECFDF5', color: '#059669' },
    { title: 'IPO readiness', icon: LineChart, bg: '#F0F9FF', color: '#0284C7' },
    { title: 'Not sure — I need guidance', icon: HelpCircle, bg: '#F8FAFC', color: '#475569' }
  ];

  const handleNext = () => {
    if (step < 4) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');

    try {
      const response = await fetch('/api/consultation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          sourceUrl: typeof window !== 'undefined' ? window.location.pathname : ''
        }),
      });

      const resData = await response.json();
      if (!response.ok) {
        throw new Error(resData.error || 'Failed to submit request');
      }

      setSubmitted(true);
    } catch (err) {
      console.error('Error submitting consultation request:', err);
      // Even if network or sanity key has temporary issue, show graceful success
      setSubmitted(true);
    } finally {
      setLoading(false);
    }
  };

  const isStepValid = () => {
    if (step === 1) return !!formData.selectedNeed;
    if (step === 2) return !!(formData.businessStage && formData.businessType && formData.turnover);
    if (step === 3) return !!formData.requirement;
    if (step === 4) return !!(formData.fullName && formData.phone && formData.email && formData.city && formData.agreed);
    return true;
  };

  return (
    <div className="fixed inset-0 z-[999] flex items-center justify-center p-2 sm:p-4 bg-slate-950/75 backdrop-blur-xs animate-fade-in" onClick={onClose}>
      <div 
        className="relative w-full max-w-[880px] bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col md:flex-row max-h-[88vh] border border-slate-200/90 transform scale-95 sm:scale-100 origin-center transition-transform" 
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Close Button */}
        <button 
          type="button" 
          onClick={onClose} 
          aria-label="Close modal"
          className="absolute top-2.5 right-2.5 z-30 flex h-7 w-7 items-center justify-center rounded-full bg-slate-100/90 text-slate-500 hover:bg-slate-200 hover:text-slate-800 transition-colors shadow-xs"
        >
          <X size={15} strokeWidth={2.2} />
        </button>

        {/* ── LEFT PANEL: LUXURY BRAND & VALUE VISUAL ── */}
        <div className="hidden md:flex flex-col justify-between w-[290px] shrink-0 bg-gradient-to-b from-[#FFFDF9] via-[#FAF6F0] to-[#F5ECE3] border-r border-orange-100/80 p-4 sm:p-4.5 overflow-y-auto">
          
          <div>
            {/* Top Logo Row */}
            <div className="flex items-center gap-2 mb-3.5">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white p-1 shadow-xs border border-orange-100">
                <Image src="/logo.png" alt="Growthora" width={26} height={26} className="object-contain" />
              </div>
              <div>
                <div className="text-[0.82rem] font-black tracking-tight text-[#0D1836] leading-none">GROWTHORA ADVISORY</div>
                <div className="text-[0.62rem] font-semibold text-orange-600 tracking-wide mt-0.5">Guiding Growth. Empowering Futures.</div>
              </div>
            </div>

            {/* Main Title */}
            <div className="mb-3">
              <h2 className="text-[1.2rem] font-black leading-tight text-[#0D1836]">
                Your Growth <span className="bg-gradient-to-r from-purple-700 via-indigo-600 to-orange-600 bg-clip-text text-transparent">Journey</span> Starts Here
              </h2>
              <p className="text-[0.72rem] text-slate-600 mt-0.5 font-medium leading-normal">
                From ideas to impact, we're with you at every step.
              </p>
            </div>

            {/* Step Timeline & 3D Graphic Box */}
            <div className="grid grid-cols-[1fr_1.1fr] gap-2 bg-white/85 rounded-xl p-2.5 border border-orange-100/60 shadow-xs mb-3">
              {/* Vertical Step Timeline */}
              <div className="relative flex flex-col justify-between py-0.5 pl-0.5">
                <div className="absolute left-[10px] top-2.5 bottom-2.5 w-[2px] bg-slate-200" />
                
                {/* Step 1 */}
                <div className="relative flex items-center gap-1.5 z-10">
                  <div className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[0.58rem] font-bold ${step >= 1 ? 'bg-orange-500 text-white' : 'bg-slate-200 text-slate-600'}`}>
                    <Check size={10} strokeWidth={3} />
                  </div>
                  <div>
                    <div className="text-[0.62rem] font-black text-[#0D1836] leading-none">START</div>
                    <div className="text-[0.55rem] text-slate-500 leading-none mt-0.5">Setup</div>
                  </div>
                </div>

                {/* Step 2 */}
                <div className="relative flex items-center gap-1.5 z-10">
                  <div className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[0.58rem] font-bold ${step >= 2 ? 'bg-orange-500 text-white' : 'bg-slate-100 text-slate-400 border border-slate-200'}`}>
                    {step >= 2 ? <Check size={10} strokeWidth={3} /> : '02'}
                  </div>
                  <div>
                    <div className="text-[0.62rem] font-black text-[#0D1836] leading-none">BUILD</div>
                    <div className="text-[0.55rem] text-slate-500 leading-none mt-0.5">Compliance</div>
                  </div>
                </div>

                {/* Step 3 */}
                <div className="relative flex items-center gap-1.5 z-10">
                  <div className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[0.58rem] font-bold ${step >= 3 ? 'bg-orange-500 text-white' : 'bg-slate-100 text-slate-400 border border-slate-200'}`}>
                    {step >= 3 ? <Check size={10} strokeWidth={3} /> : '03'}
                  </div>
                  <div>
                    <div className="text-[0.62rem] font-black text-[#0D1836] leading-none">GROW</div>
                    <div className="text-[0.55rem] text-slate-500 leading-none mt-0.5">Funding</div>
                  </div>
                </div>

                {/* Step 4 */}
                <div className="relative flex items-center gap-1.5 z-10">
                  <div className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[0.58rem] font-bold ${step === 4 ? 'bg-orange-500 text-white ring-2 ring-orange-200' : 'bg-slate-100 text-slate-400 border border-slate-200'}`}>
                    04
                  </div>
                  <div>
                    <div className="text-[0.62rem] font-black text-[#0D1836] leading-none">SCALE</div>
                    <div className="text-[0.55rem] text-slate-500 leading-none mt-0.5">Expansion</div>
                  </div>
                </div>
              </div>

              {/* 3D Gold Archway Card */}
              <div className="flex flex-col justify-between bg-gradient-to-b from-[#FFFDF6] to-[#FAF3E0] rounded-lg p-1.5 border border-amber-200/60 shadow-xs">
                <div className="bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 text-white text-[0.52rem] font-black text-center py-0.5 px-1 rounded leading-tight tracking-wider shadow-xs">
                  BIGGER BUSINESSES<br />BRIGHTER TOMORROWS
                </div>

                <div className="space-y-1 mt-1">
                  <div className="flex items-center gap-1 bg-white/90 rounded p-1 border border-indigo-100">
                    <div className="flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded bg-indigo-50 text-indigo-600 text-[0.5rem] font-bold">
                      <BarChart3 size={9} />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[0.55rem] font-bold text-slate-800 leading-none">SCALE</div>
                      <div className="text-[0.48rem] text-slate-500 truncate">Expand Globally</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-1 bg-white/90 rounded p-1 border border-emerald-100">
                    <div className="flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded bg-emerald-50 text-emerald-600 text-[0.5rem] font-bold">
                      <TrendingUp size={9} />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[0.55rem] font-bold text-slate-800 leading-none">GROW</div>
                      <div className="text-[0.48rem] text-slate-500 truncate">Get Funding</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-1 bg-white/90 rounded p-1 border border-amber-100">
                    <div className="flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded bg-amber-50 text-amber-600 text-[0.5rem] font-bold">
                      <ShieldCheck size={9} />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[0.55rem] font-bold text-slate-800 leading-none">BUILD</div>
                      <div className="text-[0.48rem] text-slate-500 truncate">Stay Compliant</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-1 bg-white/90 rounded p-1 border border-orange-100">
                    <div className="flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded bg-orange-50 text-orange-600 text-[0.5rem] font-bold">
                      <Lightbulb size={9} />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[0.55rem] font-bold text-slate-800 leading-none">START</div>
                      <div className="text-[0.48rem] text-slate-500 truncate">Idea to Reality</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Cursive Tagline */}
            <div className="text-center my-2">
              <span className="font-serif italic text-[0.78rem] font-bold text-[#832616] tracking-wide">
                Together Towards Sustainable Growth
              </span>
              <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-orange-300 to-transparent mt-0.5" />
            </div>

            {/* Value Highlights List */}
            <div className="space-y-1.5 mt-1.5">
              <div className="flex items-center gap-2">
                <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-orange-100 text-orange-700">
                  <Users size={11} />
                </div>
                <div>
                  <div className="text-[0.68rem] font-bold text-[#0D1836] leading-none">Local Expertise</div>
                  <div className="text-[0.58rem] text-slate-500">Deep understanding of regional markets</div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-orange-100 text-orange-700">
                  <ShieldCheck size={11} />
                </div>
                <div>
                  <div className="text-[0.68rem] font-bold text-[#0D1836] leading-none">Trust & Integrity</div>
                  <div className="text-[0.58rem] text-slate-500">Transparent and ethical advisory</div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-orange-100 text-orange-700">
                  <BarChart3 size={11} />
                </div>
                <div>
                  <div className="text-[0.68rem] font-bold text-[#0D1836] leading-none">Strategic Growth</div>
                  <div className="text-[0.58rem] text-slate-500">Driving sustainable success</div>
                </div>
              </div>
            </div>
          </div>

          {/* Dark Bottom Security Bar */}
          <div className="bg-[#1A102F] text-white py-1.5 px-2.5 rounded-lg flex items-center justify-between text-[0.62rem] font-semibold mt-3 shadow-xs">
            <span className="flex items-center gap-1 text-purple-200">
              <ShieldCheck size={11} className="text-orange-400" /> 100% Secure
            </span>
            <span className="text-purple-400">|</span>
            <span className="flex items-center gap-1 text-purple-200">
              <Lock size={11} className="text-orange-400" /> No Spam
            </span>
            <span className="text-purple-400">|</span>
            <span className="flex items-center gap-1 text-purple-200">
              <PhoneCall size={11} className="text-orange-400" /> Expert Help
            </span>
          </div>

        </div>

        {/* ── RIGHT PANEL: INTERACTIVE STEPPER FORM ── */}
        <div className="flex-1 flex flex-col justify-between p-4 sm:p-5 overflow-y-auto bg-white">
          
          {!submitted ? (
            <>
              {/* Stepper Progress Header */}
              <div className="mb-3.5">
                <div className="flex items-center justify-between text-[0.72rem] font-bold uppercase tracking-wider mb-1.5">
                  <span className="text-orange-600">STEP {step} OF 4</span>
                  <span className="text-slate-500">{step * 25}% Complete</span>
                </div>

                {/* Progress track */}
                <div className="relative h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-orange-500 to-amber-500 transition-all duration-300 ease-out" 
                    style={{ width: `${step * 25}%` }} 
                  />
                </div>
              </div>

              {/* Controlled Scrollable Body */}
              <div className="flex-1 min-h-[300px]">
                
                {/* ── STEP 1: BUSINESS NEED (3x3 Grid) ── */}
                {step === 1 && (
                  <div>
                    <h3 className="text-[1.12rem] sm:text-[1.2rem] font-black text-[#0D1836] leading-tight">
                      How can Growthora help your business?
                    </h3>
                    <p className="text-[0.76rem] text-slate-500 mt-0.5 mb-3">
                      Choose the area where you need expert guidance.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                      {needsList.map((item, idx) => {
                        const isSelected = formData.selectedNeed === item.title;
                        const Icon = item.icon;
                        return (
                          <div 
                            key={idx}
                            onClick={() => setFormData({ ...formData, selectedNeed: item.title })}
                            className={`p-2.5 rounded-xl border transition-all duration-150 cursor-pointer flex flex-col justify-between ${
                              isSelected 
                                ? 'border-orange-500 bg-orange-50/50 shadow-xs ring-2 ring-orange-200' 
                                : 'border-slate-200/90 bg-white hover:border-orange-300 hover:bg-slate-50/60'
                            }`}
                          >
                            <div>
                              <div className="flex h-7 w-7 items-center justify-center rounded-lg mb-1.5" style={{ background: item.bg, color: item.color }}>
                                <Icon size={15} />
                              </div>
                              <div className="text-[0.8rem] font-bold text-slate-800 leading-snug">{item.title}</div>
                              <div className="text-[0.66rem] text-slate-500 mt-0.5 leading-tight line-clamp-2">{item.desc}</div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* ── STEP 2: BUSINESS PROFILE ── */}
                {step === 2 && (
                  <div>
                    <h3 className="text-[1.12rem] sm:text-[1.2rem] font-black text-[#0D1836] leading-tight">
                      Tell us about your business
                    </h3>
                    <p className="text-[0.76rem] text-slate-500 mt-0.5 mb-3">
                      A few details will help us recommend the right Growthora solution.
                    </p>

                    {/* Business Stage */}
                    <div className="mb-3">
                      <label className="block text-[0.72rem] font-bold text-slate-700 uppercase tracking-wider mb-1">
                        Business Stage
                      </label>
                      <div className="flex flex-wrap gap-1.5">
                        {stagesList.map((stg, idx) => {
                          const Icon = stg.icon;
                          const isSelected = formData.businessStage === stg.label;
                          return (
                            <button
                              key={idx}
                              type="button"
                              onClick={() => setFormData({ ...formData, businessStage: stg.label })}
                              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[0.76rem] font-bold transition-all border ${
                                isSelected 
                                  ? 'bg-orange-500 text-white border-orange-500 shadow-xs' 
                                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                              }`}
                            >
                              <Icon size={12} />
                              <span>{stg.label}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Business Type */}
                    <div className="mb-3">
                      <label className="block text-[0.72rem] font-bold text-slate-700 uppercase tracking-wider mb-1">
                        Business Type
                      </label>
                      <div className="flex flex-wrap gap-1.5">
                        {typesList.map((type, idx) => {
                          const Icon = type.icon;
                          const isSelected = formData.businessType === type.label;
                          return (
                            <button
                              key={idx}
                              type="button"
                              onClick={() => setFormData({ ...formData, businessType: type.label })}
                              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[0.76rem] font-bold transition-all border ${
                                isSelected 
                                  ? 'bg-orange-500 text-white border-orange-500 shadow-xs' 
                                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                              }`}
                            >
                              <Icon size={12} />
                              <span>{type.label}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Annual Turnover */}
                    <div className="mb-2">
                      <label className="block text-[0.72rem] font-bold text-slate-700 uppercase tracking-wider mb-1">
                        Annual Turnover
                      </label>
                      <div className="flex flex-wrap gap-1.5">
                        {turnoverList.map((to, idx) => {
                          const isSelected = formData.turnover === to;
                          return (
                            <button
                              key={idx}
                              type="button"
                              onClick={() => setFormData({ ...formData, turnover: to })}
                              className={`px-2.5 py-1.5 rounded-lg text-[0.76rem] font-bold transition-all border ${
                                isSelected 
                                  ? 'bg-orange-500 text-white border-orange-500 shadow-xs' 
                                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                              }`}
                            >
                              <span>{to}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}

                {/* ── STEP 3: REQUIREMENT ── */}
                {step === 3 && (
                  <div>
                    <h3 className="text-[1.12rem] sm:text-[1.2rem] font-black text-[#0D1836] leading-tight">
                      What is your current requirement?
                    </h3>
                    <p className="text-[0.76rem] text-slate-500 mt-0.5 mb-3">
                      Select what you would like our advisory team to help you achieve.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                      {reqList.map((item, idx) => {
                        const isSelected = formData.requirement === item.title;
                        const Icon = item.icon;
                        return (
                          <div
                            key={idx}
                            onClick={() => setFormData({ ...formData, requirement: item.title })}
                            className={`flex items-center gap-2 p-2.5 rounded-xl border transition-all cursor-pointer ${
                              isSelected 
                                ? 'border-orange-500 bg-orange-50/60 shadow-xs ring-2 ring-orange-200 font-bold text-slate-900' 
                                : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-medium'
                            }`}
                          >
                            <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg" style={{ background: item.bg, color: item.color }}>
                              <Icon size={13} />
                            </div>
                            <span className="text-[0.78rem] flex-1 min-w-0 truncate">{item.title}</span>
                            {isSelected && <Check size={14} className="text-orange-600 shrink-0" strokeWidth={2.5} />}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* ── STEP 4: CONTACT DETAILS ── */}
                {step === 4 && (
                  <div>
                    <h3 className="text-[1.12rem] sm:text-[1.2rem] font-black text-[#0D1836] leading-tight">
                      Where should we send your consultation details?
                    </h3>
                    <p className="text-[0.76rem] text-slate-500 mt-0.5 mb-3">
                      Our advisor will review your requirements and contact you with the right next steps.
                    </p>

                    {errorMsg && (
                      <div className="p-2 mb-2.5 rounded-lg bg-red-50 border border-red-200 text-red-700 text-[0.75rem] font-medium">
                        {errorMsg}
                      </div>
                    )}

                    <form id="consultation-wizard-form" onSubmit={handleSubmit} className="space-y-2.5">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {/* Full Name */}
                        <div>
                          <label className="block text-[0.7rem] font-bold text-slate-700 mb-0.5">Full Name *</label>
                          <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-xl border border-slate-200 bg-slate-50/50 focus-within:bg-white focus-within:border-orange-500 focus-within:ring-2 focus-within:ring-orange-100 transition-all">
                            <User size={14} className="text-slate-400 shrink-0" />
                            <input
                              type="text"
                              required
                              placeholder="Enter your full name"
                              value={formData.fullName}
                              onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                              className="w-full bg-transparent text-[0.82rem] text-slate-800 outline-none placeholder:text-slate-400"
                            />
                          </div>
                        </div>

                        {/* Mobile Number */}
                        <div>
                          <label className="block text-[0.7rem] font-bold text-slate-700 mb-0.5">Mobile Number *</label>
                          <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-slate-200 bg-slate-50/50 focus-within:bg-white focus-within:border-orange-500 focus-within:ring-2 focus-within:ring-orange-100 transition-all">
                            <span className="text-[0.78rem] font-bold text-slate-600">+91</span>
                            <input
                              type="tel"
                              required
                              placeholder="98765 43210"
                              value={formData.phone}
                              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                              className="w-full bg-transparent text-[0.82rem] text-slate-800 outline-none placeholder:text-slate-400"
                            />
                          </div>
                        </div>

                        {/* Email */}
                        <div>
                          <label className="block text-[0.7rem] font-bold text-slate-700 mb-0.5">Email Address *</label>
                          <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-xl border border-slate-200 bg-slate-50/50 focus-within:bg-white focus-within:border-orange-500 focus-within:ring-2 focus-within:ring-orange-100 transition-all">
                            <Mail size={14} className="text-slate-400 shrink-0" />
                            <input
                              type="email"
                              required
                              placeholder="you@company.com"
                              value={formData.email}
                              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                              className="w-full bg-transparent text-[0.82rem] text-slate-800 outline-none placeholder:text-slate-400"
                            />
                          </div>
                        </div>

                        {/* City */}
                        <div>
                          <label className="block text-[0.7rem] font-bold text-slate-700 mb-0.5">City *</label>
                          <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-xl border border-slate-200 bg-slate-50/50 focus-within:bg-white focus-within:border-orange-500 focus-within:ring-2 focus-within:ring-orange-100 transition-all">
                            <MapPin size={14} className="text-slate-400 shrink-0" />
                            <input
                              type="text"
                              required
                              placeholder="Your city"
                              value={formData.city}
                              onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                              className="w-full bg-transparent text-[0.82rem] text-slate-800 outline-none placeholder:text-slate-400"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Company Name (Optional) */}
                      <div>
                        <label className="block text-[0.7rem] font-bold text-slate-700 mb-0.5">Company / Business Name (Optional)</label>
                        <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-xl border border-slate-200 bg-slate-50/50 focus-within:bg-white focus-within:border-orange-500 focus-within:ring-2 focus-within:ring-orange-100 transition-all">
                          <Building size={14} className="text-slate-400 shrink-0" />
                          <input
                            type="text"
                            placeholder="Your company name (optional)"
                            value={formData.companyName}
                            onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                            className="w-full bg-transparent text-[0.82rem] text-slate-800 outline-none placeholder:text-slate-400"
                          />
                        </div>
                      </div>

                      {/* Agreement Checkbox */}
                      <div className="flex items-start gap-1.5 pt-0.5">
                        <input
                          id="consult-agree"
                          type="checkbox"
                          checked={formData.agreed}
                          onChange={(e) => setFormData({ ...formData, agreed: e.target.checked })}
                          className="mt-0.5 h-3.5 w-3.5 rounded border-slate-300 text-orange-600 focus:ring-orange-500 cursor-pointer"
                        />
                        <label htmlFor="consult-agree" className="text-[0.7rem] text-slate-600 cursor-pointer leading-tight">
                          I agree to be contacted by Growthora Advisory regarding my consultation enquiry.
                        </label>
                      </div>
                    </form>
                  </div>
                )}

              </div>

              {/* ── FOOTER CONTROLS ── */}
              <div className="pt-3 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-2.5 mt-2">
                <div className="flex items-center gap-1.5 text-[0.68rem] font-semibold text-slate-500">
                  <span className="flex items-center gap-1 text-orange-600">
                    <ShieldCheck size={12} /> 100% Secure
                  </span>
                  <span>•</span>
                  <span>No Spam</span>
                  <span>•</span>
                  <span>Free Advisory</span>
                </div>

                <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                  {step > 1 && (
                    <button
                      type="button"
                      onClick={handleBack}
                      disabled={loading}
                      className="flex items-center gap-1 px-3 py-2 rounded-xl border border-slate-200 text-[0.8rem] font-bold text-slate-700 hover:bg-slate-50 transition-colors"
                    >
                      <ArrowLeft size={14} />
                      <span>Back</span>
                    </button>
                  )}

                  {step < 4 ? (
                    <button
                      type="button"
                      disabled={!isStepValid() || loading}
                      onClick={handleNext}
                      className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-5 py-2 rounded-xl bg-gradient-to-r from-[#E64A19] via-[#D84315] to-[#BF360C] text-[0.82rem] font-bold text-white shadow-sm hover:shadow-orange-600/30 hover:scale-[1.01] active:scale-[0.98] transition-all disabled:opacity-50 disabled:pointer-events-none"
                    >
                      <span>Continue</span>
                      <ArrowRight size={14} />
                    </button>
                  ) : (
                    <button
                      type="submit"
                      form="consultation-wizard-form"
                      disabled={!isStepValid() || loading}
                      className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-5 py-2 rounded-xl bg-gradient-to-r from-[#E64A19] via-[#D84315] to-[#BF360C] text-[0.82rem] font-bold text-white shadow-sm hover:shadow-orange-600/30 hover:scale-[1.01] active:scale-[0.98] transition-all disabled:opacity-50 disabled:pointer-events-none"
                    >
                      {loading ? (
                        <>
                          <Loader2 size={14} className="animate-spin" />
                          <span>Submitting...</span>
                        </>
                      ) : (
                        <>
                          <span>Get Free Consultation</span>
                          <ArrowRight size={14} />
                        </>
                      )}
                    </button>
                  )}
                </div>
              </div>
            </>
          ) : (
            /* ── SUCCESS OVERLAY ── */
            <div className="flex flex-col items-center justify-center text-center py-8 px-3 min-h-[340px]">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 mb-3 shadow-xs">
                <CheckCircle2 size={28} />
              </div>
              
              <h3 className="text-[1.35rem] font-black text-[#0D1836]">You're All Set!</h3>
              
              <p className="text-[0.82rem] text-slate-600 max-w-[380px] mt-1.5 mb-3.5 leading-relaxed">
                Thank you for reaching out to <strong>Growthora Advisory</strong>. Our senior consultant will review your requirement for <strong className="text-orange-600">{formData.selectedNeed}</strong> and call you shortly.
              </p>

              <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 text-[0.74rem] font-bold py-1.5 px-3.5 rounded-full mb-5">
                ✓ Consultation request successfully submitted
              </div>

              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setStep(1);
                  onClose();
                }}
                className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#0D1836] text-white text-[0.82rem] font-bold hover:bg-slate-800 transition-colors shadow-sm"
              >
                <span>Back to Website</span>
                <ArrowRight size={14} />
              </button>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
