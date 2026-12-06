import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { FEATURED_SCHEMES } from "@/lib/site";

/**
 * Government schemes preview - the credibility surface the audience came to verify.
 * Each card names the scheme, its ticket size, and a plain-English purpose line.
 */
export function Schemes() {
  return (
    <section className="bg-evergreen-900 text-white">
      <div className="mx-auto max-w-[1280px] px-6 py-20 lg:py-28">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold tracking-[0.02em] text-brass-400">
              Government schemes we file under
            </p>
            <h2 className="mt-3 font-display text-[clamp(1.75rem,3.5vw,2.75rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-white">
              Capital you can actually access - not just read about.
            </h2>
            <p className="mt-5 text-[1.05rem] leading-relaxed text-evergreen-100/85">
              Six of the 90+ central and state programmes we file under. Eligibility, documentation,
              and follow-up are ours; the sanction letter is yours.
            </p>
          </div>
          <Link
            href="/schemes"
            className="shrink-0 font-semibold text-brass-400 underline decoration-brass-400/60 decoration-2 underline-offset-4 hover:decoration-brass-400"
          >
            All schemes →
          </Link>
        </div>

        <ul className="mt-12 grid gap-px overflow-hidden rounded-2xl bg-white/10 sm:grid-cols-2 lg:grid-cols-6">
          {FEATURED_SCHEMES.map((scheme, i) => (
            <Reveal
              as="li"
              key={scheme.slug}
              delay={i * 60}
              className={`bg-evergreen-900 ${i < 3 ? "lg:col-span-2" : "lg:col-span-3"}`}
            >
              <Link
                href={`/govtschemes/${scheme.slug}`}
                className="group flex h-full flex-col p-7 transition-colors hover:bg-evergreen-700/40"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center rounded-full border border-brass-400/30 bg-brass-400/10 px-2.5 py-1 text-[0.72rem] font-semibold tracking-[0.02em] text-brass-400">
                    {scheme.tag}
                  </span>
                </div>
                <h3 className="mt-6 font-display text-2xl font-semibold leading-[1.15] text-white">
                  {scheme.name}
                </h3>
                <p className="mt-2 text-[0.82rem] leading-[1.5] text-evergreen-100/55">
                  {scheme.about}
                </p>
                <p className="mt-3 flex-1 text-[0.95rem] leading-relaxed text-evergreen-100/80">
                  {scheme.benefits[0]}
                </p>
                <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/10 pt-4 text-[0.78rem] font-medium text-evergreen-100/55">
                  <span className="truncate" title={scheme.fundingOrg}>{scheme.fundingOrg}</span>
                  <span className="shrink-0 tabular">{scheme.deadline}</span>
                </div>
                <span className="mt-5 inline-flex items-center gap-2 text-[0.9rem] font-semibold text-brass-400 transition-transform group-hover:translate-x-0.5">
                  Read the guide
                  <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M3 8 H12 M9 5 L12 8 L9 11" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
