import type { Metadata } from "next";
import { ConsultationHero } from "@/components/consultation/ConsultationHero";
import { ConsultationBookingCard } from "@/components/consultation/ConsultationBookingCard";
import { ConsultationWhatCoversCard } from "@/components/consultation/ConsultationWhatCoversCard";
import { ConsultationProcessSection } from "@/components/consultation/ConsultationProcessSection";
import { ConsultationFaqSection } from "@/components/consultation/ConsultationFaqSection";
import { ConsultationCtaBanner } from "@/components/consultation/ConsultationCtaBanner";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Book a Free Consultation | Talk to Growthora Advisors",
  description:
    "Talk to an advisor before time gets spent on the wrong route. Schedule a free 30-minute business consultation for funding, registrations, subsidies, compliance, and growth strategy.",
  openGraph: {
    title: "Book a Free Consultation | Talk to Growthora Advisors",
    description:
      "Talk to an advisor before time gets spent on the wrong route. Schedule a free 30-minute business consultation for funding, registrations, subsidies, compliance, and growth strategy.",
    url: `${SITE.url}/book-a-consultation`,
  },
  alternates: {
    canonical: `${SITE.url}/book-a-consultation`,
  },
};

export default function BookConsultationPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Book a Consultation with Growthora",
    description:
      "Get expert guidance on startup funding, government schemes, company registrations, and compliance.",
    url: `${SITE.url}/book-a-consultation`,
    mainEntity: {
      "@type": "Service",
      name: "30-Minute Advisory Consultation",
      provider: {
        "@type": "Organization",
        name: SITE.name,
        telephone: SITE.phone,
        email: SITE.email,
      },
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "INR",
      },
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <main className="bg-[#FAF5EE] min-h-screen text-[#1F1A3A]">
        {/* 1. Hero Section */}
        <ConsultationHero />

        {/* 2. Main Booking Form & What the Call Covers Section */}
        <section
          id="booking-form"
          className="relative bg-gradient-to-b from-[#FAF5EE] to-[#FAF6F0] py-12 lg:py-16 border-b border-[#ebdcd0]"
        >
          <div className="mx-auto max-w-[1340px] px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Column: Booking Form */}
              <div className="lg:col-span-7">
                <ConsultationBookingCard />
              </div>

              {/* Right Column: What the Call Covers & Trust Metrics */}
              <div className="lg:col-span-5">
                <ConsultationWhatCoversCard />
              </div>
            </div>
          </div>
        </section>

        {/* 3. Our Consultation Process */}
        <ConsultationProcessSection />

        {/* 4. Frequently Asked Questions */}
        <ConsultationFaqSection />

        {/* 5. Bottom CTA Banner */}
        <ConsultationCtaBanner />
      </main>
    </>
  );
}
