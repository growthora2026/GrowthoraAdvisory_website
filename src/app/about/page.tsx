import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Sparkles,
  Target,
  Eye,
  Rocket,
  Users,
  TrendingUp,
  ShieldCheck,
  Award,
  Globe2,
  Lightbulb,
  Handshake,
  Building2,
  Briefcase,
  Star,
  Play,
  Layers,
  HeartHandshake,
  CheckCircle2,
  Download,
  Compass,
  FolderGit2
} from "lucide-react";
import { LeadershipInteractiveSection } from "@/components/sections/LeadershipInteractiveSection";
import { AboutRecognitionSection } from "@/components/sections/AboutRecognitionSection";
import { BrandAmbassadorVideoSection } from "@/components/sections/BrandAmbassadorVideoSection";

export const metadata: Metadata = {
  title: "About Growthora Advisory | MSME & Startup Partner",
  description:
    "Learn about Growthora Advisory, its leadership, mission, vision and approach to helping startups and MSMEs access funding, compliance and growth support.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Growthora Advisory | MSME & Startup Partner",
    description:
      "Learn about Growthora Advisory, its leadership, mission, vision and approach to helping startups and MSMEs access funding, compliance and growth support.",
    url: "https://growthoraadvisory.com/about",
    type: "website",
  },
};

const aboutJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://growthoraadvisory.com/#organization",
      "name": "Growthora",
      "legalName": "Growthora Advisory Private Limited",
      "url": "https://growthoraadvisory.com/",
      "email": "info@growthoraadvisory.com",
      "telephone": "+91 90054 27979",
      "sameAs": [
        "https://www.linkedin.com/company/growthora-advisory-private-limited/"
      ],
      "areaServed": {
        "@type": "Country",
        "name": "India"
      },
      "founder": {
        "@id": "https://growthoraadvisory.com/about#nikhil-sankhala"
      },
      "employee": [
        {
          "@id": "https://growthoraadvisory.com/about#nikhil-sankhala"
        },
        {
          "@id": "https://growthoraadvisory.com/about#shashank-singh"
        },
        {
          "@id": "https://growthoraadvisory.com/about#raval-kunal"
        }
      ]
    },
    {
      "@type": "WebSite",
      "@id": "https://growthoraadvisory.com/#website",
      "url": "https://growthoraadvisory.com/",
      "name": "Growthora",
      "publisher": {
        "@id": "https://growthoraadvisory.com/#organization"
      },
      "inLanguage": "en-IN"
    },
    {
      "@type": "AboutPage",
      "@id": "https://growthoraadvisory.com/about#webpage",
      "url": "https://growthoraadvisory.com/about",
      "name": "About Growthora Advisory | MSME & Startup Partner",
      "description": "Learn about Growthora Advisory, its leadership, mission, vision and approach to helping startups and MSMEs access funding, compliance and growth support.",
      "isPartOf": {
        "@id": "https://growthoraadvisory.com/#website"
      },
      "about": {
        "@id": "https://growthoraadvisory.com/#organization"
      },
      "inLanguage": "en-IN",
      "breadcrumb": {
        "@id": "https://growthoraadvisory.com/about#breadcrumb"
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://growthoraadvisory.com/about#breadcrumb",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://growthoraadvisory.com/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "About",
          "item": "https://growthoraadvisory.com/about"
        }
      ]
    },
    {
      "@type": "Person",
      "@id": "https://growthoraadvisory.com/about#nikhil-sankhala",
      "name": "Nikhil Sankhala",
      "jobTitle": "Founder & CEO",
      "worksFor": {
        "@id": "https://growthoraadvisory.com/#organization"
      }
    },
    // {
    //   "@type": "Person",
    //   "@id": "https://growthoraadvisory.com/about#shashank-singh",
    //   "name": "Shashank Singh",
    //   "jobTitle": "Director - Strategy",
    //   "worksFor": {
    //     "@id": "https://growthoraadvisory.com/#organization"
    //   }
    // },
    // {
    //   "@type": "Person",
    //   "@id": "https://growthoraadvisory.com/about#raval-kunal",
    //   "name": "Raval Kunal",
    //   "jobTitle": "Director - Technology",
    //   "worksFor": {
    //     "@id": "https://growthoraadvisory.com/#organization"
    //   }
    // }
  ]
};

const VALUES = [
  {
    icon: Lightbulb,
    title: "Innovation",
    desc: "We support bold ideas and new ways of solving problems.",
    iconColor: "text-amber-500",
    iconBg: "bg-amber-50 border border-amber-100",
  },
  {
    icon: Handshake,
    title: "Collaboration",
    desc: "We grow stronger when we grow together.",
    iconColor: "text-orange-500",
    iconBg: "bg-orange-50 border border-orange-100",
  },
  {
    icon: Building2,
    title: "Trust",
    desc: "We build long-term relationships based on transparency and integrity.",
    iconColor: "text-blue-600",
    iconBg: "bg-blue-50 border border-blue-100",
  },
  {
    icon: Target,
    title: "Impact",
    desc: "We focus on creating real value for founders, investors and society.",
    iconColor: "text-rose-500",
    iconBg: "bg-rose-50 border border-rose-100",
  },
  {
    icon: Globe2,
    title: "Inclusivity",
    desc: "We believe in equal opportunities for every dreamer.",
    iconColor: "text-emerald-600",
    iconBg: "bg-emerald-50 border border-emerald-100",
  },
];

const PROCESS_STEPS = [
  {
    num: "01",
    title: "Support through proven recommendations",
    body: "We analyze your goals, evaluate opportunities and provide customized recommendations to help you grow.",
  },
  {
    num: "02",
    title: "Transparency at every step",
    body: "From initial discussion to final execution, we keep you informed so you always know where you stand.",
  },
  {
    num: "03",
    title: "One team accountable for the full outcome",
    body: "Our team works together to ensure your success, with complete ownership and commitment.",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-[#FFFFFF] text-slate-900 selection:bg-orange-500 selection:text-white font-sans antialiased overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutJsonLd) }}
      />

      {/* ─────────────────────────────────────────────────────────────
          1. HERO SECTION (Brand Ambassador & Historic Legacy Video on Top)
      ───────────────────────────────────────────────────────────── */}
      <BrandAmbassadorVideoSection />

      {/* ─────────────────────────────────────────────────────────────
          2. ONE ECOSYSTEM & LEADERSHIP
      ───────────────────────────────────────────────────────────── */}
      <section className="relative py-20 bg-gradient-to-b from-[#FFFFFF] via-[#FFFBF7] to-[#FAFAFA] overflow-hidden border-b border-slate-100">

        {/* Subtle Ambient Background Lighting */}
        <div className="absolute top-0 right-0 w-[550px] h-[550px] bg-orange-100/40 rounded-full blur-3xl pointer-events-none -z-10" />
        <div className="absolute top-1/4 left-0 w-80 h-80 bg-blue-50/50 rounded-full blur-3xl pointer-events-none -z-10" />

        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">

          {/* Top 2-Column Split: Headline + Narrative & CTAs */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start mb-14">

            {/* Left Column: Eyebrow + Headline */}
            <div className="lg:col-span-6 flex flex-col items-start text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-orange-200/90 text-[#FF5722] text-xs font-bold uppercase tracking-wider shadow-sm mb-5">
                <Sparkles className="w-3.5 h-3.5 text-[#FF5722]" />
                <span>Trusted One-Stop Growth Partner</span>
              </div>

              <h2 className="font-display text-4xl sm:text-5xl lg:text-[3.35rem] font-black text-[#0F172A] tracking-tight leading-[1.12]">
                One Ecosystem.<br />
                <span className="text-[#FF5722]">Many Support Routes.</span>
              </h2>
            </div>

            {/* Right Column: Narrative + Core Values + Buttons */}
            <div className="lg:col-span-6 flex flex-col items-start lg:pl-4">
              <p className="text-slate-600 text-[0.95rem] sm:text-base leading-relaxed font-medium mb-6">
                Growthora exists to redefine business advisory. We are not here to complete compliance — we are here to build enterprises. From incorporation to IPO, from local success to global expansion, we stand beside every founder with structure, speed, and trust.
              </p>

              {/* Core Values Tagline Strip */}
              <div className="flex flex-wrap items-center gap-3 text-xs font-black uppercase tracking-wider text-[#FF5722] mb-7">
                <span className="px-2.5 py-1 rounded-md bg-orange-50 border border-orange-100">⚡ Speed</span>
                <span className="text-slate-300">•</span>
                <span className="px-2.5 py-1 rounded-md bg-orange-50 border border-orange-100">✨ Simplicity</span>
                <span className="text-slate-300">•</span>
                <span className="px-2.5 py-1 rounded-md bg-orange-50 border border-orange-100">🔒 Trust</span>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3.5">
                <Link
                  href="/book-a-consultation"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#FF5722] hover:bg-[#E64A19] text-white text-sm font-bold shadow-[0_6px_20px_rgba(255,87,34,0.3)] hover:shadow-[0_10px_25px_rgba(255,87,34,0.4)] hover:-translate-y-0.5 transition-all active:scale-95"
                >
                  Get in Touch
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <a
                  href="/company-profile.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white text-slate-800 border border-slate-300 text-sm font-bold hover:bg-slate-50 hover:border-slate-400 transition-all active:scale-95 shadow-sm"
                >
                  <Download className="w-4 h-4 text-[#FF5722]" />
                  Download Company Profile (PDF)
                </a>
              </div>
            </div>

          </div>

          {/* Interactive Expandable Leadership Drawer Cards */}
          <LeadershipInteractiveSection />

        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          2. WHO WE ARE - GROWTHORA ADVISORY PRIVATE LIMITED
      ───────────────────────────────────────────────────────────── */}
      <section className="py-20 bg-white">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-[#F8FAFC] border border-slate-200/80 p-8 sm:p-12 lg:p-14 shadow-sm">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">

              {/* Left Column */}
              <div className="lg:col-span-5 flex flex-col justify-center">
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-slate-200 text-slate-600 text-xs font-semibold mb-4 w-fit shadow-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-500" />
                  <span>Who We Are</span>
                </div>

                <h2 className="font-display text-2xl sm:text-3xl lg:text-[2.2rem] font-bold text-slate-900 tracking-tight leading-tight mb-4">
                  Growthora Advisory Private Limited
                </h2>

                <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-normal">
                  We are a strategic advisory and business enablement platform, helping startups and entrepreneurs access funding, mentorship, network and growth opportunities.
                </p>
              </div>

              {/* Right Column: 3 Paragraphs */}
              <div className="lg:col-span-7 flex flex-col justify-center space-y-4 text-slate-600 text-sm sm:text-[0.95rem] leading-relaxed">
                <p>
                  Growthora was built to bridge the gap between innovative ideas and the resources they need to succeed. Through our ecosystem of investors, mentors, industry experts and partners, we help startups turn their vision into reality.
                </p>
                <p className="font-semibold text-slate-800">
                  We don't just provide funding and support — we create lasting value by connecting you with the right people, platforms and opportunities.
                </p>
                <p>
                  Today, Growthora is a trusted partner for founders, investors and businesses looking to make a real impact in the startup ecosystem.
                </p>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          3. HONOURS, AWARDS & RECOGNITIONS (WITH VIEWPORT VIDEO)
      ───────────────────────────────────────────────────────────── */}
      <AboutRecognitionSection />



      {/* ─────────────────────────────────────────────────────────────
          4. OUR MISSION & VISION
      ───────────────────────────────────────────────────────────── */}
      <section className="py-20 bg-[#FAFAFA] border-t border-slate-100">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">

          {/* Eyebrow & Header */}
          <div className="max-w-2xl mb-12">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-orange-200/80 text-[#FF5722] text-xs font-semibold tracking-tight shadow-sm mb-4">
              <span className="w-2 h-2 rounded-full bg-[#FF5722]" />
              <span>Our Mission & Vision</span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight leading-tight mb-4">
              Building a more accessible and inclusive startup ecosystem.
            </h2>

            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              We aim to remove barriers, create opportunities and empower every founder — no matter where they are in their journey.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">

            {/* Two Cards: Mission & Vision */}
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">

              {/* Mission Card */}
              <div className="rounded-2xl bg-white border border-slate-200 p-7 shadow-sm hover:shadow-md hover:border-orange-200 transition-all">
                <div className="w-12 h-12 rounded-xl bg-orange-50 border border-orange-100 flex items-center justify-center text-orange-500 mb-5">
                  <Target className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">Our Mission</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  To provide startups, investors and businesses with the tools, connections and resources they need to grow and succeed.
                </p>
              </div>

              {/* Vision Card */}
              <div className="rounded-2xl bg-white border border-slate-200 p-7 shadow-sm hover:shadow-md hover:border-orange-200 transition-all">
                <div className="w-12 h-12 rounded-xl bg-orange-50 border border-orange-100 flex items-center justify-center text-orange-500 mb-5">
                  <Eye className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">Our Vision</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  To become the most trusted and comprehensive platform for startup growth and business enablers, globally.
                </p>
              </div>

            </div>

            {/* Right Side: Stylish Script Typography */}
            <div className="lg:col-span-4 flex items-center justify-center lg:justify-end py-6 lg:py-0">
              <div className="text-right">
                <p className="font-serif italic text-2xl sm:text-3xl lg:text-[2.2rem] font-bold text-[#1E3A8A] leading-tight select-none">
                  Empowering<br />
                  <span className="text-[#0F172A]">Innovators.</span><br />
                  <span className="text-[#FF5722]">Building</span><br />
                  Tomorrow.
                </p>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          4. WHAT DRIVES US (OUR VALUES)
      ───────────────────────────────────────────────────────────── */}
      <section className="py-20 bg-white border-t border-slate-100">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">

          {/* Header */}
          <div className="mb-12">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-50 border border-orange-200/80 text-[#FF5722] text-xs font-semibold tracking-tight mb-3">
              <span className="w-2 h-2 rounded-full bg-[#FF5722]" />
              <span>Our Values</span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight mb-2">
              What Drives Us
            </h2>

            <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-xl">
              Our values shape the way we work, the people we build with, and the impact we create.
            </p>
          </div>

          {/* 5 Cards Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {VALUES.map((val, idx) => {
              const Icon = val.icon;
              return (
                <div
                  key={idx}
                  className="rounded-2xl bg-[#FAFAFA] border border-slate-200/90 p-6 shadow-sm hover:shadow-md hover:border-orange-300 hover:bg-white hover:-translate-y-1 transition-all flex flex-col"
                >
                  <div className={`w-11 h-11 rounded-xl ${val.iconBg} flex items-center justify-center ${val.iconColor} mb-5`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-slate-900 mb-2">{val.title}</h3>
                  <p className="text-slate-500 text-xs sm:text-[13px] leading-relaxed">
                    {val.desc}
                  </p>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          5. HOW THE WORK GETS DONE (OUR PROCESS)
      ───────────────────────────────────────────────────────────── */}
      <section className="py-20 bg-[#FAFAFA] border-t border-slate-100">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-16">

            {/* Left Header */}
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-orange-200/80 text-[#FF5722] text-xs font-semibold tracking-tight shadow-sm mb-4">
                <span className="w-2 h-2 rounded-full bg-[#FF5722]" />
                <span>Our Process</span>
              </div>

              <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight leading-tight mb-4">
                How the work<br />gets done.
              </h2>

              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                We follow a simple, transparent and people-first approach to turn ideas into impact.
              </p>
            </div>

            {/* Right Connected Timeline */}
            <div className="lg:col-span-7 relative pl-4 sm:pl-8">

              {/* Vertical Orange Line */}
              <div className="absolute left-[29px] sm:left-[45px] top-6 bottom-6 w-[2px] bg-orange-200" />

              <div className="space-y-8 relative">
                {PROCESS_STEPS.map((step, idx) => (
                  <div key={idx} className="flex items-start gap-4 sm:gap-6 relative">
                    {/* Number Badge */}
                    <div className="w-10 h-10 rounded-full bg-[#FF5722] text-white text-xs font-bold flex items-center justify-center shrink-0 shadow-md ring-4 ring-orange-50">
                      {step.num}
                    </div>

                    {/* Step Content */}
                    <div className="pt-1">
                      <h3 className="text-base font-bold text-slate-900 mb-1.5">
                        {step.title}
                      </h3>
                      <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                        {step.body}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

            </div>

          </div>

          {/* Two Interactive Business Highlight Action Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {/* Card 1: Funding & Strategic Advisory */}
            <Link
              href="/services/funding"
              className="relative rounded-3xl overflow-hidden bg-[#0A1120] border border-slate-800/80 p-8 text-white shadow-xl flex flex-col justify-between group hover:border-orange-500/50 hover:shadow-[0_12px_35px_rgba(255,87,34,0.15)] transition-all duration-300 -translate-y-0 hover:-translate-y-1"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-950/40 via-[#0A1120] to-[#0A1120] pointer-events-none" />
              <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/10 rounded-full blur-3xl group-hover:bg-orange-500/20 transition-all pointer-events-none" />

              <div className="relative z-10 mb-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/10 text-xs text-orange-400 font-bold uppercase tracking-wider mb-4">
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-400 animate-pulse" />
                  <span>Funding & Strategic Advisory</span>
                </div>

                <h3 className="text-xl sm:text-2xl font-black text-white leading-snug mb-3 group-hover:text-orange-400 transition-colors">
                  Empowering Indian entrepreneurs to secure funding & scale.
                </h3>

                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed font-normal">
                  Access collateral-free CGTMSE loans, MSME subsidies, VC/angel investor decks, and tailored capital advisory under one roof.
                </p>
              </div>

              <div className="relative z-10 flex items-center justify-between pt-4 border-t border-white/10">
                <span className="text-xs sm:text-sm font-bold text-slate-200 group-hover:text-white transition-colors">
                  Explore Funding Solutions
                </span>
                <div className="w-10 h-10 rounded-full bg-[#FF5722] group-hover:bg-[#E64A19] flex items-center justify-center text-white shrink-0 group-hover:scale-110 group-hover:translate-x-1 transition-all shadow-md">
                  <ArrowRight className="w-5 h-5" />
                </div>
              </div>
            </Link>

            {/* Card 2: 1-on-1 Consultation & Execution Engine */}
            <Link
              href="/book-a-consultation"
              className="relative rounded-3xl overflow-hidden bg-[#0A1120] border border-slate-800/80 p-8 text-white shadow-xl flex flex-col justify-between group hover:border-orange-500/50 hover:shadow-[0_12px_35px_rgba(255,87,34,0.15)] transition-all duration-300 -translate-y-0 hover:-translate-y-1"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-purple-950/30 via-[#0A1120] to-[#0A1120] pointer-events-none" />
              <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/10 rounded-full blur-3xl group-hover:bg-orange-500/20 transition-all pointer-events-none" />

              <div className="relative z-10 mb-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/10 text-xs text-orange-400 font-bold uppercase tracking-wider mb-4">
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-400 animate-pulse" />
                  <span>Execution & Growth Engine</span>
                </div>

                <h3 className="text-xl sm:text-2xl font-black text-white leading-snug mb-3 group-hover:text-orange-400 transition-colors">
                  Your focus on your vision. We build the engine.
                </h3>

                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed font-normal">
                  From statutory incorporation and tax compliance to digital branding and full operational execution — driven by one dedicated team.
                </p>
              </div>

              <div className="relative z-10 flex items-center justify-between pt-4 border-t border-white/10">
                <span className="text-xs sm:text-sm font-bold text-slate-200 group-hover:text-white transition-colors">
                  Book Free Consultation
                </span>
                <div className="w-10 h-10 rounded-full bg-[#FF5722] group-hover:bg-[#E64A19] flex items-center justify-center text-white shrink-0 group-hover:scale-110 group-hover:translate-x-1 transition-all shadow-md">
                  <ArrowRight className="w-5 h-5" />
                </div>
              </div>
            </Link>

          </div>

        </div>
      </section>

    </div>
  );
}
