import { notFound, redirect } from "next/navigation";
import type { Metadata } from "next";
import { getSchemePageBySlug } from "@/data/schemeDetailPagesData";
import { SEO_DATA_51 } from "@/data/seoData51";
import { SCHEMES } from "@/lib/site";
import { SchemeDetailClient } from "./SchemeDetailClient";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const seoKey = `schemes/${slug}`;
  const seoData = SEO_DATA_51[seoKey];

  if (seoData) {
    return {
      title: {
        absolute: seoData.title,
      },
      description: seoData.description,
      alternates: {
        canonical: seoData.canonical,
      },
      openGraph: {
        title: seoData.title,
        description: seoData.description,
        url: seoData.canonical,
        type: "website",
      },
      twitter: {
        card: "summary_large_image",
        title: seoData.title,
        description: seoData.description,
      },
    };
  }

  const pageData = getSchemePageBySlug(slug);

  if (!pageData) {
    const local = SCHEMES.find((s) => s.slug === slug);
    if (local) {
      return {
        title: { absolute: `${local.name} - Government Scheme | Growthora` },
        description: local.about || "Explore government scheme details, eligibility and financial benefits.",
      };
    }
    return {
      title: "Government Scheme Details | Growthora",
      description: "Explore government schemes, funding, subsidies, and grants for Indian MSMEs and Startups with Growthora.",
    };
  }

  return {
    title: {
      absolute: `${pageData.title} | Growthora`,
    },
    description: pageData.description,
    openGraph: {
      title: `${pageData.title} | Growthora`,
      description: pageData.description,
      type: "website",
      ...(pageData.heroImage ? { images: [{ url: pageData.heroImage, alt: pageData.title }] } : {}),
    },
  };
}

export default async function SchemePage({ params }: Props) {
  const { slug } = await params;
  let pageData = getSchemePageBySlug(slug);
  const seoKey = `schemes/${slug}`;
  const seoData = SEO_DATA_51[seoKey];

  if (!pageData) {
    const local = SCHEMES.find((s) => s.slug === slug);
    if (local) {
      pageData = {
        slug: local.slug,
        categoryBadge: local.tag || "Government Scheme",
        title: local.name,
        subtitle: local.tag ? `${local.tag} Scheme` : "Government Benefit",
        description: local.about || "Explore government subsidies, financial assistance, and scheme eligibility.",
        applyLinkText: "Check Eligibility Now →",
        metrics: [
          { label: "Coverage", value: local.tag || "MSME / Startup" },
          { label: "Assistance", value: "Available" },
        ],
        whoCanApply: [
          { title: "Eligible Entities", description: local.about || "Indian businesses and MSMEs." },
        ],
        keyFeatures: local.eligibility?.map((e: string, i: number) => ({
          title: `Eligibility Criterion ${i + 1}`,
          description: e,
        })) || [],
        benefits: local.benefits || [],
        processSteps: [
          { step: "01", title: "Eligibility Assessment", description: "Verify criteria and documentation requirements." },
          { step: "02", title: "Documentation & DPR", description: "Prepare DPR, project reports and certifications." },
          { step: "03", title: "Portal Submission", description: "File application through designated government portal." },
          { step: "04", title: "Sanction & Benefit", description: "Track scrutiny, nodal verification, and fund disbursement." },
        ],
        documentsRequired: [
          "Udyam Registration Certificate",
          "PAN Card & Aadhaar of Promoters",
          "Bank Statements & Financial Statements",
          "Project Report / DPR (if applicable)",
        ],
        faqs: [
          {
            question: `How do I apply for ${local.name}?`,
            answer: `You can apply through the official government portal with the required documentation, or consult Growthora advisory for end-to-end guidance.`,
          },
        ],
        ctaHeading: `Get Started with ${local.name}`,
        ctaSubheading: "Our scheme experts will help verify your eligibility and prepare complete documentation.",
      };
    } else {
      redirect(`/govtschemes/${slug}`);
    }
  }

  return (
    <>
      {seoData && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(seoData.jsonLd) }}
        />
      )}
      <SchemeDetailClient pageData={pageData} />
    </>
  );
}
