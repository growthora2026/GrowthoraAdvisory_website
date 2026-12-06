"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { MSME_SUMMITS, MsmeSummitItem } from "@/data/suchnaSummitData";
import { TRACKER_ITEMS, TrackerSchemeItem } from "@/data/suchnaTrackerData";
import { getCategorySchemeGroup, CATEGORY_SCHEMES_MAP } from "@/data/suchnaCategorySchemes";

interface CalculatorModalsProps {
  activeModal: string | null;
  modalData?: any;
  onClose: () => void;
}

export function CalculatorModals({ activeModal, modalData, onClose }: CalculatorModalsProps) {
  const [mounted, setMounted] = useState(false);

  // EMI Calculator State
  const [loanAmount, setLoanAmount] = useState(2500000); // 25 Lakhs
  const [interestRate, setInterestRate] = useState(8.5); // 8.5%
  const [tenureYears, setTenureYears] = useState(5); // 5 Years

  // Subsidy Calculator State
  const [projectCost, setProjectCost] = useState(5000000); // 50 Lakhs
  const [applicantCategory, setApplicantCategory] = useState("Women / SC / ST / Minority");
  const [locationType, setLocationType] = useState("Rural (35% Subsidy)");

  // GST Calculator State
  const [baseAmount, setBaseAmount] = useState(100000);
  const [gstRate, setGstRate] = useState(18);
  const [gstMode, setGstMode] = useState<"exclusive" | "inclusive">("exclusive");

  // Break-even Calculator State
  const [fixedCosts, setFixedCosts] = useState(200000);
  const [variableCostPerUnit, setVariableCostPerUnit] = useState(150);
  const [sellingPricePerUnit, setSellingPricePerUnit] = useState(350);

  // DPR Generator State
  const [dprProjectTitle, setDprProjectTitle] = useState("MSME Manufacturing & Expansion Unit");
  const [dprSector, setDprSector] = useState("Manufacturing");
  const [dprPlantMachinery, setDprPlantMachinery] = useState(3500000);
  const [dprWorkingCapital, setDprWorkingCapital] = useState(1500000);
  const [dprCivilInfra, setDprCivilInfra] = useState(1000000);

  // Business Valuation State
  const [valRevenue, setValRevenue] = useState(15000000);
  const [valEbitda, setValEbitda] = useState(2500000);
  const [valIndustryMultiple, setValIndustryMultiple] = useState(5.5);

  // ROI Calculator State
  const [roiInitialInvestment, setRoiInitialInvestment] = useState(2000000);
  const [roiAnnualProfit, setRoiAnnualProfit] = useState(600000);
  const [roiLifespanYears, setRoiLifespanYears] = useState(5);

  // Financial Ratio Checker State
  const [ratioEbitda, setRatioEbitda] = useState(1800000);
  const [ratioDebtService, setRatioDebtService] = useState(900000);
  const [ratioTotalDebt, setRatioTotalDebt] = useState(4000000);
  const [ratioTotalEquity, setRatioTotalEquity] = useState(3000000);
  const [ratioCurrentAssets, setRatioCurrentAssets] = useState(2500000);
  const [ratioCurrentLiabilities, setRatioCurrentLiabilities] = useState(1500000);

  // Modal Sub-view: "details" or "enquiry"
  const [modalSubView, setModalSubView] = useState<"details" | "enquiry">("details");

  // Lead Submission inside Modal
  const [leadName, setLeadName] = useState("");
  const [leadPhone, setLeadPhone] = useState("");
  const [leadEmail, setLeadEmail] = useState("");
  const [leadMessage, setLeadMessage] = useState("");
  const [selectedSchemeSlug, setSelectedSchemeSlug] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setModalSubView("details");
    setSubmitSuccess(false);
    setSubmitError(null);
    setSelectedSchemeSlug("");
  }, [activeModal, modalData]);

  if (!mounted || !activeModal) return null;

  // EMI Calculation
  const monthlyRate = interestRate / (12 * 100);
  const totalMonths = tenureYears * 12;
  const emi = Math.round(
    (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, totalMonths)) /
      (Math.pow(1 + monthlyRate, totalMonths) - 1)
  );
  const totalPayment = emi * totalMonths;
  const totalInterest = totalPayment - loanAmount;

  // Subsidy Calculation (e.g. PMEGP formula)
  let subsidyPercentage = 25;
  if (locationType.includes("Rural")) {
    subsidyPercentage = applicantCategory.includes("General") ? 25 : 35;
  } else {
    subsidyPercentage = applicantCategory.includes("General") ? 15 : 25;
  }
  const maxSubsidyCap = 5000000; // 50 Lakhs
  const calculatedSubsidy = Math.min(
    projectCost * (subsidyPercentage / 100),
    maxSubsidyCap
  );
  const promoterContribution = projectCost * (applicantCategory.includes("General") ? 0.1 : 0.05);
  const bankLoanRequired = projectCost - promoterContribution - calculatedSubsidy;

  // GST Calculation
  let gstAmount = 0;
  let finalGstTotal = 0;
  let netPrice = 0;

  if (gstMode === "exclusive") {
    gstAmount = (baseAmount * gstRate) / 100;
    finalGstTotal = baseAmount + gstAmount;
    netPrice = baseAmount;
  } else {
    netPrice = (baseAmount * 100) / (100 + gstRate);
    gstAmount = baseAmount - netPrice;
    finalGstTotal = baseAmount;
  }

  // Resolve Summit Item from modalData
  const getResolvedSummitItem = (): MsmeSummitItem => {
    if (modalData && typeof modalData === "object" && modalData.venueType) {
      return modalData as MsmeSummitItem;
    }
    const queryId = typeof modalData === "string" ? modalData.trim().toLowerCase() : "";
    const matched = MSME_SUMMITS.find(
      (item) =>
        item.id.toLowerCase() === queryId ||
        item.title.toLowerCase().includes(queryId) ||
        item.category.toLowerCase().includes(queryId)
    );
    if (matched) return matched;
    return MSME_SUMMITS[0];
  };

  const currentSummit = getResolvedSummitItem();

  // Helper to resolve specific slug for current modal/scheme
  const resolveSlug = (): string => {
    if (selectedSchemeSlug) return selectedSchemeSlug;
    if (modalData?.slug) return String(modalData.slug).toLowerCase().trim();
    if (modalData?.scheme) {
      return String(modalData.scheme).toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
    }
    if (activeModal === "tracker" || activeModal === "summit") {
      return currentSummit?.id || "msme-government-summit";
    }
    if (activeModal?.startsWith("apply_")) {
      return activeModal.replace("apply_", "").toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
    }
    if (activeModal === "ai_results") {
      const cat = modalData?.businessType || "manufacturing";
      return `scheme-finder-${String(cat).toLowerCase().trim().replace(/[^a-z0-9]+/g, "-")}`;
    }
    if (activeModal === "consultation") {
      const titleLower = String(modalData?.title || "").toLowerCase();
      if (titleLower.includes("advisory")) {
        const clean = String(modalData.title).replace(/advisory on:?/i, "").trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 30);
        return `news-${clean || "advisory"}`;
      }
      if (titleLower.includes("register")) {
        const clean = String(modalData.title).replace(/register for:?/i, "").trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 30);
        return `event-${clean || "registration"}`;
      }
      if (titleLower.includes("resource")) {
        const clean = String(modalData.title).replace(/download resource:?/i, "").trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 30);
        return `resource-${clean || "download"}`;
      }
      return "business-suchna-consultation";
    }
    if (activeModal) {
      return activeModal.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
    }
    return "business-suchna";
  };

  const handleLeadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError(null);

    const slug = resolveSlug();
    const isSummitModal = activeModal === "tracker" || activeModal === "summit";
    const formContext = isSummitModal
      ? `MSME Government Summit Registration - ${currentSummit.title}`
      : (modalData?.title || `Business Suchna - ${activeModal}`);

    const origin = typeof window !== "undefined" ? window.location.origin : "https://growthoraadvisory.com";
    const sourceUrl = `${origin}/business-suchna/${slug}`;

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: leadName.trim(),
          phone: leadPhone.trim(),
          email: leadEmail.trim(),
          company: isSummitModal ? `${currentSummit.location} (Summit)` : "Business Suchna Portal",
          stage: `Business Suchna: ${slug}`,
          message: `[Slug: ${slug}] ${formContext}: ${leadMessage || "Inquiry from Business Suchna Portal"}`,
          formName: `Business Suchna (${slug})`,
          sourceUrl: sourceUrl,
          slug: slug,
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.message || data.error || "Submission failed");
      }

      setSubmitSuccess(true);
    } catch (err: any) {
      setSubmitError(err.message || "Failed to submit. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const openEnquiryFromSummit = () => {
    setLeadMessage(
      `Registration & Pass Inquiry for: "${currentSummit.title}" (${currentSummit.date} at ${currentSummit.location}). Requesting delegate pass / stall subsidy assistance.`
    );
    setModalSubView("enquiry");
  };

  return createPortal(
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fadeIn">
      
      <div
        className={`relative w-full ${
          (activeModal === "tracker" || activeModal === "summit") && modalSubView === "details"
            ? "max-w-2xl"
            : "max-w-xl"
        } max-h-[90vh] overflow-y-auto bg-white rounded-3xl shadow-2xl border border-slate-200 p-5 sm:p-7 transition-all duration-300`}
      >
        
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 sm:top-5 sm:right-5 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold flex items-center justify-center transition-all cursor-pointer z-10"
        >
          ✕
        </button>

        {/* Modal: AI Scheme Finder Results */}
        {activeModal === "ai_results" && (() => {
          const rawCategory = modalData?.businessType || "Manufacturing";
          const currentGroup = getCategorySchemeGroup(rawCategory);
          const allCategoryKeys = Object.keys(CATEGORY_SCHEMES_MAP);

          return (
            <div>
              <div className="flex items-center justify-between gap-2 mb-1">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">{currentGroup.icon}</span>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 font-display leading-tight">
                      {currentGroup.categoryName} MSME Schemes
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {currentGroup.tagline}
                    </p>
                  </div>
                </div>
              </div>

              {/* Category Quick Filter Chips */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-2.5 pt-3 my-2 no-scrollbar border-b border-slate-100">
                {allCategoryKeys.map((catKey) => {
                  const isSelected = currentGroup.categoryName.toLowerCase() === catKey.toLowerCase();
                  const catGroup = CATEGORY_SCHEMES_MAP[catKey];
                  return (
                    <button
                      key={catKey}
                      type="button"
                      onClick={() => {
                        if (modalData) {
                          modalData.businessType = catKey;
                        }
                        // force re-render by updating local lead message context
                        setLeadMessage(`Inquiry for ${catKey} Government Schemes`);
                      }}
                      className={`px-3 py-1 rounded-full text-xs font-bold whitespace-nowrap transition-all flex items-center gap-1 cursor-pointer ${
                        isSelected
                          ? "bg-[#e05626] text-white shadow-sm"
                          : "bg-slate-100 hover:bg-slate-200 text-slate-700"
                      }`}
                    >
                      <span>{catGroup.icon}</span>
                      <span>{catKey}</span>
                    </button>
                  );
                })}
              </div>

              <div className="text-[11.5px] text-slate-500 mb-3 flex items-center justify-between">
                <span>
                  Showing <strong>{currentGroup.schemes.length} verified schemes</strong> for {currentGroup.categoryName} in {modalData?.state || "All India"}
                </span>
                <span className="text-[#e05626] font-semibold text-[11px]">
                  Updated for 2026
                </span>
              </div>

              {/* Schemes List for Active Category */}
              <div className="space-y-3.5 mb-6 max-h-[380px] overflow-y-auto pr-1">
                {currentGroup.schemes.map((scheme, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-white border border-slate-200/90 shadow-2xs hover:border-[#e05626]/40 hover:shadow-xs transition-all flex flex-col justify-between group"
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                        <span className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full border ${scheme.badgeColor}`}>
                          {scheme.badge}
                        </span>
                        <span className="text-xs font-extrabold text-[#e05626] bg-orange-50 px-2.5 py-0.5 rounded-lg border border-orange-200/60">
                          {scheme.subsidy}
                        </span>
                      </div>

                      <h4 className="text-sm font-bold text-slate-900 font-display mt-1">
                        {scheme.title}
                      </h4>

                      <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                        {scheme.description}
                      </p>

                      {/* Key Benefits */}
                      <div className="mt-2.5 pt-2.5 border-t border-slate-100">
                        <div className="text-[11px] font-bold text-slate-700 mb-1">Key Benefits:</div>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-[11px] text-slate-600">
                          {scheme.keyBenefits.map((ben, bIdx) => (
                            <li key={bIdx} className="flex items-start gap-1.5">
                              <span className="text-emerald-600 font-bold">✓</span>
                              <span>{ben}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
                      <span>{scheme.officialMinistry}</span>
                      <button
                        type="button"
                        onClick={() => {
                          const sSlug = scheme.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
                          setSelectedSchemeSlug(sSlug);
                          setLeadMessage(`I want to apply for ${scheme.title} (${currentGroup.categoryName}) - Subsidy: ${scheme.subsidy}`);
                          const formEl = document.getElementById("ai-lead-form");
                          if (formEl) formEl.scrollIntoView({ behavior: "smooth" });
                        }}
                        className="text-xs font-bold text-[#e05626] hover:text-[#c84618] hover:bg-orange-50 px-2 py-1 rounded-lg transition-colors cursor-pointer"
                      >
                        Apply for this Scheme →
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Quick Contact Form */}
              {!submitSuccess ? (
                <form id="ai-lead-form" onSubmit={handleLeadSubmit} className="space-y-3 pt-4 border-t border-slate-200">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-800">
                      Apply with Growthora Expert Guidance:
                    </span>
                    <span className="text-[10px] text-slate-500">
                      Free Document Verification &amp; Eligibility Check
                    </span>
                  </div>
                  {submitError && (
                    <div className="p-2.5 rounded-xl bg-red-50 text-red-700 text-xs border border-red-200">
                      {submitError}
                    </div>
                  )}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <input
                      type="text"
                      required
                      placeholder="Your Full Name"
                      value={leadName}
                      onChange={(e) => setLeadName(e.target.value)}
                      className="w-full text-xs px-3 py-2 rounded-xl border border-slate-200 outline-none focus:border-[#e05626]"
                    />
                    <input
                      type="tel"
                      required
                      placeholder="10-digit Phone Number"
                      value={leadPhone}
                      onChange={(e) => setLeadPhone(e.target.value)}
                      className="w-full text-xs px-3 py-2 rounded-xl border border-slate-200 outline-none focus:border-[#e05626]"
                    />
                  </div>
                  <input
                    type="text"
                    placeholder="Specific Scheme or Business Requirement (Optional)"
                    value={leadMessage}
                    onChange={(e) => setLeadMessage(e.target.value)}
                    className="w-full text-xs px-3 py-2 rounded-xl border border-slate-200 outline-none focus:border-[#e05626]"
                  />
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-[#e05626] hover:bg-[#c84618] text-white font-bold text-xs py-2.5 rounded-xl transition-all cursor-pointer shadow-md disabled:opacity-50 flex items-center justify-center gap-1.5"
                  >
                    <span>{isSubmitting ? "Submitting..." : `Apply for ${currentGroup.categoryName} Schemes →`}</span>
                  </button>
                </form>
              ) : (
                <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-center">
                  <div className="text-2xl mb-1">🎉</div>
                  <div className="text-sm font-bold text-emerald-900">Application Request Received!</div>
                  <p className="text-xs text-emerald-700 mt-0.5">
                    Our senior {currentGroup.categoryName} scheme specialist will call you shortly on {leadPhone}.
                  </p>
                </div>
              )}
            </div>
          );
        })()}

        {/* Modal: Loan EMI Calculator */}
        {activeModal === "Loan EMI Calculator" && (
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xl">📱</span>
              <h3 className="text-xl font-bold text-slate-900 font-display">
                MSME Loan EMI Calculator
              </h3>
            </div>
            <p className="text-xs text-slate-500 mb-5">
              Plan your business loan repayment and interest schedule.
            </p>

            <div className="space-y-4 mb-6">
              {/* Loan Amount */}
              <div>
                <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                  <span>Loan Amount</span>
                  <span className="font-bold text-[#e05626]">₹{(loanAmount / 100000).toFixed(2)} Lakhs</span>
                </div>
                <input
                  type="range"
                  min="100000"
                  max="100000000"
                  step="50000"
                  value={loanAmount}
                  onChange={(e) => setLoanAmount(Number(e.target.value))}
                  className="w-full accent-[#e05626] cursor-pointer"
                />
              </div>

              {/* Interest Rate */}
              <div>
                <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                  <span>Interest Rate (% p.a.)</span>
                  <span className="font-bold text-[#e05626]">{interestRate}%</span>
                </div>
                <input
                  type="range"
                  min="6"
                  max="18"
                  step="0.25"
                  value={interestRate}
                  onChange={(e) => setInterestRate(Number(e.target.value))}
                  className="w-full accent-[#e05626] cursor-pointer"
                />
              </div>

              {/* Tenure */}
              <div>
                <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                  <span>Tenure (Years)</span>
                  <span className="font-bold text-[#e05626]">{tenureYears} Years ({totalMonths} Months)</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="15"
                  step="1"
                  value={tenureYears}
                  onChange={(e) => setTenureYears(Number(e.target.value))}
                  className="w-full accent-[#e05626] cursor-pointer"
                />
              </div>
            </div>

            {/* Results Card */}
            <div className="p-4 rounded-2xl bg-[#faf8f5] border border-slate-200 grid grid-cols-3 gap-2 text-center mb-6">
              <div>
                <div className="text-[10px] text-slate-500 font-semibold uppercase">Monthly EMI</div>
                <div className="text-base font-black text-[#e05626]">₹{emi.toLocaleString("en-IN")}</div>
              </div>
              <div>
                <div className="text-[10px] text-slate-500 font-semibold uppercase">Total Interest</div>
                <div className="text-xs font-bold text-slate-800">₹{Math.round(totalInterest).toLocaleString("en-IN")}</div>
              </div>
              <div>
                <div className="text-[10px] text-slate-500 font-semibold uppercase">Total Payment</div>
                <div className="text-xs font-bold text-slate-800">₹{Math.round(totalPayment).toLocaleString("en-IN")}</div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => { setLeadMessage(`Applied for ₹${(loanAmount/100000).toFixed(2)} Lakh Loan EMI`); }}
              className="w-full bg-[#e05626] hover:bg-[#c84618] text-white font-bold text-xs py-2.5 rounded-xl transition-all cursor-pointer shadow-md"
            >
              Get Low-Interest Sanction Support →
            </button>
          </div>
        )}

        {/* Modal: Subsidy Calculator */}
        {activeModal === "Subsidy Calculator" && (
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xl">💰</span>
              <h3 className="text-xl font-bold text-slate-900 font-display">
                Government Subsidy Estimator
              </h3>
            </div>
            <p className="text-xs text-slate-500 mb-5">
              Estimate your project subsidy under PMEGP and MSME schemes.
            </p>

            <div className="space-y-3 mb-6">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Total Project Cost (Plant &amp; Machinery + Shed)
                </label>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-slate-500">₹</span>
                  <input
                    type="number"
                    value={projectCost}
                    onChange={(e) => setProjectCost(Number(e.target.value))}
                    className="w-full text-xs px-3 py-2 rounded-xl border border-slate-200 outline-none focus:border-[#e05626]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Applicant Category
                </label>
                <select
                  value={applicantCategory}
                  onChange={(e) => setApplicantCategory(e.target.value)}
                  className="w-full suchna-select text-xs px-3 py-2 rounded-xl border border-slate-200 outline-none focus:border-[#e05626]"
                >
                  <option value="General">General (15% - 25% Subsidy)</option>
                  <option value="Women / SC / ST / Minority">Special Category (Women / SC / ST / OBC / Minority) - Up to 35%</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Unit Location
                </label>
                <select
                  value={locationType}
                  onChange={(e) => setLocationType(e.target.value)}
                  className="w-full suchna-select text-xs px-3 py-2 rounded-xl border border-slate-200 outline-none focus:border-[#e05626]"
                >
                  <option value="Rural (35% Subsidy)">Rural Area (Higher Subsidy)</option>
                  <option value="Urban (25% Subsidy)">Urban Area</option>
                </select>
              </div>
            </div>

            {/* Result Box */}
            <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 mb-6">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-bold text-slate-700">Eligible Govt Subsidy ({subsidyPercentage}%):</span>
                <span className="text-base font-black text-[#e05626]">₹{Math.round(calculatedSubsidy).toLocaleString("en-IN")}</span>
              </div>
              <div className="flex justify-between items-center text-xs text-slate-600 mb-1">
                <span>Promoter Contribution (Own funds):</span>
                <span className="font-semibold">₹{Math.round(promoterContribution).toLocaleString("en-IN")}</span>
              </div>
              <div className="flex justify-between items-center text-xs text-slate-600">
                <span>Bank Loan Sanction Required:</span>
                <span className="font-semibold">₹{Math.round(bankLoanRequired).toLocaleString("en-IN")}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="w-full bg-[#e05626] hover:bg-[#c84618] text-white font-bold text-xs py-2.5 rounded-xl transition-all cursor-pointer shadow-md"
            >
              Apply for this Subsidy with Growthora →
            </button>
          </div>
        )}

        {/* Modal: GST Calculator */}
        {activeModal === "GST Calculator" && (
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xl">📑</span>
              <h3 className="text-xl font-bold text-slate-900 font-display">
                GST Calculator (Inclusive / Exclusive)
              </h3>
            </div>
            <p className="text-xs text-slate-500 mb-5">
              Instant calculation for invoices, billing, and tax credits.
            </p>

            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Amount (₹)
                </label>
                <input
                  type="number"
                  value={baseAmount}
                  onChange={(e) => setBaseAmount(Number(e.target.value))}
                  className="w-full text-xs px-3 py-2 rounded-xl border border-slate-200 outline-none focus:border-[#e05626]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  GST Rate Slab
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {[5, 12, 18, 28].map((rate) => (
                    <button
                      key={rate}
                      type="button"
                      onClick={() => setGstRate(rate)}
                      className={`py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                        gstRate === rate
                          ? "bg-[#e05626] text-white border-[#e05626]"
                          : "bg-slate-50 text-slate-700 border-slate-200"
                      }`}
                    >
                      {rate}%
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Calculation Type
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setGstMode("exclusive")}
                    className={`py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                      gstMode === "exclusive"
                        ? "bg-slate-900 text-white border-slate-900"
                        : "bg-slate-50 text-slate-700 border-slate-200"
                    }`}
                  >
                    GST Exclusive (+GST)
                  </button>
                  <button
                    type="button"
                    onClick={() => setGstMode("inclusive")}
                    className={`py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                      gstMode === "inclusive"
                        ? "bg-slate-900 text-white border-slate-900"
                        : "bg-slate-50 text-slate-700 border-slate-200"
                    }`}
                  >
                    GST Inclusive (Included)
                  </button>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-[#faf8f5] border border-slate-200 space-y-2 mb-6">
              <div className="flex justify-between text-xs text-slate-600">
                <span>Net Amount (without GST):</span>
                <span className="font-bold">₹{Math.round(netPrice).toLocaleString("en-IN")}</span>
              </div>
              <div className="flex justify-between text-xs text-slate-600">
                <span>CGST ({(gstRate / 2).toFixed(1)}%):</span>
                <span className="font-bold">₹{(gstAmount / 2).toLocaleString("en-IN", { maximumFractionDigits: 2 })}</span>
              </div>
              <div className="flex justify-between text-xs text-slate-600">
                <span>SGST ({(gstRate / 2).toFixed(1)}%):</span>
                <span className="font-bold">₹{(gstAmount / 2).toLocaleString("en-IN", { maximumFractionDigits: 2 })}</span>
              </div>
              <div className="flex justify-between text-sm font-bold text-slate-900 pt-2 border-t border-slate-200">
                <span>Total Amount:</span>
                <span className="text-[#e05626]">₹{Math.round(finalGstTotal).toLocaleString("en-IN")}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs py-2.5 rounded-xl transition-all cursor-pointer"
            >
              Close
            </button>
          </div>
        )}

        {/* Modal: Break-even Calculator */}
        {activeModal === "Break-even Calculator" && (() => {
          const cm = Math.max(1, sellingPricePerUnit - variableCostPerUnit);
          const cmRatio = ((cm / Math.max(1, sellingPricePerUnit)) * 100).toFixed(1);
          const beUnits = Math.ceil(fixedCosts / cm);
          const beRevenue = beUnits * sellingPricePerUnit;

          return (
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xl">⚖️</span>
                <h3 className="text-xl font-bold text-slate-900 font-display">
                  Break-Even Point Calculator
                </h3>
              </div>
              <p className="text-xs text-slate-500 mb-5">
                Calculate the exact sales volume and revenue needed to cover all operating costs.
              </p>

              <div className="space-y-3.5 mb-6">
                <div>
                  <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                    <span>Monthly Fixed Costs (Rent, Salaries, Utilities)</span>
                    <span className="font-bold text-[#e05626]">₹{fixedCosts.toLocaleString("en-IN")}</span>
                  </div>
                  <input
                    type="number"
                    value={fixedCosts}
                    onChange={(e) => setFixedCosts(Number(e.target.value))}
                    className="w-full text-xs px-3 py-2 rounded-xl border border-slate-200 outline-none focus:border-[#e05626]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Variable Cost per Unit (₹)
                    </label>
                    <input
                      type="number"
                      value={variableCostPerUnit}
                      onChange={(e) => setVariableCostPerUnit(Number(e.target.value))}
                      className="w-full text-xs px-3 py-2 rounded-xl border border-slate-200 outline-none focus:border-[#e05626]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Selling Price per Unit (₹)
                    </label>
                    <input
                      type="number"
                      value={sellingPricePerUnit}
                      onChange={(e) => setSellingPricePerUnit(Number(e.target.value))}
                      className="w-full text-xs px-3 py-2 rounded-xl border border-slate-200 outline-none focus:border-[#e05626]"
                    />
                  </div>
                </div>
              </div>

              {/* Result Summary */}
              <div className="p-4 rounded-2xl bg-[#faf8f5] border border-slate-200 space-y-2.5 mb-6">
                <div className="grid grid-cols-2 gap-2 text-center pb-2.5 border-b border-slate-200">
                  <div className="p-2.5 rounded-xl bg-white border border-slate-200/80">
                    <div className="text-[10px] text-slate-500 font-bold uppercase">Break-Even Units</div>
                    <div className="text-base font-black text-[#e05626]">{beUnits.toLocaleString("en-IN")} Units / mo</div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-white border border-slate-200/80">
                    <div className="text-[10px] text-slate-500 font-bold uppercase">Break-Even Revenue</div>
                    <div className="text-base font-black text-slate-900">₹{beRevenue.toLocaleString("en-IN")} / mo</div>
                  </div>
                </div>

                <div className="flex justify-between text-xs text-slate-600 pt-1">
                  <span>Contribution Margin per Unit:</span>
                  <span className="font-bold text-emerald-700">₹{cm.toLocaleString("en-IN")} ({cmRatio}%)</span>
                </div>
                <div className="flex justify-between text-xs text-slate-600">
                  <span>Unit Margin Safety Buffer:</span>
                  <span className="font-semibold text-slate-800">
                    {sellingPricePerUnit > variableCostPerUnit ? "Positive Operating Profit" : "Negative Margin"}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setLeadMessage(`Requesting Financial Feasibility Consultation for Break-even Point (${beUnits} Units / ₹${beRevenue.toLocaleString("en-IN")} Revenue)`);
                  setModalSubView("enquiry");
                }}
                className="w-full bg-[#e05626] hover:bg-[#c84618] text-white font-bold text-xs py-2.5 rounded-xl transition-all cursor-pointer shadow-md"
              >
                Get Cost Optimization Advisory from Growthora →
              </button>
            </div>
          );
        })()}

        {/* Modal: DPR Generator */}
        {activeModal === "DPR Generator" && (() => {
          const totalOutlay = dprPlantMachinery + dprWorkingCapital + dprCivilInfra;
          const ownEquity = Math.round(totalOutlay * 0.15);
          const estSubsidy = Math.min(totalOutlay * 0.25, 5000000);
          const bankDebt = totalOutlay - ownEquity - estSubsidy;

          return (
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xl">📄</span>
                <h3 className="text-xl font-bold text-slate-900 font-display">
                  Detailed Project Report (DPR) Estimator
                </h3>
              </div>
              <p className="text-xs text-slate-500 mb-4">
                Structure your bankable project report for PMEGP, CGTMSE and Bank Term Loans.
              </p>

              <div className="space-y-3 mb-5">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Project / Enterprise Name
                  </label>
                  <input
                    type="text"
                    value={dprProjectTitle}
                    onChange={(e) => setDprProjectTitle(e.target.value)}
                    className="w-full text-xs px-3 py-2 rounded-xl border border-slate-200 outline-none focus:border-[#e05626]"
                  />
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                      Machinery (₹)
                    </label>
                    <input
                      type="number"
                      value={dprPlantMachinery}
                      onChange={(e) => setDprPlantMachinery(Number(e.target.value))}
                      className="w-full text-xs px-2.5 py-1.5 rounded-xl border border-slate-200 outline-none focus:border-[#e05626]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                      Civil Infra (₹)
                    </label>
                    <input
                      type="number"
                      value={dprCivilInfra}
                      onChange={(e) => setDprCivilInfra(Number(e.target.value))}
                      className="w-full text-xs px-2.5 py-1.5 rounded-xl border border-slate-200 outline-none focus:border-[#e05626]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                      Working Cap (₹)
                    </label>
                    <input
                      type="number"
                      value={dprWorkingCapital}
                      onChange={(e) => setDprWorkingCapital(Number(e.target.value))}
                      className="w-full text-xs px-2.5 py-1.5 rounded-xl border border-slate-200 outline-none focus:border-[#e05626]"
                    />
                  </div>
                </div>
              </div>

              {/* DPR Financial Structure */}
              <div className="p-4 rounded-2xl bg-gradient-to-r from-orange-50/70 to-amber-50/70 border border-orange-200 mb-5">
                <div className="flex justify-between items-center mb-2 pb-2 border-b border-orange-200/60">
                  <span className="text-xs font-bold text-slate-800">Total Project Outlay:</span>
                  <span className="text-base font-black text-[#e05626]">₹{totalOutlay.toLocaleString("en-IN")}</span>
                </div>
                <div className="grid grid-cols-3 gap-2 text-center text-xs">
                  <div className="p-2 bg-white rounded-xl border border-slate-200">
                    <div className="text-[10px] text-slate-500 font-bold uppercase">Bank Loan (60%)</div>
                    <div className="font-bold text-slate-900">₹{bankDebt.toLocaleString("en-IN")}</div>
                  </div>
                  <div className="p-2 bg-white rounded-xl border border-slate-200">
                    <div className="text-[10px] text-slate-500 font-bold uppercase">Govt Subsidy (25%)</div>
                    <div className="font-bold text-emerald-700">₹{estSubsidy.toLocaleString("en-IN")}</div>
                  </div>
                  <div className="p-2 bg-white rounded-xl border border-slate-200">
                    <div className="text-[10px] text-slate-500 font-bold uppercase">Own Equity (15%)</div>
                    <div className="font-bold text-slate-900">₹{ownEquity.toLocaleString("en-IN")}</div>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setLeadMessage(`Requesting CA/CMA Certified DPR Preparation for "${dprProjectTitle}" (Outlay: ₹${totalOutlay.toLocaleString("en-IN")})`);
                  setModalSubView("enquiry");
                }}
                className="w-full bg-[#e05626] hover:bg-[#c84618] text-white font-bold text-xs py-2.5 rounded-xl transition-all cursor-pointer shadow-md"
              >
                Order Bank-Certified DPR from Growthora CA Experts →
              </button>
            </div>
          );
        })()}

        {/* Modal: Business Valuation */}
        {activeModal === "Business Valuation" && (() => {
          const ebitdaVal = valEbitda * valIndustryMultiple;
          const revVal = valRevenue * (valIndustryMultiple / 3.2);
          const finalValuation = Math.round((ebitdaVal * 0.7) + (revVal * 0.3));

          return (
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xl">🏢</span>
                <h3 className="text-xl font-bold text-slate-900 font-display">
                  MSME &amp; Startup Business Valuation
                </h3>
              </div>
              <p className="text-xs text-slate-500 mb-5">
                Estimate fair market valuation for equity funding, investor pitches, or bank collateral.
              </p>

              <div className="space-y-3.5 mb-5">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Annual Turnover / Revenue (₹)
                  </label>
                  <input
                    type="number"
                    value={valRevenue}
                    onChange={(e) => setValRevenue(Number(e.target.value))}
                    className="w-full text-xs px-3 py-2 rounded-xl border border-slate-200 outline-none focus:border-[#e05626]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Annual EBITDA / Operating Profit (₹)
                  </label>
                  <input
                    type="number"
                    value={valEbitda}
                    onChange={(e) => setValEbitda(Number(e.target.value))}
                    className="w-full text-xs px-3 py-2 rounded-xl border border-slate-200 outline-none focus:border-[#e05626]"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                    <span>Industry Valuation Multiple</span>
                    <span className="font-bold text-[#e05626]">{valIndustryMultiple}x EBITDA</span>
                  </div>
                  <input
                    type="range"
                    min="2"
                    max="15"
                    step="0.5"
                    value={valIndustryMultiple}
                    onChange={(e) => setValIndustryMultiple(Number(e.target.value))}
                    className="w-full accent-[#e05626] cursor-pointer"
                  />
                </div>
              </div>

              {/* Valuation Result */}
              <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-center mb-5">
                <div className="text-[11px] text-slate-600 font-bold uppercase tracking-wider mb-1">
                  Estimated Business Enterprise Value (EV)
                </div>
                <div className="text-2xl font-black text-[#e05626]">
                  ₹{(finalValuation / 10000000).toFixed(2)} Crore
                </div>
                <p className="text-[11px] text-slate-600 mt-1">
                  Estimated valuation range: ₹{((finalValuation * 0.85)/10000000).toFixed(2)} Cr – ₹{((finalValuation * 1.15)/10000000).toFixed(2)} Cr
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  setLeadMessage(`Requesting Official Valuation Report for Business with ₹${(valRevenue/10000000).toFixed(2)} Cr Turnover and ₹${(valEbitda/100000).toFixed(2)} Lakh EBITDA`);
                  setModalSubView("enquiry");
                }}
                className="w-full bg-[#e05626] hover:bg-[#c84618] text-white font-bold text-xs py-2.5 rounded-xl transition-all cursor-pointer shadow-md"
              >
                Get Official IBBI / CA Valuation Report →
              </button>
            </div>
          );
        })()}

        {/* Modal: ROI Calculator */}
        {activeModal === "ROI Calculator" && (() => {
          const totalEarnings = roiAnnualProfit * roiLifespanYears;
          const netReturn = totalEarnings - roiInitialInvestment;
          const roiPct = ((netReturn / Math.max(1, roiInitialInvestment)) * 100).toFixed(1);
          const payback = (roiInitialInvestment / Math.max(1, roiAnnualProfit)).toFixed(1);

          return (
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xl">📈</span>
                <h3 className="text-xl font-bold text-slate-900 font-display">
                  Return on Investment (ROI) Calculator
                </h3>
              </div>
              <p className="text-xs text-slate-500 mb-5">
                Forecast returns, profitability and payback time on new machinery or business expansion.
              </p>

              <div className="space-y-3.5 mb-5">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Initial Investment Amount (₹)
                  </label>
                  <input
                    type="number"
                    value={roiInitialInvestment}
                    onChange={(e) => setRoiInitialInvestment(Number(e.target.value))}
                    className="w-full text-xs px-3 py-2 rounded-xl border border-slate-200 outline-none focus:border-[#e05626]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Expected Additional Annual Profit / Cost Savings (₹)
                  </label>
                  <input
                    type="number"
                    value={roiAnnualProfit}
                    onChange={(e) => setRoiAnnualProfit(Number(e.target.value))}
                    className="w-full text-xs px-3 py-2 rounded-xl border border-slate-200 outline-none focus:border-[#e05626]"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                    <span>Investment Horizon / Lifespan</span>
                    <span className="font-bold text-[#e05626]">{roiLifespanYears} Years</span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="10"
                    step="1"
                    value={roiLifespanYears}
                    onChange={(e) => setRoiLifespanYears(Number(e.target.value))}
                    className="w-full accent-[#e05626] cursor-pointer"
                  />
                </div>
              </div>

              {/* ROI Summary Card */}
              <div className="p-4 rounded-2xl bg-[#faf8f5] border border-slate-200 grid grid-cols-2 gap-3 text-center mb-5">
                <div className="p-2.5 rounded-xl bg-white border border-slate-200">
                  <div className="text-[10px] text-slate-500 font-bold uppercase">Total ROI</div>
                  <div className="text-xl font-black text-emerald-700">{roiPct}%</div>
                </div>
                <div className="p-2.5 rounded-xl bg-white border border-slate-200">
                  <div className="text-[10px] text-slate-500 font-bold uppercase">Payback Period</div>
                  <div className="text-xl font-black text-slate-900">{payback} Years</div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setLeadMessage(`Inquiry for CapEx Subsidy & ROI Structuring for ₹${(roiInitialInvestment/100000).toFixed(2)} Lakh Investment`);
                  setModalSubView("enquiry");
                }}
                className="w-full bg-[#e05626] hover:bg-[#c84618] text-white font-bold text-xs py-2.5 rounded-xl transition-all cursor-pointer shadow-md"
              >
                Consult Growthora on Investment Structuring →
              </button>
            </div>
          );
        })()}

        {/* Modal: Financial Ratio Checker */}
        {activeModal === "Financial Ratio Checker" && (() => {
          const dscr = (ratioEbitda / Math.max(1, ratioDebtService)).toFixed(2);
          const de = (ratioTotalDebt / Math.max(1, ratioTotalEquity)).toFixed(2);
          const cr = (ratioCurrentAssets / Math.max(1, ratioCurrentLiabilities)).toFixed(2);

          const isDscrGood = Number(dscr) >= 1.5;
          const isDeGood = Number(de) <= 2.0;
          const isCrGood = Number(cr) >= 1.33;

          return (
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xl">📊</span>
                <h3 className="text-xl font-bold text-slate-900 font-display">
                  MSME Bank Financial Ratio Checker
                </h3>
              </div>
              <p className="text-xs text-slate-500 mb-4">
                Check whether your business meets bank loan approval benchmarks for DSCR, Leverage &amp; Liquidity.
              </p>

              <div className="grid grid-cols-2 gap-2.5 mb-4">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                    Annual EBITDA (₹)
                  </label>
                  <input
                    type="number"
                    value={ratioEbitda}
                    onChange={(e) => setRatioEbitda(Number(e.target.value))}
                    className="w-full text-xs px-2.5 py-1.5 rounded-xl border border-slate-200 outline-none focus:border-[#e05626]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                    Annual Debt Repayment (₹)
                  </label>
                  <input
                    type="number"
                    value={ratioDebtService}
                    onChange={(e) => setRatioDebtService(Number(e.target.value))}
                    className="w-full text-xs px-2.5 py-1.5 rounded-xl border border-slate-200 outline-none focus:border-[#e05626]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                    Total Borrowings / Debt (₹)
                  </label>
                  <input
                    type="number"
                    value={ratioTotalDebt}
                    onChange={(e) => setRatioTotalDebt(Number(e.target.value))}
                    className="w-full text-xs px-2.5 py-1.5 rounded-xl border border-slate-200 outline-none focus:border-[#e05626]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                    Net Worth / Equity (₹)
                  </label>
                  <input
                    type="number"
                    value={ratioTotalEquity}
                    onChange={(e) => setRatioTotalEquity(Number(e.target.value))}
                    className="w-full text-xs px-2.5 py-1.5 rounded-xl border border-slate-200 outline-none focus:border-[#e05626]"
                  />
                </div>
              </div>

              {/* Ratios Scorecards */}
              <div className="space-y-2 mb-5">
                <div className={`p-3 rounded-xl border flex items-center justify-between text-xs ${isDscrGood ? "bg-emerald-50 border-emerald-200" : "bg-red-50 border-red-200"}`}>
                  <div>
                    <span className="font-bold text-slate-800">DSCR (Debt Service Coverage Ratio):</span>
                    <p className="text-[10px] text-slate-500">Benchmark: &gt; 1.50x for bank loan sanction</p>
                  </div>
                  <div className="text-right">
                    <span className={`text-base font-black ${isDscrGood ? "text-emerald-700" : "text-red-700"}`}>{dscr}x</span>
                    <div className="text-[10px] font-bold">{isDscrGood ? "✅ Bankable" : "⚠️ Needs Improvement"}</div>
                  </div>
                </div>

                <div className={`p-3 rounded-xl border flex items-center justify-between text-xs ${isDeGood ? "bg-emerald-50 border-emerald-200" : "bg-red-50 border-red-200"}`}>
                  <div>
                    <span className="font-bold text-slate-800">Debt-to-Equity Ratio:</span>
                    <p className="text-[10px] text-slate-500">Benchmark: &lt; 2.0x for healthy leverage</p>
                  </div>
                  <div className="text-right">
                    <span className={`text-base font-black ${isDeGood ? "text-emerald-700" : "text-red-700"}`}>{de}x</span>
                    <div className="text-[10px] font-bold">{isDeGood ? "✅ Safe Leverage" : "⚠️ High Debt"}</div>
                  </div>
                </div>

                <div className={`p-3 rounded-xl border flex items-center justify-between text-xs ${isCrGood ? "bg-emerald-50 border-emerald-200" : "bg-amber-50 border-amber-200"}`}>
                  <div>
                    <span className="font-bold text-slate-800">Current Ratio (Working Capital):</span>
                    <p className="text-[10px] text-slate-500">Benchmark: &gt; 1.33x for liquidity health</p>
                  </div>
                  <div className="text-right">
                    <span className={`text-base font-black ${isCrGood ? "text-emerald-700" : "text-amber-700"}`}>{cr}x</span>
                    <div className="text-[10px] font-bold">{isCrGood ? "✅ Adequate" : "⚠️ Tight Liquidity"}</div>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setLeadMessage(`Requesting Balance Sheet Audit & Bank Loan Ratio Optimization (DSCR: ${dscr}x, D/E: ${de}x)`);
                  setModalSubView("enquiry");
                }}
                className="w-full bg-[#e05626] hover:bg-[#c84618] text-white font-bold text-xs py-2.5 rounded-xl transition-all cursor-pointer shadow-md"
              >
                Get Financial Audit &amp; Balance Sheet Restructuring →
              </button>
            </div>
          );
        })()}

        {/* Modal: MSME Government Summit (Full Dossier & Enquiry Flow) */}
        {(activeModal === "tracker" || activeModal === "summit") && (
          <div>
            {modalSubView === "details" ? (
              <div className="space-y-4">
                
                {/* 1. Header with Badges & Event Title */}
                <div className="border-b border-slate-100 pb-3.5">
                  <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                    <span
                      className={`text-[11px] font-bold px-2.5 py-0.5 rounded-md border ${currentSummit.categoryBadge.bg} ${currentSummit.categoryBadge.text} ${currentSummit.categoryBadge.border}`}
                    >
                      {currentSummit.category}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${currentSummit.statusBadge.bg} ${currentSummit.statusBadge.textCol} ${currentSummit.statusBadge.border}`}
                    >
                      <span className={`w-1.5 h-1.5 rounded-full ${currentSummit.statusBadge.dot} animate-pulse`}></span>
                      <span>{currentSummit.statusBadge.text}</span>
                    </span>
                    <span className="text-[11px] font-semibold text-slate-400">
                      • {currentSummit.venueType}
                    </span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-slate-900 font-display">
                    {currentSummit.title}
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {currentSummit.subheading}
                  </p>
                </div>

                {/* 2. Key Logistics Bar */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 p-3.5 rounded-2xl bg-gradient-to-r from-orange-50/70 via-amber-50/50 to-orange-50/70 border border-orange-200/80">
                  <div className="flex items-start gap-2.5">
                    <span className="text-lg shrink-0 mt-0.5">📅</span>
                    <div>
                      <div className="text-[10px] text-slate-500 font-bold uppercase">Dates &amp; Timings</div>
                      <div className="text-xs font-bold text-slate-900">{currentSummit.date}</div>
                      <div className="text-[11px] text-slate-600">{currentSummit.time}</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <span className="text-lg shrink-0 mt-0.5">📍</span>
                    <div>
                      <div className="text-[10px] text-slate-500 font-bold uppercase">Official Venue</div>
                      <div className="text-xs font-bold text-slate-900">{currentSummit.location}</div>
                      <div className="text-[11px] text-[#e05626] font-semibold">{currentSummit.stallSubsidy}</div>
                    </div>
                  </div>
                </div>

                {/* 3. 4-Perks Grid */}
                <div>
                  <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                    <span>✨</span>
                    <span>Exclusive Government Pavilion &amp; MSME Privileges</span>
                  </h4>

                  <div className="grid grid-cols-2 gap-2">
                    {currentSummit.perks.map((perk, idx) => (
                      <div
                        key={idx}
                        className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 flex items-start gap-2"
                      >
                        <span className="text-base shrink-0">{perk.icon}</span>
                        <div>
                          <div className="text-xs font-bold text-slate-900 leading-tight">{perk.title}</div>
                          <div className="text-[10px] text-slate-500 mt-0.5 leading-snug">{perk.desc}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 4. Overview & Expected Footfall */}
                <div className="p-3.5 rounded-2xl bg-white border border-slate-200/90 text-xs text-slate-600 leading-relaxed">
                  <p className="mb-2 text-slate-800 font-medium">
                    {currentSummit.overview}
                  </p>
                  <div className="space-y-1 pt-1 border-t border-slate-100">
                    {currentSummit.keyHighlights.slice(0, 3).map((hl, idx) => (
                      <div key={idx} className="flex items-start gap-1.5 text-[11px] text-slate-700">
                        <span className="text-emerald-600 font-bold shrink-0">✓</span>
                        <span>{hl}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 5. Agenda Schedule */}
                <div>
                  <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                    <span>⏱</span>
                    <span>Key Summit Sessions &amp; High-Level MoUs</span>
                  </h4>

                  <div className="space-y-1.5">
                    {currentSummit.agendaSchedule.map((ag, idx) => (
                      <div
                        key={idx}
                        className="p-2.5 rounded-xl bg-amber-50/50 border border-amber-200/70 flex items-start gap-2.5 text-xs"
                      >
                        <span className="px-2 py-0.5 rounded-md bg-white border border-amber-200 text-[#e05626] font-bold text-[10px] shrink-0">
                          {ag.time}
                        </span>
                        <div className="flex-1 min-w-0">
                          <div className="font-bold text-slate-900 text-xs">{ag.topic}</div>
                          <div className="text-[10px] text-slate-500 mt-0.5">By: {ag.speaker}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 6. Advisory Box */}
                <div className="p-3 rounded-xl bg-blue-50/70 border border-blue-200/80 text-xs text-blue-950 flex items-start gap-2">
                  <span className="text-base shrink-0">ℹ️</span>
                  <div className="text-[11px] leading-relaxed">
                    <span className="font-bold">Government Advisory: </span>
                    <span>{currentSummit.advisoryNote}</span>
                  </div>
                </div>

                {/* 7. Action Row */}
                <div className="pt-2 flex flex-col sm:flex-row items-center gap-2.5">
                  <button
                    type="button"
                    onClick={openEnquiryFromSummit}
                    className="w-full sm:flex-1 bg-[#e05626] hover:bg-[#c84618] text-white font-bold text-xs py-3 rounded-xl transition-all cursor-pointer shadow-md flex items-center justify-center gap-2"
                  >
                    <span>Know More &amp; Register Now</span>
                    <span>→</span>
                  </button>
                  <button
                    type="button"
                    onClick={onClose}
                    className="w-full sm:w-auto px-5 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl transition-colors cursor-pointer"
                  >
                    Close
                  </button>
                </div>

              </div>
            ) : (
              /* Sub-view: Direct Registration & Enquiry Form */
              <div>
                {/* Back Link */}
                <button
                  type="button"
                  onClick={() => setModalSubView("details")}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#e05626] hover:text-[#c84618] mb-3 cursor-pointer"
                >
                  <span>←</span>
                  <span>Back to Summit Overview</span>
                </button>

                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xl">🎟</span>
                  <h3 className="text-xl font-bold text-slate-900 font-display">
                    Register for {currentSummit.title}
                  </h3>
                </div>
                <p className="text-xs text-slate-500 mb-4">
                  Claim your government subsidized delegate pass, stall reservation, or B2B buyer-seller slot with Growthora advisory.
                </p>

                {/* Event Context Card */}
                <div className="p-3 rounded-2xl bg-orange-50/60 border border-orange-200/80 mb-4 flex items-center justify-between text-xs">
                  <div>
                    <span className="font-bold text-slate-900">{currentSummit.title}</span>
                    <span className="text-slate-500 text-[11px] block">{currentSummit.date} &bull; {currentSummit.location}</span>
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-white border border-orange-200 text-[#e05626] shrink-0">
                    {currentSummit.venueType}
                  </span>
                </div>

                {!submitSuccess ? (
                  <form onSubmit={handleLeadSubmit} className="space-y-3">
                    {submitError && (
                      <div className="p-2.5 rounded-xl bg-red-50 text-red-700 text-xs border border-red-200">
                        {submitError}
                      </div>
                    )}
                    
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                        Your Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Enter full name"
                        value={leadName}
                        onChange={(e) => setLeadName(e.target.value)}
                        className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 outline-none focus:border-[#e05626]"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          required
                          placeholder="10-digit mobile number"
                          value={leadPhone}
                          onChange={(e) => setLeadPhone(e.target.value)}
                          className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 outline-none focus:border-[#e05626]"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                          Email Address
                        </label>
                        <input
                          type="email"
                          placeholder="name@company.com"
                          value={leadEmail}
                          onChange={(e) => setLeadEmail(e.target.value)}
                          className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 outline-none focus:border-[#e05626]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                        Assistance Required / Company Name
                      </label>
                      <textarea
                        rows={2}
                        placeholder="E.g. Want subsidized stall under IC Scheme / B2B Buyer pass for textile manufacturing..."
                        value={leadMessage}
                        onChange={(e) => setLeadMessage(e.target.value)}
                        className="w-full text-xs px-3.5 py-2 rounded-xl border border-slate-200 outline-none focus:border-[#e05626] resize-none"
                      ></textarea>
                    </div>

                    <div className="pt-2 flex items-center gap-2">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="flex-1 bg-[#e05626] hover:bg-[#c84618] text-white font-bold text-xs py-3 rounded-xl transition-all cursor-pointer shadow-md disabled:opacity-50"
                      >
                        {isSubmitting ? "Submitting Registration..." : "Submit Summit Pass Request →"}
                      </button>
                      <button
                        type="button"
                        onClick={() => setModalSubView("details")}
                        className="px-4 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl transition-colors cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                ) : (
                  <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-center">
                    <div className="text-3xl mb-2">🎉</div>
                    <div className="text-base font-bold text-emerald-950">Registration Request Submitted!</div>
                    <p className="text-xs text-emerald-800 mt-1">
                      Our MSME event coordinator will contact you on {leadPhone} to confirm delegate credentials and subsidized stall allocation.
                    </p>
                    <div className="mt-4 flex items-center justify-center gap-2">
                      <button
                        type="button"
                        onClick={() => setModalSubView("details")}
                        className="px-4 py-2 bg-emerald-100 text-emerald-900 font-bold text-xs rounded-xl cursor-pointer hover:bg-emerald-200"
                      >
                        ← Back to Summit
                      </button>
                      <button
                        type="button"
                        onClick={onClose}
                        className="px-4 py-2 bg-emerald-800 text-white font-bold text-xs rounded-xl cursor-pointer hover:bg-emerald-900"
                      >
                        Close
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* Modal: General Lead / Consultation / Apply */}
        {(activeModal === "consultation" || activeModal?.startsWith("apply_")) && (
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xl">💼</span>
              <h3 className="text-xl font-bold text-slate-900 font-display">
                {modalData?.title || "Book Free MSME Consultation"}
              </h3>
            </div>
            <p className="text-xs text-slate-500 mb-5">
              Connect with senior MSME advisors for scheme approvals &amp; subsidies.
            </p>

            {!submitSuccess ? (
              <form onSubmit={handleLeadSubmit} className="space-y-3">
                {submitError && (
                  <div className="p-2.5 rounded-xl bg-red-50 text-red-700 text-xs border border-red-200">
                    {submitError}
                  </div>
                )}
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                    Your Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Enter full name"
                    value={leadName}
                    onChange={(e) => setLeadName(e.target.value)}
                    className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 outline-none focus:border-[#e05626]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="10-digit mobile"
                      value={leadPhone}
                      onChange={(e) => setLeadPhone(e.target.value)}
                      className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 outline-none focus:border-[#e05626]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      placeholder="name@company.com"
                      value={leadEmail}
                      onChange={(e) => setLeadEmail(e.target.value)}
                      className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 outline-none focus:border-[#e05626]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                    Your Business Requirement
                  </label>
                  <textarea
                    rows={2}
                    placeholder="E.g. Want to apply for PMEGP subsidy in Pune, need guidance on DPR..."
                    value={leadMessage}
                    onChange={(e) => setLeadMessage(e.target.value)}
                    className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 outline-none focus:border-[#e05626] resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-[#e05626] hover:bg-[#c84618] text-white font-bold text-xs py-3 rounded-xl transition-all cursor-pointer shadow-md disabled:opacity-50 mt-2"
                >
                  {isSubmitting ? "Submitting..." : "Submit Consultation Request →"}
                </button>
              </form>
            ) : (
              <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-center">
                <div className="text-3xl mb-2">🎉</div>
                <div className="text-base font-bold text-emerald-950">Thank You!</div>
                <p className="text-xs text-emerald-800 mt-1">
                  Your consultation request has been registered. Our expert team will reach out to you shortly.
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  className="mt-4 px-4 py-2 bg-emerald-800 text-white font-bold text-xs rounded-xl cursor-pointer"
                >
                  Close
                </button>
              </div>
            )}
          </div>
        )}

      </div>
    </div>,
    document.body
  );
}
