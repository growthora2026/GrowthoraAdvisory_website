import { Button } from "@/components/ui/Button";

const PILL_LABELS = [
  "Collateral-free term loans",
  "Udyam · GST · Startup India",
  "Scheme & grant mapping",
  "Project reports lenders accept",
];

/**
 * Home hero - an editorial opening over pure paper-white, with a quiet ledger
 * motif and the funding-eligibility assessment surfaced as a first-class object.
 */
export function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Quiet ledger rule - not WebGL noise, not a gradient wash */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 h-full w-full"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <pattern id="ledger-rule" x="0" y="0" width="64" height="64" patternUnits="userSpaceOnUse">
            <path d="M0 64 H64" stroke="var(--color-neutral-300)" strokeWidth="0.5" strokeOpacity="0.55" />
          </pattern>
          <linearGradient id="rule-fade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="white" stopOpacity="0.7" />
            <stop offset="55%" stopColor="white" stopOpacity="0" />
            <stop offset="100%" stopColor="white" stopOpacity="0.95" />
          </linearGradient>
        </defs>
        <rect width="100%" height="100%" fill="url(#ledger-rule)" />
        <rect width="100%" height="100%" fill="url(#rule-fade)" />
      </svg>

      <div className="mx-auto max-w-[1280px] px-6 pb-20 pt-28 lg:pb-28 lg:pt-32">
        {/* Editorial top strip - registered office, est. line */}
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[0.78rem] font-semibold tracking-[0.04em] text-neutral-600">
          <span className="inline-flex items-center gap-2">
            <span className="h-px w-7 bg-brass-500" />
            ESTD. 2018 · AHMEDABAD
          </span>
          <span className="hidden h-3.5 w-px bg-neutral-300 sm:inline-block" />
          <span className="hidden sm:inline-block">
            REG. UDYAM-TN-02-0098231 · STARTUP INDIA RECOGNIZED
          </span>
        </div>

        <div className="mt-10 grid items-start gap-14 lg:grid-cols-[1.1fr_0.9fr]">
          {/* Left - the claim */}
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-neutral-300 bg-[#F1E9DF] px-3.5 py-1.5 text-[0.78rem] font-semibold tracking-[0.02em] text-evergreen-700">
              <span className="h-1.5 w-1.5 rounded-full bg-brass-500" />
              For Indian MSMEs &amp; startups
            </span>

            <h1 className="mt-6 font-display text-[clamp(2.5rem,6vw,5.25rem)] font-semibold leading-[1.02] tracking-[-0.03em] text-ink">
              Funding, compliance,{" "}
              <span className="relative inline-block text-evergreen-700">
                and growth
                <svg
                  aria-hidden="true"
                  viewBox="0 0 240 12"
                  preserveAspectRatio="none"
                  className="absolute -bottom-2 left-0 h-2 w-full text-brass-500"
                >
                  <path d="M2 8 Q60 2 120 6 T238 5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
                </svg>
              </span>{" "}
              - handled.
            </h1>

            <p className="measure mt-7 text-[1.125rem] leading-[1.6] text-neutral-600">
              One expert partner across funding, registration, compliance, and marketing.
              We don&apos;t just advise - we file the applications, secure the capital, and own
              the outcome.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button href="/book-a-consultation" className="text-base">
                Book a consultation
                <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
                  <path d="M3 9 H14 M10 5 L14 9 L10 13" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Button>
              <Button href="/book-a-consultation" variant="secondary" className="text-base">
                Book a consultation
              </Button>
            </div>

            <dl className="mt-12 grid grid-cols-3 gap-x-4 border-t border-neutral-300 pt-7">
              <div>
                <dt className="text-[0.72rem] font-semibold uppercase tracking-[0.06em] text-neutral-600">
                  Businesses served
                </dt>
                <dd className="tabular mt-1.5 font-display text-2xl font-semibold text-ink">2,173+</dd>
              </div>
              <div>
                <dt className="text-[0.72rem] font-semibold uppercase tracking-[0.06em] text-neutral-600">
                  Capital facilitated
                </dt>
                <dd className="tabular mt-1.5 font-display text-2xl font-semibold text-ink">
                  <span className="text-brass-600">₹</span>19 Cr+
                </dd>
              </div>
              <div>
                <dt className="text-[0.72rem] font-semibold uppercase tracking-[0.06em] text-neutral-600">
                  Success rate
                </dt>
                <dd className="tabular mt-1.5 font-display text-2xl font-semibold text-ink">70%</dd>
              </div>
            </dl>
          </div>

          {/* Right - the eligibility card */}
          <div className="relative lg:mt-2">
            <div className="relative rounded-2xl border border-neutral-300 bg-[#F1E9DF] p-6 shadow-[0_24px_64px_-24px_rgba(0,0,0,0.5)] sm:p-8">
              <div className="flex items-center justify-between">
                <span className="font-display text-[0.78rem] font-semibold uppercase tracking-[0.06em] text-brass-600">
                  Funding eligibility · Form A-01
                </span>
                <span className="rounded-full bg-evergreen-100 px-2.5 py-1 text-[0.72rem] font-semibold text-evergreen-700">
                  6 Q · 2 min
                </span>
              </div>
              <h2 className="mt-4 font-display text-[1.6rem] font-semibold leading-[1.1] text-ink">
                Find out, in two minutes, what your business actually qualifies for.
              </h2>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-neutral-600">
                We&apos;ll map you to the schemes and structures that fit your stage, sector, and turnover -
                with documentation requirements for each.
              </p>
              <ul className="mt-6 space-y-2.5">
                {PILL_LABELS.map((label) => (
                  <li
                    key={label}
                    className="flex items-center gap-3 rounded-lg bg-[#F1E9DF] px-4 py-3 text-[0.92rem] text-ink"
                  >
                    <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true" className="shrink-0 text-evergreen-700">
                      <path d="M4 9.5 L7.5 13 L14 5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {label}
                  </li>
                ))}
              </ul>
              <Button href="/book-a-consultation" className="mt-7 w-full">Book a free consultation</Button>
              <p className="mt-4 text-center text-[0.78rem] text-neutral-600">
                No card, no obligation · Results emailed instantly
              </p>
            </div>
            <div aria-hidden className="absolute -right-3 -top-3 -z-10 h-24 w-24 rounded-2xl bg-brass-500/15" />
            <div aria-hidden className="absolute -bottom-4 -left-3 -z-10 h-20 w-20 rounded-2xl bg-evergreen-100" />
          </div>
        </div>
      </div>
    </section>
  );
}
