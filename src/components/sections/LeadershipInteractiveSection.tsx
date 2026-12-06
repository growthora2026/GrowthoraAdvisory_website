'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Sparkles,
  Quote,
  CheckCircle2,
  ArrowRight,
  HeartHandshake,
  Target,
  Compass,
  Users,
} from 'lucide-react';
import '@/styles/leadership.css';

// Custom LinkedIn SVG Icon
function LinkedInIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.45 1.45 0 0 0 0-2.9 1.45 1.45 0 0 0 0 2.9M5.07 18.5h2.78v-8.37H5.07v8.37z" />
    </svg>
  );
}

const FOUNDER = {
  name: 'Nikhil Sankhala',
  designation: 'Founder & CEO',
  company: 'Growthora Advisory Private Limited',
  image: '/Nikhil Sankhala.webp?v=2',
  initials: 'NS',
  linkedin: 'https://www.linkedin.com/in/nikhil-sankhala-342a75122/',
  tagline: 'Your Vision. Our Strategy. Limitless Growth.',
  bio: 'Nikhil leads Growthora with a strong commitment to building scalable businesses, fostering institutional partnerships, and empowering entrepreneurs to turn ambitious ideas into sustainable, high-impact enterprises.',
  coreStrength: 'Strategic Growth & Ecosystem Enablement',
  focus: 'Corporate Vision, Strategic Partnerships & Business Expansion',
};

const MESSAGES = {
  customers: {
    id: 'customers',
    badge: 'To Our Valued Clients & Partners',
    title: 'A Message to Founders, Entrepreneurs & MSMEs',
    subtitle: 'Our steadfast pledge to every business scaling with Growthora',
    paragraphs: [
      'To every founder, business owner, and partner who places their trust in Growthora: our mission exists for one simple reason—your enduring success.',
      'Building and scaling an enterprise is one of the boldest journeys anyone can undertake. We understand the hurdles firsthand: securing capital, navigating regulatory complexities, and unlocking sustainable growth. At Growthora, we do not view ourselves merely as consultants; we stand beside you as deeply invested growth partners.',
      'Our commitment to you is radical transparency, actionable strategies, and dedicated end-to-end execution. We are here to ensure that your ideas receive the institutional backing, structure, and momentum they deserve. Your growth is our greatest milestone.',
    ],
    pointsTitle: 'Our Commitments to You:',
    points: [
      'Radical Transparency & Honest Counsel at every stage of growth',
      'End-to-End Hands-on Execution — from regulatory compliance to capital readiness',
      'Tailored Solutions focused on creating enduring enterprise value',
    ],
    actionCta: {
      text: 'Schedule a Consultation',
      href: '/book-a-consultation',
    },
  },
  employees: {
    id: 'employees',
    badge: 'To Our Team & Employees',
    title: 'A Message to the Growthora Family',
    subtitle: 'To the passionate minds driving our vision and mission forward every day',
    paragraphs: [
      'To the incredible team driving Growthora forward: you are the heart, soul, and true engine behind every milestone we achieve as an organization.',
      'What sets Growthora apart is not merely the advisory solutions we deliver, but the genuine empathy, relentless ownership, and standard of excellence that each of you brings every single day. Every business we help, and every entrepreneur whose trajectory we transform, is a direct testament to your dedication.',
      'Never hesitate to think boldly, take pride in the real-world impact of your work, and always prioritize integrity. My personal pledge to you is a workplace where your ideas are heard, your career is nurtured, and your achievements are celebrated. Together, we are shaping the future of enterprise growth in India.',
    ],
    pointsTitle: 'Our Shared Values as a Team:',
    points: [
      'Relentless Ownership — treating every client’s business like our own',
      'Continuous Learning & Collaborative Growth without boundaries',
      'Unwavering Empathy, Respect & Integrity in all that we do',
    ],
    actionCta: {
      text: 'Connect With Our Team',
      href: '/contact',
    },
  },
};

/*
// ─────────────────────────────────────────────────────────────
// DIRECTOR SHASHANK DATA & SECTION (HIDDEN TEMPORARILY AS REQUESTED)
// ─────────────────────────────────────────────────────────────
const DIRECTOR_SHASHANK = {
  name: 'Shashank Chauhan',
  designation: 'Director',
  company: 'Growthora Advisory Private Limited',
  image: '/images/shashank-chauhan.webp?v=2',
  initials: 'SC',
  linkedin: 'https://www.linkedin.com/in/shashank-chauhan-aabc/',
  tagline: 'Execution Rigor. Operational Clarity. Scalable Growth.',
  bio: 'Shashank steers Growthora’s operational framework and enterprise delivery mechanisms, ensuring that advisory strategies translate into measurable ground-level results, streamlined statutory compliance, and resilient financial growth for every business we partner with.',
  coreStrength: 'Operational Execution & Enterprise Scaling',
  focus: 'Operations Management, Advisory Delivery & Organizational Governance',
};

const SHASHANK_MESSAGES = {
  clients: {
    id: 'clients',
    badge: 'To Business Leaders & MSMEs',
    title: 'Transforming Strategic Ambition into Measurable Realities',
    subtitle: 'A perspective on operational discipline, structured compliance, and capital execution',
    paragraphs: [
      'At Growthora, we firmly believe that even the most visionary strategy only creates enduring value when backed by disciplined, ground-level execution. The journey of an Indian enterprise—from early traction to sustainable multi-crore scale—demands robust internal systems, statutory clarity, and seamless access to institutional finance.',
      'Our objective is to dismantle the operational hurdles that founders face daily: navigating intricate government scheme guidelines, preparing bankable Detailed Project Reports (DPRs), and liaising with sanctioning authorities. We do not just recommend solutions; we take pride in executing beside you until the goal is achieved.',
    ],
    pointsTitle: 'Our Operational Commitments:',
    points: [
      'Operational Rigor — designing processes built to support 10x expansion',
      'Streamlined Compliance — eliminating statutory risks and documentation bottlenecks',
      'Sanction-Driven Execution — bridging policy benefits to tangible capital outcomes',
    ],
    actionCta: {
      text: 'Schedule a Consultation',
      href: '/book-a-consultation',
    },
  },
  philosophy: {
    id: 'philosophy',
    badge: 'Our Operational Philosophy',
    title: 'A Standard of Uncompromising Precision',
    subtitle: 'How our delivery framework builds enduring institutional trust',
    paragraphs: [
      'Trust in business advisory is earned through relentless precision. In our domain, a single regulatory oversight or an improperly formatted application can delay months of capital deployment. That is why our team approaches every client file with uncompromising attention to detail and accountability.',
      'Our operational pledge to every entrepreneur working with Growthora is complete transparency, proactive communication, and unwavering dedication to your timeline. Together, we are building stronger, more resilient Indian businesses.',
    ],
    pointsTitle: 'Our Foundational Principles:',
    points: [
      'Meticulous Attention to statutory and documentation standards',
      'Proactive Coordination across banks, DICs, and government portals',
      'Absolute Accountability for every advisory deliverable',
    ],
    actionCta: {
      text: 'Connect With Leadership',
      href: '/contact',
    },
  },
};
*/

export function LeadershipInteractiveSection() {
  const [activeMessageTab, setActiveMessageTab] = useState<'customers' | 'employees'>('customers');
  const currentMessage = MESSAGES[activeMessageTab];

  return (
    <div className="leadership-spotlight-section">
      {/* ─────────────────────────────────────────────────────────────
          SECTION HEADER
      ───────────────────────────────────────────────────────────── */}
      <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-50 border border-orange-200 text-[#FF5722] text-xs font-bold uppercase tracking-wider mb-3.5 shadow-sm">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Leadership Spotlight &amp; Vision</span>
        </div>
        <h3 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight mb-3">
          Guiding Growth with Purpose &amp; Strategy
        </h3>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
          Meet the leadership guiding Growthora’s mission to empower MSMEs, startups, and visionary leaders across India with strategic direction and end-to-end enablement.
        </p>
      </div>

      {/* ═════════════════════════════════════════════════════════════
          LEADER 1: NIKHIL SANKHALA (FOUNDER & CEO)
      ═════════════════════════════════════════════════════════════ */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Left Column: Founder Profile Card */}
        <div className="lg:col-span-4">
          <div className="founder-profile-card p-6 sm:p-7 sticky top-4">
            {/* Portrait Image Container */}
            <div className="founder-image-box mb-6">
              <img
                src={FOUNDER.image}
                alt={FOUNDER.name}
                onError={(e) => {
                  const target = e.currentTarget;
                  target.style.display = 'none';
                  const fallback = target.nextElementSibling as HTMLElement;
                  if (fallback) fallback.style.display = 'flex';
                }}
              />
              <div
                className="hidden w-full h-full items-center justify-center bg-slate-900 text-white font-bold text-6xl tracking-tight"
                aria-hidden="true"
              >
                {FOUNDER.initials}
              </div>

              {/* Status Badge */}
              <div className="absolute top-3.5 right-3.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 backdrop-blur-md border border-orange-200 text-[#FF5722] text-xs font-bold shadow-md">
                <span className="w-2 h-2 rounded-full bg-[#FF5722] animate-pulse" />
                <span>Founder &amp; CEO</span>
              </div>
            </div>

            {/* Profile Info */}
            <div className="text-left mb-6">
              <h4 className="font-display text-2xl font-black text-slate-900 tracking-tight mb-1">
                {FOUNDER.name}
              </h4>
              <p className="text-[#FF5722] text-sm font-bold tracking-wide uppercase mb-1">
                {FOUNDER.designation}
              </p>
              <p className="text-slate-500 text-xs font-medium mb-4">
                {FOUNDER.company}
              </p>

              {/* Tagline Strip */}
              <div className="p-3.5 rounded-xl bg-orange-50/70 border border-orange-100 text-slate-700 text-xs sm:text-[0.825rem] italic leading-relaxed mb-5">
                "{FOUNDER.tagline}"
              </div>

              {/* Bio Summary */}
              <p className="text-slate-600 text-xs sm:text-[0.85rem] leading-relaxed mb-5">
                {FOUNDER.bio}
              </p>

              {/* Key Attributes */}
              <div className="space-y-2.5 pt-3 border-t border-slate-100 mb-6">
                <div className="flex items-start gap-2.5 text-xs text-slate-700">
                  <Target className="w-4 h-4 text-[#FF5722] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-slate-900">Core Strength:</span>{' '}
                    <span>{FOUNDER.coreStrength}</span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 text-xs text-slate-700">
                  <Compass className="w-4 h-4 text-[#FF5722] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-slate-900">Focus:</span>{' '}
                    <span>{FOUNDER.focus}</span>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-2.5">
                <a
                  href={FOUNDER.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#0077B5] hover:bg-[#006097] text-white text-xs font-bold transition-all shadow-sm active:scale-95"
                >
                  <LinkedInIcon className="w-4 h-4 text-white" />
                  <span>Connect on LinkedIn</span>
                </a>

                <Link
                  href="/book-a-consultation"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition-all active:scale-95"
                >
                  <span>Talk with Us</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Messages from CEO */}
        <div className="lg:col-span-8 flex flex-col gap-10">
          <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-sm">
            {/* Header + Tabs Switcher */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5 pb-5 border-b border-slate-100">
              <div>
                <div className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-[#FF5722] mb-0.5">
                  <Quote className="w-3 h-3" />
                  <span>Words from the Founder</span>
                </div>
                <h4 className="font-display text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
                  Direct Messages from CEO
                </h4>
              </div>

              {/* Interactive Tabs */}
              <div className="inline-flex p-1 rounded-full bg-slate-100/90 border border-slate-200 self-start sm:self-auto shrink-0">
                <button
                  type="button"
                  onClick={() => setActiveMessageTab('customers')}
                  className={`message-tab-btn ${activeMessageTab === 'customers' ? 'active' : ''}`}
                  aria-pressed={activeMessageTab === 'customers'}
                >
                  <Users className="w-3.5 h-3.5" />
                  <span>To Customers &amp; Partners</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveMessageTab('employees')}
                  className={`message-tab-btn ${activeMessageTab === 'employees' ? 'active' : ''}`}
                  aria-pressed={activeMessageTab === 'employees'}
                >
                  <HeartHandshake className="w-3.5 h-3.5" />
                  <span>To Team &amp; Employees</span>
                </button>
              </div>
            </div>

            {/* Dynamic Active Message Card */}
            <div className="founder-message-board">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-100/80 border border-orange-200 text-[#FF5722] text-xs font-extrabold uppercase tracking-wide">
                  {activeMessageTab === 'customers' ? (
                    <Users className="w-3.5 h-3.5" />
                  ) : (
                    <HeartHandshake className="w-3.5 h-3.5" />
                  )}
                  <span>{currentMessage.badge}</span>
                </span>

                <div className="flex items-center gap-1 text-orange-400">
                  <Quote className="w-8 h-8 opacity-40" />
                </div>
              </div>

              <h5 className="font-display text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight mb-1.5">
                {currentMessage.title}
              </h5>
              <p className="text-slate-500 text-xs sm:text-sm font-medium mb-6">
                {currentMessage.subtitle}
              </p>

              <div className="space-y-4 text-slate-700 text-sm sm:text-[0.95rem] leading-relaxed mb-7 font-normal">
                {currentMessage.paragraphs.map((pText, pIdx) => (
                  <p key={pIdx}>{pText}</p>
                ))}
              </div>

              <div className="p-4 sm:p-5 rounded-2xl bg-white/90 border border-orange-200/70 mb-7 shadow-sm">
                <div className="text-xs font-extrabold uppercase tracking-wider text-[#FF5722] mb-3">
                  {currentMessage.pointsTitle}
                </div>
                <div className="space-y-2">
                  {currentMessage.points.map((pt, ptIdx) => (
                    <div key={ptIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-800">
                      <CheckCircle2 className="w-4 h-4 text-[#FF5722] shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Founder Signoff & CTA */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-5 border-t border-orange-200/50">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-full overflow-hidden bg-slate-900 border-2 border-orange-300 shadow-sm shrink-0">
                    <img
                      src={FOUNDER.image}
                      alt={FOUNDER.name}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div>
                    <div className="font-display text-sm font-extrabold text-slate-900">
                      {FOUNDER.name}
                    </div>
                    <div className="text-xs text-[#FF5722] font-semibold">
                      {FOUNDER.designation}, Growthora
                    </div>
                  </div>
                </div>

                <Link
                  href={currentMessage.actionCta.href}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#FF5722] hover:bg-[#E64A19] text-white text-xs font-bold shadow-md hover:shadow-lg transition-all active:scale-95"
                >
                  <span>{currentMessage.actionCta.text}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LeadershipInteractiveSection;
