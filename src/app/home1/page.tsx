import type { Metadata } from "next";
import { CTABand } from "@/components/home/CTABand";
import { HomeHero } from "@/components/home/HomeHero";
import { HomeProcess } from "@/components/home/HomeProcess";
import { HomeRecognition } from "@/components/home/HomeRecognition";
import { HomeReading } from "@/components/home/HomeReading";
import { HomeSchemes } from "@/components/home/HomeSchemes";
import { HomeServices } from "@/components/home/HomeServices";
import { HomeStats } from "@/components/home/HomeStats";
import { JsonLd } from "@/components/JsonLd";
import { faqPage, itemList } from "@/lib/jsonld";
import { FAQS, SERVICES } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/home1" },
  keywords: [
    "MSME growth partner India",
    "collateral-free MSME loan consultant",
    "CGTMSE loan consultant",
    "Udyam registration",
    "GST registration",
    "company registration India",
    "Startup India DPIIT recognition",
    "government scheme consultant",
    "MSME subsidy consultant",
    "project report for bank loan",
    "business funding consultant India",
    "startup consultant Gurugram Ahmedabad",
  ],
};

export default function Home1Page() {
  return (
    <>
      <JsonLd id="home-faq" data={faqPage(FAQS.map((f) => ({ q: f.q, a: f.a })))} />
      <JsonLd
        id="home-services"
        data={itemList({
          name: "Growthora services for Indian MSMEs and startups",
          description: "Funding, registration, compliance, certification, branding, and growth services.",
          items: SERVICES.map((s) => ({ name: s.title, url: `/services/${s.slug}` })),
        })}
      />
      <HomeHero />
      <HomeServices />
      <HomeStats />
      <HomeSchemes />
      <HomeProcess />
      <HomeRecognition />
      <HomeReading />
      <CTABand />
    </>
  );
}
