import { Metadata } from "next";
import { INSIGHTS } from "@/lib/site";
import { getSanityInsights } from "@/lib/sanity";
import BlogClient from "./BlogClient";

export const metadata: Metadata = {
  title: "Growthora Insights | Guides for MSMEs & Startups",
  description: "Guides on MSME funding, government schemes, registration, compliance, and startup growth in India.",
  alternates: { canonical: "/growthora-insight" },
};

export const revalidate = 60; // revalidate every minute for new CMS posts

export default async function BlogPage() {
  const sanityInsights = await getSanityInsights();
  
  // Merge static and Sanity insights
  const allInsights = [...sanityInsights, ...INSIGHTS];
  
  // Sort by datePublished descending
  allInsights.sort((a, b) => new Date(b.datePublished).getTime() - new Date(a.datePublished).getTime());

  return <BlogClient allInsights={allInsights} />;
}
