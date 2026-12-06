import { Reveal } from "@/components/Reveal";
import { DIFFERENTIATORS } from "@/lib/site";

export function HomeTrustBand() {
  return (
    <section
      className="relative"
      style={{
        backgroundColor: "oklch(0.985 0.003 315)",
        backgroundImage:
          "radial-gradient(oklch(0.84 0.012 315 / 0.45) 1px, transparent 1px)",
        backgroundSize: "22px 22px",
      }}
    >
      <div className="mx-auto max-w-[1280px] px-6 py-20 lg:py-24">

        {/* Statement */}
        <div className="grid gap-10 border-b border-neutral-300 pb-16 lg:grid-cols-[1fr_1fr] lg:gap-20 lg:items-end">
          <h2
            className="font-display font-bold leading-[1.05] tracking-[-0.03em] text-ink text-balance"
            style={{ fontSize: "clamp(1.9rem, 3.2vw, 3rem)" }}
          >
            We start with eligibility, not optimism - and one team owns the
            file from first call to disbursal.
          </h2>
          <p className="text-[1.05rem] leading-[1.75] text-neutral-600 lg:max-w-[44ch]">
            Most consultants hand you a checklist. We prepare the file, submit
            the application, and keep ownership until the outcome is secured -
            not just advised on.
          </p>
        </div>

        {/* Differentiators */}
        <div className="mt-14 grid gap-x-10 gap-y-10 md:grid-cols-2 lg:grid-cols-4">
          {DIFFERENTIATORS.map((d, i) => (
            <Reveal key={d.title} delay={i * 75}>
              <div className="border-t-2 border-evergreen-700 pt-6">
                <h3 className="font-display text-[1.05rem] font-semibold leading-[1.3] text-ink">
                  {d.title}
                </h3>
                <p className="mt-3.5 text-[0.9rem] leading-[1.72] text-neutral-600">
                  {d.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
