import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Government Schemes for Businesses | Growthora",
  description:
    "Explore Growthora's government schemes hub for funding, subsidies, grants and support opportunities for MSMEs, startups and growing businesses in India.",
  alternates: { canonical: "/govtschemes" },
  openGraph: {
    title: "Government Schemes for Businesses | Growthora",
    description:
      "Explore Growthora's government schemes hub for funding, subsidies, grants and support opportunities for MSMEs, startups and growing businesses in India.",
    url: "https://growthoraadvisory.com/govtschemes",
    type: "website",
  },
};

const govtschemesJsonLd = {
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
      "@id": "https://growthoraadvisory.com/govtschemes#webpage",
      "url": "https://growthoraadvisory.com/govtschemes",
      "name": "Government Schemes for Businesses | Growthora",
      "description": "Explore Growthora's government schemes hub for funding, subsidies, grants and support opportunities for MSMEs, startups and growing businesses in India.",
      "isPartOf": {
        "@id": "https://growthoraadvisory.com/#website"
      },
      "about": {
        "@id": "https://growthoraadvisory.com/#organization"
      },
      "inLanguage": "en-IN",
      "breadcrumb": {
        "@id": "https://growthoraadvisory.com/govtschemes#breadcrumb"
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://growthoraadvisory.com/govtschemes#breadcrumb",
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
          "name": "Govt Schemes",
          "item": "https://growthoraadvisory.com/govtschemes"
        }
      ]
    }
  ]
};

export default function GovtSchemesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(govtschemesJsonLd) }}
      />
      {children}
    </>
  );
}
