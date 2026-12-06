"use client";

import Image from "next/image";

interface SuchnaCTAProps {
  onBookConsultation: () => void;
}

export function SuchnaCTA({ onBookConsultation }: SuchnaCTAProps) {
  return (
    <section className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Banner */}
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-[#0a2322] via-[#081e1d] to-[#041312] text-white shadow-xl p-6 sm:p-8 lg:p-10 border border-slate-800">
          
          {/* Ambient Glow */}
          <div className="absolute top-0 right-1/3 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>
          <div className="absolute bottom-0 left-10 w-72 h-72 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            
            {/* Left Content (8 cols) */}
            <div className="lg:col-span-8">
              
              {/* Badge */}
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#e05626] text-white text-[11px] font-extrabold uppercase tracking-wider mb-4 shadow-2xs">
                <span>⚡</span>
                <span>Need Expert Guidance?</span>
              </div>

              {/* Title */}
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-display leading-tight mb-3">
                Get Free Consultation for Your MSME
              </h2>

              {/* Subtitle */}
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-6 max-w-xl">
                Our experts will help you find the right schemes, complete applications and grow your business faster.
              </p>

              {/* Badges row */}
              <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-xs text-slate-300 font-medium">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-emerald-900/80 border border-emerald-500/50 flex items-center justify-center text-emerald-400 text-xs">
                    ✓
                  </div>
                  <span>Expert Guidance</span>
                </div>

                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-emerald-900/80 border border-emerald-500/50 flex items-center justify-center text-emerald-400 text-xs">
                    ✓
                  </div>
                  <span>End-to-End Support</span>
                </div>

                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-emerald-900/80 border border-emerald-500/50 flex items-center justify-center text-emerald-400 text-xs">
                    ✓
                  </div>
                  <span>100% Free Consultation</span>
                </div>
              </div>

            </div>

            {/* Right Side: Consultant Photo & CTA Button (4 cols) */}
            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-center justify-center gap-4 lg:gap-5">
              
              <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden border-2 border-amber-400/80 shadow-lg shrink-0">
                <Image
                  src="/images/suchna_consultant.jpg"
                  alt="Senior MSME Consultant"
                  fill
                  className="object-cover"
                />
              </div>

              <button
                type="button"
                onClick={onBookConsultation}
                className="w-full sm:w-auto lg:w-full bg-[#e05626] hover:bg-[#c84618] text-white font-bold text-xs sm:text-sm py-3.5 px-6 rounded-xl transition-all shadow-lg active:scale-95 flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
              >
                <span>Book a Free Consultation</span>
                <span>→</span>
              </button>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
