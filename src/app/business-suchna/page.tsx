import type { Metadata } from "next";
import { BusinessSuchnaClient } from "./BusinessSuchnaClient";
import { getSanityBlogs } from "@/lib/sanity";
import "@/styles/suchna.css";

export const metadata: Metadata = {
  title: "All MSME Schemes, Funding & Business Updates | Business Suchna Portal",
  description:
    "Explore India's premier MSME information portal. Find government schemes, loans, subsidies, PMEGP, CGTMSE, Mudra loans, compliance updates and free calculators with Growthora.",
  alternates: { canonical: "/business-suchna" },
  openGraph: {
    title: "All MSME Schemes, Funding & Business Updates | Business Suchna Portal",
    description:
      "Find the right government schemes, loans, subsidies, registrations, compliance updates and growth opportunities for your MSME — with expert guidance.",
    url: "https://growthoraadvisory.com/business-suchna",
    type: "website",
  },
};

export const revalidate = 60;

export default async function BusinessSuchnaPage() {
  const blogs = await getSanityBlogs();
  return <BusinessSuchnaClient blogs={blogs} />;
}
