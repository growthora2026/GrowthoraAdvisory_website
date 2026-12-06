import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Refund Policy",
  description: "Growthora refund policy - terms and conditions governing refund requests for our services.",
};

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <div id={id} className="scroll-mt-24 space-y-4 border-b border-neutral-200 pb-10">
      <h2 className="font-display text-[1.2rem] font-semibold text-evergreen-900">{title}</h2>
      <div className="space-y-3 text-[0.97rem] leading-[1.8] text-neutral-600">{children}</div>
    </div>
  );
}

function Callout({ type, children }: { type: "info" | "warn"; children: React.ReactNode }) {
  const styles = {
    info: "bg-brass-500/10 text-brass-600 ring-1 ring-brass-500/20",
    warn: "bg-brass-500/10 text-evergreen-900 ring-1 ring-brass-500/30",
  };
  return (
    <div className={`rounded-lg px-5 py-4 text-[0.93rem] leading-relaxed ${styles[type]}`}>
      {children}
    </div>
  );
}

const SECTIONS = [
  { id: "scope", label: "Scope" },
  { id: "non-refundable", label: "Non-Refundable" },
  { id: "eligible-refunds", label: "Eligible Refunds" },
  { id: "process", label: "Refund Process" },
  { id: "timeframe", label: "Timeframe" },
  { id: "cancellation", label: "Cancellation" },
  { id: "disclaimer", label: "Disclaimer & Payments" },
  { id: "grievance", label: "Grievance" },
  { id: "contact", label: "Contact" },
];

export default function RefundPolicyPage() {
  return (
    <>
      <PageHeader
        title="Refund Policy"
        lede="How refunds work for fees paid to Growthora for consulting and execution services."
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Refund Policy", href: "/legal/refund-policy" },
        ]}
      />

      <div className="mx-auto max-w-[1100px] px-6 py-16 lg:py-20">
        <div className="lg:grid lg:grid-cols-[220px_1fr] lg:gap-16">

          {/* Sticky sidebar nav */}
          <aside className="hidden lg:block">
            <div className="sticky top-24 space-y-1">
              <p className="mb-3 text-[0.75rem] font-semibold uppercase tracking-widest text-neutral-400">On this page</p>
              {SECTIONS.map((s) => (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  className="block rounded-md px-3 py-1.5 text-[0.88rem] text-neutral-500 transition-colors hover:bg-brass-500/10 hover:text-brass-600"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </aside>

          {/* Content */}
          <main className="space-y-10">

            {/* At a Glance */}
            <div className="rounded-xl border border-neutral-200 bg-[#F1E9DF] p-6 shadow-sm">
              <p className="mb-4 text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-neutral-400">At a Glance</p>
              <ul className="space-y-3 text-[0.95rem] text-neutral-700">
                <li className="flex items-start gap-3"><span className="mt-[6px] h-1.5 w-1.5 shrink-0 rounded-full bg-evergreen-700" /><span>Services already initiated or delivered are non-refundable.</span></li>
                <li className="flex items-start gap-3"><span className="mt-[6px] h-1.5 w-1.5 shrink-0 rounded-full bg-evergreen-700" /><span>Refunds are considered only for duplicate payments or our failure to deliver.</span></li>
                <li className="flex items-start gap-3"><span className="mt-[6px] h-1.5 w-1.5 shrink-0 rounded-full bg-evergreen-700" /><span>Approved refunds are processed within 15-45 working days.</span></li>
                <li className="flex items-start gap-3"><span className="mt-[6px] h-1.5 w-1.5 shrink-0 rounded-full bg-evergreen-700" /><span>Cancellations must be made at least 48 hours before a scheduled session.</span></li>
              </ul>
            </div>

            <Section id="scope" title="Scope">
              <p>
                This policy applies to all Growthora services including business strategy
                consulting, market research, process optimisation, digital growth, and training.
              </p>
            </Section>

            <Section id="non-refundable" title="Non-Refundable Services">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-lg border border-neutral-200 bg-[#F1E9DF] p-4">
                  <p className="font-semibold text-ink">Initiated or delivered work</p>
                  <p className="mt-1 text-[0.9rem]">
                    Any service that has commenced - including business plans, reports, and
                    consultations - is non-refundable once work has started.
                  </p>
                </div>
                <div className="rounded-lg border border-neutral-200 bg-[#F1E9DF] p-4">
                  <p className="font-semibold text-ink">Advance / booking fees</p>
                  <p className="mt-1 text-[0.9rem]">
                    Fees paid to secure a service slot are non-refundable, except when Growthora
                    fails to initiate the service within the agreed timeframe.
                  </p>
                </div>
              </div>
            </Section>

            <Section id="eligible-refunds" title="Eligible Refunds">
              <p>A refund may be considered only in these circumstances:</p>
              <ul className="ml-1 space-y-2">
                {[
                  "Payment was duplicated or made in error",
                  "Growthora was unable to deliver the service due to internal limitations",
                  "A signed Agreement or Undertaking explicitly entitles you to a refund",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-1 h-5 w-5 shrink-0 rounded-full bg-brass-500/15 text-center text-[0.75rem] font-bold leading-5 text-brass-600">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Callout type="info">
                All refund requests must be sent to{" "}
                <a href="mailto:info@growthoraadvisory.com" className="font-semibold underline">info@growthoraadvisory.com</a>{" "}
                with a clear explanation and proof of payment.
              </Callout>
            </Section>

            <Section id="process" title="Refund Process">
              <ol className="ml-1 space-y-4">
                {[
                  { step: "1", title: "Submit request", desc: "Email info@growthoraadvisory.com with your company name, service details, and proof of payment." },
                  { step: "2", title: "Review", desc: "We assess the request and email you the refund terms - reason, amount, and conditions." },
                  { step: "3", title: "Acknowledge", desc: "You accept the refund terms via email reply." },
                  { step: "4", title: "Bank details", desc: "Provide your account number and IFSC code for the transfer." },
                  { step: "5", title: "Transfer", desc: "Refund is initiated within the timeframe below once all details are received." },
                ].map((item) => (
                  <li key={item.step} className="flex items-start gap-4">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-evergreen-900 text-[0.8rem] font-bold text-white">
                      {item.step}
                    </span>
                    <div>
                      <p className="font-semibold text-ink">{item.title}</p>
                      <p className="text-[0.92rem]">{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </Section>

            <Section id="timeframe" title="Timeframe">
              <div className="rounded-lg border border-neutral-200 bg-[#F1E9DF] p-5 text-center">
                <p className="font-display text-[2rem] font-semibold text-evergreen-900">15-45</p>
                <p className="text-[0.9rem] text-neutral-600">working days after all documents received</p>
              </div>
              <Callout type="warn">
                Growthora is not liable for delays caused by banks, payment processors, or
                financial institutions.
              </Callout>
            </Section>

            <Section id="cancellation" title="Cancellation Policy">
              <ul className="ml-1 space-y-2">
                <li className="flex items-start gap-3">
                  <span className="mt-1 h-5 w-5 shrink-0 rounded-full bg-brass-500/15 text-center text-[0.75rem] font-bold leading-5 text-brass-600">✓</span>
                  <span>Cancel at least <strong>48 hours before</strong> a scheduled session via email for a free reschedule.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1 h-5 w-5 shrink-0 rounded-full bg-red-50 text-center text-[0.75rem] font-bold leading-5 text-red-500">✕</span>
                  <span>Last-minute cancellations and no-shows are not eligible for refunds or rescheduling.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1 h-5 w-5 shrink-0 rounded-full bg-red-50 text-center text-[0.75rem] font-bold leading-5 text-red-500">✕</span>
                  <span>If you cancel after work has begun, no refund is issued for time already spent.</span>
                </li>
              </ul>
            </Section>
            <Section id="disclaimer" title="Disclaimer & Payments">
              <div className="space-y-4">
                <div>
                  <p className="font-semibold text-ink">DISCLAIMER:</p>
                  <p className="mt-1">
                    Growthora Advisory Private Limited is a consulting firm providing guidance, advisory, and execution support services. All services are delivered on a best-effort basis. We do not provide any financial, legal, or regulatory guarantees. All outcomes are subject to government procedures, approvals, and external factors.
                  </p>
                </div>

                <div>
                  <p className="font-semibold text-ink">NOTE:</p>
                  <p className="mt-1">
                    All payments for services must be made exclusively in the name of Growthora Advisory Private Limited through our official payment channels, including bank transfers (NEFT, IMPS, RTGS) or authorized digital payment gateways. We do not accept payments to personal accounts or under any other name. Clients are strongly advised to verify account details before making any transaction. Growthora Advisory Private Limited will not be responsible for any loss arising from payments made outside our authorized channels.
                  </p>
                </div>
              </div>
            </Section>
            <Section id="grievance" title="Grievance Resolution">
              <p>
                Dissatisfied with a service? Reach out - we try to resolve concerns amicably
                before any formal process.
              </p>
              <div className="rounded-lg border border-neutral-200 bg-[#F1E9DF] p-4 text-[0.92rem]">
                <p className="font-semibold text-ink">Include in your email:</p>
                <ul className="mt-2 space-y-1 text-neutral-600">
                  <li>Company name</li>
                  <li>Service availed</li>
                  <li>Query or complaint details</li>
                  <li>Your name and contact information</li>
                </ul>
              </div>
            </Section>

            <Section id="contact" title="Contact">
              <div className="rounded-xl border border-neutral-200 bg-[#F1E9DF] p-6">
                <p className="font-semibold text-ink">Questions about this policy?</p>
                <a
                  href="mailto:info@growthoraadvisory.com"
                  className="mt-2 inline-block font-semibold text-evergreen-700 hover:text-evergreen-900 underline"
                >
                  info@growthoraadvisory.com
                </a>
                <p className="mt-1 text-[0.9rem] text-neutral-500">We respond within 3 business days.</p>
                <p className="mt-4 text-[0.85rem] text-neutral-500">
                  Last updated: June 2026. This policy may be updated without prior notice.
                </p>
              </div>
            </Section>

          </main>
        </div>
      </div>
    </>
  );
}
