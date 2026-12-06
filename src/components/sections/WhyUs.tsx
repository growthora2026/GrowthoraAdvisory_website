import { Reveal } from "@/components/Reveal";
import { DIFFERENTIATORS } from "@/lib/site";

/**
 * Differentiators - an editorial two-column layout, not an icon-card grid.
 * Each item leads with a committed claim, then a short, specific justification.
 */
export function WhyUs() {
  return (
    <section className="relative mx-auto max-w-[1280px] px-6 py-20 lg:py-28">
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="text-sm font-semibold tracking-[0.02em] text-brass-600">Why Growthora</p>
          <h2 className="mt-3 font-display text-[clamp(1.75rem,3.5vw,2.75rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-ink">
            A consulting firm that finishes the paperwork.
          </h2>
          <p className="measure mt-5 text-neutral-600">
            We were built for the founder who has been to four agencies, paid three of them,
            and is still waiting on a sanction letter. The difference is in the verbs.
          </p>

          <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-neutral-300 pt-8 sm:grid-cols-3">
            <div>
              <dt className="text-[0.78rem] font-semibold uppercase tracking-[0.04em] text-neutral-600">
                Avg. sanction
              </dt>
              <dd className="tabular mt-1 font-display text-2xl font-semibold text-ink">
                6-10 <span className="text-base font-medium text-neutral-600">weeks</span>
              </dd>
            </div>
            <div>
              <dt className="text-[0.78rem] font-semibold uppercase tracking-[0.04em] text-neutral-600">
                Schemes mapped
              </dt>
              <dd className="tabular mt-1 font-display text-2xl font-semibold text-ink">120+</dd>
            </div>
            <div>
              <dt className="text-[0.78rem] font-semibold uppercase tracking-[0.04em] text-neutral-600">
                Tenured staff
              </dt>
              <dd className="tabular mt-1 font-display text-2xl font-semibold text-ink">42</dd>
            </div>
          </dl>
        </div>

        <ol className="grid gap-px overflow-hidden rounded-2xl border border-neutral-300 bg-neutral-300 sm:grid-cols-2">
          {DIFFERENTIATORS.map((d, i) => (
            <Reveal as="li" key={d.title} delay={i * 70} className="bg-[#F1E9DF]">
              <article className="flex h-full flex-col p-7 lg:p-8">
                <span className="tabular font-display text-sm font-semibold text-brass-500">
                  / {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold leading-[1.25] text-ink">
                  {d.title}
                </h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-neutral-600">{d.body}</p>
              </article>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
