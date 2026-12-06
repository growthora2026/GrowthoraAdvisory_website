'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  ShieldCheck, FileText, Settings, Briefcase, Zap, Compass, Users, MapPin,
  Building, ArrowRight, ArrowLeft, CheckCircle, ChevronDown, ChevronUp,
  BarChart3, UserCheck, Layers, Headphones, Target, Sliders, Sparkles
} from 'lucide-react';
import { OPERATIONS_DATA, OPERATIONS_CATEGORY_DATA } from '@/data/operationsData';
import { ConsultationModal } from '@/components/ConsultationModal';
import { AskGrowthoraModal } from '@/components/AskGrowthoraModal';

export default function OperationsCategoryPage() {
  const router = useRouter();
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);
  const [isAskOpen, setIsAskOpen] = useState(false);

  const servicesList = [
    {
      id: '01',
      slug: 'hr-support',
      title: 'HR Support',
      icon: Users,
      desc: 'Help businesses build structured HR processes, employee management systems, documentation, onboarding and day-to-day HR support.'
    },
    {
      id: '02',
      slug: 'crm-solutions',
      title: 'CRM Solutions',
      icon: Sliders,
      desc: 'Set up and optimize CRM systems, customer pipelines, lead tracking, follow-ups and sales workflows.'
    },
    {
      id: '03',
      slug: 'business-strategy',
      title: 'Business Strategy',
      icon: Target,
      desc: 'Build practical business strategies, operational processes, KPIs and execution frameworks for sustainable growth.'
    },
    {
      id: '04',
      slug: 'sales-support',
      title: 'Sales Support',
      icon: BarChart3,
      desc: 'Improve sales processes, lead management, sales tracking, conversion workflows and revenue operations.'
    },
    {
      id: '05',
      slug: 'customer-support',
      title: 'Customer Support',
      icon: Headphones,
      desc: 'Create structured customer support systems, communication workflows, ticket handling and customer experience processes.'
    }
  ];

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-slate-800">
      {/* 1. OPERATIONS PAGE HERO */}
      <section className="relative overflow-hidden bg-[#0D1836] text-white pt-28 pb-20 px-6 sm:px-8">
        <div className="absolute inset-0 opacity-15 pointer-events-none bg-[radial-gradient(#FF7200_1px,transparent_1px)] [background-size:24px_24px]" />
        <div className="absolute top-1/4 -right-20 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm font-medium text-slate-400 hover:text-white transition-colors"
            >
              <ArrowLeft size={16} /> Home / Services / Operations
            </Link>

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-400 text-xs font-semibold uppercase tracking-wider">
              <Zap size={14} className="text-orange-400" />
              <span>Growthora Advisory</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight">
              Business & HR <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-300">Operations</span>
            </h1>

            <p className="text-lg sm:text-xl text-orange-400 font-semibold leading-relaxed">
              HR, CRM, and sales systems set up so your team runs without constant firefighting.
            </p>

            <p className="text-base text-slate-300 max-w-2xl leading-relaxed">
              We set up the operational systems — HR policies, CRM pipeline automation, and sales infrastructure — that a growing business needs to operate with structure, predictability, and scale.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <button
                onClick={() => { router.push('/book-consultation'); }}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 text-white font-semibold text-sm hover:from-orange-600 hover:to-amber-600 transition-all shadow-lg shadow-orange-500/20"
              >
                <span>Book a Free Consultation</span>
                <ArrowRight size={18} />
              </button>

              <button
                onClick={() => {
                  const el = document.getElementById('operations-services');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white font-medium text-sm transition-all"
              >
                <span>Explore Operations</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/10 bg-slate-900/60 group">
              <img
                src="/services/ops_hero.jpg?v=2"
                alt="Business Operations Advisory"
                className="w-full h-80 lg:h-96 object-cover transform group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D1836] via-transparent to-transparent opacity-60" />
            </div>
          </div>
        </div>
      </section>

      {/* 2. OPERATIONS SERVICES GRID */}
      <section id="operations-services" className="py-20 px-6 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-100 text-orange-600 text-xs font-bold uppercase tracking-wider mb-4">
              <Sparkles size={14} /> Practice Areas
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
              Operations & Systems Practice
            </h2>
            <p className="text-slate-600 text-base sm:text-lg">
              Select the operational setup your business needs to scale efficiently and eliminate daily friction.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {servicesList.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.id}
                  onClick={() => router.push(`/services/operations/${item.slug}`)}
                  className="bg-white rounded-2xl border border-stone-200/80 p-6 flex flex-col justify-between cursor-pointer transition-all duration-300 hover:shadow-xl hover:border-orange-300 hover:-translate-y-1 group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-xs font-bold px-2.5 py-1 rounded-md bg-orange-100 text-orange-600">
                        {item.id}
                      </span>
                      <div className="w-10 h-10 rounded-xl bg-orange-50 flex items-center justify-center text-orange-500 group-hover:bg-orange-500 group-hover:text-white transition-colors">
                        <Icon size={20} />
                      </div>
                    </div>

                    <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-orange-600 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-slate-600 text-sm leading-relaxed mb-6">
                      {item.desc}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-orange-500 font-semibold text-sm">
                    <span>View Details</span>
                    <ArrowRight size={16} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. WHY OPERATIONS MATTERS */}
      <section className="py-20 bg-white border-y border-stone-200/60 px-6 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
              Build Predictable Operations
            </h2>
            <p className="text-slate-600">Four operational foundations to scale without chaos.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { num: '01', title: 'Structured HR & Personnel', desc: 'Establish clear roles, employment agreements, and onboarding frameworks for high performance.' },
              { num: '02', title: 'Centralized CRM Pipeline', desc: 'Eliminate lead leakage with automated customer tracking, follow-ups, and sales stages.' },
              { num: '03', title: 'Data-Driven Strategy & KPIs', desc: 'Align team goals with practical SOPs, execution models, and executive KPI dashboards.' },
              { num: '04', title: 'Scalable Support & RevOps', desc: 'Deliver consistent customer support and repeatable sales processes as your revenue grows.' }
            ].map((card, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-[#FAF9F6] border border-stone-200/70 hover:border-orange-300 transition-colors">
                <span className="text-3xl font-bold text-orange-500/30 mb-3 block">{card.num}</span>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{card.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. HOW GROWTHORA HELPS (PROCESS) */}
      <section className="py-20 px-6 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
              End-to-End Operational Execution
            </h2>
            <p className="text-slate-600">How we audit, architect, and deploy your business systems.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { num: '01', title: 'Operational Audit', desc: 'Detailed assessment of current workflows and friction points.' },
              { num: '02', title: 'Architecture Design', desc: 'Designing customized HR policies, CRM stages, and sales playbooks.' },
              { num: '03', title: 'Tool Integration', desc: 'Configuring HRMS, CRM, and ticketing platforms for your workflow.' },
              { num: '04', title: 'SOP Documentation', desc: 'Drafting step-by-step procedures and templates for your team.' },
              { num: '05', title: 'Data Migration', desc: 'Cleaning and migrating existing contacts and lead databases.' },
              { num: '06', title: 'Team Training', desc: 'Conducting practical onboarding and enablement sessions.' },
              { num: '07', title: 'System Go-Live', desc: 'Deploying operational frameworks into daily business routines.' },
              { num: '08', title: 'KPI Governance', desc: 'Monitoring execution and refining operational metrics monthly.' },
            ].map((step, idx) => (
              <div key={idx} className="bg-white p-6 rounded-2xl border border-stone-200/80 shadow-sm flex flex-col justify-between">
                <span className="text-xs font-bold text-orange-500 bg-orange-50 px-2.5 py-1 rounded-md w-fit mb-3">
                  Step {step.num}
                </span>
                <h4 className="text-base font-bold text-slate-900 mb-2">{step.title}</h4>
                <p className="text-xs text-slate-600 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. WHO IS IT FOR & DELIVERABLES */}
      <section className="py-20 bg-white border-y border-stone-200/60 px-6 sm:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div className="bg-[#FAF9F6] p-8 rounded-2xl border border-stone-200/80">
            <h3 className="text-2xl font-bold text-slate-900 mb-6">Who Is Operations Support For?</h3>
            <ul className="space-y-4">
              {[
                "Growing startups scaling team headcount",
                "Established SMEs building formal HR & CRM systems",
                "Sales teams needing structured lead pipelines",
                "Founders overburdened by daily firefighting",
                "Companies restructuring internal operating SOPs",
                "Support teams setting up automated ticketing",
                "Executive leadership requiring real-time KPI metrics"
              ].map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-slate-700">
                  <CheckCircle size={18} className="text-orange-500 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-[#0D1836] text-white p-8 rounded-2xl border border-white/10">
            <h3 className="text-2xl font-bold text-white mb-2">Core Operational Deliverables</h3>
            <p className="text-slate-300 text-sm mb-6">Key assets and frameworks delivered during operational setup:</p>
            <ul className="space-y-4">
              {[
                "HR Policy Manual & Employee Handbooks",
                "Configured CRM Pipelines & Automated Lead Triggers",
                "Strategic SOPs & KPI Performance Dashboards",
                "Sales Playbooks, Pitch Scripts & Proposal Templates",
                "Helpdesk SLA Matrix & Support Response Libraries",
                "Executive Operating Reports & Monthly Governance"
              ].map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-slate-200">
                  <FileText size={18} className="text-orange-400 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 6. WHY GROWTHORA */}
      <section className="py-20 px-6 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">Why Founders Choose Growthora</h2>
            <p className="text-slate-600">Real systems architecture designed for predictable growth.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              "Practical Systems Architecture",
              "End-to-End Implementation",
              "SOP & Playbook Creation",
              "Data-Driven KPI Governance",
              "Hands-On Team Training",
              "One Dedicated Advisory Team"
            ].map((reason, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-white border border-stone-200/80 shadow-sm flex items-center gap-4">
                <ShieldCheck size={24} className="text-orange-500 shrink-0" />
                <h4 className="font-bold text-slate-900 text-base">{reason}</h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FAQ */}
      <section className="py-20 bg-white border-t border-stone-200/60 px-6 sm:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">Operations FAQs</h2>
            <p className="text-slate-600">Frequently asked questions about HR, CRM, and operational transformation.</p>
          </div>

          <div className="space-y-4">
            {OPERATIONS_CATEGORY_DATA.faqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={idx} className="border border-stone-200/80 rounded-2xl overflow-hidden bg-[#FAF9F6]">
                  <button
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full p-6 text-left font-bold text-slate-900 flex justify-between items-center gap-4 hover:text-orange-500 transition-colors"
                  >
                    <span>{faq.q}</span>
                    {isOpen ? <ChevronUp size={20} className="text-orange-500 shrink-0" /> : <ChevronDown size={20} className="text-slate-400 shrink-0" />}
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-6 text-sm text-slate-600 leading-relaxed border-t border-stone-200/50 pt-4">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. BOTTOM CONSULTATION CTA */}
      <section className="py-20 bg-[#0D1836] text-white px-6 sm:px-8 text-center relative overflow-hidden">
        <div className="max-w-3xl mx-auto relative z-10 space-y-6">
          <h2 className="text-3xl sm:text-4xl font-bold text-white leading-tight">
            Ready to Systematize Your Operations?
          </h2>
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Set up structured HR, CRM, sales, and support systems so your company operates with efficiency and scale.
          </p>
          <div className="pt-4 flex flex-wrap justify-center gap-4">
            <button
              onClick={() => { router.push('/book-consultation'); }}
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 text-white font-semibold text-base hover:from-orange-600 hover:to-amber-600 transition-all shadow-xl shadow-orange-500/25"
            >
              <span>Book a Free Consultation</span>
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </section>

      <ConsultationModal
        isOpen={isConsultationOpen}
        onClose={() => setIsConsultationOpen(false)}
        selectedService={{ title: 'Business & HR Operations', category: 'OPERATIONS' }}
      />

      <AskGrowthoraModal
        isOpen={isAskOpen}
        onClose={() => setIsAskOpen(false)}
      />
    </div>
  );
}
