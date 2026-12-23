import type { Metadata } from "next";
import { SEO_DATA_51 } from "@/data/seoData51";
import DigitalMarketingPage from "@/components/digital-marketing/DigitalMarketingPage";

const config = SEO_DATA_51["services/branding"];

export const metadata: Metadata = {
  title: {
    absolute: config.title,
  },
  description: config.description,
  alternates: {
    canonical: "/services/digital-marketing",
  },
  openGraph: {
    title: config.title,
    description: config.description,
    url: "https://growthoraadvisory.com/services/digital-marketing",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: config.title,
    description: config.description,
  },
};

export default function DigitalMarketingServicePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(config.jsonLd) }}
      />
      <DigitalMarketingPage />
    </>
  );
}
