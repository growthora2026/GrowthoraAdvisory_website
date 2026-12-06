import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { FEATURED_SCHEMES } from "@/lib/site";

const featured = FEATURED_SCHEMES.slice(0, 4);

const CARD_BG = "oklch(0.22 0.08 315)";
const ORANGE = "oklch(0.72 0.13 52)";
const BEIGE = "#F1E9DF";

export function HomeSchemes() {
  return (
    <>
      <section style={{ background: BEIGE, borderBottom: "1px solid rgba(0,0,0,0.08)" }}>
        <div className="mx-auto max-w-[1280px] px-6 pt-24 pb-16 lg:pt-28 lg:pb-20">

          {/* Header */}
          <div className="flex flex-col gap-6 border-b border-neutral-300/60 pb-10 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h2
                className="font-display font-bold leading-[1.0] tracking-[-0.04em] text-ink"
                style={{ fontSize: "clamp(3rem, 5.5vw, 5.5rem)" }}
              >
                Schemes
              </h2>
              <p className="mt-4 max-w-[38ch] text-[0.95rem] leading-[1.72] text-neutral-500">
                Government schemes that actually move money.
              </p>
            </div>
            <Link
              href="/schemes"
              className="group inline-flex h-12 items-center gap-2 self-start rounded-full border border-neutral-300 px-5 text-[0.92rem] font-semibold text-ink transition-colors duration-300 hover:border-brass-500 hover:text-brass-600"
            >
              Browse all schemes
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
                <path d="M3 8H12M9 5L12 8L9 11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </div>

          {/* Cards */}
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {featured.map((scheme, index) => (
              <Reveal as="article" key={scheme.slug} delay={index * 65}>
                <Link
                  href={`/govtschemes/${scheme.slug}`}
                  className="group flex h-full flex-col rounded-2xl p-7 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl lg:p-8"
                  style={{ background: CARD_BG }}
                >
                  {/* Tag */}
                  <span
                    className="text-[0.68rem] font-bold uppercase tracking-[0.12em]"
                    style={{ color: ORANGE }}
                  >
                    {scheme.tag}
                  </span>

                  {/* Name - fixed min-height so all cards align below */}
                  <h3
                    className="mt-3 font-display font-bold leading-[1.1] tracking-[-0.025em] text-balance"
                    style={{
                      fontSize: "clamp(1.25rem, 1.8vw, 1.6rem)",
                      color: BEIGE,
                      minHeight: "4.5rem",
                    }}
                  >
                    {scheme.name}
                  </h3>

                  {/* About */}
                  <p
                    className="mt-3 text-[0.8rem] leading-[1.6]"
                    style={{ color: `color-mix(in oklch, ${BEIGE} 55%, transparent)` }}
                  >
                    {scheme.about}
                  </p>

                  {/* Benefit highlight */}
                  <p
                    className="mt-4 flex-1 text-[0.88rem] font-medium leading-[1.65]"
                    style={{ color: `color-mix(in oklch, ${BEIGE} 80%, transparent)` }}
                  >
                    {scheme.benefits[0]}
                  </p>

                  {/* Focus pills */}
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {scheme.focus.slice(0, 2).map((f) => (
                      <span
                        key={f}
                        className="rounded-full px-2.5 py-1 text-[0.68rem] font-medium"
                        style={{
                          border: "1px solid rgba(241,233,223,0.18)",
                          color: `color-mix(in oklch, ${BEIGE} 65%, transparent)`,
                        }}
                      >
                        {f}
                      </span>
                    ))}
                  </div>

                  {/* Meta footer */}
                  <div
                    className="mt-5 flex items-center justify-between gap-3 pt-4 text-[0.75rem] font-medium"
                    style={{
                      borderTop: "1px solid rgba(241,233,223,0.12)",
                      color: `color-mix(in oklch, ${BEIGE} 45%, transparent)`,
                    }}
                  >
                    <span className="truncate" title={scheme.fundingOrg}>{scheme.fundingOrg}</span>
                    <span className="shrink-0 tabular-nums">{scheme.deadline}</span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>

      </section>
    </>
  );
}
