import type { Metadata } from "next";
import { HeroSection } from "@/components/home4/HeroSection";
import { ServicesGrid } from "@/components/home4/ServicesGrid";
import { StatsBand } from "@/components/home4/StatsBand";
import { ProcessSteps } from "@/components/home4/ProcessSteps";
import { CTABand } from "@/components/home/CTABand";
import { GoogleReviews } from "@/components/home4/GoogleReviews";
import { InstagramReels } from "@/components/home4/InstagramReels";
import { FAQSection } from "@/components/home4/FAQSection";
import { HomeRecognition } from "@/components/home/HomeRecognition";
import { CompanyIntro } from "@/components/home4/CompanyIntro";
import { TopSchemes } from "@/components/home4/TopSchemes";
import { BlogCarousel } from "@/components/home4/BlogCarousel";
import { getSanityBlogs, getSanitySchemes } from "@/lib/sanity";

export const metadata: Metadata = {
  title: "Growthora | Modern MSME Growth Partner",
  description: "Premium funding, registration, compliance, and growth services for Indian MSMEs and Startups.",
  alternates: { canonical: "/home4" },
};

export const revalidate = 60;

export default async function home4Page() {
  const blogs = await getSanityBlogs();
  const schemes = await getSanitySchemes();

  return (
    <main className="bg-zinc-950 text-zinc-50 min-h-screen font-sans selection:bg-zinc-800 selection:text-white">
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

