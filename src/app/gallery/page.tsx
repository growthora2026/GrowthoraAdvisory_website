import type { Metadata } from "next";
import { GalleryPageClient } from "@/components/gallery/GalleryPageClient";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Gallery | Events, Milestones & Team Moments | Growthora",
  description:
    "Explore photos from Growthora Advisory events, MSME workshops, client milestones, and office moments across India.",
  alternates: { canonical: "/gallery" },
  openGraph: {
    title: "Gallery | Events, Milestones & Team Moments | Growthora",
    description:
      "Explore photos from Growthora Advisory events, MSME workshops, client milestones, and office moments across India.",
    url: `${SITE.url}/gallery`,
    type: "website",
  },
};

const galleryJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://growthoraadvisory.com/#organization",
      name: "Growthora",
      legalName: "Growthora Advisory Private Limited",
      url: "https://growthoraadvisory.com/",
      email: "info@growthoraadvisory.com",
      telephone: "+91 74860 59798",
    },
    {
      "@type": "WebSite",
      "@id": "https://growthoraadvisory.com/#website",
      url: "https://growthoraadvisory.com/",
      name: "Growthora",
      publisher: {
        "@id": "https://growthoraadvisory.com/#organization",
      },
      inLanguage: "en-IN",
    },
    {
      "@type": "CollectionPage",
      "@id": "https://growthoraadvisory.com/gallery#webpage",
      url: "https://growthoraadvisory.com/gallery",
      name: "Gallery | Events, Milestones & Team Moments | Growthora",
      description:
        "Explore photos from Growthora Advisory events, MSME workshops, client milestones, and office moments across India.",
      isPartOf: {
        "@id": "https://growthoraadvisory.com/#website",
      },
      about: {
        "@id": "https://growthoraadvisory.com/#organization",
      },
      inLanguage: "en-IN",
      breadcrumb: {
        "@id": "https://growthoraadvisory.com/gallery#breadcrumb",
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://growthoraadvisory.com/gallery#breadcrumb",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://growthoraadvisory.com/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Gallery",
          item: "https://growthoraadvisory.com/gallery",
        },
      ],
    },
  ],
};

export default function GalleryPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(galleryJsonLd) }}
      />
      <GalleryPageClient />
    </>
  );
}
