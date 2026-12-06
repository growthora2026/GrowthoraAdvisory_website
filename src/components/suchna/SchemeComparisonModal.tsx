"use client";

import { createPortal } from "react-dom";
import { SCHEME_COMPARISON_DATA, SchemeComparisonItem } from "@/data/liveGovernmentNotifications";

interface SchemeComparisonModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApplyScheme: (schemeName: string, schemeSlug: string) => void;
}

export function SchemeComparisonModal({
  isOpen,
  onClose,
  onApplyScheme,
}: SchemeComparisonModalProps) {
  if (!isOpen) return null;

  return createPortal(
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-3 sm:p-5 bg-slate-950/75 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-5xl max-h-[92vh] overflow-hidden bg-white rounded-3xl shadow-2xl border border-slate-200 flex flex-col">
        
        {/* Header */}
        <div className="p-5 sm:p-6 border-b border-slate-100 flex items-start justify-between gap-4 bg-slate-50/70">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-orange-50 border border-orange-200 text-[11px] font-extrabold text-[#e05626] mb-1.5 uppercase">
              <span>⚖️ Side-by-Side Comparison</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 font-display">
              Compare Top MSME Government Schemes
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              Compare max funding, subsidy rates, collateral rules, and interest rates to choose the right scheme for your business.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold flex items-center justify-center transition-all cursor-pointer shrink-0"
            aria-label="Close Comparison"
          >
            ✕
          </button>
        </div>

        {/* Scrollable Comparison Table */}
        <div className="flex-1 overflow-auto p-4 sm:p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 min-w-[700px] lg:min-w-0">
            {SCHEME_COMPARISON_DATA.map((scheme: SchemeComparisonItem) => (
              <div
                key={scheme.id}
                className="rounded-2xl border border-slate-200/90 bg-white p-5 flex flex-col justify-between shadow-xs hover:border-orange-300 hover:shadow-md transition-all"
              >
                <div>
                  {/* Scheme Badge & Title */}
                  <div className="inline-block text-[10px] font-extrabold px-2.5 py-0.5 rounded-md bg-orange-50 text-[#e05626] border border-orange-200/80 mb-2">
                    {scheme.officialBadge}
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 font-display leading-tight mb-1">
                    {scheme.name}
                  </h3>
                  <div className="text-[11px] text-slate-500 mb-4 pb-3 border-b border-slate-100">
                    {scheme.ministry}
                  </div>

                  {/* Criteria Grid */}
                  <div className="space-y-3.5 text-xs">
                    <div>
                      <div className="text-[10px] uppercase font-bold text-slate-400">Max Funding Amount</div>
                      <div className="font-extrabold text-[#e05626] text-sm mt-0.5">{scheme.maxAmount}</div>
                    </div>

                    <div>
                      <div className="text-[10px] uppercase font-bold text-slate-400">Govt Subsidy Rate</div>
                      <div className="font-bold text-slate-800 mt-0.5">{scheme.subsidyRate}</div>
                    </div>

                    <div>
                      <div className="text-[10px] uppercase font-bold text-slate-400">Collateral Requirement</div>
                      <div className="font-semibold text-slate-700 mt-0.5">{scheme.collateral}</div>
                    </div>

                    <div>
                      <div className="text-[10px] uppercase font-bold text-slate-400">Estimated Interest Rate</div>
                      <div className="font-semibold text-slate-700 mt-0.5">{scheme.interestRate}</div>
                    </div>

                    <div>
                      <div className="text-[10px] uppercase font-bold text-slate-400">Eligible Sectors</div>
                      <div className="text-slate-600 mt-0.5 leading-relaxed">{scheme.eligibleSectors}</div>
                    </div>

                    <div>
                      <div className="text-[10px] uppercase font-bold text-slate-400">Processing Time</div>
                      <div className="font-semibold text-slate-700 mt-0.5">{scheme.processingTime}</div>
                    </div>

                    <div>
                      <div className="text-[10px] uppercase font-bold text-slate-400">Repayment Tenure</div>
                      <div className="text-slate-600 mt-0.5">{scheme.repaymentTenure}</div>
                    </div>
                  </div>
                </div>

                {/* Apply Button */}
                <div className="mt-5 pt-4 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onApplyScheme(scheme.name, scheme.slug);
                    }}
                    className="w-full bg-[#e05626] hover:bg-[#c84618] text-white font-bold py-2.5 rounded-xl text-xs transition-all shadow-sm active:scale-95 cursor-pointer text-center"
                  >
                    Apply for {scheme.id.toUpperCase()} →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-100 bg-slate-50 flex items-center justify-between text-xs text-slate-500">
          <span>Need help choosing? Our senior advisors provide free eligibility assessment.</span>
          <button
            type="button"
            onClick={onClose}
            className="font-bold text-slate-700 hover:text-slate-900 cursor-pointer"
          >
            Close Window
          </button>
        </div>

      </div>
    </div>,
    document.body
  );
}
