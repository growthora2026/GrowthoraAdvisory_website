import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "MSME & Startup Insights - Funding, Registration & Compliance",
  description:
    "Practical, field-tested guides on MSME funding, government schemes, Udyam and GST registration, compliance, and startup growth in India - written by Growthora advisors.",
  alternates: { canonical: "/growthora-insights" },
  keywords: [
    "MSME funding guide India",
    "Udyam registration guide",
    "GST compliance MSME",
    "government scheme guide India",
    "CGTMSE PMEGP Mudra guide",
    "startup registration India blog",
  ],
  openGraph: {
    title: "MSME & Startup Insights - Growthora",
    description:
      "Field-tested guides on MSME funding, government schemes, registration, compliance, and startup growth in India.",
    url: "/growthora-insights",
    type: "website",
  },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return children;
}
