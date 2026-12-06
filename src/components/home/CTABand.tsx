import Link from "next/link";
import { Rocket } from "lucide-react";

export function CTABand() {
  return (
    <section className="px-4 py-20 lg:py-24 bg-white">
      <div className="mx-auto max-w-6xl relative overflow-hidden rounded-[2.5rem] bg-slate-900 px-8 py-16 text-center lg:px-16 lg:py-20 shadow-2xl">

        {/* Decorative elements */}
        <div className="absolute top-0 right-0 -mt-20 -mr-20 w-80 h-80 bg-blue-600/20 rounded-full blur-[80px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-80 h-80 bg-orange-500/10 rounded-full blur-[80px] pointer-events-none" />

        <div className="absolute right-[10%] top-[10%] opacity-5 hidden lg:block pointer-events-none">
          <Rocket className="w-64 h-64 text-white -rotate-12" />
        </div>

        <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 mb-8">
            <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
            <span className="text-xs font-bold tracking-widest uppercase text-white">Start Your Journey</span>
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 tracking-tight leading-[1.1]">
            Ready to Scale Your Business?
          </h2>

          <p className="text-lg md:text-xl text-slate-300 mb-10 max-w-2xl font-light">
            Join 300+ founders who trust Growthora for their funding, registration, and compliance needs. Let's build your success story together.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-full transition-all duration-300 hover:scale-105 shadow-[0_0_20px_rgba(249,115,22,0.3)]"
            >
              Get a Free Consultation
              <svg width="18" height="18" viewBox="0 0 16 16" aria-hidden="true" className="ml-1">
                <path
                  d="M3 8H13M9.5 4.5l3.5 3.5-3.5 3.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
          </div>

          <p className="mt-6 text-sm text-slate-400 font-medium">
            No commitment. No pitch. Just a clear next step.
          </p>
        </div>
      </div>
    </section>
  );
}
