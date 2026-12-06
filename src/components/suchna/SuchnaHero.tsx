"use client";

import { useState } from "react";
import Image from "next/image";

interface SuchnaHeroProps {
  onSearch: (query: string) => void;
  onCheckEligible: (filters: {
    businessType: string;
    state: string;
    turnover: string;
    employees: string;
  }) => void;
}

const POPULAR_SEARCHES = [
  "MSME Registration",
  "PMEGP",
  "CGTMSE",
  "Mudra Loan",
  "Udyam Registration",
];

const SEARCH_SUGGESTIONS = [
  { name: "PMEGP Scheme", category: "Subsidy up to ₹50 Lakh", slug: "pmegp" },
  { name: "CGTMSE Scheme", category: "Collateral-Free Loan up to ₹10 Crore", slug: "cgtmse" },
  { name: "Mudra Loan (PMMY)", category: "Micro Loan up to ₹20 Lakh", slug: "mudra" },
  { name: "Stand Up India", category: "₹10L to ₹1Cr for Women & SC/ST", slug: "standup" },
  { name: "Udyam MSME Registration", category: "Free Govt Registration & Benefits", slug: "registration-compliance" },
  { name: "ZED Certification Scheme", category: "Up to 80% Govt Subsidy on Quality", slug: "msme-benefits" },
  { name: "Karnataka Capital Subsidy", category: "25% Industrial Machinery Subsidy", slug: "karnataka-capital-subsidy" },
  { name: "Maharashtra PSI Scheme", category: "Package Scheme of Incentives", slug: "maharashtra-psi" },
  { name: "SIDBI 4E Energy Loan", category: "Concessional 6.5% Green Loan", slug: "sidbi-4e" },
  { name: "Startup India Seed Fund", category: "Up to ₹50 Lakh Incubator Grant", slug: "startup-india-seed-fund" },
];

export function SuchnaHero({ onSearch, onCheckEligible }: SuchnaHeroProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [businessType, setBusinessType] = useState("");
  const [state, setState] = useState("");
  const [turnover, setTurnover] = useState("");
  const [employees, setEmployees] = useState("");
  const [isFocused, setIsFocused] = useState(false);

  const matchedSuggestions = searchQuery.trim().length >= 1
    ? SEARCH_SUGGESTIONS.filter(s =>
        s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.category.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setIsFocused(false);
      onSearch(searchQuery.trim());
    }
  };

  const handlePillClick = (term: string) => {
    setSearchQuery(term);
    setIsFocused(false);
    onSearch(term);
  };

  const handleSelectSuggestion = (item: typeof SEARCH_SUGGESTIONS[0]) => {
    setSearchQuery(item.name);
    setIsFocused(false);
    onSearch(item.name);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onCheckEligible({
      businessType: businessType || "Manufacturing",
      state: state || "Karnataka",
      turnover: turnover || "₹25 Lakh - ₹1 Crore",
      employees: employees || "6-20 Employees",
    });
  };

  return (
    <section className="relative pt-8 sm:pt-12 lg:pt-14 pb-14 sm:pb-20 overflow-hidden bg-gradient-to-b from-[#fdfbf7] via-white to-[#fbf9f5]">
      {/* Decorative ambient background */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-amber-200/30 rounded-full blur-3xl pointer-events-none -z-10"></div>
      <div className="absolute top-1/3 left-0 w-80 h-80 bg-orange-100/40 rounded-full blur-3xl pointer-events-none -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          
          {/* Left Column: Hero Copy & Search */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            
            {/* Tagline */}
            <div className="flex items-center gap-2 mb-4">
              <span className="h-0.5 w-6 bg-amber-500"></span>
              <span className="text-[12px] sm:text-xs font-extrabold uppercase tracking-widest text-[#d9531e]">
                India&apos;s MSME Information Portal
              </span>
              <span className="h-0.5 w-6 bg-amber-500"></span>
            </div>

            {/* Main Title */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0f172a] leading-[1.15] tracking-tight mb-4 font-display">
              All MSME Schemes, Funding &amp; Business Updates in{" "}
              <span className="text-[#e05626]">One Place</span>
            </h1>

            {/* Subtitle */}
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-8 max-w-2xl">
              Find the right government schemes, loans, subsidies, registrations, compliance updates and growth opportunities for your MSME — with expert guidance.
            </p>

            {/* Search Bar with Live Autocomplete */}
            <form onSubmit={handleSearchSubmit} className="relative mb-4 max-w-xl z-30">
              <div className="flex items-center bg-white rounded-2xl border border-slate-200 shadow-md p-1.5 focus-within:border-[#e05626] focus-within:ring-2 focus-within:ring-[#e05626]/20 transition-all">
                <div className="pl-3.5 pr-2 text-slate-400">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <input
                  type="text"
                  value={searchQuery}
                  onFocus={() => setIsFocused(true)}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setIsFocused(true);
                  }}
                  placeholder="Search schemes, PMEGP, CGTMSE, Mudra, Subsidy..."
                  className="w-full bg-transparent text-sm sm:text-base text-slate-800 placeholder:text-slate-400 outline-none px-2 py-2"
                />
                <button
                  type="submit"
                  className="shrink-0 bg-[#e05626] hover:bg-[#c84618] text-white font-bold text-xs sm:text-sm px-5 py-2.5 rounded-xl transition-all shadow-sm active:scale-95 flex items-center gap-1.5 cursor-pointer"
                >
                  <span>Search</span>
                  <span>→</span>
                </button>
              </div>

              {/* Autocomplete Dropdown */}
              {isFocused && matchedSuggestions.length > 0 && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-xl border border-slate-200 p-2 overflow-hidden z-50 animate-fadeIn">
                  <div className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 px-3 py-1 flex items-center justify-between">
                    <span>Live Suggestions</span>
                    <span className="text-[#e05626] font-bold">Verified Govt Schemes</span>
                  </div>
                  <div className="space-y-1 mt-1 max-h-56 overflow-y-auto">
                    {matchedSuggestions.map((item, sIdx) => (
                      <div
                        key={sIdx}
                        onMouseDown={(e) => {
                          e.preventDefault();
                          handleSelectSuggestion(item);
                        }}
                        className="flex items-center justify-between p-2.5 rounded-xl hover:bg-orange-50/70 transition-colors cursor-pointer group/sug text-left"
                      >
                        <div>
                          <div className="text-xs font-bold text-slate-900 group-hover/sug:text-[#e05626] transition-colors">
                            {item.name}
                          </div>
                          <div className="text-[11px] text-slate-500">
                            {item.category}
                          </div>
                        </div>
                        <span className="text-xs font-bold text-[#e05626] opacity-0 group-hover/sug:opacity-100 transition-opacity">
                          View →
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </form>

            {/* Popular Searches */}
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <span className="font-semibold text-slate-600">Popular Searches:</span>
              {POPULAR_SEARCHES.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => handlePillClick(item)}
                  className="px-2.5 py-1 rounded-lg bg-white border border-slate-200/90 text-slate-700 hover:border-[#e05626] hover:text-[#e05626] hover:bg-orange-50/50 transition-all shadow-2xs cursor-pointer font-medium"
                >
                  {item}
                </button>
              ))}
            </div>

          </div>

          {/* Right Column: Hero Visual with AI Scheme Finder Card */}
          <div className="lg:col-span-5 relative">
            
            {/* Visual background card container */}
            <div className="relative rounded-3xl overflow-hidden border border-slate-200/80 shadow-xl bg-slate-900 min-h-[460px] flex flex-col justify-end p-4 sm:p-6">
              
              {/* Image */}
              <Image
                src="/images/suchna_hero_bg.jpg"
                alt="Empowering India's MSMEs"
                fill
                className="object-cover object-center opacity-85"
                priority
              />

              {/* Dark subtle gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-900/30 to-slate-950/20"></div>

              {/* Floating Hand-written badge */}
              <div className="absolute top-4 left-4 z-10 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-xl shadow-md border border-white/60">
                <span className="font-serif italic font-bold text-xs sm:text-sm text-[#0f172a] flex items-center gap-1.5">
                  <span>✨</span>
                  <span>Empowering India&apos;s MSMEs</span>
                </span>
              </div>

              {/* Floating Interactive AI Finder Card */}
              <div className="relative z-10 suchna-hero-card rounded-2xl p-5 sm:p-6 text-slate-900 mt-28">
                <div className="mb-4">
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 font-display">
                    Find Schemes for Your MSME
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Get personalised scheme recommendations in seconds with AI.
                  </p>
                </div>

                <form onSubmit={handleFormSubmit} className="space-y-3">
                  <div className="grid grid-cols-2 gap-2.5">
                    
                    {/* Business Type */}
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                        Business Type
                      </label>
                      <select
                        value={businessType}
                        onChange={(e) => setBusinessType(e.target.value)}
                        className="w-full suchna-select bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-1.5 text-xs text-slate-800 outline-none focus:border-[#e05626] focus:bg-white transition-all cursor-pointer font-medium"
                      >
                        <option value="">Select Business Type</option>
                        <option value="Manufacturing">Manufacturing</option>
                        <option value="IT & Technology">IT &amp; Technology</option>
                        <option value="Food Processing">Food Processing</option>
                        <option value="Textile & Garments">Textile &amp; Garments</option>
                        <option value="Agriculture & Allied">Agriculture &amp; Allied</option>
                        <option value="Healthcare">Healthcare</option>
                        <option value="Logistics & Transport">Logistics &amp; Transport</option>
                        <option value="Retail & Trading">Retail &amp; Trading</option>
                        <option value="Services">Services</option>
                      </select>
                    </div>

                    {/* State */}
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                        State
                      </label>
                      <select
                        value={state}
                        onChange={(e) => setState(e.target.value)}
                        className="w-full suchna-select bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-1.5 text-xs text-slate-800 outline-none focus:border-[#e05626] focus:bg-white transition-all cursor-pointer font-medium"
                      >
                        <option value="">Select State</option>
                        <option value="Karnataka">Karnataka</option>
                        <option value="Maharashtra">Maharashtra</option>
                        <option value="Tamil Nadu">Tamil Nadu</option>
                        <option value="Gujarat">Gujarat</option>
                        <option value="Uttar Pradesh">Uttar Pradesh</option>
                        <option value="Rajasthan">Rajasthan</option>
                        <option value="Delhi NCR">Delhi NCR</option>
                        <option value="Telangana">Telangana</option>
                        <option value="West Bengal">West Bengal</option>
                        <option value="Punjab">Punjab</option>
                        <option value="Madhya Pradesh">Madhya Pradesh</option>
                      </select>
                    </div>

                    {/* Annual Turnover */}
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                        Annual Turnover
                      </label>
                      <select
                        value={turnover}
                        onChange={(e) => setTurnover(e.target.value)}
                        className="w-full suchna-select bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-1.5 text-xs text-slate-800 outline-none focus:border-[#e05626] focus:bg-white transition-all cursor-pointer font-medium"
                      >
                        <option value="">Select Range</option>
                        <option value="Below ₹25 Lakh">Below ₹25 Lakh</option>
                        <option value="₹25 Lakh - ₹1 Crore">₹25 Lakh - ₹1 Crore</option>
                        <option value="₹1 Crore - ₹5 Crore">₹1 Crore - ₹5 Crore</option>
                        <option value="₹5 Crore - ₹25 Crore">₹5 Crore - ₹25 Crore</option>
                        <option value="Above ₹25 Crore">Above ₹25 Crore</option>
                      </select>
                    </div>

                    {/* Employee Count */}
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                        Employee Count
                      </label>
                      <select
                        value={employees}
                        onChange={(e) => setEmployees(e.target.value)}
                        className="w-full suchna-select bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-1.5 text-xs text-slate-800 outline-none focus:border-[#e05626] focus:bg-white transition-all cursor-pointer font-medium"
                      >
                        <option value="">Select Range</option>
                        <option value="1-5 Employees">1-5 Employees</option>
                        <option value="6-20 Employees">6-20 Employees</option>
                        <option value="21-50 Employees">21-50 Employees</option>
                        <option value="50-100 Employees">50-100 Employees</option>
                        <option value="100+ Employees">100+ Employees</option>
                      </select>
                    </div>

                  </div>

                  {/* CTA Button */}
                  <button
                    type="submit"
                    className="w-full bg-[#e05626] hover:bg-[#c84618] text-white font-bold text-xs sm:text-sm py-2.5 px-4 rounded-xl transition-all shadow-md active:scale-98 flex items-center justify-center gap-1.5 cursor-pointer mt-2"
                  >
                    <span>Check Eligible Schemes</span>
                    <span>→</span>
                  </button>

                  {/* Footer note */}
                  <p className="text-center text-[10px] text-slate-500 pt-1 font-medium">
                    100% Free &bull; AI-Powered Recommendations
                  </p>
                </form>

              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
