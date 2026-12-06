"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { SITE } from "@/lib/site";
import { isRestrictedBlogPath } from "@/lib/restrictedBlogSlugs";
import ContectpopupLeftImage from "./ContectpopupLeftImage";

const SEEN_KEY = "growthora-intro-seen";
const INITIAL_DELAY_MS = 12000; // 12 seconds default delay on every page
const RECURRING_INTERVAL_MS = 2 * 60 * 1000; // 2 minutes
const SUBMITTED_LEADS_STORAGE_KEY = "growthora_submitted_leads";

type Phase = "hidden" | "entering" | "visible" | "exiting";
type ContactField = "name" | "phone" | "email";
type ContactFieldErrors = Partial<Record<ContactField, string>>;

const INDIAN_STATES = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh",
  "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka",
  "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram",
  "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana",
  "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal",
  "Andaman & Nicobar Islands", "Chandigarh", "Dadra & Nagar Haveli and Daman & Diu",
  "Delhi", "Jammu & Kashmir", "Ladakh", "Lakshadweep", "Puducherry",
];

const FUNDING_SOLUTIONS = [
  {
    id: "business-loan",
    title: "Business Loan",
    category: "Debt Funding",
    checkColor: "text-emerald-600",
    iconBg: "bg-emerald-100/80 text-emerald-600",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    points: ["Up to ₹10 Crore", "Fast Approval", "Low Interest Rates"],
  },
  {
    id: "government-grant",
    title: "Grant Funding",
    category: "Non-Refundable",
    checkColor: "text-orange-500",
    iconBg: "bg-orange-100/80 text-orange-600",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
    points: ["100% Non-Refundable", "Govt Backed", "Zero Equity Dilution"],
  },
  // {
  //   id: "subsidy-scheme",
  //   title: "Subsidy Scheme",
  //   category: "Capex Reimbursement",
  //   checkColor: "text-indigo-600",
  //   iconBg: "bg-purple-100/80 text-purple-600",
  //   icon: (
  //     <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
  //       <path strokeLinecap="round" strokeLinejoin="round" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
  //     </svg>
  //   ),
  //   points: ["15% to 35% Subsidy", "Plant & Machinery", "For Eligible Sectors"],
  // },
  // {
  //   id: "startup-seed",
  //   title: "Startup & Seed Fund",
  //   category: "Early Stage",
  //   checkColor: "text-blue-600",
  //   iconBg: "bg-blue-100/80 text-blue-600",
  //   icon: (
  //     <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
  //       <path strokeLinecap="round" strokeLinejoin="round" d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 006.16-12.12A14.98 14.98 0 009.631 8.41m5.96 5.96a14.926 14.926 0 01-5.841 2.58m-.119-8.54a6 6 0 00-7.381 5.84h4.8m2.581-5.84a14.927 14.927 0 00-2.58 5.84m2.699 2.7c-.103.021-.207.041-.311.06a15.09 15.09 0 01-2.448-2.458 14.937 14.937 0 012.759 2.398z" />
  //     </svg>
  //   ),
  //   points: ["Up to ₹50 Lakh Grant", "SISFS / DPIIT", "Mentorship & Support"],
  // },
];

const FUNDING_AMOUNTS = [
  { id: "under-25L", label: "₹10 Lakh - ₹25 Lakh", tag: "Micro Units" },
  { id: "25L-50L", label: "₹25 Lakh - ₹50 Lakh", tag: "Small Business" },
  { id: "50L-2Cr", label: "₹50 Lakh - ₹2 Crore", tag: "Growing MSME" },
  { id: "2Cr-5Cr", label: "₹2 Crore - ₹5 Crore", tag: "Medium Scale" },
  { id: "above-5Cr", label: "₹5 Crore - ₹50 Crore+", tag: "Large Enterprise" },
];

const BUSINESS_STAGES = [
  "New Idea / Pre-Revenue",
  "Early Stage (< 1 Year)",
  "Registered MSME (1-3 Yrs)",
  "Established (3+ Years)",
];

const POPULAR_INDUSTRIES = [
  "Manufacturing",
  "Services & IT",
  "Retail & Wholesale",
  "Agriculture & Food",
  "Healthcare & Pharma",
  "Textile & Apparel",
  "Renewable & Solar",
  "Import / Export",
  "Other Industry",
];

const inputBase =
  "w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-xs sm:text-sm text-slate-800 placeholder:text-slate-400 transition-all duration-150 focus:border-indigo-600 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-50 shadow-sm";

function CloseIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M3 10.5l5 5L17 6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ContactPopup() {
  const pathname = usePathname();
  const [phase, setPhase] = useState<Phase>("hidden");
  const [step, setStep] = useState<number>(1);
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<ContactFieldErrors>({});

  // If on dashboard or restricted consumer blog pages, never show contact popup
  if (pathname?.startsWith("/dashboard") || isRestrictedBlogPath(pathname)) {
    return null;
  }

  // Helper to detect 404 / Not Found page
  const is404Page = () => {
    if (typeof document === "undefined") return false;
    return (
      document.body.getAttribute("data-is-404") === "true" ||
      document.getElementById("not-found-page") !== null ||
      document.title.includes("404") ||
      document.title.toLowerCase().includes("not found") ||
      pathname === "/404" ||
      pathname === "/_not-found"
    );
  };

  // Form selections state
  const [selectedSolution, setSelectedSolution] = useState<string>("business-loan");
  const [selectedAmount, setSelectedAmount] = useState<string>("50L-2Cr");
  const [selectedStage, setSelectedStage] = useState<string>("Registered MSME (1-3 Yrs)");
  const [selectedIndustry, setSelectedIndustry] = useState<string>("Manufacturing");
  const [selectedState, setSelectedState] = useState<string>("Gujarat");

  // Contact info
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [botcheck, setBotcheck] = useState("");

  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const firstField = useRef<HTMLInputElement>(null);

  // Close popup if navigating to 404
  useEffect(() => {
    if (is404Page()) {
      setPhase("hidden");
    }
  }, [pathname]);

  useEffect(() => {
    const poll = () => {
      if (is404Page()) return;
      const isMobile = typeof window !== "undefined" && window.innerWidth < 768;
      if (sessionStorage.getItem(SEEN_KEY) || isMobile) {
        timerRef.current = setTimeout(openPopup, INITIAL_DELAY_MS);
      } else {
        timerRef.current = setTimeout(poll, 500);
      }
    };
    poll();

    const intervalTimer = setInterval(() => {
      openPopup();
    }, RECURRING_INTERVAL_MS);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      clearInterval(intervalTimer);
    };
  }, [pathname]);

  useEffect(() => {
    const handleTrigger = () => openPopup();
    window.addEventListener("open-contact-popup", handleTrigger);
    return () => window.removeEventListener("open-contact-popup", handleTrigger);
  }, [pathname]);

  useEffect(() => {
    if (phase === "visible") {
      document.body.style.overflow = "hidden";
      const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") closePopup(); };
      document.addEventListener("keydown", onKey);
      return () => {
        document.body.style.overflow = "";
        document.removeEventListener("keydown", onKey);
      };
    } else {
      document.body.style.overflow = "";
    }
  }, [phase]);

  useEffect(() => {
    if (step === 4 && phase === "visible") {
      setTimeout(() => firstField.current?.focus(), 150);
    }
  }, [step, phase]);

  function openPopup() {
    if (is404Page()) return;
    setPhase("entering");
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        setPhase("visible");
      })
    );
  }

  function closePopup() {
    setPhase("exiting");
    setTimeout(() => {
      setPhase("hidden");
      setSent(false);
      setStep(1);
      setError(null);
    }, 360);
  }

  function handleOverlayClick(e: React.MouseEvent) {
    if (e.target === overlayRef.current) closePopup();
  }

  function nextStep() {
    setError(null);
    if (step < 4) setStep(step + 1);
  }

  function prevStep() {
    setError(null);
    if (step > 1) setStep(step - 1);
  }

  function clearFieldError(field: ContactField) {
    setFieldErrors((current) => ({ ...current, [field]: undefined }));
    setError(null);
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const cleanPhone = phone.trim();
    const cleanEmail = email.trim();
    const validationErrors: ContactFieldErrors = {};
    if (!name.trim()) validationErrors.name = "Enter your full name.";
    if (!cleanPhone) {
      validationErrors.phone = "Enter your mobile number.";
    } else if (!/^\d{10}$/.test(cleanPhone)) {
      validationErrors.phone = "Enter a valid 10-digit mobile number.";
    }
    if (!cleanEmail) {
      validationErrors.email = "Enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/.test(cleanEmail)) {
      validationErrors.email = "Enter a valid email address.";
    }
    setFieldErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setError("Please check the highlighted fields.");
      return;
    }

    try {
      const storedLeads = JSON.parse(
        localStorage.getItem(SUBMITTED_LEADS_STORAGE_KEY) || "[]"
      );
      const alreadySubmitted = storedLeads.some(
        (lead: { phone: string }) => lead.phone === cleanPhone
      );
      if (alreadySubmitted) {
        setError("You have already submitted this form with this mobile number.");
        return;
      }
    } catch (e) {
      console.error("Storage read error:", e);
    }

    const solutionObj = FUNDING_SOLUTIONS.find(s => s.id === selectedSolution);
    const amountObj = FUNDING_AMOUNTS.find(a => a.id === selectedAmount);

    const messageLines = [
      `Requested Solution: ${solutionObj?.title || selectedSolution}`,
      `Funding Bracket: ${amountObj?.label || selectedAmount}`,
      `Business Stage: ${selectedStage}`,
      `Industry: ${selectedIndustry}`,
      `State: ${selectedState}`,
    ];

    const currentPathSlug = typeof window !== "undefined"
      ? (window.location.pathname.replace(/^\/+|\/+$/g, "") || "home")
      : (pathname ? pathname.replace(/^\/+|\/+$/g, "") || "home" : "home");

    try {
      setError(null);
      setFieldErrors({});
      setSubmitting(true);
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          phone: cleanPhone,
          email: email.trim(),
          company: `${selectedIndustry} (${selectedStage})`,
          stage: selectedStage,
          message: `[Slug: ${currentPathSlug}]\n` + messageLines.join("\n"),
          formName: `Contact Popup (${currentPathSlug})`,
          sourceUrl: window.location.href,
          slug: currentPathSlug,
          botcheck: botcheck
        }),
      });
      let result: {
        success?: boolean;
        error?: string;
        fieldErrors?: Record<string, string>;
      };
      try {
        result = await res.json();
      } catch {
        setError(`The server returned an unreadable response (HTTP ${res.status}).`);
        return;
      }
      if (res.ok && result.success) {
        setSent(true);
        try {
          const storedLeads = JSON.parse(
            localStorage.getItem(SUBMITTED_LEADS_STORAGE_KEY) || "[]"
          );
          storedLeads.push({
            phone: cleanPhone,
            name: name.trim(),
            email: email.trim(),
            submittedAt: new Date().toISOString()
          });
          localStorage.setItem(
            SUBMITTED_LEADS_STORAGE_KEY,
            JSON.stringify(storedLeads)
          );
        } catch (e) {
          console.error("Storage save error:", e);
        }
      } else {
        const apiFieldErrors = result.fieldErrors || {};
        setFieldErrors({
          name: apiFieldErrors.name,
          phone: apiFieldErrors.phone,
          email: apiFieldErrors.email,
        });
        setError(
          result.error || `Submission failed (HTTP ${res.status}). Please try again.`
        );
      }
    } catch {
      setError("Could not reach the server. Check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (phase === "hidden" || is404Page()) return null;

  const isVisible = phase === "visible";
  const isExiting = phase === "exiting";
  const progressPercent = step * 25;

  return (
    <div
      ref={overlayRef}
      onClick={handleOverlayClick}
      role="dialog"
      aria-modal="true"
      aria-label="Get funding consultation"
      className="fixed inset-0 z-[9000] flex items-center justify-center p-2.5 sm:p-4 md:p-6"
      style={{
        background: isVisible ? "rgba(17, 10, 31, 0.72)" : "rgba(17, 10, 31, 0)",
        backdropFilter: isVisible ? "blur(10px)" : "blur(0px)",
        WebkitBackdropFilter: isVisible ? "blur(10px)" : "blur(0px)",
        transition: "background 0.35s ease, backdrop-filter 0.35s ease",
        pointerEvents: phase === "entering" ? "none" : "auto",
      }}
    >
      <div
        className="relative flex flex-col md:flex-row w-full max-w-[480px] md:max-w-[860px] lg:max-w-[980px] h-auto max-h-[90dvh] md:h-[530px] overflow-hidden rounded-[22px] bg-white border border-purple-100 shadow-[0_20px_60px_-15px_rgba(40,15,65,0.35)]"
        style={{
          transform: isVisible
            ? "translateY(0) scale(1)"
            : isExiting
              ? "translateY(16px) scale(0.98)"
              : "translateY(40px) scale(0.96)",
          opacity: isVisible ? 1 : 0,
          transition: "transform 0.4s cubic-bezier(0.16,1,0.3,1), opacity 0.3s ease",
        }}
      >
        {/* ══════════════════════════════════════════════════════════
            LEFT COLUMN: Branded Graphic Panel Image (Desktop)
        ══════════════════════════════════════════════════════════ */}
        <div className="hidden md:block md:w-[340px] lg:w-[450px] h-full shrink-0 relative overflow-hidden bg-[#0A1026] border-r border-purple-100 select-none">
          {/* <Image
            src="/popup4.jpeg"
            alt="Growthora - India's Growth Partner for Businesses"
            fill
            sizes="(max-width: 1024px) 340px, 390px"
            priority
            className="object-[100%_100%] object-top"
          /> */}
          <ContectpopupLeftImage/>
        </div>

        {/* ══════════════════════════════════════════════════════════
            RIGHT COLUMN: Step-Wise Eligibility Form (Compact UI)
        ══════════════════════════════════════════════════════════ */}
        <div className="flex-1 min-h-0 flex flex-col justify-between overflow-hidden bg-white">

          {sent ? (
            /* ── Success Screen ── */
            <div className="overflow-y-auto flex flex-col items-center justify-center p-5 text-center my-auto">
              <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 border border-emerald-200 shadow-sm">
                <CheckIcon />
              </div>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
                Eligibility Assessment Submitted!
              </h3>
              <p className="mt-1.5 max-w-[36ch] text-xs sm:text-sm text-slate-600 leading-relaxed">
                Our senior funding advisor will analyze your profile and call you back shortly with exact qualifying grants and loan schemes.
              </p>

              <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/80 p-3.5 text-left w-full max-w-sm shadow-sm space-y-2.5">
                <div>
                  <span className="text-[0.68rem] font-bold uppercase tracking-wider text-slate-500 block">
                    Direct Advisory Helpline:
                  </span>
                  <div className="mt-0.5 flex items-center justify-between">
                    <a
                      href={`tel:${SITE.phone.replace(/\s/g, "")}`}
                      className="font-display text-base font-bold text-orange-600 hover:text-orange-700 transition-colors"
                    >
                      {SITE.phone}
                    </a>
                    <span className="text-[0.68rem] text-emerald-700 bg-emerald-100 px-2.5 py-0.5 rounded-full font-bold border border-emerald-200">
                      Mon – Sat
                    </span>
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-200/80">
                  <span className="text-[0.68rem] font-bold uppercase tracking-wider text-slate-500 block">
                    Toll-Free Number:
                  </span>
                  <a
                    href={`tel:${SITE.tollFree.replace(/\s/g, "")}`}
                    className="font-display text-sm font-bold text-slate-900 hover:text-orange-600 transition-colors block mt-0.5"
                  >
                    {SITE.tollFree}
                  </a>
                </div>
              </div>

              <button
                type="button"
                onClick={closePopup}
                className="mt-5 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 px-7 py-2.5 text-xs sm:text-sm font-bold text-white transition-all hover:from-orange-600 hover:to-amber-600 shadow-md active:scale-95 cursor-pointer"
              >
                Done
              </button>
            </div>
          ) : (
            /* ── Step-by-Step Interactive Form ── */
            <div className="flex flex-col h-full min-h-0 justify-between">

              {/* ───────────────────────────────────────────────────────
                  1. HEADER & PROGRESS (Pinned at top)
              ─────────────────────────────────────────────────────── */}
              <div className="shrink-0 px-4 pt-3.5 pb-2 sm:px-6 sm:pt-4 sm:pb-2.5 bg-white">
                {/* Top Control Bar */}
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center rounded-md bg-slate-100 px-2 py-0.5 text-[0.65rem] font-bold tracking-wider uppercase text-slate-800">
                      STEP {step} OF 4
                    </span>
                    <span className="text-[0.72rem] font-bold text-indigo-600">
                      {progressPercent}% Complete
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={closePopup}
                    aria-label="Close popup"
                    className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition-all hover:bg-slate-200 hover:text-slate-800 active:scale-95 cursor-pointer"
                  >
                    <CloseIcon />
                  </button>
                </div>

                {/* Progress Bar Track */}
                <div className="mt-2 h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-orange-500 via-orange-500 to-amber-500 rounded-full transition-all duration-300 ease-out"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>

                {/* Category + Step Heading & Subtitle */}
                <div className="mt-2.5">
                  <div className="text-[0.62rem] font-bold uppercase tracking-wider text-slate-400 mb-0.5">
                    {step === 1 && "FUNDING TYPE"}
                    {step === 2 && "REQUIREMENT & STAGE"}
                    {step === 3 && "INDUSTRY & LOCATION"}
                    {step === 4 && "CONTACT DETAILS"}
                  </div>

                  <h2 className="font-display text-[1.08rem] sm:text-[1.2rem] font-black leading-tight text-slate-900">
                    {step === 1 && (
                      <>
                        Let&apos;s Find The Best{" "}
                        <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                          Funding Solution
                        </span>{" "}
                        For Your Business
                      </>
                    )}
                    {step === 2 && (
                      <>
                        What is your{" "}
                        <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                          requirement size
                        </span>
                        ?
                      </>
                    )}
                    {step === 3 && (
                      <>
                        Tell us about your{" "}
                        <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                          industry & location
                        </span>
                      </>
                    )}
                    {step === 4 && (
                      <>
                        Where should we send your{" "}
                        <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                          eligibility report
                        </span>
                        ?
                      </>
                    )}
                  </h2>

                  <p className="mt-0.5 text-[0.74rem] sm:text-[0.78rem] text-slate-500 leading-normal">
                    {step === 1 && "Answer a few quick questions to check your eligibility. ✨"}
                    {step === 2 && "Select your estimated capital requirement and current business stage."}
                    {step === 3 && "Government subsidies and loan terms differ by sector and state."}
                    {step === 4 && "Our senior advisor will call once to explain eligible schemes with zero commitment."}
                  </p>
                </div>
              </div>

              {/* ───────────────────────────────────────────────────────
                  2. STEP BODY (Compact Scrollable area)
              ─────────────────────────────────────────────────────── */}
              <div className="flex-1 overflow-y-auto overscroll-contain px-4 py-2 sm:px-6 sm:py-3 flex flex-col justify-center">

                {/* ── STEP 1: Funding Solution (2-Card High Impact Layout) ── */}
                {step === 1 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 my-auto">
                    {FUNDING_SOLUTIONS.map((item) => {
                      const isSelected = selectedSolution === item.id;
                      return (
                        <div
                          key={item.id}
                          onClick={() => setSelectedSolution(item.id)}
                          className={`relative flex flex-col justify-between rounded-2xl border p-4 sm:p-5 cursor-pointer transition-all duration-200 text-left select-none group ${isSelected
                            ? "border-2 border-orange-500 bg-orange-50/20 ring-4 ring-orange-500/10 shadow-md -translate-y-0.5"
                            : "border-slate-200 bg-white hover:border-orange-300 hover:shadow-md hover:bg-slate-50/50"
                            }`}
                        >
                          <div>
                            {/* Card Header: Icon + Title + Radio Check */}
                            <div className="flex items-start justify-between gap-3">
                              <div className="flex items-center gap-3">

                                <div>
                                  <div className={`flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-2xl ${item.iconBg} shadow-xs group-hover:scale-105 transition-transform`}>
                                    {item.icon}
                                  </div>
                                  <h3 className="font-display font-extrabold text-[0.95rem] sm:text-[1.1rem] text-slate-900 leading-tight">
                                    {item.title}
                                  </h3>
                                  <span className="inline-block text-[0.68rem] font-bold text-orange-600 bg-orange-100/70 px-2 py-0.5 rounded-md mt-1">
                                    {item.category}
                                  </span>
                                </div>
                              </div>

                              {/* Radio Selection Circle */}
                              <div
                                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full transition-all ${isSelected
                                  ? "bg-orange-500 text-white shadow-sm"
                                  : "border-2 border-slate-300 bg-transparent text-transparent"
                                  }`}
                              >
                                {isSelected && (
                                  <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3.5">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                  </svg>
                                )}
                              </div>
                            </div>
                          </div>

                          {/* Highlights Checklist */}
                          <div className="mt-4 pt-3 border-t border-slate-100">
                            <ul className="grid grid-cols-1 gap-1.5 text-[0.74rem] sm:text-[0.78rem] text-slate-700 font-medium">
                              {item.points.map((pt, idx) => (
                                <li key={idx} className="flex items-center gap-2">
                                  <span className="flex h-4 w-4 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 font-black text-[0.65rem] shrink-0">
                                    ✓
                                  </span>
                                  <span className="font-semibold text-slate-800">{pt}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* ── STEP 2: Funding Amount & Business Stage ── */}
                {step === 2 && (
                  <div className="space-y-3">
                    <div>
                      <label className="block text-[0.66rem] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                        Required Funding Amount
                      </label>
                      <div className="grid grid-cols-2 gap-2">
                        {FUNDING_AMOUNTS.map((amt) => {
                          const isSelected = selectedAmount === amt.id;
                          return (
                            <button
                              key={amt.id}
                              type="button"
                              onClick={() => setSelectedAmount(amt.id)}
                              className={`flex flex-col text-left p-2.5 rounded-lg border transition-all cursor-pointer ${isSelected
                                ? "border-2 border-indigo-600 bg-white ring-2 ring-indigo-50 shadow-sm"
                                : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50"
                                }`}
                            >
                              <span className="font-bold text-[0.8rem] text-slate-900">{amt.label}</span>
                              <span className="text-[0.64rem] font-medium text-slate-500 mt-0.5">{amt.tag}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <label className="block text-[0.66rem] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                        Current Business Stage
                      </label>
                      <div className="grid grid-cols-2 gap-2">
                        {BUSINESS_STAGES.map((stg) => {
                          const isSelected = selectedStage === stg;
                          return (
                            <button
                              key={stg}
                              type="button"
                              onClick={() => setSelectedStage(stg)}
                              className={`p-2.5 rounded-lg border text-left text-[0.76rem] font-bold transition-all cursor-pointer ${isSelected
                                ? "border-2 border-indigo-600 bg-white text-indigo-700 ring-2 ring-indigo-50 shadow-sm"
                                : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50/50"
                                }`}
                            >
                              {stg}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}

                {/* ── STEP 3: Industry & Location ── */}
                {step === 3 && (
                  <div className="space-y-3">
                    <div>
                      <label className="block text-[0.66rem] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                        Select Industry / Sector
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
                        {POPULAR_INDUSTRIES.map((ind) => {
                          const isSelected = selectedIndustry === ind;
                          return (
                            <button
                              key={ind}
                              type="button"
                              onClick={() => setSelectedIndustry(ind)}
                              className={`p-2 rounded-lg border text-center text-[0.74rem] font-bold transition-all truncate cursor-pointer ${isSelected
                                ? "border-2 border-indigo-600 bg-white text-indigo-700 ring-2 ring-indigo-50 shadow-sm"
                                : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50/50"
                                }`}
                            >
                              {ind}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <label htmlFor="modal-state-select" className="block text-[0.66rem] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                        State / Union Territory
                      </label>
                      <select
                        id="modal-state-select"
                        value={selectedState}
                        onChange={(e) => setSelectedState(e.target.value)}
                        className={`${inputBase} py-2 appearance-none cursor-pointer font-medium text-xs sm:text-sm`}
                        style={{
                          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='%2364748b' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")`,
                          backgroundRepeat: "no-repeat",
                          backgroundPosition: "right 0.8rem center",
                          paddingRight: "2.2rem",
                        }}
                      >
                        {INDIAN_STATES.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                )}

                {/* ── STEP 4: Contact & Callback Details ── */}
                {step === 4 && (
                  <form onSubmit={handleSubmit} noValidate className="space-y-2.5">
                    <input type="text" name="botcheck" className="hidden" style={{ display: 'none' }} onChange={(e) => setBotcheck(e.target.value)} value={botcheck} />
                    <div>
                      <label className="block text-[0.66rem] font-bold uppercase tracking-wider text-slate-600 mb-1">
                        Your Full Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        ref={firstField}
                        type="text"
                        required
                        autoComplete="name"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          clearFieldError("name");
                        }}
                        aria-invalid={Boolean(fieldErrors.name)}
                        placeholder="e.g. Rajesh Sharma"
                        className={`${inputBase} py-2 text-xs sm:text-sm`}
                        style={fieldErrors.name ? { borderColor: "#dc2626" } : undefined}
                      />
                      {fieldErrors.name && <p className="mt-1 text-[0.68rem] text-red-600" role="alert">{fieldErrors.name}</p>}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <div>
                        <label className="block text-[0.66rem] font-bold uppercase tracking-wider text-slate-600 mb-1">
                          Mobile Number <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="tel"
                          required
                          maxLength={10}
                          inputMode="numeric"
                          autoComplete="tel"
                          value={phone}
                          onChange={(e) => {
                            const digits = e.target.value.replace(/\D/g, "").slice(0, 10);
                            setPhone(digits);
                            clearFieldError("phone");
                          }}
                          aria-invalid={Boolean(fieldErrors.phone)}
                          placeholder="98765 43210"
                          className={`${inputBase} py-2 text-xs sm:text-sm`}
                          style={fieldErrors.phone ? { borderColor: "#dc2626" } : undefined}
                        />
                        {fieldErrors.phone && <p className="mt-1 text-[0.68rem] text-red-600" role="alert">{fieldErrors.phone}</p>}
                      </div>

                      <div>
                        <label className="block text-[0.66rem] font-bold uppercase tracking-wider text-slate-600 mb-1">
                          Email Address <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="email"
                          required
                          autoComplete="email"
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value);
                            clearFieldError("email");
                          }}
                          aria-invalid={Boolean(fieldErrors.email)}
                          placeholder="you@company.com"
                          className={`${inputBase} py-2 text-xs sm:text-sm`}
                          style={fieldErrors.email ? { borderColor: "#dc2626" } : undefined}
                        />
                        {fieldErrors.email && <p className="mt-1 text-[0.68rem] text-red-600" role="alert">{fieldErrors.email}</p>}
                      </div>
                    </div>
                  </form>
                )}
              </div>

              {/* ───────────────────────────────────────────────────────
                  3. ERROR BANNER (If present)
              ─────────────────────────────────────────────────────── */}
              {error && (
                <div role="alert" className="mx-4 mb-1 sm:mx-6 flex items-start gap-2 rounded-lg bg-red-50 p-2 text-[0.74rem] font-semibold text-red-600 border border-red-200">
                  <svg className="h-3.5 w-3.5 shrink-0 mt-0.5" viewBox="0 0 16 16" fill="none">
                    <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.5" />
                    <path d="M8 5v3.5M8 10.5h.01" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                  <span>{error}</span>
                </div>
              )}

              {/* ───────────────────────────────────────────────────────
                  4. FOOTER & ACTIONS (Vibrant Orange CTA Button)
              ─────────────────────────────────────────────────────── */}
              <div className="shrink-0 px-4 py-2.5 sm:px-6 sm:py-3 border-t border-slate-100 bg-white">

                {/* Navigation Buttons */}
                <div className="flex items-center gap-2.5">
                  {step > 1 && (
                    <button
                      type="button"
                      onClick={prevStep}
                      className="rounded-full border border-slate-200 bg-white px-4 sm:px-5 py-2.5 text-xs font-bold text-slate-700 transition-colors hover:bg-slate-100 shadow-sm active:scale-95 cursor-pointer"
                    >
                      ← Back
                    </button>
                  )}

                  {step < 4 ? (
                    <button
                      type="button"
                      onClick={nextStep}
                      className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#FF5E00] via-[#FF7500] to-[#FFA000] px-6 py-2.5 sm:py-3 text-xs sm:text-sm font-bold text-white transition-all shadow-[0_6px_16px_rgba(255,94,0,0.3)] hover:shadow-[0_8px_20px_rgba(255,94,0,0.4)] hover:-translate-y-0.5 active:scale-[0.99] cursor-pointer"
                    >
                      Continue →
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handleSubmit}
                      disabled={submitting}
                      className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#FF5E00] via-[#FF7500] to-[#FFA000] px-6 py-2.5 sm:py-3 text-xs sm:text-sm font-bold text-white transition-all shadow-[0_6px_16px_rgba(255,94,0,0.3)] hover:shadow-[0_8px_20px_rgba(255,94,0,0.4)] hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.99] cursor-pointer"
                    >
                      {submitting ? (
                        <>
                          <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
                            <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeOpacity="0.3" />
                            <path d="M22 12a10 10 0 0 1-10 10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                          </svg>
                          Submitting…
                        </>
                      ) : (
                        "Get Free Eligibility Report & Callback →"
                      )}
                    </button>
                  )}
                </div>

                {/* Bottom Trust Indicators Strip with dividers */}
                <div className="mt-2.5 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-[0.66rem] text-slate-500 font-semibold">
                  <span className="inline-flex items-center gap-1">
                    <span className="text-emerald-500 font-bold">🛡️</span>
                    100% Secure
                  </span>
                  <span className="text-slate-300">|</span>
                  <span className="inline-flex items-center gap-1">
                    <span className="text-amber-500 font-bold">⚡</span>
                    Fast & Hassle-Free
                  </span>
                  <span className="text-slate-300">|</span>
                  <span className="inline-flex items-center gap-1">
                    <span className="text-purple-600 font-bold">🎧</span>
                    Expert Consultation
                  </span>
                  <span className="text-slate-300">|</span>
                  <span className="inline-flex items-center gap-1">
                    <span className="text-emerald-600 font-bold">🔒</span>
                    Your Data is Safe
                  </span>
                </div>

              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
