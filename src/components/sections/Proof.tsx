import { Reveal } from "@/components/Reveal";
import { TESTIMONIALS } from "@/lib/site";

/** Social proof on a deep evergreen band - testimonials with attribution. */
export function Proof() {
  return (
    <section className="bg-evergreen-900 text-white">
      <div className="mx-auto max-w-[1280px] px-6 py-20 lg:py-28">
        <p className="text-sm font-semibold tracking-[0.02em] text-brass-400">In their words</p>
        <h2 className="mt-3 max-w-2xl font-display text-[clamp(1.75rem,3.5vw,2.75rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-white">
          Outcomes, not promises.
        </h2>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} delay={i * 100}>
              <figure className="flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.04] p-8">
                <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true" className="text-brass-400">
                  <path
                    d="M13 9 Q7 12 7 19 H13 V25 H6 V18 Q6 10 13 9 Z M26 9 Q20 12 20 19 H26 V25 H19 V18 Q19 10 26 9 Z"
                    fill="currentColor"
                    opacity="0.85"
                  />
                </svg>
                <blockquote className="mt-5 flex-1 text-lg leading-relaxed text-evergreen-100">
                  {t.quote}
                </blockquote>
                <figcaption className="mt-6 border-t border-white/10 pt-5">
                  <div className="font-display font-semibold text-white">{t.name}</div>
                  <div className="mt-0.5 text-[0.9rem] text-evergreen-100/70">{t.role}</div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
