import { Reveal } from "@/components/Reveal";
import { PROCESS } from "@/lib/site";

export function HomeProcess() {
  return (
    <section
      style={{ background: "#F1E9DF" }}
    >
      <div className="mx-auto max-w-[1280px] px-6 py-24 lg:py-28">

        {/* Header */}
        <div>
          <h2
            className="font-display font-bold leading-[1.05] tracking-[-0.03em] text-ink text-balance"
            style={{ fontSize: "clamp(1.9rem, 3.2vw, 3rem)" }}
          >
            Four steps from first call to disbursal.
          </h2>
          <p className="mt-4 max-w-[42ch] text-[0.95rem] leading-[1.72] text-neutral-500">
            One team owns every step - no hand-offs, no "speak to the next department."
          </p>
        </div>

        {/* Timeline */}
        <ol className="relative mt-16">
          {/* Connecting line - desktop only */}
          <div
            aria-hidden
            className="absolute left-0 right-0 top-[1.35rem] hidden h-px bg-neutral-300 xl:block"
          />

          <div className="grid gap-y-12 md:grid-cols-2 md:gap-x-10 xl:grid-cols-4 xl:gap-x-8">
            {PROCESS.map((stage, index) => (
              <Reveal as="li" key={stage.step} delay={index * 100}>
                <article className="relative flex flex-col">
                  {/* Step indicator */}
                  <div className="flex items-center gap-4 xl:flex-col xl:items-start xl:gap-0">
                    {/* Number + dot on timeline */}
                    <div className="relative flex items-center">
                      <div className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-evergreen-900 ring-4 ring-[#F1E9DF]">
                        <span
                          className="font-display font-bold text-white tabular-nums"
                          style={{ fontSize: "0.82rem", letterSpacing: "0.02em" }}
                        >
                          {stage.step}
                        </span>
                      </div>
                      {/* Mobile connector line */}
                      {index < PROCESS.length - 1 && (
                        <div
                          aria-hidden
                          className="absolute left-[1.375rem] top-[2.75rem] h-full w-px bg-neutral-300 md:hidden"
                        />
                      )}
                    </div>

                    <h3
                      className="font-display font-bold leading-tight tracking-[-0.02em] text-ink xl:mt-7"
                      style={{ fontSize: "clamp(1.2rem, 1.8vw, 1.5rem)" }}
                    >
                      {stage.title}
                    </h3>
                  </div>

                  {/* Body */}
                  <p className="mt-4 pl-[calc(2.75rem+1rem)] text-[0.92rem] leading-[1.72] text-neutral-600 xl:pl-0 xl:mt-5">
                    {stage.body}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </ol>

        {/* Foot note */}
        <p className="mt-14 border-t border-neutral-300 pt-8 text-[0.85rem] text-neutral-600">
          Typical lender-readiness work begins immediately.{" "}
          <span className="font-medium text-ink">
            Sanction timelines depend on scheme and bank review - we share a
            written estimate at the start of every engagement.
          </span>
        </p>
      </div>
    </section>
  );
}
