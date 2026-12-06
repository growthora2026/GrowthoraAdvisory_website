import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { CTABand } from "@/components/sections/CTABand";
import { Button } from "@/components/ui/Button";
import { INDUSTRIES, SERVICES, SCHEMES, INDUSTRY_DETAILS } from "@/lib/site";

type Params = { slug: string };

const slugify = (s: string) =>
  s.toLowerCase().replace(/[\s&]+/g, "-").replace(/-+/g, "-");

export function generateStaticParams() {
  return INDUSTRIES
    .map((i) => ({ slug: slugify(i) }))
    .filter((item) => item.slug !== "manufacturing" && item.slug !== "agriculture");
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const industry = INDUSTRIES.find((i) => slugify(i) === slug);
  if (!industry) return {};
  return {
    title: `${industry} - Funding, Compliance & Growth`,
    description: `Schemes, registrations, and growth playbooks for ${industry} businesses in India.`,
  };
}

export default async function IndustryDetailPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const industry = INDUSTRIES.find((i) => slugify(i) === slug);
  if (!industry) notFound();

  const detail = INDUSTRY_DETAILS[industry];

  const relevantSchemes = SCHEMES.filter(
    (s) => s.industries.includes(industry) || s.industries.includes("*"),
  ).slice(0, 9);

  return (
    <>
      <PageHeader
        title={`${industry} - funded, compliant, and growing.`}
        lede={`We work with ${industry.toLowerCase()} businesses across India - from first-time MSME registrations to ₹5 Cr collateral-free term loans and the growth engines that compound after.`}
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Industries", href: "/industries" },
          { label: industry, href: `/industries/${slug}` },
        ]}
      />

      {/* Body */}
      <section className="mx-auto max-w-[1380px] px-6 py-20 lg:py-24">
        <div className="grid gap-16 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
          <h2 className="font-display text-[clamp(1.5rem,2.4vw,2rem)] font-semibold leading-tight text-ink">
            How the work runs for {industry.toLowerCase()}.
          </h2>
          <div className="max-w-[62ch]">
            <p className="text-[1.05rem] leading-[1.75] text-neutral-600">
              {detail?.overview ??
                `Every ${industry.toLowerCase()} engagement starts with the same question: what does this business actually qualify for, today? We map central and state schemes against your stage, turnover, and promoter category, then build the project report and run the applications to sanction. After funding, we sequence registration, compliance, and growth - so the work compounds rather than fragments across vendors.`}
            </p>
            <p className="mt-5 text-[1.05rem] leading-[1.75] text-neutral-600">
              We map central and state schemes against your stage, turnover, and promoter category,
              then build the project report and run the applications to sanction. After funding, we
              sequence registration, compliance, and growth - so the work compounds rather than
              fragments across vendors.
            </p>
          </div>
        </div>

        {detail && (
          <div className="mt-16 grid gap-8 border-t border-neutral-300 pt-12 sm:grid-cols-3">
            {detail.stats.map((stat) => (
              <div key={stat.label}>
                <p className="tabular font-display text-[2rem] font-semibold leading-none text-ink">
                  {stat.value}
                </p>
                <p className="mt-2 text-[0.85rem] leading-[1.4] text-neutral-600">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Registrations & challenges */}
      {detail && (
        <section className="bg-[#F1E9DF]">
          <div className="mx-auto max-w-[1380px] px-6 py-24 lg:py-28">
            <div className="grid gap-16 lg:grid-cols-2 lg:gap-14">
              <div>
                <h2 className="font-display text-[clamp(1.5rem,2.4vw,2rem)] font-semibold leading-tight text-ink">
                  Registrations {industry.toLowerCase()} businesses usually need.
                </h2>
                <ul className="mt-8 divide-y divide-neutral-300 border-y border-neutral-300">
                  {detail.registrations.map((item) => (
                    <li key={item} className="py-4 text-[0.98rem] leading-[1.55] text-ink">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="font-display text-[clamp(1.5rem,2.4vw,2rem)] font-semibold leading-tight text-ink">
                  Where {industry.toLowerCase()} businesses usually get stuck.
                </h2>
                <ul className="mt-8 divide-y divide-neutral-300 border-y border-neutral-300">
                  {detail.challenges.map((item) => (
                    <li key={item} className="py-4 text-[0.98rem] leading-[1.55] text-ink">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Departments engaged */}
      <section className="bg-[#F1E9DF]">
        <div className="mx-auto max-w-[1380px] px-6 py-24 lg:py-28">
          <h2 className="max-w-[22ch] font-display text-[clamp(2rem,3.6vw,3rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-ink text-balance">
            Departments engaged.
          </h2>

          <ul className="mt-14 divide-y divide-neutral-300 border-y border-neutral-300">
            {SERVICES.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/services/${s.slug}`}
                  className="group grid items-center gap-3 py-6 transition-colors hover:bg-white/50 lg:grid-cols-[1fr_1.6fr_auto] lg:gap-10 lg:px-2"
                >
                  <h3 className="font-display text-[1.25rem] font-semibold leading-tight text-ink transition-colors group-hover:text-evergreen-700">
                    {s.title}
                  </h3>
                  <p className="text-[0.98rem] leading-[1.6] text-neutral-600">
                    {s.blurb}
                  </p>
                  <span className="inline-flex items-center gap-2 text-sm font-semibold text-evergreen-700 group-hover:text-brass-600">
                    Open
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
              </li>
            ))}
          </ul>

          <div className="mt-16 flex flex-col gap-3 sm:flex-row">
            <Button href="/assessment">Check what {industry.toLowerCase()} qualifies for</Button>
            <Button href="/book-a-consultation" variant="secondary">
              Book a consultation
            </Button>
          </div>
        </div>
      </section>

      {/* Schemes that fit */}
      {relevantSchemes.length > 0 && (
        <section className="mx-auto max-w-[1380px] px-6 py-24 lg:py-28">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="max-w-[22ch] font-display text-[clamp(2rem,3.6vw,3rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-ink text-balance">
              Schemes that fit {industry.toLowerCase()}.
            </h2>
            <Link
              href="/schemes"
              className="shrink-0 font-semibold text-evergreen-700 underline decoration-brass-500 decoration-2 underline-offset-4 hover:decoration-[3px]"
            >
              All schemes →
            </Link>
          </div>

          <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {relevantSchemes.map((scheme) => (
              <li key={scheme.slug}>
                <Link
                  href={`/govtschemes/${scheme.slug}`}
                  className="group flex h-full flex-col rounded-2xl border border-neutral-300 bg-[#F1E9DF] p-6 transition-colors hover:border-evergreen-700 hover:shadow-[0_8px_24px_rgba(0,0,0,0.06)]"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-[1.15rem] font-semibold leading-tight text-ink transition-colors group-hover:text-evergreen-700">
                      {scheme.name}
                    </h3>
                    <span className="shrink-0 rounded-full bg-brass-500/10 px-2 py-0.5 text-[0.68rem] font-semibold uppercase tracking-[0.03em] text-brass-600">
                      {scheme.tag}
                    </span>
                  </div>
                  <p className="mt-2 text-[0.85rem] leading-[1.5] text-neutral-500">
                    {scheme.about}
                  </p>
                  <p className="mt-3 flex-1 text-[0.9rem] leading-[1.55] text-neutral-700">
                    {scheme.benefits[0]}
                  </p>
                  <div className="mt-4 flex items-center justify-between gap-3 border-t border-neutral-300 pt-3 text-[0.78rem] text-neutral-500">
                    <span className="truncate" title={scheme.fundingOrg}>{scheme.fundingOrg}</span>
                    <span className="inline-flex shrink-0 items-center gap-1.5 font-semibold text-evergreen-700 group-hover:text-brass-600">
                      Open
                      <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true" className="transition-transform group-hover:translate-x-1">
                        <path d="M3 8 H12 M9 5 L12 8 L9 11" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <CTABand />
    </>
  );
}
