"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { STATE_SCHEME_METRICS } from "@/data/liveGovernmentNotifications";

interface NewsAndStatesProps {
  onSelectState: (stateName: string) => void;
  onReadNews: (newsTitle: string) => void;
}

const NEWS_CATEGORIES = [
  "All",
  "Government",
  "Funding",
  "Compliance",
  "State Updates",
  "Success Stories",
];

const NEWS_ARTICLES = [
  {
    id: 1,
    category: "Government",
    categoryColor: "text-amber-700 bg-amber-50 border-amber-200",
    title: "PMEGP 2026 – Revised Margin Money Guidelines Released",
    date: "23 Sep 2026",
    image: "/images/suchna_news_gov.jpg",
  },
  {
    id: 2,
    category: "Funding",
    categoryColor: "text-emerald-700 bg-emerald-50 border-emerald-200",
    title: "CGTMSE Loan Limit Increased to ₹10 Crore",
    date: "22 Sep 2026",
    image: "/images/suchna_news_funding.jpg",
  },
  {
    id: 3,
    category: "Compliance",
    categoryColor: "text-purple-700 bg-purple-50 border-purple-200",
    title: "New MCA Guidelines for Company Registration",
    date: "20 Sep 2026",
    image: "/images/suchna_news_compliance.jpg",
  },
];

const TOP_STATES = [
  { name: "Maharashtra", count: 134 },
  { name: "Karnataka", count: 85, active: true },
  { name: "Tamil Nadu", count: 78 },
  { name: "Gujarat", count: 72 },
  { name: "Uttar Pradesh", count: 65 },
];

export function NewsAndStates({ onSelectState, onReadNews }: NewsAndStatesProps) {
  const [activeTab, setActiveTab] = useState("All");
  const [selectedState, setSelectedState] = useState("Karnataka");

  const filteredNews = NEWS_ARTICLES.filter(
    (n) => activeTab === "All" || n.category === activeTab
  );

  return (
    <section className="py-10 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          
          {/* Left Column: Latest MSME News & Updates (7 cols) */}
          <div className="lg:col-span-7">
            
            {/* Header */}
            <div className="flex items-end justify-between mb-4 gap-2">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900 font-display">
                  Latest MSME News &amp; Updates
                </h2>
              </div>
              <Link
                href="/growthora-insights"
                className="text-xs sm:text-sm font-bold text-[#e05626] hover:text-[#c84618] flex items-center gap-1 group whitespace-nowrap"
              >
                <span>View All</span>
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </Link>
            </div>

            {/* Category Filter Pills */}
            <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-4 scrollbar-none">
              {NEWS_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveTab(cat)}
                  className={`px-3 py-1 rounded-full text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                    activeTab === cat
                      ? "bg-[#e05626] text-white shadow-2xs"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* News Cards Grid (3 cards) */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {filteredNews.map((news) => (
                <div
                  key={news.id}
                  onClick={() => onReadNews(news.title)}
                  className="suchna-glass-card rounded-2xl overflow-hidden flex flex-col justify-between cursor-pointer group"
                >
                  {/* Image */}
                  <div className="relative h-32 w-full overflow-hidden bg-slate-100">
                    <Image
                      src={news.image}
                      alt={news.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>

                  {/* Content */}
                  <div className="p-3.5 flex-1 flex flex-col justify-between">
                    <div>
                      <span className={`inline-block text-[10px] font-extrabold px-2 py-0.5 rounded-md border ${news.categoryColor} mb-2`}>
                        {news.category}
                      </span>
                      <h3 className="text-xs sm:text-[13px] font-bold text-slate-900 line-clamp-2 leading-snug group-hover:text-[#e05626] transition-colors">
                        {news.title}
                      </h3>
                    </div>

                    <div className="mt-3 pt-2 border-t border-slate-100 text-[11px] text-slate-400 font-medium">
                      {news.date}
                    </div>
                  </div>
                </div>
              ))}
            </div>

          </div>

          {/* Right Column: Schemes Across India (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-4 gap-2">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900 font-display">
                  Schemes Across India
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                  Explore state-wise schemes for MSMEs.
                </p>
              </div>

              {/* State Dropdown */}
              <div className="relative min-w-[170px]">
                <select
                  value={selectedState}
                  onChange={(e) => {
                    setSelectedState(e.target.value);
                    onSelectState(e.target.value);
                  }}
                  className="w-full suchna-select bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-1.5 text-xs text-slate-800 font-semibold outline-none focus:border-[#e05626] cursor-pointer"
                >
                  <option value="Karnataka">Karnataka (85 Schemes)</option>
                  <option value="Maharashtra">Maharashtra (134 Schemes)</option>
                  <option value="Tamil Nadu">Tamil Nadu (78 Schemes)</option>
                  <option value="Gujarat">Gujarat (72 Schemes)</option>
                  <option value="Uttar Pradesh">Uttar Pradesh (65 Schemes)</option>
                  <option value="Rajasthan">Rajasthan (54 Schemes)</option>
                  <option value="Delhi NCR">Delhi NCR (49 Schemes)</option>
                </select>
              </div>
            </div>

            {/* Interactive Map & State List Box */}
            <div className="p-4 rounded-2xl bg-[#faf8f5] border border-slate-200/90 flex-1 grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
              
              {/* Left inside map illustration & active state badge (6 cols) */}
              <div className="sm:col-span-6 relative flex flex-col items-center justify-center p-2">
                <div className="relative w-36 h-44 opacity-80">
                  <Image
                    src="/images/india_map.png"
                    alt="India Map"
                    fill
                    className="object-contain"
                  />
                </div>

                {/* Floating State badge */}
                {(() => {
                  const stateMetrics = STATE_SCHEME_METRICS[selectedState] || {
                    activeSchemes: 75,
                    updatedToday: 4,
                    subsidiesCount: 12,
                    featuredScheme: `${selectedState} Industrial Assistance`,
                    source: "State Directorate of MSME",
                    highlights: ["Capital Subsidy", "Stamp Duty Exemption", "Power Rebate"],
                  };

                  return (
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white/95 backdrop-blur-md px-3 py-2.5 rounded-2xl shadow-md border border-slate-200 text-center min-w-[150px]">
                      <div className="text-xs font-black text-slate-900">{selectedState}</div>
                      <div className="text-[11px] font-extrabold text-[#e05626] mt-0.5">
                        {stateMetrics.activeSchemes} Active Schemes
                      </div>
                      <div className="text-[9px] text-emerald-700 font-bold bg-emerald-50 rounded px-1.5 py-0.5 mt-1 border border-emerald-200">
                        ● {stateMetrics.updatedToday} Updated Today
                      </div>
                      <button
                        type="button"
                        onClick={() => onSelectState(selectedState)}
                        className="text-[10px] font-extrabold text-[#e05626] hover:underline mt-1.5 block mx-auto cursor-pointer"
                      >
                        Explore {selectedState} Schemes →
                      </button>
                    </div>
                  );
                })()}
              </div>

              {/* Right Top States Leaderboard (6 cols) */}
              <div className="sm:col-span-6 space-y-2">
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">
                  Top States
                </div>
                {TOP_STATES.map((state) => (
                  <div
                    key={state.name}
                    onClick={() => {
                      setSelectedState(state.name);
                      onSelectState(state.name);
                    }}
                    className={`flex items-center justify-between px-3 py-2 rounded-xl border text-xs cursor-pointer transition-all ${
                      selectedState === state.name
                        ? "bg-[#e05626] text-white border-[#e05626] shadow-2xs font-bold"
                        : "bg-white text-slate-700 border-slate-200/80 hover:border-slate-300"
                    }`}
                  >
                    <span className="flex items-center gap-1.5 truncate">
                      <span className={`w-1.5 h-1.5 rounded-full ${selectedState === state.name ? "bg-white" : "bg-amber-500"}`}></span>
                      <span>{state.name}</span>
                    </span>
                    <span className={`text-[11px] font-bold px-1.5 py-0.5 rounded-md ${selectedState === state.name ? "bg-white/20 text-white" : "bg-slate-100 text-slate-700"}`}>
                      {state.count}
                    </span>
                  </div>
                ))}
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
