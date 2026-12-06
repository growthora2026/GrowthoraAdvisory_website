import { Metadata } from 'next';
import { Suspense } from 'react';
import InsightsClient from './InsightsClient';

export const metadata: Metadata = {
  title: "Growthora Insights for MSMEs & Startups in India",
  description:
    "Explore practical Growthora insights for Indian MSMEs and startups on funding, compliance, government schemes, business strategy and sustainable growth.",
  alternates: { canonical: "/growthora-insights" },
  openGraph: {
    title: "Growthora Insights for MSMEs & Startups in India",
    description:
      "Explore practical Growthora insights for Indian MSMEs and startups on funding, compliance, government schemes, business strategy and sustainable growth.",
    type: "website",
    url: "https://growthoraadvisory.com/growthora-insights",
    images: [
      {
        url: "https://growthoraadvisory.com/images/insights/100-crore-business-roadmap-india.png",
        width: 1200,
        height: 630,
        alt: "Growthora Insights",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Growthora Insights for MSMEs & Startups in India",
    description:
      "Explore practical Growthora insights for Indian MSMEs and startups on funding, compliance, government schemes, business strategy and sustainable growth.",
  },
};

const insightsJsonLd = {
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
      "@id": "https://growthoraadvisory.com/growthora-insights#webpage",
      "url": "https://growthoraadvisory.com/growthora-insights",
      "name": "Growthora Insights for MSMEs & Startups in India",
      "description": "Explore practical Growthora insights for Indian MSMEs and startups on funding, compliance, government schemes, business strategy and sustainable growth.",
      "isPartOf": {
        "@id": "https://growthoraadvisory.com/#website"
      },
      "about": {
        "@id": "https://growthoraadvisory.com/#organization"
      },
      "inLanguage": "en-IN",
      "breadcrumb": {
        "@id": "https://growthoraadvisory.com/growthora-insights#breadcrumb"
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://growthoraadvisory.com/growthora-insights#breadcrumb",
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
          "name": "Growthora Insights",
          "item": "https://growthoraadvisory.com/growthora-insights"
        }
      ]
    }
  ]
};

export default function GrowthoraInsightsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(insightsJsonLd) }}
      />
      <Suspense fallback={<div style={{ minHeight: "80vh", background: "#FAF9F6" }} />}>
        <InsightsClient />
      </Suspense>
    </>
  );
}
