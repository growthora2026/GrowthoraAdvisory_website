import type { Metadata } from "next";
import { SuccessStoriesHero } from "@/components/success-stories/SuccessStoriesHero";
import { ClientVideoCarouselSection } from "@/components/success-stories/ClientVideoCarouselSection";
import { FeaturedStorySection } from "@/components/success-stories/FeaturedStorySection";
import { MoreStoriesSection } from "@/components/success-stories/MoreStoriesSection";
import { ClientReviewsSection } from "@/components/success-stories/ClientReviewsSection";
import { SuccessAcrossIndustries } from "@/components/success-stories/SuccessAcrossIndustries";
import { SuccessStoriesCta } from "@/components/success-stories/SuccessStoriesCta";
import { SITE } from "@/lib/site";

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
        "@id": "https://growthora.co.in/success-stories#webpage",
        "url": "https://growthora.co.in/success-stories",
        "name": "Client Success Stories & Case Studies | Growthora",
        "description": "See Growthora client success stories and case studies across CGTMSE funding, Startup India, subsidies, MSME registration and business growth support.",
        "isPartOf": {
          "@id": "https://growthora.co.in/#website"
        },
        "about": {
          "@id": "https://growthora.co.in/#organization"
        },
        "inLanguage": "en-IN",
        "breadcrumb": {
          "@id": "https://growthora.co.in/success-stories#breadcrumb"
        },
        "mainEntity": {
          "@id": "https://growthora.co.in/success-stories#stories-list"
        }
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://growthora.co.in/success-stories#breadcrumb",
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
            "name": "Success Stories",
            "item": "https://growthora.co.in/success-stories"
          }
        ]
      },
      {
        "@type": "ItemList",
        "@id": "https://growthora.co.in/success-stories#stories-list",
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

      <div className="bg-[#FAF5EE] min-h-screen text-[#1F1A3A]">
        {/* 1. Hero Section & 5-Metric Trust Strip */}
        <SuccessStoriesHero />

        {/* 2. Client Video Testimonials Carousel */}
        <ClientVideoCarouselSection />

        {/* 3. Featured Success Story with Interactive Player & Impact Metrics */}
        <FeaturedStorySection />

        {/* 4. More Success Stories Video Carousel (Hidden as requested) */}
        {/* <MoreStoriesSection /> */}

        {/* 4. What Our Clients Say (Google Verified 4.9/5 Reviews) */}
        <ClientReviewsSection />

        {/* 5. Success Across Industries */}
        <SuccessAcrossIndustries />

        {/* 6. Bottom CTA Banner */}
        <SuccessStoriesCta />
      </div>
    </>
  );
}
