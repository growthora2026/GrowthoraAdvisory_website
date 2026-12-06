import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Growthora Insights for MSMEs & Startups in India",
  description:
    "Explore practical Growthora insights for Indian MSMEs and startups on funding, compliance, government schemes, business strategy and sustainable growth.",
  alternates: { canonical: "/growthora-insights" },
  openGraph: {
    title: "Growthora Insights for MSMEs & Startups in India",
    description:
      "Explore practical Growthora insights for Indian MSMEs and startups on funding, compliance, government schemes, business strategy and sustainable growth.",
    url: "/growthora-insights",
    type: "website",
  },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return children;
}
