import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Growthora privacy policy - how we collect, use, and protect your personal information.",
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
  { id: "purpose", label: "Purpose" },
  { id: "data-collected", label: "Data We Collect" },
  { id: "how-we-use", label: "How We Use It" },
  { id: "cookies", label: "Cookies" },
  { id: "security", label: "Security" },
  { id: "your-rights", label: "Your Rights" },
  { id: "third-parties", label: "Third Parties" },
  { id: "governing-law", label: "Governing Law" },
  { id: "contact", label: "Contact" },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHeader
        title="Privacy Policy"
        lede="Plain-language explanation of what data we collect, why, and how we protect it."
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Privacy Policy", href: "/legal/privacy-policy" },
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
                <li className="flex items-start gap-3"><span className="mt-[6px] h-1.5 w-1.5 shrink-0 rounded-full bg-evergreen-700" /><span>We collect only what is necessary to provide our services.</span></li>
                <li className="flex items-start gap-3"><span className="mt-[6px] h-1.5 w-1.5 shrink-0 rounded-full bg-evergreen-700" /><span>Your data is never sold to third parties.</span></li>
                <li className="flex items-start gap-3"><span className="mt-[6px] h-1.5 w-1.5 shrink-0 rounded-full bg-evergreen-700" /><span>You may request deletion at any time by writing to us.</span></li>
                <li className="flex items-start gap-3"><span className="mt-[6px] h-1.5 w-1.5 shrink-0 rounded-full bg-evergreen-700" /><span>Cookies are used solely to improve your browsing experience.</span></li>
              </ul>
            </div>

            <Section id="purpose" title="Purpose">
              <p>
                Growthora Advisory Private Limited (&quot;we&quot;, &quot;us&quot;) is committed to protecting your
                personal data. This policy covers all information collected when you visit{" "}
                <span className="font-medium text-ink">www.growthoraadvisory.com</span>.
              </p>
              <p>
                This policy applies only to our online activities. It does not cover information
                collected offline or via channels other than this website.
              </p>
            </Section>

            <Section id="data-collected" title="Data We Collect">
              <p>We collect two types of information:</p>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-lg border border-neutral-200 bg-[#F1E9DF] p-4">
                  <p className="mb-2 font-semibold text-ink">Information you give us</p>
                  <ul className="space-y-1 text-[0.9rem]">
                    <li>Name &amp; contact details</li>
                    <li>Email address</li>
                    <li>Organisation &amp; business details</li>
                    <li>Survey responses</li>
                  </ul>
                </div>
                <div className="rounded-lg border border-neutral-200 bg-[#F1E9DF] p-4">
                  <p className="mb-2 font-semibold text-ink">Automatically collected</p>
                  <ul className="space-y-1 text-[0.9rem]">
                    <li>IP address &amp; browser type</li>
                    <li>Device &amp; OS identifiers</li>
                    <li>Pages visited &amp; referrer URLs</li>
                    <li>Mobile network info</li>
                  </ul>
                </div>
              </div>
              <p>
                In ongoing engagements, we may also hold your address, service records,
                communication history, and payment transactions.
              </p>
            </Section>

            <Section id="how-we-use" title="How We Use It">
              <p>By submitting your data, you consent to us using it to:</p>
              <ul className="ml-1 space-y-2">
                {[
                  "Respond to your enquiries and service requests",
                  "Communicate about feedback or service follow-ups",
                  "Provide technical support",
                  "Conduct market research and analytics",
                  "Meet legal and regulatory obligations",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-1 h-5 w-5 shrink-0 rounded-full bg-brass-500/15 text-center text-[0.75rem] font-bold leading-5 text-brass-600">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Callout type="info">
                <strong>Consent basis:</strong> We process your data only with your explicit consent.
                You can withdraw it at any time by emailing{" "}
                <a href="mailto:info@growthoraadvisory.com" className="font-semibold underline">info@growthoraadvisory.com</a>{" "}
                and requesting deletion or restriction.
              </Callout>
            </Section>

            <Section id="cookies" title="Cookies">
              <p>
                We use cookies - small files placed on your device - to improve navigation,
                remember preferences, and gather anonymised analytics.
              </p>
              <Callout type="info">
                You can disable cookies in your browser settings. Some features may not work
                properly without them.
              </Callout>
            </Section>

            <Section id="security" title="Security">
              <p>
                We maintain physical, electronic, and administrative safeguards to protect your
                data from unauthorised access. Data is retained only as long as needed to provide
                our services or meet legal obligations.
              </p>
              <Callout type="warn">
                No internet transmission is 100% secure. By using our site, you acknowledge this
                inherent risk.
              </Callout>
            </Section>

            <Section id="your-rights" title="Your Rights">
              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  { title: "Access", desc: "Request a copy of your data we hold." },
                  { title: "Correction", desc: "Ask us to fix inaccurate information." },
                  { title: "Deletion", desc: "Request that we erase your personal data." },
                  { title: "Restriction", desc: "Ask us to limit how we use your data." },
                ].map((r) => (
                  <div key={r.title} className="rounded-lg border border-neutral-200 p-4">
                    <p className="font-semibold text-ink">{r.title}</p>
                    <p className="mt-1 text-[0.9rem]">{r.desc}</p>
                  </div>
                ))}
              </div>
              <p>
                To exercise any right, email{" "}
                <a href="mailto:info@growthoraadvisory.com" className="font-semibold text-evergreen-700 hover:text-evergreen-900 underline">
                  info@growthoraadvisory.com
                </a>
                . We respond within 5 working days.
              </p>
            </Section>

            <Section id="third-parties" title="Third Parties">
              <p>
                Our website may link to third-party sites. We have no control over their content
                or privacy practices and accept no responsibility for them. Review each site&apos;s
                privacy policy before sharing your data.
              </p>
              <p>
                All payments must be made directly to Growthora through authorised channels. If
                anyone claims to represent Growthora for payment purposes, verify with us first.
              </p>
            </Section>

            <Section id="governing-law" title="Governing Law">
              <p>
                This policy is governed by the laws of India. Disputes will first be resolved
                through negotiation; if unresolved, by sole arbitration under the Arbitration and
                Conciliation Act, 1996, conducted in English.
              </p>
            </Section>

            <Section id="contact" title="Contact">
              <div className="rounded-xl border border-neutral-200 bg-[#F1E9DF] p-6">
                <p className="font-semibold text-ink">Questions about this policy?</p>
                <p className="mt-1 text-[0.93rem]">Email us at:</p>
                <a
                  href="mailto:info@growthoraadvisory.com"
                  className="mt-2 inline-block font-semibold text-evergreen-700 hover:text-evergreen-900 underline"
                >
                  info@growthoraadvisory.com
                </a>
                <p className="mt-4 text-[0.85rem] text-neutral-500">
                  Last updated: June 2026. We may update this policy periodically - check back for changes.
                </p>
              </div>
            </Section>

          </main>
        </div>
      </div>
    </>
  );
}
