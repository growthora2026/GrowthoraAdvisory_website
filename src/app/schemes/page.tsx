import type { Metadata } from "next";
import { SchemesClient } from "./SchemesClient";

export const metadata: Metadata = {
  title: "Government Schemes for MSMEs & Startups | Growthora",
  description:
    "Explore 100+ verified government schemes, subsidies, grants and collateral-free credit support for Indian MSMEs, startups and growing businesses.",
  alternates: { canonical: "/schemes" },
  openGraph: {
    title: "Government Schemes for MSMEs & Startups | Growthora",
    description:
      "Explore 100+ verified government schemes, subsidies, grants and collateral-free credit support for Indian MSMEs, startups and growing businesses.",
    url: "https://growthoraadvisory.com/schemes",
    type: "website",
  },
};

const schemesJsonLd = {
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
      "@id": "https://growthoraadvisory.com/schemes#webpage",
      "url": "https://growthoraadvisory.com/schemes",
      "name": "Government Schemes for MSMEs & Startups | Growthora",
      "description": "Explore 100+ verified government schemes, subsidies, grants and collateral-free credit support for Indian MSMEs, startups and growing businesses.",
      "isPartOf": {
        "@id": "https://growthoraadvisory.com/#website"
      },
      "about": {
        "@id": "https://growthoraadvisory.com/#organization"
      },
      "inLanguage": "en-IN",
      "breadcrumb": {
        "@id": "https://growthoraadvisory.com/schemes#breadcrumb"
      },
      "mainEntity": {
        "@id": "https://growthoraadvisory.com/schemes#scheme-list"
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://growthoraadvisory.com/schemes#breadcrumb",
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
          "name": "Schemes",
          "item": "https://growthoraadvisory.com/schemes"
        }
      ]
    },
    {
      "@type": "ItemList",
      "@id": "https://growthoraadvisory.com/schemes#scheme-list",
      "name": "Popular Government Schemes",
      "numberOfItems": 12,
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "item": {
            "@type": "Thing",
            "name": "PMEGP"
          }
        },
        {
          "@type": "ListItem",
          "position": 2,
          "item": {
            "@type": "Thing",
            "name": "Mudra Loan (PMMY)"
          }
        },
        {
          "@type": "ListItem",
          "position": 3,
          "item": {
            "@type": "Thing",
            "name": "Startup India"
          }
        },
        {
          "@type": "ListItem",
          "position": 4,
          "item": {
            "@type": "Thing",
            "name": "CGTMSE"
          }
        },
        {
          "@type": "ListItem",
          "position": 5,
          "item": {
            "@type": "Thing",
            "name": "PM KUSUM Yojana"
          }
        },
        {
          "@type": "ListItem",
          "position": 6,
          "item": {
            "@type": "Thing",
            "name": "SPARK Grant"
          }
        },
        {
          "@type": "ListItem",
          "position": 7,
          "item": {
            "@type": "Thing",
            "name": "80-IAC Tax Exemption"
          }
        },
        {
          "@type": "ListItem",
          "position": 8,
          "item": {
            "@type": "Thing",
            "name": "Stand-Up India"
          }
        },
        {
          "@type": "ListItem",
          "position": 9,
          "item": {
            "@type": "Thing",
            "name": "MSME ZED"
          }
        },
        {
          "@type": "ListItem",
          "position": 10,
          "item": {
            "@type": "Thing",
            "name": "NIDHI PRAYAS 2.0"
          }
        },
        {
          "@type": "ListItem",
          "position": 11,
          "item": {
            "@type": "Thing",
            "name": "NIDHI SSP"
          }
        },
        {
          "@type": "ListItem",
          "position": 12,
          "item": {
            "@type": "Thing",
            "name": "PM SVANidhi"
          }
        }
      ]
    }
  ]
};

export default function SchemesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemesJsonLd) }}
      />
      <SchemesClient />
    </>
  );
}

