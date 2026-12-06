import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { CTABand } from "@/components/sections/CTABand";

export const metadata: Metadata = {
  title: "Careers at Growthora | Join Our Business Advisory Team",
  description:
    "Explore careers at Growthora and introduce yourself if you have experience in funding, compliance, CA work, sales or growth marketing.",
  alternates: { canonical: "/careers" },
  openGraph: {
    title: "Careers at Growthora | Join Our Business Advisory Team",
    description:
      "Explore careers at Growthora and introduce yourself if you have experience in funding, compliance, CA work, sales or growth marketing.",
    url: "https://growthora.co.in/careers",
    type: "website",
  },
};

const careersJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://growthora.co.in/#organization",
      "name": "Growthora",
      "legalName": "Growthora Advisory Private Limited",
      "url": "https://growthora.co.in/",
      "email": "info@growthora.co.in",
      "telephone": "+91 90054 27979",
      "sameAs": [
        "https://www.linkedin.com/company/growthora-advisory-private-limited/"
      ],
      "areaServed": {
        "@type": "Country",
        "name": "India"
      }
    },
    {
      "@type": "WebSite",
      "@id": "https://growthora.co.in/#website",
      "url": "https://growthora.co.in/",
      "name": "Growthora",
      "publisher": {
        "@id": "https://growthora.co.in/#organization"
      },
      "inLanguage": "en-IN"
    },
    {
      "@type": "WebPage",
      "@id": "https://growthora.co.in/careers#webpage",
      "url": "https://growthora.co.in/careers",
      "name": "Careers at Growthora | Join Our Business Advisory Team",
      "description": "Explore careers at Growthora and introduce yourself if you have experience in funding, compliance, CA work, sales or growth marketing.",
      "isPartOf": {
        "@id": "https://growthora.co.in/#website"
      },
      "about": {
        "@id": "https://growthora.co.in/#organization"
      },
      "inLanguage": "en-IN",
      "breadcrumb": {
        "@id": "https://growthora.co.in/careers#breadcrumb"
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://growthora.co.in/careers#breadcrumb",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://growthora.co.in/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Careers",
          "item": "https://growthora.co.in/careers"
        }
      ]
    }
  ]
};

export default function CareersPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(careersJsonLd) }}
      />
      <PageHeader
        title="Work with a team that owns the outcome."
        lede="We hire people who are comfortable with detail, accountability, and clear communication."
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Careers", href: "/careers" },
        ]}
      />

      <section className="mx-auto max-w-[860px] px-6 py-24 lg:py-28">
        <p className="font-display text-[clamp(1.4rem,2.2vw,1.85rem)] font-medium leading-[1.35] text-ink text-balance">
          We aren't actively listing roles, but we do review introductions from
          people with experience in funding, compliance, CA work, sales, and
          growth marketing.
        </p>

        <p className="mt-10 text-[1.05rem] leading-[1.7] text-neutral-600">
          Email{" "}
          <a
            className="font-semibold text-evergreen-700 underline decoration-brass-500 decoration-2 underline-offset-4 hover:decoration-[3px]"
            href="mailto:info@growthora.co.in"
          >
            info@growthora.co.in
          </a>{" "}
          with a short note about the work you'd want to do here, and what you've shipped recently.
        </p>

        <Link
          href="/contact"
          className="mt-10 inline-flex items-center gap-2 font-semibold text-evergreen-700 underline decoration-brass-500 decoration-2 underline-offset-4 hover:decoration-[3px]"
        >
          Or contact us another way
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
            <path d="M3 8 H12 M9 5 L12 8 L9 11" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Link>
      </section>

      <CTABand />
    </>
  );
}
