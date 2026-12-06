import Link from "next/link";

export function CTABand() {
  return (
    <section className="mx-auto max-w-[1400px] px-6 py-16 lg:py-24">
      <div className="relative overflow-hidden rounded-[36px] bg-[#0D1836] border border-white/10 px-8 py-16 text-center lg:px-16 lg:py-20 shadow-2xl shadow-slate-900/15">

        {/* Dynamic Ambient Background Glows */}
        <div
          className="pointer-events-none absolute -left-20 -top-20 h-[380px] w-[380px] rounded-full blur-[100px] opacity-25"
          style={{ background: "radial-gradient(circle, #3B82F6 0%, transparent 70%)" }}
        />
        <div
          className="pointer-events-none absolute -right-20 -bottom-20 h-[420px] w-[420px] rounded-full blur-[120px] opacity-30"
          style={{ background: "radial-gradient(circle, #F97316 0%, #EA580C 50%, transparent 80%)" }}
        />

        {/* Subtle Decorative Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:36px_36px] -z-0 opacity-40 pointer-events-none" />

        <div className="relative z-10 max-w-3xl mx-auto">

          {/* Top Pill Tag */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-400 text-xs font-bold uppercase tracking-wider mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-orange-400 animate-pulse" />
            1-on-1 Government Scheme Advisory • 100% Free
          </div>

          {/* Heading */}
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] font-black leading-[1.12] tracking-tight text-white mb-5">
            Find out what your business{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-amber-300 to-orange-500">
              qualifies
            </span>{" "}
            for.
          </h2>

          {/* Description */}
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto mb-10">
            Book a call with a senior government funding advisor. No obligation, zero jargon — just a clear, actionable roadmap for your business.
          </p>

          {/* Feature Highlights Strip */}
          <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10 mb-10 text-slate-300 text-sm font-bold">
            <div className="flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-orange-500/20 text-orange-400 flex items-center justify-center text-xs">✓</span>
              <span>30-Min Strategy Session</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-orange-500/20 text-orange-400 flex items-center justify-center text-xs">✓</span>
              <span>Personalized Scheme Roadmap</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-orange-500/20 text-orange-400 flex items-center justify-center text-xs">✓</span>
              <span>Zero Commitment</span>
            </div>
          </div>

          {/* Action Button */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/book-a-consultation"
              className="inline-flex items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-[#E64A19] via-[#D84315] to-[#BF360C] px-9 py-4 text-base font-bold text-white shadow-xl shadow-orange-600/30 transition-all duration-300 hover:shadow-orange-600/50 hover:scale-[1.02] active:scale-[0.98] group"
            >
              <span>Book a Free Consultation</span>
              <svg
                className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                strokeWidth="2.5"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </Link>
          </div>

          {/* Footer note */}
          <p className="mt-6 text-xs text-slate-400 font-medium">
            🔒 100% Confidential. We never share your business data.
          </p>
        </div>
      </div>
    </section>
  );
}
