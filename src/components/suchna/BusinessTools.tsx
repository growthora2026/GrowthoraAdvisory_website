"use client";

interface BusinessToolsProps {
  onOpenTool: (toolName: string) => void;
}

const TOOLS = [
  {
    id: "emi",
    name: "Loan EMI Calculator",
    desc: "Calculate monthly EMI and interest for MSME loans",
    icon: (
      <svg className="w-5 h-5 text-rose-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    ),
    border: "hover:border-rose-400 hover:bg-rose-50/40",
    iconBg: "bg-rose-100/80 border-rose-200",
  },
  {
    id: "subsidy",
    name: "Subsidy Calculator",
    desc: "Estimate eligible government subsidies for your project",
    icon: (
      <svg className="w-5 h-5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    border: "hover:border-emerald-400 hover:bg-emerald-50/40",
    iconBg: "bg-emerald-100/80 border-emerald-200",
  },
  {
    id: "gst",
    name: "GST Calculator",
    desc: "Calculate inclusive and exclusive GST rates instantly",
    icon: (
      <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 14l6-6m-5.5.5h.01m4.99 5h.01M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16l4-2 4 2 4-2 4 2z" />
      </svg>
    ),
    border: "hover:border-purple-400 hover:bg-purple-50/40",
    iconBg: "bg-purple-100/80 border-purple-200",
  },
  {
    id: "breakeven",
    name: "Break-even Calculator",
    desc: "Find exact sales volume required to cover your costs",
    icon: (
      <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
      </svg>
    ),
    border: "hover:border-blue-400 hover:bg-blue-50/40",
    iconBg: "bg-blue-100/80 border-blue-200",
  },
  {
    id: "dpr",
    name: "DPR Generator",
    desc: "Generate draft Detailed Project Reports for bank loans",
    icon: (
      <svg className="w-5 h-5 text-fuchsia-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    border: "hover:border-fuchsia-400 hover:bg-fuchsia-50/40",
    iconBg: "bg-fuchsia-100/80 border-fuchsia-200",
  },
  {
    id: "valuation",
    name: "Business Valuation",
    desc: "Estimate the market worth of your company or startup",
    icon: (
      <svg className="w-5 h-5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
    border: "hover:border-amber-400 hover:bg-amber-50/40",
    iconBg: "bg-amber-100/80 border-amber-200",
  },
  {
    id: "roi",
    name: "ROI Calculator",
    desc: "Forecast expected Return on Investment for new ventures",
    icon: (
      <svg className="w-5 h-5 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
      </svg>
    ),
    border: "hover:border-teal-400 hover:bg-teal-50/40",
    iconBg: "bg-teal-100/80 border-teal-200",
  },
  {
    id: "ratio",
    name: "Financial Ratio Checker",
    desc: "Analyze DSCR, Debt-Equity, and Working Capital ratios",
    icon: (
      <svg className="w-5 h-5 text-sky-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" />
      </svg>
    ),
    border: "hover:border-sky-400 hover:bg-sky-50/40",
    iconBg: "bg-sky-100/80 border-sky-200",
  },
];

export function BusinessTools({ onOpenTool }: BusinessToolsProps) {
  return (
    <section className="py-10 bg-[#fdfbf7] border-y border-slate-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 gap-2">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 font-display">
              Business Tools &amp; Calculators
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              Use our free tools to plan, calculate and grow your MSME.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenTool("Loan EMI Calculator")}
            className="text-xs sm:text-sm font-bold text-[#e05626] hover:text-[#c84618] flex items-center gap-1 group whitespace-nowrap cursor-pointer"
          >
            <span>View All Tools</span>
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </button>
        </div>

        {/* 8 Tools Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
          {TOOLS.map((tool) => (
            <button
              key={tool.id}
              type="button"
              onClick={() => onOpenTool(tool.name)}
              className={`suchna-cat-pill flex flex-col items-center justify-center p-3.5 rounded-2xl bg-white border border-slate-200/90 shadow-2xs ${tool.border} transition-all cursor-pointer text-center group`}
            >
              <div className={`w-11 h-11 rounded-xl flex items-center justify-center mb-2 border ${tool.iconBg} transition-transform group-hover:scale-110`}>
                {tool.icon}
              </div>
              <span className="text-[12px] font-bold text-slate-800 group-hover:text-slate-950 line-clamp-2 leading-tight">
                {tool.name}
              </span>
            </button>
          ))}
        </div>

      </div>
    </section>
  );
}
