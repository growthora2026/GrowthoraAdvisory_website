import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Growthora terms and conditions governing use of our website and services.",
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
  { id: "agreement", label: "Agreement" },
  { id: "definitions", label: "Definitions" },
  { id: "data-use", label: "Data Use" },
  { id: "pricing", label: "Pricing" },
  { id: "security", label: "Security" },
  { id: "obligations", label: "Your Obligations" },
  { id: "payments", label: "Payments" },
  { id: "third-parties", label: "Third Parties" },
  { id: "governing-law", label: "Governing Law" },
  { id: "contact", label: "Contact" },
];

export default function TermsPage() {
  return (
    <>
      <PageHeader
        title="Terms & Conditions"
        lede="These terms govern your use of this website and the services Growthora provides."
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Terms & Conditions", href: "/legal/terms" },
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
                <li className="flex items-start gap-3"><span className="mt-[6px] h-1.5 w-1.5 shrink-0 rounded-full bg-evergreen-700" /><span>Using this site constitutes acceptance of these terms.</span></li>
                <li className="flex items-start gap-3"><span className="mt-[6px] h-1.5 w-1.5 shrink-0 rounded-full bg-evergreen-700" /><span>Our content may not be copied or redistributed without written permission.</span></li>
                <li className="flex items-start gap-3"><span className="mt-[6px] h-1.5 w-1.5 shrink-0 rounded-full bg-evergreen-700" /><span>All payments must be made to Growthora through authorised channels only.</span></li>
                <li className="flex items-start gap-3"><span className="mt-[6px] h-1.5 w-1.5 shrink-0 rounded-full bg-evergreen-700" /><span>Disputes are governed by Indian law and resolved through arbitration.</span></li>
              </ul>
            </div>

            <Section id="agreement" title="Agreement">
              <p>
                By visiting <span className="font-medium text-ink">www.growthoraadvisory.com</span>, signing
                up, or using any of our services, you agree to these Terms and Conditions in full.
                If you do not agree, please stop using our website immediately.
              </p>
            </Section>

            <Section id="definitions" title="Definitions">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-lg border border-neutral-200 bg-[#F1E9DF] p-4">
                  <p className="font-semibold text-ink">Service Provider</p>
                  <p className="mt-1 text-[0.9rem]">
                    Growthora Advisory Private Limited - providing services in exchange for payment.
                  </p>
                </div>
                <div className="rounded-lg border border-neutral-200 bg-[#F1E9DF] p-4">
                  <p className="font-semibold text-ink">Service Receiver</p>
                  <p className="mt-1 text-[0.9rem]">
                    The person or entity availing services from Growthora.
                  </p>
                </div>
              </div>
            </Section>

            <Section id="data-use" title="Data Use">
              <p>We collect and retain your information to:</p>
              <ul className="ml-1 space-y-2">
                {[
                  "Respond to enquiries and fulfil service requests",
                  "Send follow-ups on services you applied for",
                  "Provide technical support",
                  "Conduct market research and analytics",
                  "Meet applicable legal requirements",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-1 h-5 w-5 shrink-0 rounded-full bg-brass-500/15 text-center text-[0.75rem] font-bold leading-5 text-brass-600">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Callout type="info">
                Processing is based on your consent. You can withdraw it at any time by emailing{" "}
                <a href="mailto:info@growthoraadvisory.com" className="font-semibold underline">info@growthoraadvisory.com</a>.
              </Callout>
            </Section>

            <Section id="pricing" title="Pricing">
              <p>
                Growthora provides custom solutions tailored to each client&apos;s needs. Pricing
                varies accordingly and is agreed upon before work commences.
              </p>
            </Section>

            <Section id="security" title="Security">
              <p>
                We maintain physical, electronic, and administrative safeguards to protect your
                data. Personal information is retained only as long as necessary to deliver services
                or meet legal obligations.
              </p>
              <Callout type="warn">
                No internet transmission is completely secure. By submitting personal data, you
                acknowledge this inherent risk.
              </Callout>
            </Section>

            <Section id="obligations" title="Your Obligations">
              <p>As a user of this website, you must not:</p>
              <ul className="ml-1 space-y-2">
                {[
                  "Copy, distribute, or publish our content without written permission",
                  "Reverse-engineer or create derivative works from our software",
                  "Modify or tamper with data on this website",
                  "Use our content for wholesale commercial reproduction",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-1 h-5 w-5 shrink-0 rounded-full bg-red-50 text-center text-[0.75rem] font-bold leading-5 text-red-500">✕</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Section>

            <Section id="payments" title="Payments">
              <p>
                All payments must be made directly to <span className="font-medium text-ink">Growthora</span>{" "}
                via authorised payment channels only. We do not accept payments to personal accounts
                or under any other name.
              </p>
              <Callout type="warn">
                If anyone claims to represent Growthora for payment purposes, verify with us at{" "}
                <a href="mailto:info@growthoraadvisory.com" className="font-semibold underline">info@growthoraadvisory.com</a>{" "}
                before transferring any funds. We are not liable for losses from unauthorised
                representatives.
              </Callout>
            </Section>

            <Section id="third-parties" title="Third Parties">
              <p>
                Our website may contain links to third-party sites. We have no control over their
                content or policies and accept no responsibility for them. Review each site&apos;s
                terms and privacy policy independently.
              </p>
            </Section>

            <Section id="governing-law" title="Governing Law">
              <p>
                These Terms are governed by the laws of India. Disputes will first be resolved
                through negotiation. If unresolved, they will be referred to sole arbitration under
                the Arbitration and Conciliation Act, 1996, conducted in English. The arbitrator&apos;s
                award is final and binding.
              </p>
            </Section>

            <Section id="contact" title="Contact">
              <div className="rounded-xl border border-neutral-200 bg-[#F1E9DF] p-6">
                <p className="font-semibold text-ink">Questions about these terms?</p>
                <a
                  href="mailto:info@growthoraadvisory.com"
                  className="mt-2 inline-block font-semibold text-evergreen-700 hover:text-evergreen-900 underline"
                >
                  info@growthoraadvisory.com
                </a>
                <p className="mt-4 text-[0.85rem] text-neutral-500">
                  Last updated: June 2026. Continued use of this site after any update constitutes acceptance.
                </p>
              </div>
            </Section>

          </main>
        </div>
      </div>
    </>
  );
}
