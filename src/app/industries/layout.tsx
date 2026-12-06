import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Industries We Serve | Business Advisory | Growthora",
  description:
    "Explore Growthora's industry-specific advisory, compliance, funding and growth support across 20+ sectors including manufacturing, agriculture and healthcare.",
  alternates: { canonical: "/industries" },
  openGraph: {
    title: "Industries We Serve | Business Advisory | Growthora",
    description:
      "Explore Growthora's industry-specific advisory, compliance, funding and growth support across 20+ sectors including manufacturing, agriculture and healthcare.",
    url: "https://growthora.co.in/industries",
    type: "website",
  },
};

const industriesJsonLd = {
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
      "@id": "https://growthora.co.in/industries#webpage",
      "url": "https://growthora.co.in/industries",
      "name": "Industries We Serve | Business Advisory | Growthora",
      "description": "Explore Growthora's industry-specific advisory, compliance, funding and growth support across 20+ sectors including manufacturing, agriculture and healthcare.",
      "isPartOf": {
        "@id": "https://growthora.co.in/#website"
      },
      "about": {
        "@id": "https://growthora.co.in/#organization"
      },
      "inLanguage": "en-IN",
      "breadcrumb": {
        "@id": "https://growthora.co.in/industries#breadcrumb"
      },
      "mainEntity": {
        "@id": "https://growthora.co.in/industries#industry-list"
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://growthora.co.in/industries#breadcrumb",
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
          "name": "Industries",
          "item": "https://growthora.co.in/industries"
        }
      ]
    },
    {
      "@type": "ItemList",
      "@id": "https://growthora.co.in/industries#industry-list",
      "name": "Industries Served by Growthora",
      "numberOfItems": 20,
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "item": {
            "@type": "Thing",
            "name": "Agriculture"
          }
        },
        {
          "@type": "ListItem",
          "position": 2,
          "item": {
            "@type": "Thing",
            "name": "Manufacturing"
          }
        },
        {
          "@type": "ListItem",
          "position": 3,
          "item": {
            "@type": "Thing",
            "name": "Trader"
          }
        },
        {
          "@type": "ListItem",
          "position": 4,
          "item": {
            "@type": "Thing",
            "name": "Healthcare"
          }
        },
        {
          "@type": "ListItem",
          "position": 5,
          "item": {
            "@type": "Thing",
            "name": "Education"
          }
        },
        {
          "@type": "ListItem",
          "position": 6,
          "item": {
            "@type": "Thing",
            "name": "Information Technology"
          }
        },
        {
          "@type": "ListItem",
          "position": 7,
          "item": {
            "@type": "Thing",
            "name": "Textile"
          }
        },
        {
          "@type": "ListItem",
          "position": 8,
          "item": {
            "@type": "Thing",
            "name": "Construction"
          }
        },
        {
          "@type": "ListItem",
          "position": 9,
          "item": {
            "@type": "Thing",
            "name": "Logistics"
          }
        },
        {
          "@type": "ListItem",
          "position": 10,
          "item": {
            "@type": "Thing",
            "name": "Electronics"
          }
        },
        {
          "@type": "ListItem",
          "position": 11,
          "item": {
            "@type": "Thing",
            "name": "Food & Beverages"
          }
        },
        {
          "@type": "ListItem",
          "position": 12,
          "item": {
            "@type": "Thing",
            "name": "Handicrafts"
          }
        },
        {
          "@type": "ListItem",
          "position": 13,
          "item": {
            "@type": "Thing",
            "name": "Fintech"
          }
        },
        {
          "@type": "ListItem",
          "position": 14,
          "item": {
            "@type": "Thing",
            "name": "Deep-Tech & AI"
          }
        },
        {
          "@type": "ListItem",
          "position": 15,
          "item": {
            "@type": "Thing",
            "name": "Clean Energy & ClimateTech"
          }
        },
        {
          "@type": "ListItem",
          "position": 16,
          "item": {
            "@type": "Thing",
            "name": "MedTech & Biotech"
          }
        },
        {
          "@type": "ListItem",
          "position": 17,
          "item": {
            "@type": "Thing",
            "name": "Social Impact & NGOs"
          }
        },
        {
          "@type": "ListItem",
          "position": 18,
          "item": {
            "@type": "Thing",
            "name": "Defence & Aerospace"
          }
        },
        {
          "@type": "ListItem",
          "position": 19,
          "item": {
            "@type": "Thing",
            "name": "Media, Gaming & Animation"
          }
        },
        {
          "@type": "ListItem",
          "position": 20,
          "item": {
            "@type": "Thing",
            "name": "Dairy & Animal Husbandry"
          }
        }
      ]
    }
  ]
};

export default function IndustriesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(industriesJsonLd) }}
      />
      {children}
    </>
  );
}
