"use client";

import Link from "next/link";
import { useState, useMemo, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { DASHBOARD_SCHEMES } from "@/lib/dashboardData";
import { SCHEMES } from "@/lib/site";
import { CTABand } from "@/components/sections/CTABand";

// Map each scheme's slug to its tag from site.ts for dropdown filtering
const SLUG_TO_SITE_TAG = new Map<string, string>(
  SCHEMES.map(s => [s.slug, s.tag])
);

// 10 Comprehensive FAQs for Government Schemes
const SCHEMES_FAQS = [
  {
    question: "What are the most popular government schemes available for MSMEs and startups in India?",
    answer: "The government offers numerous flagship programs including PMEGP (Prime Minister Employment Generation Programme) for up to 35% capital subsidy, CGTMSE for collateral-free credit up to ₹5 Crore, Pradhan Mantri Mudra Yojana (PMMY) for micro-loans up to ₹20 Lakhs, Stand-Up India for SC/ST and Women entrepreneurs, and the Startup India Seed Fund Scheme (SISFS) for early-stage validation."
  },
  {
    question: "How do I know if my business qualifies for government subsidies or grants?",
    answer: "Eligibility is assessed based on your enterprise category (Micro, Small, or Medium via Udyam registration), business sector (Manufacturing, Service, Agriculture, or Tech), project location (Rural or Urban), promoter background, and investment in plant & machinery. Growthora offers a free eligibility assessment to map exact qualification criteria for your enterprise."
  },
  {
    question: "What is the difference between a government grant, subsidy, and a collateral-free loan?",
    answer: "Grants are non-repayable financial assistances provided for specific goals like R&D and innovation. Subsidies are direct financial discounts or rebates on capital machinery, interest payments, or industrial power. Collateral-Free Loans (such as under CGTMSE or Mudra) are bank term loans and working capital facilities backed by a government guarantee without pledging personal property."
  },
  {
    question: "Is personal collateral or security required to get a loan under CGTMSE?",
    answer: "No. The Credit Guarantee Fund Trust for Micro and Small Enterprises (CGTMSE) provides credit guarantee coverage up to ₹500 Lakhs (₹5 Crore), enabling eligible businesses to secure term loans and working capital from member banks without offering third-party guarantee or tangible collateral security."
  },
  {
    question: "What documents are required to apply for government business schemes?",
    answer: "Standard documentation includes: Udyam Registration Certificate, Business PAN & GST Registration, 3 Years ITR / Audited Balance Sheets (for existing businesses), Bank Account Statements (last 6-12 months), Detailed Project Report (DPR) with financial projections, and KYC documents of business directors/partners."
  },
  {
    question: "How much capital subsidy can I receive under the PMEGP scheme?",
    answer: "Under PMEGP, beneficiaries in urban areas receive 15% (General) or 25% (Special Categories) subsidy, while in rural areas the subsidy is 25% (General) or 35% (Special Categories). The maximum eligible project cost is ₹50 Lakhs for manufacturing units and ₹20 Lakhs for service sector enterprises."
  },
  {
    question: "Can a newly registered startup or greenfield project apply for government funding?",
    answer: "Yes! Several schemes specifically cater to greenfield projects and early-stage ventures, such as PMEGP for setting up new enterprises, Startup India Seed Fund Scheme (SISFS) for incubation and prototyping, Stand-Up India for new greenfield units, and Mudra Shishu/Kishore loans."
  },
  {
    question: "How long does the approval and disbursement process typically take?",
    answer: "Processing times vary between 15 to 45 working days depending on the specific scheme, nodal agency (e.g., KVIC, SIDBI, NSIC), and the partner bank, provided a bankable Detailed Project Report (DPR) and verified paperwork are submitted accurately."
  },
  {
    question: "Can an enterprise benefit from multiple government schemes simultaneously?",
    answer: "Yes, businesses can combine complementary schemes—for example, obtaining a CGTMSE collateral-free loan for equipment purchase alongside state-level electricity/stamp duty subsidies and export promotion incentives, provided there is no duplication of funding on the exact same capital expense."
  },
  {
    question: "How does Growthora assist businesses in claiming government schemes & subsidies?",
    answer: "Growthora provides end-to-end advisory: comprehensive eligibility mapping, drafting bank-grade Detailed Project Reports (DPR), document compliance verification, government portal submission, liaisoning with nodal agencies and financial institutions, and continuous tracking until final disbursement into your account."
  }
];

// --- Icons ---
function StarIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" className="text-brass-400">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
    </svg>
  );
}

// --- Card Component Matching User Reference Design ---
function SchemeCard({ scheme, onGetEnquiry }: { scheme: any, onGetEnquiry: (s: any) => void }) {
  return (
    <div
      className="
    group relative flex h-full flex-col overflow-hidden
    rounded-[32px]
    border border-[#EEEDF2]
    bg-white
    p-7 sm:p-8
    shadow-[0_8px_30px_rgba(25,15,45,0.04)]
    transition-all duration-500
    hover:-translate-y-1.5
    hover:shadow-[0_20px_45px_rgba(25,15,45,0.09)]
  "
    >
      {/* =====================================================
      TOP RIGHT DECORATIVE BACKGROUND SWOOSH & DOTS
  ===================================================== */}
      <div className="pointer-events-none absolute right-0 top-0 h-[210px] w-[230px] overflow-hidden rounded-tr-[32px]">
        <svg viewBox="0 0 230 210" fill="none" className="absolute right-0 top-0 h-full w-full">
          <defs>
            <linearGradient id={`cardSwoosh-${scheme.slug}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#8A63D2" stopOpacity="0.14" />
              <stop offset="55%" stopColor="#C8A5E8" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#FF9E66" stopOpacity="0.26" />
            </linearGradient>
          </defs>
          <path
            d="M135 0 C135 65, 168 135, 230 155 L230 0 Z"
            fill={`url(#cardSwoosh-${scheme.slug})`}
          />
          <path
            d="M175 0 C175 50, 195 95, 230 110 L230 0 Z"
            fill="rgba(255, 165, 110, 0.18)"
          />
        </svg>

        {/* 3 x 3 Dot Grid */}
        <div className="absolute right-10 top-7 grid grid-cols-3 gap-2 opacity-50">
          {Array.from({ length: 9 }).map((_, index) => (
            <span
              key={index}
              className="h-[4.5px] w-[4.5px] rounded-full bg-[#8A79A8]"
            />
          ))}
        </div>
      </div>

      {/* =====================================================
      HEADER (Icon + Title + Category & Fund Tags)
  ===================================================== */}
      <div className="relative z-10 flex items-start gap-4 sm:gap-5">

        {/* Scheme Icon */}
        <div
          className="
        flex h-[66px] w-[66px] shrink-0
        items-center justify-center
        rounded-[22px]
        border border-[#E7E2F5]
        bg-[#F5F2FC]
        shadow-xs
        transition-transform duration-300
        group-hover:scale-105
      "
        >
          <svg
            className="h-8 w-8 text-[#2A1F52]"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="1.6"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="
            M19 21V5
            a2 2 0 00-2-2H7
            a2 2 0 00-2 2v16
            m14 0h2
            m-2 0h-5
            m-9 0H3
            m2 0h5
            M9 7h1
            m-1 4h1
            m4-4h1
            m-1 4h1
            m-5 10v-5
            a1 1 0 011-1h2
            a1 1 0 011 1v5
            m-4 0h4
          "
            />
          </svg>
        </div>

        {/* Scheme Name + Tags */}
        <div className="min-w-0 flex-1 pt-0.5">

          <h3
            className="
          text-[1.45rem] sm:text-[1.65rem]
          font-bold
          leading-[1.15]
          tracking-tight
          text-[#100C2A]
          line-clamp-2
        "
          >
            {scheme.name}
          </h3>

          <div className="mt-3 flex flex-wrap gap-2.5">

            {/* Scheme Tag / Capital Badge */}
            <span
              className="
            inline-flex items-center gap-1.5
            rounded-full
            border border-[#FDE0CB]
            bg-[#FFF4EB]
            px-3.5 py-1.5
            text-[0.7rem]
            font-bold uppercase
            tracking-[0.08em]
            text-[#4A3222]
          "
            >
              <svg className="w-3.5 h-3.5 text-[#5C3D2E] shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 21h18M5 21V9l7-5 7 5v12M9 21v-6h6v6M7 10h10" />
              </svg>
              <span>{scheme.tag}</span>
            </span>

            {/* Fund Type / Subsidy Badge */}
            <span
              className="
            inline-flex items-center gap-1.5
            rounded-full
            border border-[#FDE0CB]
            bg-[#FFF4EB]
            px-3.5 py-1.5
            text-[0.7rem]
            font-bold uppercase
            tracking-[0.08em]
            text-[#4A3222]
          "
            >
              <svg className="w-3.5 h-3.5 text-[#5C3D2E] shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
                <polygon points="12 2 15 5 19 5 19 9 22 12 19 15 19 19 15 19 12 22 9 19 5 19 5 15 2 12 5 9 5 5 9 5 12 2" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 15L15 9M9.5 9.5h.01M14.5 14.5h.01" />
              </svg>
              <span>{scheme.fundType}</span>
            </span>

          </div>
        </div>
      </div>

      {/* =====================================================
      ABOUT THE SCHEME
  ===================================================== */}
      <div className="relative z-10 mt-7">

        <div className="flex gap-3.5 items-start">

          {/* Info Icon */}
          <div
            className="
          flex h-10 w-10 shrink-0
          items-center justify-center
          rounded-2xl
          border border-[#E7E2F5]
          bg-[#F5F2FC]
        "
          >
            <svg
              className="h-5 w-5 text-[#58328B]"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <circle
                cx="12"
                cy="12"
                r="9"
              />
              <path
                strokeLinecap="round"
                strokeWidth="1.8"
                d="M12 11v5m0-8h.01"
              />
            </svg>
          </div>

          <div className="min-w-0 flex-1 pt-0.5">

            <h4
              className="
            text-[0.74rem]
            font-bold uppercase
            tracking-[0.08em]
            text-[#58328B]
          "
            >
              About The Scheme
            </h4>

            <p
              className="
            mt-2
            text-[0.92rem]
            font-normal
            leading-[1.6]
            text-[#4A4759]
            line-clamp-3
          "
            >
              {scheme.about.split(" - ")[0] || scheme.about}
            </p>

          </div>
        </div>
      </div>

      {/* =====================================================
      KEY BENEFITS
  ===================================================== */}
      {scheme.about.includes(" - ") && (
        <div className="relative z-10 mt-6">

          <div className="flex gap-3.5 items-start">

            {/* Benefit Icon */}
            <div
              className="
            flex h-10 w-10 shrink-0
            items-center justify-center
            rounded-2xl
            border border-[#FCDCC5]
            bg-[#FFF2E8]
          "
            >
              <svg
                className="h-5 w-5 text-[#F26522]"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"
                />
                <polygon
                  points="12 7 13.5 10 17 10.5 14.5 13 15 16.5 12 15 9 16.5 9.5 13 7 10.5 10.5 10 12 7"
                  fill="#F26522"
                  stroke="none"
                />
              </svg>
            </div>

            <div className="min-w-0 flex-1 pt-0.5">

              <h4
                className="
              text-[0.74rem]
              font-bold uppercase
              tracking-[0.08em]
              text-[#F26522]
            "
              >
                Key Benefits
              </h4>

              <div
                className="
              mt-2.5
              rounded-[18px]
              border border-[#FADECB]
              bg-[#FFF7F0]
              px-4 py-3
            "
              >
                <p
                  className="
                text-[0.90rem]
                font-medium
                leading-[1.5]
                text-[#1E1B26]
                line-clamp-2
              "
                >
                  {scheme.about.split(" - ")[1]}
                </p>
              </div>

            </div>
          </div>
        </div>
      )}

      {/* =====================================================
      FUNDING + DEADLINE
  ===================================================== */}
      <div
        className="
      relative z-10
      mt-6
      grid grid-cols-1 gap-5
      border-y border-[#EDEDF2]
      py-5
      sm:grid-cols-2
    "
      >

        {/* Funding Organization */}
        <div
          className="
        flex items-center gap-3.5
        sm:border-r
        sm:border-[#EDEDF2]
        sm:pr-5
      "
        >

          <div
            className="
          flex h-11 w-11 shrink-0
          items-center justify-center
          rounded-2xl
          border border-[#E7E2F5]
          bg-[#F5F2FC]
        "
          >
            <svg
              className="h-5 w-5 text-[#58328B]"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="
              M3 21h18
              M5 21V9
              l7-5
              7 5v12
              M9 21v-6h6v6
              M7 10h10
            "
              />
            </svg>
          </div>

          <div className="min-w-0">

            <p
              className="
            text-[0.66rem]
            font-bold uppercase
            tracking-[0.1em]
            text-[#58328B]
          "
            >
              Funding Org
            </p>

            <p
              className="
            mt-1
            text-[1.02rem]
            font-bold
            text-[#100C2A]
            line-clamp-1
          "
            >
              {scheme.fundingOrg}
            </p>

          </div>
        </div>

        {/* Deadline */}
        <div className="flex items-center gap-3.5">

          <div
            className="
          flex h-11 w-11 shrink-0
          items-center justify-center
          rounded-2xl
          border border-[#E7E2F5]
          bg-[#F5F2FC]
        "
          >
            <svg
              className="h-5 w-5 text-[#58328B]"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <rect
                x="3"
                y="5"
                width="18"
                height="16"
                rx="3"
              />
              <path
                strokeLinecap="round"
                d="M16 3v4M8 3v4M3 10h18"
              />
              <circle cx="8" cy="14" r="0.85" fill="#58328B" />
              <circle cx="12" cy="14" r="0.85" fill="#58328B" />
              <circle cx="16" cy="14" r="0.85" fill="#58328B" />
              <circle cx="8" cy="17" r="0.85" fill="#58328B" />
              <circle cx="12" cy="17" r="0.85" fill="#58328B" />
            </svg>
          </div>

          <div className="min-w-0">

            <p
              className="
            text-[0.66rem]
            font-bold uppercase
            tracking-[0.1em]
            text-[#58328B]
          "
            >
              Deadline
            </p>

            <p
              className="
            mt-1
            text-[0.92rem]
            font-bold
            leading-[1.4]
            text-[#100C2A]
            line-clamp-2
          "
            >
              {scheme.deadline}
            </p>

          </div>
        </div>

      </div>

      {/* =====================================================
      CTA BUTTONS (Read More & Contact Details)
  ===================================================== */}
      <div
        className="
      relative z-10
      mt-5
      grid grid-cols-1 gap-3.5
      sm:grid-cols-2
    "
      >

        {/* Read More */}
        <Link
          href={`/govtschemes/${scheme.slug}`}
          className="
        flex items-center justify-center gap-2.5
        rounded-[16px]
        bg-gradient-to-r
        from-[#E64A19] via-[#D84315] to-[#BF360C]
        px-6 py-3.5
        text-center
        text-[0.92rem]
        font-bold
        text-white
        shadow-[0_6px_18px_rgba(191,54,12,0.35)]
        transition-all duration-300
        hover:from-[#D84315] hover:via-[#BF360C] hover:to-[#9F2B07]
        hover:shadow-[0_10px_24px_rgba(191,54,12,0.45)]
      "
        >
          <span>Read More</span>

          <svg
            className="
          h-4 w-4
          transition-transform duration-300
          group-hover:translate-x-1
        "
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2.5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9 5l7 7-7 7"
            />
          </svg>
        </Link>

        {/* Get Consultation */}
        <button
          type="button"
          onClick={() => onGetEnquiry(scheme)}
          className="
        group/btn
        flex items-center justify-center gap-2
        rounded-[16px]
        border-[1.5px] border-[#E64A19]
        bg-orange-50/80
        px-5 py-3.5
        text-center
        text-[0.92rem]
        font-bold
        text-[#D84315]
        transition-all duration-300
        hover:bg-gradient-to-r hover:from-[#E64A19] hover:to-[#BF360C]
        hover:text-white
        hover:shadow-[0_8px_20px_rgba(230,74,25,0.3)]
        cursor-pointer
      "
        >
          <span>Get Consultation</span>

          <svg
            className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2.5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9 5l7 7-7 7"
            />
          </svg>
        </button>

      </div>

      {/* =====================================================
      REVIEW FOOTER
  ===================================================== */}
      <div
        className="
      relative z-10
      mt-5
      flex items-center gap-2
      text-[0.82rem]
      text-[#4A4759]
    "
      >

        {/* Solid Star */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="#F26522"
          className="shrink-0"
        >
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>

        <span className="font-bold text-[#100C2A]">
          --
        </span>

        <span className="text-[#6A6778]">/10</span>

        <span
          className="
        ml-2
        cursor-pointer
        font-semibold
        text-[#F26522]
        underline
        decoration-dashed
        decoration-[#F26522]/60
        underline-offset-4
        transition-colors
        hover:text-[#D85414]
      "
        >
          Add review
        </span>

      </div>

    </div>
  );
}

// --- Modal Component with Sanity Integration ---
function InquiryModal({ scheme, onClose }: { scheme: any; onClose: () => void }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [message, setMessage] = useState("");
  const [botcheck, setBotcheck] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    document.body.style.overflow = "hidden";
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  if (!scheme) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const cleanName = name.trim();
    const cleanPhone = phone.replace(/\D/g, "");
    const cleanEmail = email.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;

    // 1. Name Validation
    if (!cleanName || cleanName.length < 2) {
      setError("Please enter your Full Name (at least 2 characters).");
      return;
    }

    // 2. Phone Number Validation (strictly 10 digits)
    if (!cleanPhone) {
      setError("Please enter your 10-digit Mobile Number.");
      return;
    }
    if (cleanPhone.length !== 10) {
      setError(`Phone number must be exactly 10 digits (currently ${cleanPhone.length} digits).`);
      return;
    }
    if (!/^[6-9]\d{9}$/.test(cleanPhone)) {
      setError("Please enter a valid 10-digit Indian mobile number starting with 6, 7, 8, or 9.");
      return;
    }

    // 3. Email Validation (standard email regex)
    if (!cleanEmail) {
      setError("Please enter your Email Address.");
      return;
    }
    if (!emailRegex.test(cleanEmail)) {
      setError("Please enter a valid email address (e.g. name@company.com).");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: cleanName,
          phone: cleanPhone,
          email: cleanEmail,
          company: company.trim(),
          stage: "Govt Scheme Consultation",
          message: message.trim()
            ? `${message.trim()} (Scheme: ${scheme.name} | Tag: ${scheme.tag || "Govt Scheme"})`
            : `Consultation request for ${scheme.name} (${scheme.tag || "Govt Scheme"})`,
          formName: `Govt Scheme Consultation: ${scheme.name}`,
          sourceUrl: typeof window !== "undefined" ? window.location.href : "/govtschemes",
          botcheck,
        }),
      });

      const json = await res.json();
      if (!res.ok || json.error) {
        throw new Error(json.error || "Failed to submit request.");
      }

      setSuccess(true);
    } catch (err: any) {
      setError(err?.message || "Something went wrong. Please try again or call our helpline.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-[99999] flex min-h-screen items-center justify-center bg-[#100C2A]/60 p-2 sm:p-4 backdrop-blur-md transition-all duration-300 overflow-y-auto overscroll-contain animate-fade-in"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="
          group relative w-full max-w-[390px] sm:max-w-[410px] max-h-[calc(100dvh-1.5rem)] sm:max-h-[88dvh] overflow-y-auto overscroll-contain custom-scrollbar
          rounded-[22px] border border-[#EEEDF2]
          bg-white p-4 sm:p-5
          shadow-[0_20px_60px_rgba(25,15,45,0.22)]
          transform transition-all animate-fade-in-up my-auto
        "
      >
        {/* =====================================================
            TOP RIGHT SIGNATURE SWOOSH & 3x3 DOT GRID
        ===================================================== */}
        <div className="pointer-events-none absolute right-0 top-0 h-[130px] w-[140px] overflow-hidden rounded-tr-[22px]">
          <svg viewBox="0 0 230 210" fill="none" className="absolute right-0 top-0 h-full w-full">
            <defs>
              <linearGradient id="modalThemeSwoosh" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#8A63D2" stopOpacity="0.16" />
                <stop offset="55%" stopColor="#C8A5E8" stopOpacity="0.13" />
                <stop offset="100%" stopColor="#FF9E66" stopOpacity="0.28" />
              </linearGradient>
            </defs>
            <path d="M135 0 C135 65, 168 135, 230 155 L230 0 Z" fill="url(#modalThemeSwoosh)" />
            <path d="M175 0 C175 50, 195 95, 230 110 L230 0 Z" fill="rgba(255, 165, 110, 0.20)" />
          </svg>

          {/* 3x3 Dot Grid */}
          <div className="absolute right-5 top-4 grid grid-cols-3 gap-1.5 opacity-50">
            {Array.from({ length: 9 }).map((_, i) => (
              <span key={i} className="h-[3px] w-[3px] rounded-full bg-[#8A79A8]" />
            ))}
          </div>
        </div>

        {/* Top Header Row: Icon + Badges + Close Button */}
        <div className="relative z-10 flex items-start justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0 pr-1">
            {/* Scheme Icon */}
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[12px] border border-[#E7E2F5] bg-[#F5F2FC] shadow-xs">
              <svg className="h-4.5 w-4.5 text-[#2A1F52]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>

            {/* Badges */}
            <div className="flex flex-wrap items-center gap-1 min-w-0">
              <span className="inline-flex items-center gap-1 rounded-full border border-[#FDE0CB] bg-[#FFF4EB] px-2 py-0.5 text-[0.62rem] font-bold uppercase tracking-[0.05em] text-[#4A3222] truncate">
                <span className="h-1.5 w-1.5 rounded-full bg-[#E64A19] shrink-0" />
                <span className="truncate">{scheme.tag || "Govt Scheme"}</span>
              </span>
              {scheme.fundType && (
                <span className="inline-flex items-center rounded-full border border-[#E7E2F5] bg-[#F5F2FC] px-1.5 py-0.5 text-[0.6rem] font-bold uppercase tracking-[0.05em] text-[#58328B] truncate">
                  {scheme.fundType}
                </span>
              )}
            </div>
          </div>

          {/* Close Button */}
          <button
            onClick={onClose}
            aria-label="Close dialog"
            className="flex h-7.5 w-7.5 shrink-0 items-center justify-center rounded-full border border-[#EEEDF2] bg-[#FAF9FC] text-[#6A6778] hover:bg-[#F5F2FC] hover:text-[#100C2A] transition-all cursor-pointer shadow-xs"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* Scheme Title & Heading */}
        <div className="relative z-10 mt-2.5">
          <h3 className="text-[1.1rem] sm:text-[1.18rem] font-bold leading-[1.2] tracking-tight text-[#100C2A] line-clamp-2">
            {scheme.name}
          </h3>
          <p className="mt-0.5 text-[0.76rem] text-[#6A6778] leading-tight">
            Free eligibility assessment & advisory support.
          </p>
        </div>

        {/* Divider */}
        <div className="relative z-10 my-2.5 border-t border-[#EDEDF2]" />

        {/* Modal Form Content */}
        <div className="relative z-10">
          {success ? (
            <div className="flex flex-col items-center justify-center text-center py-4 px-2 rounded-2xl bg-[#FFF8F4] border border-[#FDE0CB] animate-fade-in-up">
              <div className="w-10 h-10 bg-gradient-to-r from-[#E64A19] to-[#BF360C] text-white rounded-full flex items-center justify-center mb-2 shadow-md shadow-orange-500/25">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
              <h4 className="text-base font-bold text-[#100C2A] mb-1">Consultation Booked!</h4>
              <p className="text-[0.76rem] text-[#4A4759] mb-3 leading-relaxed max-w-xs">
                Thank you, <strong className="text-[#100C2A]">{name || "Valued Client"}</strong>! Our specialist will review your eligibility for <strong className="text-[#E64A19]">{scheme.name}</strong> and contact you within 24 hours.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-2 bg-gradient-to-r from-[#E64A19] via-[#D84315] to-[#BF360C] text-white text-xs font-bold rounded-[12px] shadow-[0_4px_14px_rgba(191,54,12,0.3)] hover:shadow-[0_8px_18px_rgba(191,54,12,0.4)] transition-all cursor-pointer"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-2.5">
              {/* Honeypot field for bot protection */}
              <input
                type="text"
                name="botcheck"
                value={botcheck}
                onChange={(e) => setBotcheck(e.target.value)}
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
                style={{ display: "none" }}
              />

              {error && (
                <div className="p-2 text-xs font-semibold text-red-700 bg-red-50 border border-red-200 rounded-xl flex items-center gap-2">
                  <svg className="w-4 h-4 text-red-600 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                  <span>{error}</span>
                </div>
              )}

              <div>
                <label className="text-[0.68rem] font-bold uppercase tracking-[0.06em] text-[#58328B] block mb-0.5">
                  Full Name <span className="text-[#E64A19]">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Rajesh Kumar"
                  className="w-full px-3 py-1.5 text-[0.84rem] text-[#100C2A] bg-[#FAF9FC] focus:bg-white rounded-xl border border-[#E2DFEC] focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-[#E64A19] transition-all placeholder:text-[#9A96A8]"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-0.5">
                  <label className="text-[0.68rem] font-bold uppercase tracking-[0.06em] text-[#58328B]">
                    Phone Number <span className="text-[#E64A19]">*</span>
                  </label>
                  <span className="text-[0.64rem] text-[#8A79A8] font-bold">
                    {phone.length}/10 digits
                  </span>
                </div>
                <div className="relative flex items-center">
                  <span className="absolute left-2 text-[0.72rem] font-bold text-[#58328B] bg-[#F5F2FC] px-1.5 py-0.5 rounded-md border border-[#E7E2F5] select-none">
                    +91
                  </span>
                  <input
                    type="tel"
                    inputMode="numeric"
                    pattern="[0-9]*"
                    maxLength={10}
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
                    placeholder="9876543210"
                    className="w-full pl-12 pr-3 py-1.5 text-[0.84rem] font-semibold text-[#100C2A] bg-[#FAF9FC] focus:bg-white rounded-xl border border-[#E2DFEC] focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-[#E64A19] transition-all placeholder:text-[#9A96A8]"
                  />
                </div>
              </div>

              <div>
                <label className="text-[0.68rem] font-bold uppercase tracking-[0.06em] text-[#58328B] block mb-0.5">
                  Email Address <span className="text-[#E64A19]">*</span>
                </label>
                <input
                  type="email"
                  inputMode="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="rajesh@company.com"
                  className="w-full px-3 py-1.5 text-[0.84rem] text-[#100C2A] bg-[#FAF9FC] focus:bg-white rounded-xl border border-[#E2DFEC] focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-[#E64A19] transition-all placeholder:text-[#9A96A8]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <div>
                  <label className="text-[0.68rem] font-bold uppercase tracking-[0.06em] text-[#58328B] block mb-0.5">
                    Company Name
                  </label>
                  <input
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="e.g. Apex Industries"
                    className="w-full px-2.5 py-1.5 text-xs text-[#100C2A] bg-[#FAF9FC] focus:bg-white rounded-xl border border-[#E2DFEC] focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-[#E64A19] transition-all placeholder:text-[#9A96A8]"
                  />
                </div>
                <div>
                  <label className="text-[0.68rem] font-bold uppercase tracking-[0.06em] text-[#58328B] block mb-0.5">
                    Funding Need
                  </label>
                  <input
                    type="text"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="e.g. ₹50L machinery"
                    className="w-full px-2.5 py-1.5 text-xs text-[#100C2A] bg-[#FAF9FC] focus:bg-white rounded-xl border border-[#E2DFEC] focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-[#E64A19] transition-all placeholder:text-[#9A96A8]"
                  />
                </div>
              </div>

              {/* Submit CTA Button */}
              <button
                type="submit"
                disabled={loading}
                className="
                  w-full mt-1
                  flex items-center justify-center gap-2
                  rounded-[12px]
                  bg-gradient-to-r from-[#E64A19] via-[#D84315] to-[#BF360C]
                  hover:from-[#D84315] hover:via-[#BF360C] hover:to-[#9F2B07]
                  px-4 py-2.5
                  text-center text-[0.86rem] font-bold text-white
                  shadow-[0_4px_14px_rgba(191,54,12,0.28)]
                  hover:shadow-[0_8px_18px_rgba(191,54,12,0.38)]
                  transition-all duration-200
                  disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer
                "
              >
                {loading ? (
                  <>
                    <svg className="w-4 h-4 animate-spin text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    <span>Submitting...</span>
                  </>
                ) : (
                  <>
                    <span>Get Free Consultation</span>
                    <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                  </>
                )}
              </button>

              {/* Footer Trust Bar */}
              <div className="flex items-center justify-between pt-0.5 text-[0.68rem] text-[#6A6778]">
                <span className="flex items-center gap-1 font-medium">
                  <svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="#F26522" className="shrink-0">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                  </svg>
                  100% Free & Confidential
                </span>
                <span className="font-semibold text-[#58328B]">
                  Govt Schemes Advisory
                </span>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

function SchemesDashboardContent() {
  const searchParams = useSearchParams();
  const [selectedScheme, setSelectedScheme] = useState<any>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // Derived unique lists for filters
  const uniqueCategories = useMemo(() => Array.from(new Set(DASHBOARD_SCHEMES.map(s => s.tag))).sort(), []);

  const uniqueSectors = useMemo(() => {
    const sectors = new Set<string>();
    DASHBOARD_SCHEMES.forEach(s => s.focus.forEach(f => sectors.add(f)));
    return Array.from(sectors).sort();
  }, []);

  const uniqueStates = useMemo(() => Array.from(new Set(DASHBOARD_SCHEMES.map(s => s.state))).sort(), []);
  const uniqueFundTypes = useMemo(() => Array.from(new Set(DASHBOARD_SCHEMES.map(s => s.fundType))).sort(), []);
  const uniqueReservations = useMemo(() => Array.from(new Set(DASHBOARD_SCHEMES.map(s => s.reservation))).sort(), []);
  const uniqueFundingOrgs = useMemo(() => Array.from(new Set(DASHBOARD_SCHEMES.map(s => s.fundingOrg))).sort(), []);

  // Filter States
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedSectors, setSelectedSectors] = useState<string[]>([]);
  const [selectedStates, setSelectedStates] = useState<string[]>([]);
  const [selectedFundTypes, setSelectedFundTypes] = useState<string[]>([]);
  const [selectedReservations, setSelectedReservations] = useState<string[]>([]);
  const [selectedFundingOrgs, setSelectedFundingOrgs] = useState<string[]>([]);

  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("");

  // Helper for fuzzy string matching (ignores slashes, hyphens, spaces, case)
  const norm = (str: string) => str.toLowerCase().replace(/[^a-z0-9]/g, "");

  // Sync state with URL Query Params and Hash
  useEffect(() => {
    const tagParam = searchParams.get("tag");
    const fundTypeParam = searchParams.get("fundType") || searchParams.get("type");
    const categoryParam = searchParams.get("category");
    const sectorParam = searchParams.get("sector") || searchParams.get("focus");
    const stateParam = searchParams.get("state");
    const searchParam = searchParams.get("search") || searchParams.get("q");

    // Also check window hash (e.g. #loan, #grant)
    const hashParam = typeof window !== "undefined" && window.location.hash ? window.location.hash.replace("#", "") : null;

    if (tagParam || hashParam) {
      const targetTag = tagParam || hashParam || "";
      setSelectedTag(targetTag);
      setSelectedCategory("All");
      setCurrentPage(1);
    } else {
      setSelectedTag(null);
    }

    if (categoryParam) {
      const matchedCategory = uniqueCategories.find(c => norm(c) === norm(categoryParam));
      if (matchedCategory) {
        setSelectedCategory(matchedCategory);
        setSelectedTag(null);
      }
    }

    if (fundTypeParam) {
      const matchedFundType = uniqueFundTypes.find(f => norm(f) === norm(fundTypeParam));
      if (matchedFundType) {
        setSelectedFundTypes([matchedFundType]);
      }
    }

    if (sectorParam) {
      const matchedSector = uniqueSectors.find(s => norm(s) === norm(sectorParam));
      if (matchedSector) {
        setSelectedSectors([matchedSector]);
      }
    }

    if (stateParam) {
      const matchedState = uniqueStates.find(s => norm(s) === norm(stateParam));
      if (matchedState) setSelectedStates([matchedState]);
    }

    if (searchParam) {
      setSearchTerm(searchParam);
    }
  }, [searchParams, uniqueFundTypes, uniqueCategories, uniqueSectors, uniqueStates]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm);
    }, 300);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  const [currentPage, setCurrentPage] = useState<number>(1);
  const ITEMS_PER_PAGE = 12;

  // Apply filters
  const filteredSchemes = useMemo(() => {
    return DASHBOARD_SCHEMES.filter(scheme => {
      const matchCategory = selectedCategory === "All" || scheme.tag === selectedCategory;
      const matchSector = selectedSectors.length === 0 || selectedSectors.some(sec => scheme.focus.includes(sec));
      const matchState = selectedStates.length === 0 || selectedStates.includes(scheme.state);
      const matchFundType = selectedFundTypes.length === 0 || selectedFundTypes.includes(scheme.fundType);
      const matchReservation = selectedReservations.length === 0 || selectedReservations.includes(scheme.reservation);
      const matchFundingOrg = selectedFundingOrgs.length === 0 || selectedFundingOrgs.includes(scheme.fundingOrg);

      const searchLower = debouncedSearchTerm.toLowerCase();
      const matchSearch = !searchLower ||
        scheme.name.toLowerCase().includes(searchLower) ||
        scheme.about.toLowerCase().includes(searchLower);

      // Exact matching for navbar dropdown tags (Loan, Loan/Subsidy, Grant, Equity, Debt/Equity, Grant/Equity/Debt, Certification/Registration)
      const matchTag = !selectedTag || (() => {
        const normTarget = norm(selectedTag);
        const schemeSiteTag = norm(SLUG_TO_SITE_TAG.get(scheme.slug) || scheme.tag || "");

        return schemeSiteTag === normTarget;
      })();
      return matchCategory && matchSector && matchState && matchFundType && matchReservation && matchFundingOrg && matchSearch && matchTag;
    });
  }, [selectedTag, selectedCategory, selectedSectors, selectedStates, selectedFundTypes, selectedReservations, selectedFundingOrgs, debouncedSearchTerm]);

  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  // Derived active filters count
  const activeFiltersCount = useMemo(() => {
    let count = 0;
    if (selectedTag) count++;
    if (selectedCategory !== "All") count++;
    count += selectedSectors.length;
    count += selectedStates.length;
    count += selectedFundTypes.length;
    count += selectedReservations.length;
    count += selectedFundingOrgs.length;
    if (debouncedSearchTerm) count++;
    return count;
  }, [selectedTag, selectedCategory, selectedSectors, selectedStates, selectedFundTypes, selectedReservations, selectedFundingOrgs, debouncedSearchTerm]);

  const toggleArrayFilter = (setter: React.Dispatch<React.SetStateAction<string[]>>, item: string) => {
    setter(prev => prev.includes(item) ? prev.filter(i => i !== item) : [...prev, item]);
    setCurrentPage(1);
    if (typeof window !== "undefined" && window.innerWidth < 1024) {
      setIsMobileFilterOpen(false);
    }
  };

  const clearFilters = () => {
    setSearchTerm("");
    setSelectedTag(null);
    setSelectedCategory("All");
    setSelectedSectors([]);
    setSelectedStates([]);
    setSelectedFundTypes([]);
    setSelectedReservations([]);
    setSelectedFundingOrgs([]);
    setCurrentPage(1);
    if (typeof window !== "undefined" && window.innerWidth < 1024) {
      setIsMobileFilterOpen(false);
    }
  };

  // Pagination logic
  const totalPages = Math.ceil(filteredSchemes.length / ITEMS_PER_PAGE);
  const paginatedSchemes = filteredSchemes.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

  // Common Filter Content for both Desktop Sidebar & Mobile Drawer
  const renderFilterContent = () => (
    <div className="p-5 space-y-7 overflow-y-auto custom-scrollbar flex-1 overscroll-contain">
      {/* SEARCH FILTER */}
      <div>
        <h4 className="text-[0.7rem] font-bold text-slate-500 uppercase tracking-widest mb-3 flex items-center gap-2">
          <span className="w-1.5 h-3 rounded-full bg-orange-500 inline-block"></span>
          Search
        </h4>
        <div className="relative">
          <input
            type="text"
            placeholder="Search schemes..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-[0.85rem] text-slate-900 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-colors"
          />
          <svg className="absolute left-3.5 top-[0.7rem] text-slate-400 w-[1.15rem] h-[1.15rem]" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
        </div>
      </div>

      <hr className="border-slate-100" />

      {/* SECTOR WISE */}
      <div>
        <h4 className="text-[0.7rem] font-bold text-slate-500 uppercase tracking-widest mb-4 flex items-center gap-2">
          <span className="w-1.5 h-3 rounded-full bg-orange-500 inline-block"></span>
          Sector Wise
        </h4>
        <div className="space-y-3 text-[0.85rem] text-slate-700 max-h-[220px] overflow-y-auto pr-2 custom-scrollbar">
          {uniqueSectors.map(ind => (
            <label key={ind} className="flex items-start gap-3 cursor-pointer group">
              <input
                type="checkbox"
                checked={selectedSectors.includes(ind)}
                onChange={() => toggleArrayFilter(setSelectedSectors, ind)}
                className="mt-[0.15rem] w-4 h-4 text-orange-500 rounded border-slate-300 accent-orange-500 focus:ring-orange-500"
              />
              <span className="leading-tight group-hover:text-slate-900 transition-colors">{ind}</span>
            </label>
          ))}
        </div>
      </div>

      <hr className="border-slate-100" />

      {/* STATE WISE */}
      <div>
        <h4 className="text-[0.7rem] font-bold text-slate-500 uppercase tracking-widest mb-4 flex items-center gap-2">
          <span className="w-1.5 h-3 rounded-full bg-orange-500 inline-block"></span>
          State Wise
        </h4>
        <div className="space-y-3 text-[0.85rem] text-slate-700 max-h-[180px] overflow-y-auto pr-2 custom-scrollbar">
          {uniqueStates.map(st => (
            <label key={st} className="flex items-start gap-3 cursor-pointer group">
              <input
                type="checkbox"
                checked={selectedStates.includes(st)}
                onChange={() => toggleArrayFilter(setSelectedStates, st)}
                className="mt-[0.15rem] w-4 h-4 text-orange-500 rounded border-slate-300 accent-orange-500 focus:ring-orange-500"
              />
              <span className="leading-tight group-hover:text-slate-900 transition-colors">{st}</span>
            </label>
          ))}
        </div>
      </div>

      <hr className="border-slate-100" />

      {/* FUNDING ORG */}
      <div>
        <h4 className="text-[0.7rem] font-bold text-slate-500 uppercase tracking-widest mb-4 flex items-center gap-2">
          <span className="w-1.5 h-3 rounded-full bg-orange-500 inline-block"></span>
          Ministry / Funding Org
        </h4>
        <div className="space-y-3 text-[0.85rem] text-slate-700 max-h-[180px] overflow-y-auto pr-2 custom-scrollbar">
          {uniqueFundingOrgs.map(org => (
            <label key={org} className="flex items-start gap-3 cursor-pointer group">
              <input
                type="checkbox"
                checked={selectedFundingOrgs.includes(org)}
                onChange={() => toggleArrayFilter(setSelectedFundingOrgs, org)}
                className="mt-[0.15rem] w-4 h-4 text-orange-500 rounded border-slate-300 accent-orange-500 focus:ring-orange-500"
              />
              <span className="leading-tight group-hover:text-slate-900 transition-colors">{org}</span>
            </label>
          ))}
        </div>
      </div>

      <hr className="border-slate-100" />

      {/* FUND TYPE */}
      <div>
        <h4 className="text-[0.7rem] font-bold text-slate-500 uppercase tracking-widest mb-4 flex items-center gap-2">
          <span className="w-1.5 h-3 rounded-full bg-orange-500 inline-block"></span>
          Fund Type
        </h4>
        <div className="space-y-3 text-[0.85rem] text-slate-700">
          {uniqueFundTypes.map(ft => (
            <label key={ft} className="flex items-start gap-3 cursor-pointer group">
              <input
                type="checkbox"
                checked={selectedFundTypes.includes(ft)}
                onChange={() => toggleArrayFilter(setSelectedFundTypes, ft)}
                className="mt-[0.15rem] w-4 h-4 text-orange-500 rounded border-slate-300 accent-orange-500 focus:ring-orange-500"
              />
              <span className="leading-tight group-hover:text-slate-900 transition-colors">{ft}</span>
            </label>
          ))}
        </div>
      </div>

      <hr className="border-slate-100" />

      {/* RESERVATION WISE */}
      <div>
        <h4 className="text-[0.7rem] font-bold text-slate-500 uppercase tracking-widest mb-4 flex items-center gap-2">
          <span className="w-1.5 h-3 rounded-full bg-orange-500 inline-block"></span>
          Reservation Wise
        </h4>
        <div className="space-y-3 text-[0.85rem] text-slate-700">
          {uniqueReservations.map(res => (
            <label key={res} className="flex items-start gap-3 cursor-pointer group">
              <input
                type="checkbox"
                checked={selectedReservations.includes(res)}
                onChange={() => toggleArrayFilter(setSelectedReservations, res)}
                className="mt-[0.15rem] w-4 h-4 text-orange-500 rounded border-slate-300 accent-orange-500 focus:ring-orange-500"
              />
              <span className="leading-tight group-hover:text-slate-900 transition-colors">{res}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans selection:bg-orange-500 selection:text-white relative overflow-hidden">
      {/* Universal Background Subtle Dot Grid Texture */}
      <div
        className="fixed inset-0 pointer-events-none opacity-40 -z-10"
        style={{
          backgroundImage: "radial-gradient(#94A3B8 1px, transparent 1px)",
          backgroundSize: "28px 28px"
        }}
      />

      {/* Global Ambient Glow Spheres across the page */}
      <div className="fixed top-1/4 -right-40 w-[600px] h-[600px] bg-orange-400/8 rounded-full blur-[160px] pointer-events-none -z-10" />
      <div className="fixed top-2/3 -left-40 w-[650px] h-[650px] bg-blue-500/8 rounded-full blur-[170px] pointer-events-none -z-10" />
      <div className="fixed bottom-10 right-1/4 w-[500px] h-[500px] bg-amber-400/6 rounded-full blur-[150px] pointer-events-none -z-10" />

      {/* =====================================================
          PREMIUM ATTRACTIVE HERO SECTION
      ===================================================== */}
      <section className="relative pt-28 pb-16 lg:pt-36 lg:pb-24 overflow-hidden bg-white/85 backdrop-blur-xs border-b border-slate-200/80">
        {/* Dynamic Background Gradients & Grid Pattern */}
        <div className="absolute inset-0 bg-gradient-to-b from-blue-50/80 via-orange-50/30 to-transparent -z-10" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000006_1px,transparent_1px),linear-gradient(to_bottom,#00000006_1px,transparent_1px)] bg-[size:32px_32px] -z-10 opacity-70" />

        {/* Atmospheric Ambient Glows */}
        <div className="absolute -top-20 -left-20 w-[550px] h-[550px] bg-blue-400/15 rounded-full blur-[130px] -z-10 pointer-events-none" />
        <div className="absolute top-10 right-10 w-[600px] h-[600px] bg-orange-400/18 rounded-full blur-[140px] -z-10 pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 w-[400px] h-[400px] bg-amber-300/12 rounded-full blur-[120px] -z-10 pointer-events-none" />

        <div className="max-w-[1400px] mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-[1.25fr_0.95fr] gap-12 lg:gap-16 items-center">

            {/* Left Column: Heading, Trust Badges, Quick Highlights */}
            <div>
              {/* Announcement Pill Badge */}
              <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-gradient-to-r from-orange-50 to-amber-50 border border-orange-200/80 shadow-xs mb-6">
                <span className="flex h-2 w-2 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
                </span>
                <span className="text-[0.76rem] sm:text-xs font-bold uppercase tracking-wider text-orange-700">
                  Verified Central & State Government Portal • 2026 Updated
                </span>
              </div>

              {/* Main Headline */}
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] font-black text-[#0D1836] tracking-tight leading-[1.12] mb-6">
                All Verified <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E64A19] via-[#F4511E] to-[#FF6F00]">Government Schemes</span> for Startups & MSMEs
              </h1>

              {/* Subtitle */}
              <p className="text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed mb-8">
                Explore, compare, and apply for <strong>90+ verified</strong> government grants, subsidies, and collateral-free loan programs to accelerate your business growth.
              </p>

              {/* Trust Metric Chips / Stat Badges */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5 mb-8">
                <div className="bg-white/95 backdrop-blur-md rounded-2xl p-3.5 border border-slate-200/90 shadow-xs flex items-center gap-3 hover:border-orange-200 transition-colors">
                  <div className="w-10 h-10 rounded-xl bg-orange-50 border border-orange-200/60 flex items-center justify-center shrink-0 text-orange-600 font-bold">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                  </div>
                  <div>
                    <div className="text-lg font-black text-[#0D1836] leading-tight">90+ Schemes</div>
                    <div className="text-[0.72rem] font-bold text-slate-500 uppercase tracking-wide">Central & State</div>
                  </div>
                </div>

                <div className="bg-white/95 backdrop-blur-md rounded-2xl p-3.5 border border-slate-200/90 shadow-xs flex items-center gap-3 hover:border-blue-200 transition-colors">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-200/60 flex items-center justify-center shrink-0 text-blue-700 font-bold">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  </div>
                  <div>
                    <div className="text-lg font-black text-[#0D1836] leading-tight">Up to ₹50 Cr</div>
                    <div className="text-[0.72rem] font-bold text-slate-500 uppercase tracking-wide">Grant & Subsidy</div>
                  </div>
                </div>

                <div className="col-span-2 sm:col-span-1 bg-white/95 backdrop-blur-md rounded-2xl p-3.5 border border-slate-200/90 shadow-xs flex items-center gap-3 hover:border-emerald-200 transition-colors">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200/60 flex items-center justify-center shrink-0 text-emerald-600 font-bold">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
                  </div>
                  <div>
                    <div className="text-lg font-black text-[#0D1836] leading-tight">100% Free</div>
                    <div className="text-[0.72rem] font-bold text-slate-500 uppercase tracking-wide">Expert Guidance</div>
                  </div>
                </div>
              </div>

              {/* Popular Scheme Shortcut Tags */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400 mr-1">Trending:</span>
                {[
                  { label: "PMEGP", q: "PMEGP" },
                  { label: "CGTMSE", q: "CGTMSE" },
                  { label: "Startup India", q: "Startup" },
                  { label: "Mudra Loan", q: "Mudra" },
                  { label: "Grant Schemes", tag: "Grant" }
                ].map((item, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      if (item.tag) {
                        setSelectedTag(item.tag);
                        setSelectedCategory("All");
                      } else if (item.q) {
                        setSearchTerm(item.q);
                      }
                      setCurrentPage(1);
                    }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white border border-slate-200/90 hover:border-orange-300 hover:bg-orange-50 hover:text-orange-700 text-slate-700 text-xs font-bold transition-all duration-200 cursor-pointer shadow-xs"
                  >
                    <span>{item.label}</span>
                    <span className="text-slate-400 group-hover:text-orange-500">↗</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Right Column: High-Tech Glass Image Display with Floating Badges */}
            <div className="relative flex items-center justify-center lg:justify-end">
              {/* Outer Decorative Gradient Halo */}
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-500/25 via-orange-500/25 to-amber-500/25 rounded-[38px] blur-2xl -z-10" />

              <div className="relative w-full max-w-[480px] rounded-[32px] bg-white/95 backdrop-blur-md p-3.5 shadow-2xl shadow-slate-900/10 border border-slate-200/90 overflow-visible group">

                {/* Main Showcase Image Container */}
                <div className="relative w-full h-[320px] sm:h-[360px] rounded-[24px] overflow-hidden bg-slate-900">
                  <img
                    src="/abc.jpeg"
                    alt="Verified Government Schemes Portal"
                    className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />

                  {/* Overlay Banner */}
                  <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-md rounded-xl p-3 border border-white/40 shadow-lg">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                        <span className="text-xs font-black text-[#0D1836] uppercase tracking-wider">Live Application Portal</span>
                      </div>
                      <span className="text-[0.7rem] font-bold text-orange-600 bg-orange-50 px-2 py-0.5 rounded border border-orange-200">
                        Official Direct Sync
                      </span>
                    </div>
                  </div>
                </div>

                {/* Floating Glass Badge 1: Top Left */}
                <div className="absolute -top-5 -left-4 sm:-left-6 bg-white/95 backdrop-blur-md rounded-2xl py-2.5 px-4 shadow-xl border border-slate-100 flex items-center gap-3 animate-bounce-subtle z-20">
                  <div className="w-8 h-8 rounded-xl bg-orange-500 text-white flex items-center justify-center font-bold text-sm shadow-md shadow-orange-500/30">
                    ✓
                  </div>
                  <div>
                    <div className="text-[0.78rem] font-black text-[#0D1836]">100% Verified</div>
                    <div className="text-[0.66rem] font-bold text-slate-500">Government Benefits</div>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Main Dashboard Layout */}
      <section className="max-w-[1400px] mx-auto px-6 py-12 relative z-10">

        {/* Top Category Filter */}
        <div className="mb-8 relative">
          <div className="flex items-center gap-2 bg-white/95 backdrop-blur-md p-2 rounded-2xl border border-slate-200/90 shadow-sm overflow-x-auto custom-scrollbar whitespace-nowrap relative z-10">
            <button
              onClick={() => { setSelectedCategory("All"); setSelectedTag(null); setCurrentPage(1); }}
              className={`px-5 py-2.5 rounded-xl text-[0.88rem] font-bold transition-all duration-300 shrink-0 cursor-pointer ${selectedCategory === "All" && !selectedTag ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-md shadow-orange-500/20' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'}`}
            >
              All Categories
            </button>
            {uniqueCategories.map(cat => (
              <button
                key={cat}
                onClick={() => { setSelectedCategory(cat); setSelectedTag(null); setCurrentPage(1); }}
                className={`px-5 py-2.5 rounded-xl text-[0.88rem] font-bold transition-all duration-300 shrink-0 cursor-pointer ${selectedCategory === cat && !selectedTag ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-md shadow-orange-500/20' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Results Header with Mobile Filter Toggle */}
        <div className="flex flex-col sm:flex-row items-center justify-between bg-white/95 backdrop-blur-md rounded-2xl border border-slate-200/90 p-5 mb-8 shadow-sm gap-4">
          <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-start">
            <p className="font-bold text-[#0D1836] text-[1.1rem]">
              <span className="text-orange-600 bg-orange-50 px-2.5 py-1 rounded-lg border border-orange-200/60 mr-1.5">{filteredSchemes.length}</span> Results for <span className="text-orange-600">Government Schemes & Certification</span>
            </p>

            {/* Mobile Filter Button (Visible on screens < lg) */}
            <button
              onClick={() => setIsMobileFilterOpen(true)}
              className="lg:hidden inline-flex items-center gap-2 bg-gradient-to-r from-orange-500 to-amber-500 text-white font-bold text-xs px-3.5 py-2 rounded-xl shadow-md shadow-orange-500/25 shrink-0 cursor-pointer"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon></svg>
              <span>Filters</span>
              {activeFiltersCount > 0 && (
                <span className="w-5 h-5 rounded-full bg-white text-orange-600 flex items-center justify-center text-[0.7rem] font-black">
                  {activeFiltersCount}
                </span>
              )}
            </button>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
            <span className="text-[0.85rem] text-slate-500 font-bold uppercase tracking-wider">Sort By:</span>
            <select className="border border-slate-200 rounded-xl py-2 px-4 text-[0.85rem] focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 bg-white min-w-[140px] text-slate-800 font-bold transition-colors cursor-pointer">
              <option>Relevance</option>
              <option>Deadline Ending Soon</option>
              <option>A-Z</option>
            </select>
          </div>
        </div>

        {/* 2-Column Grid */}
        <div className="grid lg:grid-cols-[290px_1fr] gap-8 items-start">

          {/* Desktop Sticky Sidebar */}
          <aside className="hidden lg:flex sticky top-28 max-h-[calc(100vh-8.5rem)] flex-col z-20">
            <div className="w-full bg-white/95 backdrop-blur-md rounded-3xl border border-slate-200/90 shadow-sm overflow-hidden flex flex-col max-h-full">
              <div className="bg-gradient-to-r from-orange-50/70 to-white p-5 flex items-center justify-between border-b border-slate-100 shrink-0">
                <h3 className="font-bold text-[#0D1836] text-[1.2rem] leading-tight flex items-center gap-2">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-orange-500"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon></svg>
                  Filters
                </h3>
                <button onClick={clearFilters} className="text-[0.78rem] font-bold text-orange-600 hover:text-orange-700 bg-orange-50 hover:bg-orange-100 px-2.5 py-1 rounded-lg border border-orange-200/60 transition-colors cursor-pointer">Clear all</button>
              </div>

              {renderFilterContent()}
            </div>
          </aside>

          {/* Mobile Overlay Filter Drawer */}
          {isMobileFilterOpen && (
            <div className="fixed inset-0 z-50 flex lg:hidden bg-slate-900/60 backdrop-blur-sm animate-fade-in">
              <div className="relative w-full max-w-[340px] sm:max-w-[380px] bg-white h-full shadow-2xl flex flex-col z-10 animate-slide-in-left">
                {/* Header with Close Button */}
                <div className="bg-gradient-to-r from-orange-50 to-white p-5 flex items-center justify-between border-b border-slate-100 shrink-0">
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-[#0D1836] text-[1.2rem] flex items-center gap-2">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-orange-500"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon></svg>
                      Filters
                    </h3>
                    {activeFiltersCount > 0 && (
                      <span className="text-xs font-black text-orange-600 bg-orange-100 px-2 py-0.5 rounded-full">
                        {activeFiltersCount}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <button onClick={clearFilters} className="text-[0.75rem] font-bold text-orange-600 hover:text-orange-700 bg-orange-50 px-2 py-1 rounded-lg border border-orange-200/60 transition-colors">
                      Clear all
                    </button>
                    <button
                      onClick={() => setIsMobileFilterOpen(false)}
                      className="w-8 h-8 rounded-full bg-slate-100 text-slate-600 hover:text-slate-900 flex items-center justify-center font-bold text-sm"
                      aria-label="Close filters"
                    >
                      ✕
                    </button>
                  </div>
                </div>

                {/* Filter Options */}
                {renderFilterContent()}

                {/* Bottom Sticky Done Button */}
                <div className="p-4 border-t border-slate-100 bg-white shrink-0">
                  <button
                    onClick={() => setIsMobileFilterOpen(false)}
                    className="w-full bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-orange-500/25 flex items-center justify-center gap-2 cursor-pointer text-sm"
                  >
                    <span>View {filteredSchemes.length} Schemes</span>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                  </button>
                </div>
              </div>

              {/* Backdrop Click-to-Close Area */}
              <div className="flex-1" onClick={() => setIsMobileFilterOpen(false)} />
            </div>
          )}

          {/* Results Area */}
          <div className="w-full flex flex-col gap-6">
            {selectedTag && (
              <div className="flex items-center gap-3 bg-orange-50 border border-orange-200/80 px-5 py-3 rounded-2xl w-fit shadow-xs">
                <span className="text-xs font-bold text-orange-600 uppercase tracking-wider">Filtered Category:</span>
                <span className="text-sm font-bold text-[#0D1836]">{selectedTag}</span>
                <span className="text-xs font-bold text-orange-700 bg-white px-2.5 py-0.5 rounded-full border border-orange-200 shadow-2xs">
                  {filteredSchemes.length} schemes
                </span>
                <button
                  onClick={() => { setSelectedTag(null); setCurrentPage(1); }}
                  className="ml-2 w-6 h-6 rounded-full bg-orange-200/60 text-orange-700 hover:bg-orange-200 flex items-center justify-center text-xs font-bold transition-colors cursor-pointer"
                  title="Clear filter"
                >
                  ✕
                </button>
              </div>
            )}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
              {paginatedSchemes.length > 0 ? (
                paginatedSchemes.map((scheme) => (
                  <SchemeCard key={scheme.slug} scheme={scheme} onGetEnquiry={setSelectedScheme} />
                ))
              ) : (
                <div className="col-span-1 md:col-span-2 bg-white rounded-3xl border border-slate-200/80 p-12 text-center shadow-xs">
                  <p className="text-[#0D1836] font-bold text-lg">No schemes match your selected filters.</p>
                  <button onClick={clearFilters} className="mt-4 text-orange-600 font-bold hover:underline cursor-pointer">Clear filters to see all schemes</button>
                </div>
              )}
            </div>

            {/* Pagination Controls */}
            {totalPages > 1 && (
              <div className="flex flex-wrap items-center justify-center gap-3 mb-6">
                <button
                  onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-[0.85rem] font-bold text-slate-700 disabled:opacity-40 disabled:cursor-not-allowed hover:border-orange-500 hover:text-orange-600 hover:shadow-xs transition-all cursor-pointer"
                >
                  Previous
                </button>
                <div className="flex flex-wrap items-center justify-center gap-1.5 bg-white p-1.5 rounded-xl border border-slate-200 shadow-xs">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                    <button
                      key={page}
                      onClick={() => setCurrentPage(page)}
                      className={`w-10 h-10 rounded-lg flex items-center justify-center text-[0.9rem] font-bold transition-all cursor-pointer ${currentPage === page
                        ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-md shadow-orange-500/25"
                        : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                        }`}
                    >
                      {page}
                    </button>
                  ))}
                </div>
                <button
                  onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                  disabled={currentPage === totalPages}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-[0.85rem] font-bold text-slate-700 disabled:opacity-40 disabled:cursor-not-allowed hover:border-orange-500 hover:text-orange-600 hover:shadow-xs transition-all cursor-pointer"
                >
                  Next
                </button>
              </div>
            )}
          </div>

        </div>

      </section>

      {/* CTA Section */}
      <CTABand />

      {/* =====================================================
          FREQUENTLY ASKED QUESTIONS (FAQ) ACCORDION SECTION
      ===================================================== */}
      <section className="max-w-[1200px] mx-auto px-6 pt-4 pb-20 lg:pb-28 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-50 border border-orange-200/80 text-orange-600 text-xs font-bold uppercase tracking-wider mb-4 shadow-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse" />
            Got Questions? We&apos;ve Got Answers
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-[#0D1836] tracking-tight leading-[1.18] mb-4">
            Frequently Asked <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E64A19] via-[#F4511E] to-[#FF6F00]">Questions</span>
          </h2>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            Everything you need to know about government subsidies, grants, eligibility, and the application process for Indian MSMEs & startups.
          </p>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-4 max-w-4xl mx-auto">
          {SCHEMES_FAQS.map((faq, index) => {
            const isOpen = openFaqIndex === index;
            return (
              <div
                key={index}
                className={`rounded-2xl border transition-all duration-300 overflow-hidden bg-white ${isOpen
                    ? "border-orange-300 shadow-md shadow-orange-500/5 ring-1 ring-orange-200/60"
                    : "border-slate-200/90 shadow-xs hover:border-slate-300 hover:shadow-sm"
                  }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                  className="w-full text-left px-6 py-5 sm:px-7 sm:py-5.5 flex items-center justify-between gap-4 cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold transition-colors duration-200 ${isOpen
                          ? "bg-gradient-to-br from-orange-500 to-amber-500 text-white shadow-xs"
                          : "bg-slate-100 text-slate-600"
                        }`}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-base sm:text-[1.05rem] font-bold text-[#0D1836] leading-snug">
                      {faq.question}
                    </span>
                  </div>

                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-transform duration-300 ${isOpen
                        ? "rotate-180 bg-orange-100 text-orange-700"
                        : "bg-slate-100 text-slate-500 hover:bg-slate-200"
                      }`}
                  >
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </span>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-1 sm:px-7 sm:pb-6 text-slate-600 text-[0.92rem] sm:text-base leading-relaxed border-t border-slate-100 animate-fade-in">
                    <p className="pt-3">{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom CTA for Unanswered Questions */}
        <div className="mt-12 bg-white rounded-2xl border border-slate-200/90 p-6 sm:p-8 text-center max-w-2xl mx-auto shadow-xs">
          <h3 className="text-lg font-bold text-[#0D1836] mb-2">Still have questions about your scheme eligibility?</h3>
          <p className="text-sm text-slate-500 mb-5">Speak directly with our government funding advisors for a customized eligibility roadmap.</p>
          <Link
            href="/book-a-consultation"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-bold px-6 py-3 rounded-xl text-sm shadow-md shadow-orange-500/20 transition-all cursor-pointer"
          >
            <span>Ask a Consultant</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </Link>
        </div>
      </section>

      {/* Consultation Modal */}
      {selectedScheme && (
        <InquiryModal
          scheme={selectedScheme}
          onClose={() => setSelectedScheme(null)}
        />
      )}
    </div>
  );
}

export default function SchemesDashboard() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-slate-50 flex items-center justify-center text-slate-500 font-medium">Loading Government Schemes...</div>}>
      <SchemesDashboardContent />
    </Suspense>
  );
}


