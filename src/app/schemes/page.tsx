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
    url: "https://growthora.co.in/schemes",
    type: "website",
  },
};

const schemesJsonLd = {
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
      "@id": "https://growthora.co.in/schemes#webpage",
      "url": "https://growthora.co.in/schemes",
      "name": "Government Schemes for MSMEs & Startups | Growthora",
      "description": "Explore 100+ verified government schemes, subsidies, grants and collateral-free credit support for Indian MSMEs, startups and growing businesses.",
      "isPartOf": {
        "@id": "https://growthora.co.in/#website"
      },
      "about": {
        "@id": "https://growthora.co.in/#organization"
      },
      "inLanguage": "en-IN",
      "breadcrumb": {
        "@id": "https://growthora.co.in/schemes#breadcrumb"
      },
      "mainEntity": {
        "@id": "https://growthora.co.in/schemes#scheme-list"
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://growthora.co.in/schemes#breadcrumb",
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
          "name": "Schemes",
          "item": "https://growthora.co.in/schemes"
        }
      ]
    },
    {
      "@type": "ItemList",
      "@id": "https://growthora.co.in/schemes#scheme-list",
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

