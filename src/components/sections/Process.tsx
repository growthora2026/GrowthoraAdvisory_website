import { Reveal } from "@/components/Reveal";
import { PROCESS } from "@/lib/site";

/** The four-step engagement sequence. Numbers are earned: this IS an ordered flow. */
export function Process() {
  return (
    <section className="mx-auto max-w-[1280px] px-6 py-20 lg:py-28">
      <div className="max-w-2xl">
        <p className="text-sm font-semibold tracking-[0.02em] text-brass-600">How it works</p>
        <h2 className="mt-3 font-display text-[clamp(1.75rem,3.5vw,2.75rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-ink">
          A clear path from eligible to funded.
        </h2>
      </div>

      <ol className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-neutral-300 bg-neutral-300 md:grid-cols-2 lg:grid-cols-4">
        {PROCESS.map((stage, i) => (
          <Reveal as="li" key={stage.step} delay={i * 80} className="bg-[#F1E9DF]">
            <div className="flex h-full flex-col p-7">
              <div className="flex items-center gap-3">
                <span className="tabular font-display text-3xl font-semibold text-evergreen-700">{stage.step}</span>
                <span className="h-px flex-1 bg-gradient-to-r from-brass-500/60 to-transparent" />
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold text-ink">{stage.title}</h3>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-neutral-600">{stage.body}</p>
            </div>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
