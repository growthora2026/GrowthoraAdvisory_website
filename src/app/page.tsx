import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { HeroSection } from "@/components/home2/HeroSection";
import { UpdatesTicker } from "@/components/home2/UpdatesTicker";
import { ServicesGrid } from "@/components/home2/ServicesGrid";
import { StatsBand } from "@/components/home2/StatsBand";
import { ProcessSteps } from "@/components/home2/ProcessSteps";
import { CTABanner } from "@/components/home2/CTABanner";
import { CompanyIntro } from "@/components/home2/CompanyIntro";
import { HomeRecognition } from "@/components/home2/HomeRecognition";
import { NationalAwardSection } from "@/components/home4/NationalAwardSection";
import { TopSchemes } from "@/components/home2/TopSchemes";
import { FinalCTA } from "@/components/home2/FinalCTA";
import { getSanityBlogs, getSanitySchemes } from "@/lib/sanity";

// Dynamic lazy-loaded below-the-fold heavy sections (saves bundle size & improves FCP/TBT)
const EcosystemHubsSection = dynamic(
  () => import("@/components/home2/EcosystemHubsSection").then((m) => m.EcosystemHubsSection)
);

const SocialProof = dynamic(
  () => import("@/components/home2/SocialProof").then((m) => m.SocialProof)
);

const BlogCarousel = dynamic(
  () => import("@/components/home2/BlogCarousel").then((m) => m.BlogCarousel)
);

const FAQSection = dynamic(
  () => import("@/components/home2/FAQSection").then((m) => m.FAQSection)
);

export const metadata: Metadata = {
  title: "MSME & Startup Business Consulting in India | Growthora",
  description:
    "Growthora helps Indian startups and MSMEs with business registration, compliance, funding, government schemes, certifications, branding and growth advisory.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "MSME & Startup Business Consulting in India | Growthora",
    description:
      "Growthora helps Indian startups and MSMEs with business registration, compliance, funding, government schemes, certifications, branding and growth advisory.",
    url: "https://growthoraadvisory.com/",
    type: "website",
  },
};

export const revalidate = 60;

const homeJsonLd = {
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
      "@type": "WebPage",
      "@id": "https://growthoraadvisory.com/#webpage",
      "url": "https://growthoraadvisory.com/",
      "name": "MSME & Startup Business Consulting in India | Growthora",
      "description": "Growthora helps Indian startups and MSMEs with business registration, compliance, funding, government schemes, certifications, branding and growth advisory.",
      "isPartOf": {
        "@id": "https://growthoraadvisory.com/#website"
      },
      "about": {
        "@id": "https://growthoraadvisory.com/#organization"
      },
      "inLanguage": "en-IN",
      "mainEntity": {
        "@id": "https://growthoraadvisory.com/#services-list"
      }
    },
    {
      "@type": "ItemList",
      "@id": "https://growthoraadvisory.com/#services-list",
      "name": "Growthora Services",
      "numberOfItems": 10,
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "item": {
            "@type": "Service",
            "name": "Business Registration"
          }
        },
        {
          "@type": "ListItem",
          "position": 2,
          "item": {
            "@type": "Service",
            "name": "GST Registration"
          }
        },
        {
          "@type": "ListItem",
          "position": 3,
          "item": {
            "@type": "Service",
            "name": "MSME / Udyam Registration"
          }
        },
        {
          "@type": "ListItem",
          "position": 4,
          "item": {
            "@type": "Service",
            "name": "Startup India Recognition"
          }
        },
        {
          "@type": "ListItem",
          "position": 5,
          "item": {
            "@type": "Service",
            "name": "Taxation Services"
          }
        },
        {
          "@type": "ListItem",
          "position": 6,
          "item": {
            "@type": "Service",
            "name": "Trademark Registration"
          }
        },
        {
          "@type": "ListItem",
          "position": 7,
          "item": {
            "@type": "Service",
            "name": "ISO Certification"
          }
        },
        {
          "@type": "ListItem",
          "position": 8,
          "item": {
            "@type": "Service",
            "name": "Digital Marketing"
          }
        },
        {
          "@type": "ListItem",
          "position": 9,
          "item": {
            "@type": "Service",
            "name": "Project Report"
          }
        },
        {
          "@type": "ListItem",
          "position": 10,
          "item": {
            "@type": "Service",
            "name": "Government Tenders"
          }
        }
      ]
    }
  ]
};

export default async function HomePage() {
  // Parallel fetch to cut server wait time (TTFB) in half
  const [blogs, schemes] = await Promise.all([
    getSanityBlogs(),
    getSanitySchemes(),
  ]);

  return (
    <div className="bg-[#FAFAFA] text-slate-900 min-h-screen font-sans selection:bg-orange-500 selection:text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd) }}
      />
      {/* <FloatingContact /> */}
      <HeroSection />
      <UpdatesTicker />
      <StatsBand />
      <CompanyIntro />
      <ServicesGrid />
      <HomeRecognition />
      <NationalAwardSection />
      <TopSchemes schemes={schemes} />
      <EcosystemHubsSection />
      <ProcessSteps />
      <CTABanner />
      <SocialProof />
      <BlogCarousel blogs={blogs.slice(0, 8)} />
      <FAQSection />
      <FinalCTA />
    </div>
  );
}

