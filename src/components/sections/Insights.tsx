import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { INSIGHTS } from "@/lib/site";

/**
 * Editorial preview of the long-tail content surface - the depth play that
 * earns the AI-search citations the assessment then converts.
 */
export function Insights() {
  return (
    <section className="mx-auto max-w-[1280px] px-6 py-20 lg:py-28">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold tracking-[0.02em] text-brass-600">From the desk</p>
          <h2 className="mt-3 font-display text-[clamp(1.75rem,3.5vw,2.75rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-ink">
            Field notes on funding, filings, and the in-between.
          </h2>
        </div>
        <Link
          href="/growthora-insights"
          className="shrink-0 font-semibold text-evergreen-700 underline decoration-brass-500 decoration-2 underline-offset-4 hover:decoration-[3px]"
        >
          All resources →
        </Link>
      </div>

      <ul className="mt-12 grid gap-8 lg:grid-cols-3">
        {INSIGHTS.map((post, i) => (
          <Reveal as="li" key={post.slug} delay={i * 70}>
            <Link
              href={`/growthora-insights/${post.slug}`}
              className="group flex h-full flex-col rounded-2xl border border-neutral-300 bg-[#F1E9DF] p-7 transition-[transform,box-shadow,border-color] hover:-translate-y-0.5 hover:border-evergreen-700/40 hover:shadow-[0_1px_2px_rgba(0,0,0,0.2),0_16px_40px_-16px_rgba(0,0,0,0.5)]"
            >
              <div className="flex items-center justify-between gap-3 text-[0.78rem] font-semibold tracking-[0.02em]">
                <span className="inline-flex items-center gap-2 text-evergreen-700">
                  <span className="h-1.5 w-1.5 rounded-full bg-brass-500" />
                  {post.category}
                </span>
                <span className="tabular text-neutral-600">{post.minutes} min read</span>
              </div>
              <h3 className="mt-6 font-display text-[1.35rem] font-semibold leading-[1.2] text-ink transition-colors group-hover:text-evergreen-700">
                {post.title}
              </h3>
              <p className="mt-4 flex-1 text-[0.95rem] leading-relaxed text-neutral-600">
                {post.summary}
              </p>
              <span className="mt-7 inline-flex items-center gap-2 text-[0.9rem] font-semibold text-evergreen-700">
                Read the piece
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-x-1"
                >
                  <path d="M3 8 H12 M9 5 L12 8 L9 11" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </Link>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
