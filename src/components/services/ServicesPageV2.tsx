'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import './services.css';
import '@/styles/service2.css';
import { CountUp } from '@/components/CountUp';
import ServicesHeroSection from './ServicesHeroSection';
import { ImpactStatistics } from './ImpactStatistics';
import { ServiceJourneyFinder } from './ServiceJourneyFinder';
import { AdvisorySpectrumSection } from './AdvisorySpectrum';
import { ServiceFAQ } from './ServiceFAQ';
import {
  Sparkles,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  ChevronRight,
  ShieldCheck,
  Zap,
  Users,
  Award,
  TrendingUp,
  Compass,
  Layers,
  CircleCheck,
  CircleHelp,
  PhoneCall,
  Clock,
  Target,
  type LucideIcon,
} from 'lucide-react';

/* ── Practice Definition ──────────────────────────────────────────────────────── */
interface PracticeArea {
  id: string;
  number: string;
  title: string;
  shortTag: string;
  image: string;
  badge: string;
  executionTag: string;
  phaseText: string;
  timeline: string;
  steps: { num: string; label: string }[];
  included: string[];
  idealFor: string[];
  whatYouGet: string[];
  slug: string;
}

const PRACTICE_AREAS: PracticeArea[] = [
  {
    id: 'registration',
    number: '01',
    title: 'Registration',
    shortTag: 'SPICe+ MCA Flow',
    image: '/registration2.png',
    badge: 'FOUNDATION → COMPLIANCE → READY TO GROW',
    executionTag: '8 STEPS AUTOMATIC EXECUTION FLOW',
    phaseText: 'Limited Liability Partnership (LLP) — Growthora Advisory Team Executing',
    timeline: 'Simple registrations can move quickly; dependency-heavy filings are sequenced based on readiness and legal structure.',
    steps: [
      { num: '01', label: 'Limited Liability Partnership (LLP)' },
      { num: '02', label: 'Proprietorship Registration' },
      { num: '03', label: 'Private Limited Company' },
      { num: '04', label: 'Partnership Firm Registration' },
      { num: '05', label: 'Trademark Registration' },
      { num: '06', label: 'GST Registration' },
      { num: '07', label: 'MSME / Udyam Registration' },
      { num: '08', label: 'GeM Registration' },
    ],
    included: [
      'Company Registration',
      'GST Registration',
      'MSME / Udyam Registration',
      'GeM Registration',
    ],
    idealFor: [
      'Founders who need company setup, GST, or Udyam done correctly the first time',
      'Businesses preparing for lender review, vendor onboarding, or government tenders',
      'Teams that want filings sequenced without fragmented follow-up across agencies',
    ],
    whatYouGet: [
      'Correct registration sequence based on what the business needs next',
      'Fewer delays caused by missing or inconsistent documentation',
      'A cleaner compliance base for funding, vendor work, and growth operations',
    ],
    slug: 'registration',
  },
  {
    id: 'finance',
    number: '02',
    title: 'Finance & Funding',
    shortTag: 'CMA & Capital Advisory',
    image: '/funding3.png',
    badge: 'CAPITAL APPRAISAL → CMA MODELING → DISBURSEMENT',
    executionTag: '6 STEPS LENDER-READY CREDIT PIPELINE',
    phaseText: 'CMA Data Preparation & TEV Viability — Multi-Bank Submission',
    timeline: 'Typical lender-readiness work starts immediately; sanction timelines depend on scheme and bank review.',
    steps: [
      { num: '01', label: 'Financial Audit & KYC' },
      { num: '02', label: 'CMA Data & DSCR Analysis' },
      { num: '03', label: 'Detailed Project Report (DPR)' },
      { num: '04', label: 'Bank Credit Review' },
      { num: '05', label: 'In-Principle Sanction' },
      { num: '06', label: 'Disbursement & ROC Charge' },
    ],
    included: [
      'Grant Funding (SISFS, BIRAC)',
      'Debt Funding (CGTMSE)',
      'Equity Funding & Pre-IPO',
      'MSME Loans & Term Loans',
    ],
    idealFor: [
      'Founders preparing for collateral-free loans or structured debt financing',
      'Businesses that need project reports and bank-ready documentation',
      'Operators comparing grants, equity, and lender-led funding paths',
    ],
    whatYouGet: [
      'A realistic capital route matched to the business stage',
      'Lender-ready file with numbers, structure, and documentation aligned',
      'Execution support through submission, follow-up, and clarification',
    ],
    slug: 'finance-funding',
  },
  {
    id: 'certifications',
    number: '03',
    title: 'Certifications',
    shortTag: 'DPIIT, ZED & Quality',
    image: '/certification2.png',
    badge: 'ACCREDITATION → AUDIT CLEARANCE → STAMP OF QUALITY',
    executionTag: '5 STEPS GOVERNMENT RECOGNITION FLOW',
    phaseText: 'DPIIT Startup India Recognition & 80-IAC Tax Holiday Filing',
    timeline: 'Certification timelines vary by scheme; most applications are submitted within two to four weeks of onboarding.',
    steps: [
      { num: '01', label: 'Suitability Assessment' },
      { num: '02', label: 'Innovation Pitch Dossier' },
      { num: '03', label: 'DPIIT / Quality Portal Filing' },
      { num: '04', label: 'Third-Party / Govt Audit' },
      { num: '05', label: 'Certificate Issuance' },
    ],
    included: [
      'Startup India (DPIIT)',
      'ISO 9001 / 27001 Certification',
      'FSSAI State & Central License',
      'MSME ZED Certification & DUNS',
    ],
    idealFor: [
      'Businesses that need ISO, FSSAI, or ZED certification to qualify for tenders or schemes',
      'Manufacturers preparing for quality audits and standard compliance',
      'Startups seeking Startup India recognition and government scheme access',
    ],
    whatYouGet: [
      'Certification obtained with correct documentation and zero back-and-forth',
      'Scheme eligibility unlocked through recognised quality credentials',
      'Audit-ready records for renewals and ongoing compliance',
    ],
    slug: 'certifications',
  },
  {
    id: 'branding',
    number: '04',
    title: 'Branding',
    shortTag: 'Brand, Web & SEO',
    image: '/branding.png',
    badge: 'IDENTITY → DIGITAL SYSTEM → MARKET CONVERSION',
    executionTag: '4 SPRINTS TO HIGH-CONVERTING BRAND',
    phaseText: 'Enterprise Visual Identity & Performance Web Architecture',
    timeline: 'Brand strategy and first-round visual systems are usually scoped in short, focused sprints.',
    steps: [
      { num: '01', label: 'Brand Strategy & Positioning' },
      { num: '02', label: 'Logo & Design System' },
      { num: '03', label: 'High-Conversion Website' },
      { num: '04', label: 'SEO & Growth Distribution' },
    ],
    included: [
      'Logo & Brand Identity',
      'Next.js Website Development',
      'Search Engine Optimization (SEO)',
      'Social & Performance Ads',
    ],
    idealFor: [
      'Businesses that need to look credible to lenders, partners, and customers',
      'Teams with inconsistent brand material across decks, proposals, and the web',
      'Operators preparing for market entry, outreach, or product launch',
    ],
    whatYouGet: [
      'A brand system that looks stable and investment-ready',
      'Consistent presence across digital channels and marketing material',
      'Clear visibility that builds inbound interest without relying on referrals',
    ],
    slug: 'branding',
  },
  {
    id: 'legal-ca',
    number: '05',
    title: 'Legal & CA',
    shortTag: 'Statutory Governance',
    image: '/legal.png',
    badge: 'GOVERNANCE → ROC FILINGS → AUDIT INTEGRITY',
    executionTag: '6 STEPS CONTINUOUS STATUTORY COMPLIANCE',
    phaseText: 'Practicing CA/CS Governance & Commercial Contract Suite',
    timeline: 'Timing depends on scope, but the work is typically scoped around filing cycles, audit windows, or active transactions.',
    steps: [
      { num: '01', label: 'ROC Annual Filings' },
      { num: '02', label: 'Statutory & Tax Audit' },
      { num: '03', label: 'Commercial Contract Drafting' },
      { num: '04', label: 'IP & Trademark Registry' },
      { num: '05', label: 'DIR-3 KYC & Board Resolutions' },
      { num: '06', label: 'Due Diligence Data Room' },
    ],
    included: [
      'Post Registration Compliance',
      'Legal & Statutory Compliance',
      'Commercial Agreement Drafting',
      'Patent & Intellectual Property',
    ],
    idealFor: [
      'Businesses that need commercial paperwork and statutory work done cleanly',
      'Founders preparing contracts, audits, or IP-related filings',
      'Teams that want legal and CA support connected to their business roadmap',
    ],
    whatYouGet: [
      'Cleaner legal and audit posture with fewer ad hoc fixes later',
      'Commercial paperwork that supports growth instead of delaying it',
      'Better continuity between strategic planning and statutory execution',
    ],
    slug: 'legal-ca',
  },
  {
    id: 'operations',
    number: '06',
    title: 'Operations',
    shortTag: 'HR, CRM & Systems',
    image: '/operationpng.png',
    badge: 'AUDIT → AUTOMATED WORKFLOWS → TEAM SCALING',
    executionTag: '4 PHASES OPERATIONAL EXCELLENCE',
    phaseText: 'CRM Pipeline Automation & Departmental SOP Playbooks',
    timeline: 'The first phase focuses on audit and system prioritisation before building or migrating tools.',
    steps: [
      { num: '01', label: 'Process Bottleneck Audit' },
      { num: '02', label: 'CRM & Pipeline Architecture' },
      { num: '03', label: 'HRMS & Standard SOPs' },
      { num: '04', label: 'Team Training & KPI Go-Live' },
    ],
    included: [
      'HR Support & Payroll Systems',
      'CRM Solutions & Lead Automations',
      'Standard Operating Procedures (SOPs)',
      'Sales Enablement Playbooks',
    ],
    idealFor: [
      'Funded or stable businesses ready to build out operational infrastructure',
      'Founders who need HR, CRM, and sales tied to a clear growth plan',
      'Teams that need better handoff between onboarding, sales, and customer management',
    ],
    whatYouGet: [
      'Operational systems set up for current scale and the next stage',
      'Sales and CRM infrastructure that keeps leads from falling through',
      'HR and compliance practices that protect the business as headcount grows',
    ],
    slug: 'operations',
  },
  {
    id: 'msme-benefits',
    number: '07',
    title: 'MSME Benefits',
    shortTag: 'Subsidies & Incentives',
    image: '/msme.png',
    badge: 'ENTITLEMENT MAPPING → DIC SANCTION → DISBURSEMENT',
    executionTag: '5 STEPS 15%-35% CAPITAL SUBSIDY FLOW',
    phaseText: 'Central & State Government Subsidies (PMFME, PMEGP, RIPS)',
    timeline: 'Eligibility assessment completed within the first week; application timelines depend on scheme and state authority review cycles.',
    steps: [
      { num: '01', label: '150+ Scheme Entitlement Scan' },
      { num: '02', label: 'Capital Outlay & DPR Filing' },
      { num: '03', label: 'DIC Departmental Scrutiny' },
      { num: '04', label: 'Physical Plant Inspection' },
      { num: '05', label: 'Subsidy Credit to Bank Account' },
    ],
    included: [
      'PMFME Food Processing (35% Subsidy)',
      'Electricity Duty Exemption',
      'PMEGP Subsidy (up to ₹50L)',
      'RIPS / State Investment Subsidies',
    ],
    idealFor: [
      'MSMEs unaware of state and central schemes they are already eligible for',
      'Manufacturing and service businesses seeking interest subvention or capital subsidies',
      'Entrepreneurs in food processing, dairy, and agri-infrastructure looking for PMFME, NAIFF, or AHIDF support',
    ],
    whatYouGet: [
      'Full eligibility map across central and state MSME schemes',
      'Subsidy, interest subvention, and capital grant applications filed correctly',
      'End-to-end execution from documentation to disbursement follow-up',
    ],
    slug: 'msme-benefits',
  },
  {
    id: 'ipo',
    number: '08',
    title: 'IPO',
    shortTag: 'SME & Mainboard IPO',
    image: '/ipo.png',
    badge: 'PLANNING → DRHP → PUBLIC OFFERING → LISTING',
    executionTag: '5 P’s END-TO-END IPO ADVISORY',
    phaseText: 'Restated IndAS Financials, Peer Review Audit & DRHP Filing',
    timeline: 'IPO readiness typically takes 6-18 months depending on current financials, structure, and the exchange being targeted.',
    steps: [
      { num: '01', label: 'Pre-IPO Feasibility Assessment' },
      { num: '02', label: 'Peer Review Audit & Restated Accounts' },
      { num: '03', label: 'Merchant Banker Coordination' },
      { num: '04', label: 'DRHP Drafting & SEBI Clearance' },
      { num: '05', label: 'IPO Listing & Post Closure' },
    ],
    included: [
      'Pre & Post IPO Assistance (5 P’s)',
      'Peer Review Audit & IndAS Restatement',
      'Financial Due Diligence & Valuation',
      'DRHP Preparation & Merchant Banker Liaison',
    ],
    idealFor: [
      'Growth-stage businesses evaluating SME or mainboard IPO listing',
      'Founders who need restated financials, peer review audits, and valuation reports prepared',
      'Companies requiring coordination with merchant bankers, registrars, and stock exchanges',
    ],
    whatYouGet: [
      'IPO-ready financials and documentation that meet SEBI and exchange requirements',
      'Coordinated execution across all intermediaries without gaps or delays',
      'A clean post-listing structure that supports ongoing compliance and investor relations',
    ],
    slug: 'ipo',
  },
  {
    id: 'valuation',
    number: '09',
    title: 'Valuation',
    shortTag: 'IBBI & Financial Modeling',
    image: '/valuation.png',
    badge: 'FINANCIAL MODELING → FAIR VALUE → STATUTORY CERTIFICATE',
    executionTag: '4 STEPS IBBI REGISTERED VALUATION',
    phaseText: 'DCF & NAV Valuation Models for Fundraising, Tax & M&A',
    timeline: 'Standard valuation reports are delivered within two to three weeks; financial models are scoped based on complexity and data readiness.',
    steps: [
      { num: '01', label: 'Scope Memo & Regulatory Law' },
      { num: '02', label: 'DCF & Multiple Models' },
      { num: '03', label: 'IBBI Registered Valuer Report' },
      { num: '04', label: 'Certified Statutory Stamping' },
    ],
    included: [
      'Business Valuation for Equity Deals',
      'IBBI Registered Valuer Certificates',
      'FEMA & Cross-Border Valuations',
      'Rule 11UA Income Tax Valuation',
    ],
    idealFor: [
      'Businesses fundraising or structuring outbound investments under FEMA or Company Law',
      'Founders transferring shares or executing indirect transfers under the Income Tax Act',
      'Companies needing IP valuations, impairment testing, or ESOP models for accounting',
    ],
    whatYouGet: [
      'Defensible valuation reports accepted by regulators, investors, and tax authorities',
      'Financial models that reflect business reality and support decision-making',
      'Documentation ready for due diligence, deal closure, or statutory filing',
    ],
    slug: 'valuation',
  },
];

/* ── Interactive Finder Options ───────────────────────────────────────────────── */
interface FinderOption {
  id: string;
  label: string;
  practiceIndex: number;
  title: string;
  desc: string;
  pills: string[];
  ctaLink: string;
}

const FINDER_OPTIONS: FinderOption[] = [
  {
    id: 'opt-reg',
    label: 'I want to register my business',
    practiceIndex: 0,
    title: 'Registration & Entity Setup Services',
    desc: 'We handle every registration your business needs to be legitimate, fundable, and scheme-eligible — from company incorporation to government marketplace IDs.',
    pills: ['Company Registration', 'GST Registration', 'MSME / Udyam Registration'],
    ctaLink: '/services/registration',
  },
  {
    id: 'opt-fund',
    label: 'I need funding',
    practiceIndex: 1,
    title: 'Finance, Grants & Debt Advisory',
    desc: 'We map your capital requirements, build lender-grade CMA data and DPRs, and navigate CGTMSE collateral-free debt and government grants.',
    pills: ['CGTMSE Collateral-Free Loans', 'CMA Data Preparation', 'Grant Sourcing'],
    ctaLink: '/services/finance-funding',
  },
  {
    id: 'opt-cert',
    label: 'I need certification',
    practiceIndex: 2,
    title: 'Startup Recognitions & Industry Badges',
    desc: 'Unlock 3-year income tax exemptions, tender advantages, and international vendor clearances with DPIIT, ZED, and ISO credentials.',
    pills: ['Startup India Recognition', 'Section 80-IAC Exemption', 'ISO 9001 Certification'],
    ctaLink: '/services/certifications',
  },
  {
    id: 'opt-brand',
    label: 'I need branding / website',
    practiceIndex: 3,
    title: 'Brand Identity & Performance Web',
    desc: 'We build an investment-grade brand identity, ultra-fast website, and SEO distribution so you earn trust from Day 1.',
    pills: ['Logo & Visual Identity', 'Next.js Web Platform', 'SEO & Performance Ads'],
    ctaLink: '/services/branding',
  },
  {
    id: 'opt-comp',
    label: 'I need compliance support',
    practiceIndex: 4,
    title: 'Legal & CA Statutory Governance',
    desc: 'Zero-penalty corporate compliance managed by practicing CS and CAs. Annual ROC filings, contracts, audits, and IP protection.',
    pills: ['Annual ROC Filings', 'Commercial Agreement Drafting', 'Trademark Registration'],
    ctaLink: '/services/legal-ca',
  },
  {
    id: 'opt-ops',
    label: 'I need operational support',
    practiceIndex: 5,
    title: 'Operational Systems & CRM Setup',
    desc: 'We configure modern CRM, HRMS, and departmental SOP playbooks to remove operational bottlenecks and automate sales.',
    pills: ['CRM Pipeline Setup', 'HRMS & Payroll Automation', 'Standard Operating Procedures'],
    ctaLink: '/services/operations',
  },
  {
    id: 'opt-scheme',
    label: 'I need a government scheme',
    practiceIndex: 6,
    title: 'MSME Subsidies & Incentives',
    desc: 'Identify and claim up to 35% capital subsidies, interest subvention, and electricity duty exemptions under central and state policies.',
    pills: ['PMFME Capital Subsidy (35%)', 'PMEGP Subsidy', 'Electricity Duty Exemption'],
    ctaLink: '/services/msme-benefits',
  },
  {
    id: 'opt-ipo',
    label: 'I am preparing for IPO',
    practiceIndex: 7,
    title: 'SME & Mainboard IPO Readiness',
    desc: 'End-to-end IPO management across the 5 P’s — peer review audits, restated financials (IndAS), DRHP drafting, and merchant banker liaison.',
    pills: ['Pre-IPO Financial Audit', 'DRHP Preparation', 'Merchant Banker Coordination'],
    ctaLink: '/services/ipo',
  },
  {
    id: 'opt-val',
    label: 'I need business valuation',
    practiceIndex: 8,
    title: 'Valuation & Financial Modeling',
    desc: 'Statutory valuation reports signed by IBBI Registered Valuers for angel funding, FEMA cross-border transfers, and M&A deals.',
    pills: ['IBBI Registered Valuer Certificate', 'DCF & NAV Financial Model', 'Rule 11UA Tax Valuation'],
    ctaLink: '/services/valuation',
  },
];

/* ── FAQ Items ────────────────────────────────────────────────────────────────── */
interface FAQItem {
  num: string;
  q: string;
  a: string;
}

const FAQS: FAQItem[] = [
  {
    num: '01.',
    q: 'What services does Growthora provide?',
    a: 'Growthora provides an end-to-end practice covering entity registration, government schemes & subsidies, debt/grant funding, ISO & quality certifications, operational systems, and CA/CS statutory compliance under one roof.',
  },
  {
    num: '02.',
    q: 'Who can use Growthora’s services?',
    a: 'We serve first-time startup founders, established manufacturing MSMEs, food processing units, service companies, and scaling enterprises preparing for bank debt or IPO listing across India.',
  },
  {
    num: '03.',
    q: 'How can Growthora help me register my business?',
    a: 'Our practicing Company Secretaries and CAs handle name reservation, DSC, DIN, MOA/AOA drafting, SPICe+ MCA filing, and post-incorporation GST/Udyam setup with guaranteed 7-10 day turnaround.',
  },
  {
    num: '04.',
    q: 'Can Growthora help with business funding?',
    a: 'Yes. We structure collateral-free loans under CGTMSE (up to ₹5 Cr), government non-dilutive grants (SISFS, BIRAC, NIDHI), and prepare lender-grade CMA data and Detailed Project Reports (DPR).',
  },
  {
    num: '05.',
    q: 'What documents are required for business registration?',
    a: 'Promoters’ PAN cards, Aadhaar/Passport KYC, registered office address proof (utility bill + NOC), and passport photographs. All filings are completed 100% online.',
  },
  {
    num: '06.',
    q: 'How is Growthora’s fee structured?',
    a: 'We operate with 100% upfront transparent pricing for registrations and certifications with no hidden fees, and milestone-based success models for government subsidy applications.',
  },
];

/* ── Main Component ──────────────────────────────────────────────────────────── */
export function ServicesPageV2() {
  const [selectedPracticeIndex, setSelectedPracticeIndex] = useState<number>(0);
  const [activeStepNodeIndex, setActiveStepNodeIndex] = useState<number>(0);
  const [selectedFinderId, setSelectedFinderId] = useState<string>('opt-reg');
  const [openFAQIndex, setOpenFAQIndex] = useState<number | null>(null);
  const [showAllFAQs, setShowAllFAQs] = useState<boolean>(false);
  const [isPaused, setIsPaused] = useState<boolean>(false);

  const [isDropdownOpen, setIsDropdownOpen] = useState<boolean>(false);

  const trackRef = useRef<HTMLDivElement>(null);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const currentPractice = PRACTICE_AREAS[selectedPracticeIndex] || PRACTICE_AREAS[0];
  const currentFinder = FINDER_OPTIONS.find((f) => f.id === selectedFinderId) || FINDER_OPTIONS[0];

  // Close dropdown on click outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    }
    if (isDropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isDropdownOpen]);

  // Auto-play looping step-by-step timer (01 -> 02 -> ... -> N -> 01)
  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setActiveStepNodeIndex((prev) => {
        const total = currentPractice.steps.length;
        return (prev + 1) % total;
      });
    }, 2800);

    return () => clearInterval(interval);
  }, [isPaused, currentPractice.steps.length]);

  // Center active step pill smoothly in horizontal scrollbar slider without scrolling the main window
  useEffect(() => {
    const track = trackRef.current;
    const targetEl = stepRefs.current[activeStepNodeIndex];
    if (targetEl && track) {
      const scrollPosition = targetEl.offsetLeft - track.clientWidth / 2 + targetEl.offsetWidth / 2;
      track.scrollTo({
        left: Math.max(0, scrollPosition),
        behavior: 'smooth',
      });
    }
  }, [activeStepNodeIndex]);

  const handleSelectPractice = (index: number) => {
    setSelectedPracticeIndex(index);
    setActiveStepNodeIndex(0);
  };

  const handleHotspotClick = (index: number) => {
    setSelectedPracticeIndex(index);
    setActiveStepNodeIndex(0);
    const element = document.getElementById('services-master');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const visibleFAQs = showAllFAQs ? FAQS : FAQS.slice(0, 5);

  const router = useRouter();

  // Flag to hide existing sections while preserving them for future reuse
  const SHOW_LEGACY_SECTIONS = false;

  const handleOpenConsultation = (service?: any) => {
    if (service?.name) {
      router.push(`/book-a-consultation?service=${encodeURIComponent(service.name)}`);
    } else {
      router.push('/book-a-consultation');
    }
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="services-page-main-container">
      {/* =========================================================================
          NEW SERVICE PAGE UI DESIGN (FROM 6 NOVEMBER COMMIT)
          ========================================================================= */}
      <div className="service2-page-root">
        <ServicesHeroSection
          onBookConsultation={() => handleOpenConsultation()}
        />

        {/* OUR IMPACT IN NUMBERS — PREMIUM STATISTICS SECTION */}
        <ImpactStatistics />

        {/* SECTION: ONE PARTNER. EVERY STAGE. & ADVISORY FINDER */}
        <ServiceJourneyFinder
          onOpenConsultation={(service: any) => handleOpenConsultation(service)}
        />

        {/* OUR ADVISORY PRACTICES SPECTRUM (CIRCULAR WHEEL + DYNAMIC PANEL) */}
        <AdvisorySpectrumSection
          onOpenConsultation={(service: any) => handleOpenConsultation(service)}
        />

        {/* FREQUENTLY ASKED QUESTIONS & BUSINESS GROWTH CTA SECTION */}
        <ServiceFAQ onOpenConsultation={() => handleOpenConsultation()} />
      </div>

      {/* =========================================================================
          EXISTING SERVICE PAGE SECTIONS (PRESERVED & HIDDEN FOR FUTURE REUSE)
          All original sections are preserved below. To display them, toggle SHOW_LEGACY_SECTIONS to true.
          ========================================================================= */}
      {SHOW_LEGACY_SECTIONS && (
        <div className="services-page-root legacy-services-sections hidden" style={{ display: 'none' }} aria-hidden="true">
          {/* ── 1. HERO SECTION ─────────────────────────────────────────────────── */}
          <section className="hero-section" id="services-top">
        <div className="hero-glow-bg" />
        <div className="hero-container">
          {/* Left Hero Content */}
          <div className="hero-content">
            <div className="eyebrow-badge">
              <Zap className="w-3.5 h-3.5 eyebrow-icon" />
              <span>OUR SERVICES</span>
            </div>

            <h1 className="hero-title">
              The Complete Practice for an{' '}
              <span className="highlight-text">Indian Founder.</span>
            </h1>

            <p className="hero-subtitle">
              Funding, registrations, compliance, branding, growth, legal — handled by one team so nothing falls through the gap between vendors.
            </p>

            <div className="hero-cta-group">
              <Link href="/book-a-consultation" className="btn-hero-primary">
                <span>Book a Free Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <div className="hero-dropdown-wrapper" ref={dropdownRef}>
                <button
                  type="button"
                  onClick={() => setIsDropdownOpen((prev) => !prev)}
                  className={`btn-hero-secondary ${isDropdownOpen ? 'active' : ''}`}
                  aria-expanded={isDropdownOpen}
                  aria-label="Explore Services dropdown menu"
                >
                  <span>Explore Services</span>
                  {isDropdownOpen ? (
                    <ChevronUp className="w-4 h-4 text-orange-500" />
                  ) : (
                    <ChevronDown className="w-4 h-4" />
                  )}
                </button>

                {isDropdownOpen && (
                  <div className="hero-practice-dropdown animate-fade-in" role="menu">
                    <div className="hero-dropdown-header">
                      <span className="dropdown-header-label">SELECT PRACTICE AREA</span>
                      <span className="dropdown-header-count">09 SERVICES</span>
                    </div>

                    <div className="hero-dropdown-grid">
                      {PRACTICE_AREAS.map((practice, index) => {
                        const isCurrent = selectedPracticeIndex === index;
                        return (
                          <Link
                            key={practice.id}
                            href={`/services/${practice.slug}`}
                            role="menuitem"
                            onClick={() => setIsDropdownOpen(false)}
                            className={`hero-dropdown-grid-btn ${isCurrent ? 'active' : ''}`}
                          >
                            <span className="dropdown-badge-pill">{practice.number}</span>
                            <span className="dropdown-btn-title">
                              {practice.number} {practice.title}
                            </span>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="hero-trust-bar">
              <div className="trust-item">
                <ShieldCheck className="w-4 h-4 trust-icon" />
                <span>Multi-disciplinary Advisory Team</span>
              </div>
              <div className="trust-item">
                <ShieldCheck className="w-4 h-4 trust-icon" />
                <span>End-to-End Execution</span>
              </div>
            </div>
          </div>

          {/* Right 3D Diorama Visual with Interactive Hotspots */}
          <div className="hero-visual-container">
            <div className="hero-3d-ecosystem-wrapper float-3d-motion">
              <Image
                src="/growthora_hero_ecosystem.jpg"
                alt="Growthora business services ecosystem"
                width={560}
                height={560}
                priority
                unoptimized
                className="hero-3d-ecosystem-img"
              />

              {/* 9 Interactive Hotspots on the 3D Diorama */}
              <button
                type="button"
                onClick={() => handleHotspotClick(0)}
                className="hero-stage-hotspot-pill"
                title="Click to view 01 Registration"
                style={{ top: '3%', left: '47%' }}
              >
                <span className="sr-only">01 Registration</span>
              </button>
              <button
                type="button"
                onClick={() => handleHotspotClick(1)}
                className="hero-stage-hotspot-pill"
                title="Click to view 02 Finance & Funding"
                style={{ top: '14%', left: '74%' }}
              >
                <span className="sr-only">02 Finance & Funding</span>
              </button>
              <button
                type="button"
                onClick={() => handleHotspotClick(2)}
                className="hero-stage-hotspot-pill"
                title="Click to view 03 Certifications"
                style={{ top: '32%', left: '77%' }}
              >
                <span className="sr-only">03 Certifications</span>
              </button>
              <button
                type="button"
                onClick={() => handleHotspotClick(3)}
                className="hero-stage-hotspot-pill"
                title="Click to view 04 Branding"
                style={{ top: '59%', left: '75%' }}
              >
                <span className="sr-only">04 Branding</span>
              </button>
              <button
                type="button"
                onClick={() => handleHotspotClick(4)}
                className="hero-stage-hotspot-pill"
                title="Click to view 05 Legal & CA"
                style={{ top: '74%', left: '42%' }}
              >
                <span className="sr-only">05 Legal & CA</span>
              </button>
              <button
                type="button"
                onClick={() => handleHotspotClick(5)}
                className="hero-stage-hotspot-pill"
                title="Click to view 06 Operations"
                style={{ top: '74%', left: '63%' }}
              >
                <span className="sr-only">06 Operations</span>
              </button>
              <button
                type="button"
                onClick={() => handleHotspotClick(6)}
                className="hero-stage-hotspot-pill"
                title="Click to view 07 MSME Benefits"
                style={{ top: '56%', left: '8%' }}
              >
                <span className="sr-only">07 MSME Benefits</span>
              </button>
              <button
                type="button"
                onClick={() => handleHotspotClick(7)}
                className="hero-stage-hotspot-pill"
                title="Click to view 08 IPO"
                style={{ top: '31%', left: '10%' }}
              >
                <span className="sr-only">08 IPO</span>
              </button>
              <button
                type="button"
                onClick={() => handleHotspotClick(8)}
                className="hero-stage-hotspot-pill"
                title="Click to view 09 Valuation"
                style={{ top: '8%', left: '15%' }}
              >
                <span className="sr-only">09 Valuation</span>
              </button>
            </div>
          </div>
        </div>

        {/* Hero Bottom Banner & Stats (Spaced Down with Animated Counters) */}
        <div className="hero-bottom-banner">
          <div className="hero-metrics-grid">
            <div className="metric-box">
              <div className="metric-icon-wrap orange">
                <Users className="w-5 h-5" />
              </div>
              <div className="metric-data">
                <span className="metric-val">
                  <CountUp value={2173} suffix="+" durationMs={1200} />
                </span>
                <span className="metric-lbl">Businesses Served</span>
              </div>
            </div>

            <div className="metric-box">
              <div className="metric-icon-wrap purple">
                <Award className="w-5 h-5" />
              </div>
              <div className="metric-data">
                <span className="metric-val">
                  <CountUp value={19} prefix="₹" suffix=" Cr+" durationMs={1200} />
                </span>
                <span className="metric-lbl">Funding Facilitated</span>
              </div>
            </div>

            <div className="metric-box">
              <div className="metric-icon-wrap green">
                <TrendingUp className="w-5 h-5" />
              </div>
              <div className="metric-data">
                <span className="metric-val">
                  <CountUp value={97} suffix="%" durationMs={1200} />
                </span>
                <span className="metric-lbl">Funding Success</span>
              </div>
            </div>

            <div className="metric-box">
              <div className="metric-icon-wrap orange">
                <Award className="w-5 h-5" />
              </div>
              <div className="metric-data">
                <span className="metric-val">
                  <CountUp value={12} suffix="+" durationMs={1200} />
                </span>
                <span className="metric-lbl">Industries Covered</span>
              </div>
            </div>
          </div>

          <div className="hero-quote-card">
            <div className="quote-icon-badge">
              <Compass className="w-5 h-5" />
            </div>
            <div className="quote-text-wrap">
              <h4 className="quote-title">One Partner. Every Mile.</h4>
              <p className="quote-sub">From incorporation to IPO — we build your growth journey.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. BLUEPRINT PRACTICE EXPLORER SECTION ──────────────────────────── */}
      <section className="services-master-section blueprint-mode" id="services-master">
        <div className="blueprint-section-header">
          <div className="eyebrow-badge">
            <Layers className="w-3.5 h-3.5" />
            <span>OUR ADVISORY PRACTICE</span>
          </div>
          <h2 className="blueprint-section-title">Explore Our Advisory Practice</h2>
          <p className="blueprint-section-desc">
            Choose a practice area to see exactly what we cover, what you receive, and how we execute it.
          </p>
        </div>

        <div className="blueprint-layout-container">
          {/* Sticky Sidebar */}
          <aside className="blueprint-sidebar-sticky">
            <div className="blueprint-sidebar-header">
              <span className="sidebar-label">Practice Selector</span>
              <div className="sidebar-progress-badge">
                <span className="current-num">{currentPractice.number}</span>
                <span className="sep">/</span>
                <span className="total-num">09</span>
              </div>
            </div>

            <div className="blueprint-nav-list" role="tablist">
              {PRACTICE_AREAS.map((practice, index) => {
                const isActive = index === selectedPracticeIndex;
                return (
                  <button
                    key={practice.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleSelectPractice(index)}
                    className={`blueprint-nav-item ${isActive ? 'active' : ''}`}
                  >
                    <span className="nav-num">{practice.number}</span>
                    <span className="nav-text">{practice.title}</span>
                    {isActive && <span className="active-orange-indicator" />}
                  </button>
                );
              })}
            </div>
          </aside>

          {/* Blueprint Main Canvas */}
          <main className="blueprint-main-content active">
            <div className="blueprint-table-container">
              {/* Header Plaque */}
              <div className="blueprint-table-header">
                <div className="blueprint-plaque-primary">
                  <Sparkles className="w-3.5 h-3.5 plaque-sparkle" />
                  <span>GROWTHORA BUSINESS BLUEPRINT</span>
                </div>
                <div className="blueprint-plaque-tagline">
                  <span>{currentPractice.badge}</span>
                </div>
              </div>

              {/* Body Canvas with 3D Building & Illuminated Path */}
              <div className="blueprint-canvas-body">
                <div className="blueprint-tooltip-banner hint">
                  <span className="hint-dot" />
                  <span>Click step nodes below to examine execution details</span>
                </div>

                <div className="blueprint-model-wrapper">
                  <div className="blueprint-3d-render-container">
                    <Image
                      key={currentPractice.id}
                      src={currentPractice.image}
                      alt={`${currentPractice.title} 3D Business Blueprint`}
                      fill
                      priority
                      quality={95}
                      className="blueprint-3d-render-img animate-fade-in"
                      sizes="(max-width: 768px) 100vw, 1200px"
                    />
                    <div className="blueprint-img-overlay-glow" />
                  </div>
                </div>

                {/* Illuminated Execution Path Card (Horizontal Pill Slider) */}
                <div
                  className="blueprint-execution-path-card"
                  onMouseEnter={() => setIsPaused(true)}
                  onMouseLeave={() => setIsPaused(false)}
                >
                  <div className="path-header">
                    <div className="path-header-left">
                      <span className="path-tag">ILLUMINATED EXECUTION PATH</span>
                      <span className="path-sub">{currentPractice.executionTag}</span>
                    </div>

                    <div className="path-controls-badge" title="Auto-advancing step by step (Hover to pause)">
                      <span className="live-dot-pulse" />
                      <span>
                        Auto Phase {currentPractice.steps[activeStepNodeIndex]?.num} of{' '}
                        {String(currentPractice.steps.length).padStart(2, '0')}
                      </span>
                    </div>
                  </div>

                  <div className="execution-steps-track" ref={trackRef}>
                    {currentPractice.steps.map((step, idx) => {
                      const isActive = idx === activeStepNodeIndex;
                      const isPast = idx < activeStepNodeIndex;
                      return (
                        <React.Fragment key={idx}>
                          <div
                            ref={(el) => {
                              stepRefs.current[idx] = el;
                            }}
                            onClick={() => {
                              setActiveStepNodeIndex(idx);
                            }}
                            className={`path-step-node ${isActive ? 'active-step' : ''} ${
                              isPast ? 'past-step' : ''
                            }`}
                          >
                            <div className={`step-pin ${isActive ? 'pulse-pin' : ''}`}>
                              <span className="pin-num">{step.num}</span>
                            </div>
                            <span className="step-label">{step.label}</span>
                          </div>

                          {idx < currentPractice.steps.length - 1 && (
                            <div
                              className={`step-connector ${
                                isPast || isActive ? 'active-connector' : ''
                              }`}
                            >
                              <div className="pulse-line" />
                              <ChevronRight className="w-3.5 h-3.5 connector-arrow" />
                            </div>
                          )}
                        </React.Fragment>
                      );
                    })}
                  </div>

                  <div className="active-phase-bar animate-fade-in">
                    <span className="phase-indicator-dot" />
                    <span className="phase-text">
                      <strong>ACTIVE PHASE {currentPractice.steps[activeStepNodeIndex]?.num}:</strong>{' '}
                      {currentPractice.steps[activeStepNodeIndex]?.label} — Growthora Advisory Team Executing
                    </span>
                  </div>
                </div>
              </div>

              {/* Footer Stamp */}
              <div className="blueprint-table-footer">
                <span className="tick-mark">00{currentPractice.number}</span>
                <span className="tick-mark">///</span>
                <span className="tick-mark">SCALE: 1:1 ADVISORY EXECUTION</span>
                <span className="tick-mark">///</span>
                <span className="tick-mark">GROWTHORA PRACTICE 00{currentPractice.number}</span>
              </div>
            </div>

            {/* 4 Blueprint Paper Panels Grid */}
            <div className="blueprint-paper-panels-grid">
              {/* Sheet 1: Included Services */}
              <div className="blueprint-paper-card">
                <div className="panel-header">
                  <div className="panel-title-wrap">
                    <Layers className="w-4 h-4 panel-icon orange" />
                    <h3 className="panel-title">Included Services</h3>
                  </div>
                  <span className="panel-sheet-num">SHEET 01</span>
                </div>
                <div className="panel-content">
                  <div className="included-pills-wrap">
                    {currentPractice.included.map((item, idx) => (
                      <div key={idx} className="blueprint-pill">
                        <span className="pill-orange-dot" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Sheet 2: Ideal For */}
              <div className="blueprint-paper-card">
                <div className="panel-header">
                  <div className="panel-title-wrap">
                    <Target className="w-4 h-4 panel-icon purple" />
                    <h3 className="panel-title">Ideal For</h3>
                  </div>
                  <span className="panel-sheet-num">SHEET 02</span>
                </div>
                <div className="panel-content">
                  <ul className="blueprint-list">
                    {currentPractice.idealFor.map((item, idx) => (
                      <li key={idx} className="blueprint-list-item">
                        <CircleCheck className="w-4 h-4 item-icon purple" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Sheet 3: What You Get */}
              <div className="blueprint-paper-card">
                <div className="panel-header">
                  <div className="panel-title-wrap">
                    <Sparkles className="w-4 h-4 panel-icon orange" />
                    <h3 className="panel-title">What You Get</h3>
                  </div>
                  <span className="panel-sheet-num">SHEET 03</span>
                </div>
                <div className="panel-content">
                  <ul className="blueprint-list">
                    {currentPractice.whatYouGet.map((item, idx) => (
                      <li key={idx} className="blueprint-list-item">
                        <CircleCheck className="w-4 h-4 item-icon orange" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Sheet 4: Execution Timeline & CTA */}
              <div className="blueprint-paper-card timeline-card">
                <div className="panel-header">
                  <div className="panel-title-wrap">
                    <Clock className="w-4 h-4 panel-icon orange" />
                    <h3 className="panel-title">Execution Timeline & Advisory CTA</h3>
                  </div>
                  <span className="panel-sheet-num">SHEET 04</span>
                </div>
                <div className="panel-content timeline-panel-body">
                  <div className="timeline-text-block">
                    <span className="timeline-label">EXPECTED TIMELINE</span>
                    <p className="timeline-desc">{currentPractice.timeline}</p>
                  </div>
                  <Link
                    href={`/services/${currentPractice.slug}`}
                    className="btn-blueprint-cta"
                  >
                    <span>Explore {currentPractice.title} →</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </main>
        </div>
      </section>

      {/* ── 3. INTERACTIVE ADVISORY FINDER ──────────────────────────────────── */}
      <section className="service-finder-section" id="finder">
        <div className="finder-container">
          <div className="finder-header">
            <div className="eyebrow-badge">
              <Compass className="w-3.5 h-3.5" />
              <span>INTERACTIVE ADVISORY FINDER</span>
            </div>
            <h2 className="finder-title">Not Sure Where to Start?</h2>
            <p className="finder-sub">
              Tell us what your business needs. We&apos;ll point you in the right direction.
            </p>
          </div>

          <div className="finder-body-grid">
            {/* Options List */}
            <div className="finder-options-list" role="radiogroup">
              {FINDER_OPTIONS.map((option) => {
                const isSelected = option.id === selectedFinderId;
                return (
                  <button
                    key={option.id}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => {
                      setSelectedFinderId(option.id);
                      setSelectedPracticeIndex(option.practiceIndex);
                    }}
                    className={`finder-option-btn ${isSelected ? 'selected' : ''}`}
                  >
                    <span className="radio-circle">
                      {isSelected && <span className="radio-inner" />}
                    </span>
                    <span className="option-label">{option.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Recommendation Result Card */}
            <div className="finder-result-card animate-fade-in" key={currentFinder.id}>
              <div className="result-badge-row">
                <span className="recommended-tag">
                  <Sparkles className="w-3.5 h-3.5" />
                  Recommended Practice
                </span>
                <span className="result-num">
                  {PRACTICE_AREAS[currentFinder.practiceIndex]?.number || '01'}
                </span>
              </div>

              <h3 className="result-title">{currentFinder.title}</h3>
              <p className="result-desc">{currentFinder.desc}</p>

              <div className="result-highlights">
                <span className="highlights-label">Key Included Offerings:</span>
                <div className="result-pills">
                  {currentFinder.pills.map((pill, idx) => (
                    <span key={idx} className="res-pill">
                      <CircleCheck className="w-3.5 h-3.5 text-[#16A34A]" />
                      {pill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="result-actions">
                <Link href={currentFinder.ctaLink} className="btn-finder-primary">
                  <span>Explore This Practice</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link href="/book-a-consultation" className="btn-finder-consult">
                  Book Call For This Service
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. FREQUENTLY ASKED QUESTIONS ────────────────────────────────────── */}
      <section className="faq-section" id="faq">
        <div className="faq-container">
          <div className="faq-header">
            <div className="eyebrow-badge">
              <CircleHelp className="w-3.5 h-3.5" />
              <span>FAQ</span>
            </div>
            <h2 className="faq-title">Frequently Asked Questions</h2>
            <p className="faq-description">
              Everything you need to know about Growthora&apos;s business advisory services.
            </p>
          </div>

          <div className="faq-list">
            {visibleFAQs.map((faq, index) => {
              const isOpen = openFAQIndex === index;
              return (
                <div
                  key={index}
                  className={`faq-card ${isOpen ? 'open' : ''}`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFAQIndex(isOpen ? null : index)}
                    className="faq-question-btn"
                  >
                    <div className="faq-question-text-wrap">
                      <span className="faq-num">{faq.num}</span>
                      <span className="faq-question-title">{faq.q}</span>
                    </div>
                    <div className="faq-icon-wrap">
                      <ChevronDown className="w-5 h-5" />
                    </div>
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-6 text-sm text-[#57534E] leading-relaxed border-t border-[#FAF6F0] pt-3">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="faq-toggle-row">
            <button
              type="button"
              onClick={() => setShowAllFAQs(!showAllFAQs)}
              className="btn-faq-toggle"
            >
              <span>{showAllFAQs ? 'Show Less' : 'View All FAQs'}</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${showAllFAQs ? 'rotate-180' : ''}`} />
            </button>
          </div>
        </div>
      </section>

      {/* ── 5. FINAL CTA BANNER ──────────────────────────────────────────────── */}
      <section className="final-cta-section">
        <div className="cta-card-wrapper">
          <div className="cta-glow-circle" />
          <div className="cta-content">
            <h2 className="cta-heading">Find Out What Your Business Qualifies For.</h2>
            <p className="cta-description">
              Book a call with an advisor. No obligation, no jargon — just a clear next step for your business.
            </p>

            <div className="cta-buttons-group">
              <Link href="/book-a-consultation" className="btn-cta-primary">
                <span>Book a Free Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link href="/contact" className="btn-cta-secondary">
                <PhoneCall className="w-4 h-4 text-[#EA580C]" />
                <span>Talk to an Expert</span>
              </Link>
            </div>

            <div className="cta-reassurance">
              <CircleCheck className="w-4 h-4 reassurance-icon" />
              <span>No commitment. No pitch. Just a clear next step.</span>
            </div>
          </div>
        </div>
      </section>
        </div>
      )}
    </div>
  );
}
