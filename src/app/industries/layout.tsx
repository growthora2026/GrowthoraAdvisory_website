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
    url: "https://growthoraadvisory.com/industries",
    type: "website",
  },
};

const industriesJsonLd = {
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
      "@id": "https://growthoraadvisory.com/industries#webpage",
      "url": "https://growthoraadvisory.com/industries",
      "name": "Industries We Serve | Business Advisory | Growthora",
      "description": "Explore Growthora's industry-specific advisory, compliance, funding and growth support across 20+ sectors including manufacturing, agriculture and healthcare.",
      "isPartOf": {
        "@id": "https://growthoraadvisory.com/#website"
      },
      "about": {
        "@id": "https://growthoraadvisory.com/#organization"
      },
      "inLanguage": "en-IN",
      "breadcrumb": {
        "@id": "https://growthoraadvisory.com/industries#breadcrumb"
      },
      "mainEntity": {
        "@id": "https://growthoraadvisory.com/industries#industry-list"
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://growthoraadvisory.com/industries#breadcrumb",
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
          "name": "Industries",
          "item": "https://growthoraadvisory.com/industries"
        }
      ]
    },
    {
      "@type": "ItemList",
      "@id": "https://growthoraadvisory.com/industries#industry-list",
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
