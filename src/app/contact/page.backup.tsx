import type { Metadata } from "next";
import { Contact2Hero } from "@/components/contact2/Contact2Hero";
import { Contact2Form } from "@/components/contact2/Contact2Form";
import { Contact2InfoCards } from "@/components/contact2/Contact2InfoCards";
import { Contact2WhyUs } from "@/components/contact2/Contact2WhyUs";
import { Contact2WaysToConnect } from "@/components/contact2/Contact2WaysToConnect";
import { Contact2MapSection } from "@/components/contact2/Contact2MapSection";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Growthora | MSME & Business Consulting India",
  description:
    "Contact Growthora for MSME funding, government schemes, registrations and certifications. Call, email or visit our advisory offices across India.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact Growthora | MSME & Business Consulting India",
    description:
      "Contact Growthora for MSME funding, government schemes, registrations and certifications. Call, email or visit our advisory offices across India.",
    url: `${SITE.url}/contact`,
    siteName: "Growthora",
    locale: "en_IN",
    type: "website",
  },
};

export default function ContactPage() {
  const jsonLd = {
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
        },
        "contactPoint": [
          {
            "@type": "ContactPoint",
            "telephone": "+91 74860 59798",
            "contactType": "customer support",
            "areaServed": "IN",
            "availableLanguage": [
              "English",
              "Hindi"
            ]
          },
          {
            "@type": "ContactPoint",
            "telephone": "1800 410 2598",
            "contactType": "customer support",
            "areaServed": "IN",
            "availableLanguage": [
              "English",
              "Hindi"
            ]
          }
        ],
        "address": [
          {
            "@type": "PostalAddress",
            "streetAddress": "A-204, Empire Business Hub, Nr. Shukan Mall, Science City Road, Sola",
            "addressLocality": "Ahmedabad",
            "addressRegion": "Gujarat",
            "addressCountry": "IN"
          },
          {
            "@type": "PostalAddress",
            "streetAddress": "Plot No. 350, Ramkripa Tower, 3rd Floor, Tonk Road, Near Nagar, Raja Park",
            "addressLocality": "Jaipur",
            "addressRegion": "Rajasthan",
            "addressCountry": "IN"
          },
          {
            "@type": "PostalAddress",
            "streetAddress": "Unit No. 806A, 8th Floor, Levana Cyber Heights, Vibhuti Khand, Gomti Nagar",
            "addressLocality": "Lucknow",
            "addressRegion": "Uttar Pradesh",
            "postalCode": "226010",
            "addressCountry": "IN"
          },
          {
            "@type": "PostalAddress",
            "streetAddress": "MFAR Silver Line Tech Park, 3rd Floor, 180, EPIP Zone, 2nd Phase, Whitefield",
            "addressLocality": "Bengaluru",
            "addressRegion": "Karnataka",
            "postalCode": "560066",
            "addressCountry": "IN"
          },
          {
            "@type": "PostalAddress",
            "streetAddress": "Office No. 902, Maruti Millennium Tower, Pune-Mumbai Highway, Baner",
            "addressLocality": "Pune",
            "addressRegion": "Maharashtra",
            "addressCountry": "IN"
          },
          {
            "@type": "PostalAddress",
            "streetAddress": "Workzen Business Centre, 73C, Secretariat Colony, Venkatapuram, Ambattur",
            "addressLocality": "Chennai",
            "addressRegion": "Tamil Nadu",
            "postalCode": "600053",
            "addressCountry": "IN"
          }
        ]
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
        "@type": "ContactPage",
        "@id": "https://growthoraadvisory.com/contact#webpage",
        "url": "https://growthoraadvisory.com/contact",
        "name": "Contact Growthora | MSME & Business Consulting India",
        "description": "Contact Growthora for MSME funding, government schemes, registrations and certifications. Call, email or visit our advisory offices across India.",
        "isPartOf": {
          "@id": "https://growthoraadvisory.com/#website"
        },
        "about": {
          "@id": "https://growthoraadvisory.com/#organization"
        },
        "inLanguage": "en-IN",
        "breadcrumb": {
          "@id": "https://growthoraadvisory.com/contact#breadcrumb"
        }
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://growthoraadvisory.com/contact#breadcrumb",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://growthoraadvisory.com/"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Contact",
            "item": "https://growthoraadvisory.com/contact"
          }
        ]
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <main className="min-h-screen bg-[#FAF6F0] text-slate-900">
        {/* 1. Hero Header Section with Plant/Block Growth Visual */}
        <Contact2Hero />

        {/* 2. Main Form & Info Grid Section */}
        <section className="relative py-14 lg:py-20">
          <div className="mx-auto max-w-[1280px] px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              {/* Left Column: Form */}
              <div className="lg:col-span-7">
                <Contact2Form />
              </div>

              {/* Right Column: Office Locations */}
              <div className="lg:col-span-5">
                <Contact2InfoCards />
              </div>
            </div>
          </div>
        </section>

        {/* 3. Why Contact Us Section */}
        <Contact2WhyUs />

        {/* 4. Multiple Ways to Connect Section (3 White Cards) */}
        <Contact2WaysToConnect />

        {/* 5. Find Us on the Map Section */}
        <Contact2MapSection />
      </main>
    </>
  );
}
