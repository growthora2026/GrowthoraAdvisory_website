import type { Metadata } from "next";
import { ServicesPageV2 } from "@/components/services/ServicesPageV2";

export const metadata: Metadata = {
  title: "Business Advisory Services for MSMEs & Startups | Growthora",
  description:
    "Explore Growthora services for registration, finance and funding, certifications, branding, legal and CA support, operations, MSME benefits, IPO and valuation.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Business Advisory Services for MSMEs & Startups | Growthora",
    description:
      "Explore Growthora services for registration, finance and funding, certifications, branding, legal and CA support, operations, MSME benefits, IPO and valuation.",
    url: "https://growthora.co.in/services",
    type: "website",
  },
};

const servicesJsonLd = {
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
      "@id": "https://growthora.co.in/services#webpage",
      "url": "https://growthora.co.in/services",
      "name": "Business Advisory Services for MSMEs & Startups | Growthora",
      "description": "Explore Growthora services for registration, finance and funding, certifications, branding, legal and CA support, operations, MSME benefits, IPO and valuation.",
      "isPartOf": {
        "@id": "https://growthora.co.in/#website"
      },
      "about": {
        "@id": "https://growthora.co.in/#organization"
      },
      "inLanguage": "en-IN",
      "breadcrumb": {
        "@id": "https://growthora.co.in/services#breadcrumb"
      },
      "mainEntity": {
        "@id": "https://growthora.co.in/services#service-list"
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://growthora.co.in/services#breadcrumb",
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
          "name": "Services",
          "item": "https://growthora.co.in/services"
        }
      ]
    },
    {
      "@type": "ItemList",
      "@id": "https://growthora.co.in/services#service-list",
      "name": "Growthora Advisory Practice Areas",
      "numberOfItems": 9,
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "item": {
            "@type": "Service",
            "name": "Registration"
          }
        },
        {
          "@type": "ListItem",
          "position": 2,
          "item": {
            "@type": "Service",
            "name": "Finance & Funding"
          }
        },
        {
          "@type": "ListItem",
          "position": 3,
          "item": {
            "@type": "Service",
            "name": "Certifications"
          }
        },
        {
          "@type": "ListItem",
          "position": 4,
          "item": {
            "@type": "Service",
            "name": "Branding"
          }
        },
        {
          "@type": "ListItem",
          "position": 5,
          "item": {
            "@type": "Service",
            "name": "Legal & CA"
          }
        },
        {
          "@type": "ListItem",
          "position": 6,
          "item": {
            "@type": "Service",
            "name": "Operations"
          }
        },
        {
          "@type": "ListItem",
          "position": 7,
          "item": {
            "@type": "Service",
            "name": "MSME Benefits"
          }
        },
        {
          "@type": "ListItem",
          "position": 8,
          "item": {
            "@type": "Service",
            "name": "IPO"
          }
        },
        {
          "@type": "ListItem",
          "position": 9,
          "item": {
            "@type": "Service",
            "name": "Valuation"
          }
        }
      ]
    }
  ]
};

export default function ServicesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesJsonLd) }}
      />
      <ServicesPageV2 />
    </>
  );
}

