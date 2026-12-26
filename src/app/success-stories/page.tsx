import type { Metadata } from "next";
import SuccessStoriesRedesignPage from "@/components/success-stories-redesign/SuccessStoriesPage";
// import NewSuccessStoriesPage from "@/components/success-stories/NewSuccessStoriesPage";
import { SuccessStoriesHero } from "@/components/success-stories/SuccessStoriesHero";
import { ClientVideoCarouselSection } from "@/components/success-stories/ClientVideoCarouselSection";
import { FeaturedStorySection } from "@/components/success-stories/FeaturedStorySection";
import { MoreStoriesSection } from "@/components/success-stories/MoreStoriesSection";
import { ClientReviewsSection } from "@/components/success-stories/ClientReviewsSection";
import { SuccessAcrossIndustries } from "@/components/success-stories/SuccessAcrossIndustries";
import { SuccessStoriesCta } from "@/components/success-stories/SuccessStoriesCta";
import { SITE } from "@/lib/site";

// Flag to toggle legacy sections for fast future rollback without deleting code
const SHOW_LEGACY_SECTIONS = false;

export const metadata: Metadata = {
  title: "Client Success Stories & Case Studies | Growthora",
  description:
    "See Growthora client success stories and case studies across CGTMSE funding, Startup India, subsidies, MSME registration and business growth support.",
  openGraph: {
    title: "Client Success Stories & Case Studies | Growthora",
    description:
      "See Growthora client success stories and case studies across CGTMSE funding, Startup India, subsidies, MSME registration and business growth support.",
    url: `${SITE.url}/success-stories`,
    type: "website",
  },
  alternates: {
    canonical: `${SITE.url}/success-stories`,
  },
};

export default function SuccessStoriesPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://growthoraadvisory.com/#organization",
        "name": "Growthora",
        "legalName": "Growthora Advisory Private Limited",
        "url": "https://growthoraadvisory.com/",
        "email": "info@growthoraadvisory.com",
        "telephone": "+91 74860 59798",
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
        "@id": "https://growthoraadvisory.com/success-stories#webpage",
        "url": "https://growthoraadvisory.com/success-stories",
        "name": "Client Success Stories & Case Studies | Growthora",
        "description": "See Growthora client success stories and case studies across CGTMSE funding, Startup India, subsidies, MSME registration and business growth support.",
        "isPartOf": {
          "@id": "https://growthoraadvisory.com/#website"
        },
        "about": {
          "@id": "https://growthoraadvisory.com/#organization"
        },
        "inLanguage": "en-IN",
        "breadcrumb": {
          "@id": "https://growthoraadvisory.com/success-stories#breadcrumb"
        },
        "mainEntity": {
          "@id": "https://growthoraadvisory.com/success-stories#stories-list"
        }
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://growthoraadvisory.com/success-stories#breadcrumb",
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
            "name": "Success Stories",
            "item": "https://growthoraadvisory.com/success-stories"
          }
        ]
      },
      {
        "@type": "ItemList",
        "@id": "https://growthoraadvisory.com/success-stories#stories-list",
        "name": "Growthora Client Success Stories",
        "numberOfItems": 6,
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "item": {
              "@type": "CreativeWork",
              "name": "Meridian Textiles (Priya Raghavan)"
            }
          },
          {
            "@type": "ListItem",
            "position": 2,
            "item": {
              "@type": "CreativeWork",
              "name": "Forge Robotics (Arjun Mehta)"
            }
          },
          {
            "@type": "ListItem",
            "position": 3,
            "item": {
              "@type": "CreativeWork",
              "name": "TechMudra Solutions (Rajat Agarwal)"
            }
          },
          {
            "@type": "ListItem",
            "position": 4,
            "item": {
              "@type": "CreativeWork",
              "name": "GreenTech Innovations (Anjali Verma)"
            }
          },
          {
            "@type": "ListItem",
            "position": 5,
            "item": {
              "@type": "CreativeWork",
              "name": "BuildEasy Infra (Sandeep Rao)"
            }
          },
          {
            "@type": "ListItem",
            "position": 6,
            "item": {
              "@type": "CreativeWork",
              "name": "HealthPlus Solutions (Meera Iyer)"
            }
          }
        ]
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Success Stories UI ported from Growthora-Redesign */}
      <SuccessStoriesRedesignPage />

      {/* Previous Success Stories UI kept for rollback: <NewSuccessStoriesPage /> */}

      {/* Legacy sections kept hidden for future reference / rollback */}
      {SHOW_LEGACY_SECTIONS && (
        <div className="bg-[#FAF5EE] min-h-screen text-[#1F1A3A] hidden" aria-hidden="true">
          <SuccessStoriesHero />
          <ClientVideoCarouselSection />
          <FeaturedStorySection />
          <MoreStoriesSection />
          <ClientReviewsSection />
          <SuccessAcrossIndustries />
          <SuccessStoriesCta />
        </div>
      )}
    </>
  );
}
