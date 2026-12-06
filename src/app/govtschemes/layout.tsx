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
    url: "https://growthora.co.in/govtschemes",
    type: "website",
  },
};

const govtschemesJsonLd = {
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
      "@type": "CollectionPage",
      "@id": "https://growthora.co.in/govtschemes#webpage",
      "url": "https://growthora.co.in/govtschemes",
      "name": "Government Schemes for Businesses | Growthora",
      "description": "Explore Growthora's government schemes hub for funding, subsidies, grants and support opportunities for MSMEs, startups and growing businesses in India.",
      "isPartOf": {
        "@id": "https://growthora.co.in/#website"
      },
      "about": {
        "@id": "https://growthora.co.in/#organization"
      },
      "inLanguage": "en-IN",
      "breadcrumb": {
        "@id": "https://growthora.co.in/govtschemes#breadcrumb"
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://growthora.co.in/govtschemes#breadcrumb",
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
          "name": "Govt Schemes",
          "item": "https://growthora.co.in/govtschemes"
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
