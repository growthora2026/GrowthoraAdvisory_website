import type { Metadata } from "next";
import { HeroSection } from "@/components/home3/HeroSection";
import { ServicesGrid } from "@/components/home3/ServicesGrid";
import { StatsBand } from "@/components/home3/StatsBand";
import { ProcessSteps } from "@/components/home3/ProcessSteps";
import { CTABand } from "@/components/home/CTABand";
import { GoogleReviews } from "@/components/home3/GoogleReviews";
import { InstagramReels } from "@/components/home3/InstagramReels";
import { FAQSection } from "@/components/home3/FAQSection";
import { HomeRecognition } from "@/components/home/HomeRecognition";
import { CompanyIntro } from "@/components/home3/CompanyIntro";
import { TopSchemes } from "@/components/home3/TopSchemes";
import { BlogCarousel } from "@/components/home3/BlogCarousel";
import { getSanityBlogs, getSanitySchemes } from "@/lib/sanity";

export const metadata: Metadata = {
  title: "Growthora | Modern MSME Growth Partner",
  description: "Premium funding, registration, compliance, and growth services for Indian MSMEs and Startups.",
  alternates: { canonical: "/home3" },
};

export const revalidate = 60;

export default async function home3Page() {
  const blogs = await getSanityBlogs();
  const schemes = await getSanitySchemes();

  return (
    <main className="bg-[#FAFAFA] text-emerald-950 min-h-screen font-sans selection:bg-emerald-950 selection:text-white">
      <HeroSection />
      <StatsBand />
      <CompanyIntro />
      <ServicesGrid />
      <TopSchemes schemes={schemes} />
      <ProcessSteps />
      <HomeRecognition />
      <GoogleReviews />
      <InstagramReels />
      <BlogCarousel blogs={blogs} />
      <FAQSection />
      <CTABand />
    </main>
  );
}

