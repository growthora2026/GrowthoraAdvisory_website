import type { Metadata } from "next";
import { Contact2Hero } from "@/components/contact2/Contact2Hero";
import { Contact2Form } from "@/components/contact2/Contact2Form";
import { Contact2InfoCards } from "@/components/contact2/Contact2InfoCards";
import { Contact2WaysToConnect } from "@/components/contact2/Contact2WaysToConnect";
import { Contact2MapSection } from "@/components/contact2/Contact2MapSection";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us | Growthora Consulting Services",
  description:
    "Get in touch with Growthora for expert MSME loans, government subsidies, business registration, and quality certifications. Offices in Ahmedabad, Jaipur, Bengaluru, Pune, and Chennai.",
  openGraph: {
    title: "Contact Growthora | Expert MSME Loan & Business Consulting",
    description:
      "Have questions about MSME funding, registration, or certifications? Reach out for a free 1-on-1 consultation.",
    url: `${SITE.url}/contact-2`,
    siteName: "Growthora",
    locale: "en_IN",
    type: "website",
  },
};

export default function Contact2Page() {
  return (
    <main className="min-h-screen bg-[#FAF6F0] text-slate-900">
      {/* 1. Hero Header Section */}
      <Contact2Hero />

      {/* 2. Main Form & Info Grid Section */}
      <section className="relative py-14 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Column: Form */}
            <div className="lg:col-span-7">
              <Contact2Form />
            </div>

            {/* Right Column: Info Cards (Why Us, Offices, Timings) */}
            <div className="lg:col-span-5">
              <Contact2InfoCards />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Multiple Ways to Connect Section (3 White Cards) */}
      <Contact2WaysToConnect />

      {/* 4. Find Us on the Map Section */}
      <Contact2MapSection />
    </main>
  );
}
