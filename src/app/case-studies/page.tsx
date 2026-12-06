import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { CTABand } from "@/components/sections/CTABand";
import { TESTIMONIALS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Business Case Studies & Client Results | Growthora",
  description:
    "Read Growthora case studies showing how businesses used funding, CGTMSE, subsidies, registrations and advisory support to solve real growth challenges.",
  alternates: { canonical: "/case-studies" },
  openGraph: {
    title: "Business Case Studies & Client Results | Growthora",
    description:
      "Read Growthora case studies showing how businesses used funding, CGTMSE, subsidies, registrations and advisory support to solve real growth challenges.",
    url: "https://growthoraadvisory.com/case-studies",
    type: "website",
  },
};

const caseStudiesJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://growthoraadvisory.com/#organization",
      "name": "Growthora",
      "legalName": "Growthora Advisory Private Limited",
      "url": "https://growthoraadvisory.com/",
      "email": "info@growthoraadvisory.com",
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
      "@id": "https://growthoraadvisory.com/#website",
      "url": "https://growthoraadvisory.com/",
      "name": "Growthora",
      "publisher": {
        "@id": "https://growthoraadvisory.com/#organization"
      },
      "inLanguage": "en-IN"
    },
    {
      "@type": "CollectionPage",
      "@id": "https://growthoraadvisory.com/case-studies#webpage",
      "url": "https://growthoraadvisory.com/case-studies",
      "name": "Business Case Studies & Client Results | Growthora",
      "description": "Read Growthora case studies showing how businesses used funding, CGTMSE, subsidies, registrations and advisory support to solve real growth challenges.",
      "isPartOf": {
        "@id": "https://growthoraadvisory.com/#website"
      },
      "about": {
        "@id": "https://growthoraadvisory.com/#organization"
      },
      "inLanguage": "en-IN",
      "breadcrumb": {
        "@id": "https://growthoraadvisory.com/case-studies#breadcrumb"
      },
      "mainEntity": {
        "@id": "https://growthoraadvisory.com/case-studies#case-list"
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://growthoraadvisory.com/case-studies#breadcrumb",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://growthoraadvisory.com/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Case Studies",
          "item": "https://growthoraadvisory.com/case-studies"
        }
      ]
    },
    {
      "@type": "ItemList",
      "@id": "https://growthoraadvisory.com/case-studies#case-list",
      "name": "Growthora Case Studies",
      "numberOfItems": 6,
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "item": {
            "@type": "CreativeWork",
            "name": "Meridian Textiles"
          }
        },
        {
          "@type": "ListItem",
          "position": 2,
          "item": {
            "@type": "CreativeWork",
            "name": "Forge Robotics"
          }
        },
        {
          "@type": "ListItem",
          "position": 3,
          "item": {
            "@type": "CreativeWork",
            "name": "TechMudra Solutions"
          }
        },
        {
          "@type": "ListItem",
          "position": 4,
          "item": {
            "@type": "CreativeWork",
            "name": "GreenTech Innovations"
          }
        },
        {
          "@type": "ListItem",
          "position": 5,
          "item": {
            "@type": "CreativeWork",
            "name": "BuildEasy Infra"
          }
        },
        {
          "@type": "ListItem",
          "position": 6,
          "item": {
            "@type": "CreativeWork",
            "name": "HealthPlus Solutions"
          }
        }
      ]
    }
  ]
};

export default function CaseStudiesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(caseStudiesJsonLd) }}
      />
      <PageHeader
        title="What the work looks like, in clients' own words."
        lede="Each engagement is a sequence of small decisions: which scheme, which lender, which sequence of filings. Here's how that has played out."
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Case Studies", href: "/case-studies" },
        ]}
      />

      <section className="mx-auto max-w-[1380px] px-6 py-20 lg:py-24">
        <div className="divide-y divide-neutral-300 border-y border-neutral-300">
          {TESTIMONIALS.map((item, i) => (
            <Reveal key={item.name} delay={i * 80}>
              <figure className="grid gap-8 py-16 lg:grid-cols-[1fr_2.2fr] lg:gap-16">
                <figcaption>
                  <p className="font-display text-[1.4rem] font-semibold leading-tight text-ink">
                    {item.name}
                  </p>
                  <p className="mt-2 text-[0.95rem] text-neutral-600">
                    {item.role}
                  </p>
                </figcaption>
                <blockquote className="font-display text-[clamp(1.4rem,2.2vw,1.85rem)] font-medium leading-[1.3] tracking-[-0.015em] text-ink text-balance">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      <CTABand />
    </>
  );
}
