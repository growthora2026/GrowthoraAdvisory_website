import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { SERVICES } from "@/lib/site";

/** Services overview as an editorial list (not an icon-card grid). */
export function Services() {
  return (
    <section id="services" className="mx-auto max-w-[1280px] px-6 py-20 lg:py-28">
      <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="text-sm font-semibold tracking-[0.02em] text-brass-600">What we do</p>
          <h2 className="mt-3 font-display text-[clamp(1.75rem,3.5vw,2.75rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-ink">
            Six departments. One accountable partner.
          </h2>
          <p className="measure mt-5 text-neutral-600">
            Most firms hand you advice and an invoice. We run the work end to end - across
            funding, compliance, brand, and growth - so nothing falls between the gaps.
          </p>
          <Link
            href="/services"
            className="mt-6 inline-flex items-center gap-2 font-semibold text-evergreen-700 underline decoration-brass-500 decoration-2 underline-offset-4 hover:decoration-[3px]"
          >
            Explore all services
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M3 8 H12 M9 5 L12 8 L9 11" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </div>

        <ul className="border-t border-neutral-300">
          {SERVICES.map((service, i) => (
            <Reveal as="li" key={service.slug} delay={i * 60}>
              <Link
                href={`/services/${service.slug}`}
                className="group grid grid-cols-[auto_1fr] gap-x-5 gap-y-3 border-b border-neutral-300 py-7 transition-colors hover:bg-evergreen-100/60"
              >
                <span className="tabular pt-1 font-display text-lg font-semibold text-brass-500">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="font-display text-xl font-semibold text-ink transition-colors group-hover:text-evergreen-700">
                      {service.title}
                    </h3>
                    <svg
                      width="22"
                      height="22"
                      viewBox="0 0 22 22"
                      aria-hidden="true"
                      className="shrink-0 text-neutral-300 transition-all group-hover:translate-x-1 group-hover:text-evergreen-700"
                    >
                      <path d="M5 11 H16 M12 7 L16 11 L12 15" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <p className="measure mt-1.5 text-[0.95rem] text-neutral-600">{service.blurb}</p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {service.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-md bg-[#F1E9DF] px-2.5 py-1 text-[0.8rem] text-neutral-600"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
