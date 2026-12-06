"use client";

const LIVE_BREAKING_ITEMS = [
  { source: "MSME Ministry", time: "15m ago", title: "PMEGP 2026 Revised Margin Money & Subsidy Disbursement Norms Released" },
  { source: "CGTMSE", time: "42m ago", title: "Collateral-Free Loan Guarantee Coverage Expanded to ₹10 Crore" },
  { source: "RBI", time: "1h ago", title: "MSME Priority Sector Lending Restructuring Window Extended" },
  { source: "GST Council", time: "Yesterday", title: "Late Fee Cap Relief for Turnover Under ₹5 Crore Notified" },
  { source: "Karnataka Govt", time: "Yesterday", title: "25% Industrial Machinery Capital Subsidy Window Open for MSMEs" },
  { source: "SIDBI", time: "2d ago", title: "6.5% Concessional Interest 4E Energy Efficiency Loans Live" },
];

export function BreakingTicker() {
  const tickerList = [...LIVE_BREAKING_ITEMS, ...LIVE_BREAKING_ITEMS];

  return (
    <div className="bg-[#0b1320] text-white text-xs border-b border-slate-800 overflow-hidden py-2 select-none relative z-20">
      <div className="max-w-7xl mx-auto px-4 flex items-center gap-3">
        {/* Badge */}
        <div className="flex items-center gap-1.5 bg-[#e05626] text-white font-bold px-3 py-1 rounded-full shrink-0 shadow-sm text-[11px] tracking-wide uppercase">
          <span className="w-2 h-2 rounded-full bg-white animate-ping"></span>
          <span>Breaking Updates</span>
        </div>

        {/* Marquee Track */}
        <div className="overflow-hidden whitespace-nowrap flex-1 relative mask-linear">
          <div className="suchna-ticker-track flex items-center gap-8 text-slate-200">
            {tickerList.map((item, idx) => (
              <span key={idx} className="inline-flex items-center gap-2 cursor-pointer hover:text-amber-400 transition-colors">
                <span className="text-[10px] font-extrabold uppercase px-1.5 py-0.5 rounded bg-orange-950 text-orange-400 border border-orange-800/80">
                  {item.source}
                </span>
                <span className="text-[11px] text-slate-400">({item.time})</span>
                <span className="text-slate-100 font-medium">{item.title}</span>
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mx-2"></span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
