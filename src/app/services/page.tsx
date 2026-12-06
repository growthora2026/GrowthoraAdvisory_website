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
    url: "https://growthoraadvisory.com/services",
    type: "website",
  },
};

const servicesJsonLd = {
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
      "@id": "https://growthoraadvisory.com/services#webpage",
      "url": "https://growthoraadvisory.com/services",
      "name": "Business Advisory Services for MSMEs & Startups | Growthora",
      "description": "Explore Growthora services for registration, finance and funding, certifications, branding, legal and CA support, operations, MSME benefits, IPO and valuation.",
      "isPartOf": {
        "@id": "https://growthoraadvisory.com/#website"
      },
      "about": {
        "@id": "https://growthoraadvisory.com/#organization"
      },
      "inLanguage": "en-IN",
      "breadcrumb": {
        "@id": "https://growthoraadvisory.com/services#breadcrumb"
      },
      "mainEntity": {
        "@id": "https://growthoraadvisory.com/services#service-list"
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://growthoraadvisory.com/services#breadcrumb",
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
          "name": "Services",
          "item": "https://growthoraadvisory.com/services"
        }
      ]
    },
    {
      "@type": "ItemList",
      "@id": "https://growthoraadvisory.com/services#service-list",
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

