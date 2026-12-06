import { Metadata } from "next";
import { getSanityBlogs } from "@/lib/sanity";
import BlogListClient from "./BlogListClient";

export const metadata: Metadata = {
  title: "MSME Funding & Government Scheme Blog | Growthora",
  description:
    "Read practical Growthora guides on government schemes, startup and MSME funding, certifications, compliance, registrations and business growth in India.",
  alternates: { canonical: "/blog" },
  openGraph: {
    title: "MSME Funding & Government Scheme Blog | Growthora",
    description:
      "Read practical Growthora guides on government schemes, startup and MSME funding, certifications, compliance, registrations and business growth in India.",
    url: "https://growthoraadvisory.com/blog",
    type: "website",
  },
};

export const revalidate = 60; // revalidate every minute for new CMS posts

const blogJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://growthoraadvisory.com/#organization",
      "name": "Growthora",
      "legalName": "Growthora Advisory Private Limited",
      "url": "https://growthoraadvisory.com/",
      "email": "info@growthoraadvisory.com",
      "telephone": "+91 90054 27979",
      "sameAs": [
        "https://www.linkedin.com/company/growthora-advisory-private-limited/"
      ],
      "areaServed": {
        "@type": "Country",
        "name": "India"
      }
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
      "@type": "Blog",
      "@id": "https://growthoraadvisory.com/blog#webpage",
      "url": "https://growthoraadvisory.com/blog",
      "name": "MSME Funding & Government Scheme Blog | Growthora",
      "description": "Read practical Growthora guides on government schemes, startup and MSME funding, certifications, compliance, registrations and business growth in India.",
      "isPartOf": {
        "@id": "https://growthoraadvisory.com/#website"
      },
      "about": {
        "@id": "https://growthoraadvisory.com/#organization"
      },
      "inLanguage": "en-IN",
      "breadcrumb": {
        "@id": "https://growthoraadvisory.com/blog#breadcrumb"
      },
      "mainEntity": {
        "@id": "https://growthoraadvisory.com/blog#article-list"
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://growthoraadvisory.com/blog#breadcrumb",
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
          "name": "Blog",
          "item": "https://growthoraadvisory.com/blog"
        }
      ]
    },
    {
      "@type": "ItemList",
      "@id": "https://growthoraadvisory.com/blog#article-list",
      "name": "Latest Growthora Articles",
      "numberOfItems": 6,
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "item": {
            "@type": "BlogPosting",
            "headline": "Social Fund: How Social Venture Funds Work in India",
            "url": "https://growthoraadvisory.com/blog/social-fund-how-social-venture-funds-work-in-india",
            "datePublished": "2026-09-14",
            "publisher": {
              "@id": "https://growthoraadvisory.com/#organization"
            }
          }
        },
        {
          "@type": "ListItem",
          "position": 2,
          "item": {
            "@type": "BlogPosting",
            "headline": "Pro-Fund Support: Prototype Funding for Startups",
            "url": "https://growthoraadvisory.com/blog/pro-fund-support",
            "datePublished": "2026-09-14",
            "publisher": {
              "@id": "https://growthoraadvisory.com/#organization"
            }
          }
        },
        {
          "@type": "ListItem",
          "position": 3,
          "item": {
            "@type": "BlogPosting",
            "headline": "Start-up Support Scheme (SSS): How NIDHI-SSS Works",
            "url": "https://growthoraadvisory.com/blog/start-up-support-scheme-sss-how-nidhi-sss-works",
            "datePublished": "2026-09-14",
            "publisher": {
              "@id": "https://growthoraadvisory.com/#organization"
            }
          }
        },
        {
          "@type": "ListItem",
          "position": 4,
          "item": {
            "@type": "BlogPosting",
            "headline": "TIDE 2.0 Scheme: Funding, Eligibility and How to Apply",
            "url": "https://growthoraadvisory.com/blog/tide-2-0-scheme-funding",
            "datePublished": "2026-09-14",
            "publisher": {
              "@id": "https://growthoraadvisory.com/#organization"
            }
          }
        },
        {
          "@type": "ListItem",
          "position": 5,
          "item": {
            "@type": "BlogPosting",
            "headline": "Master Fund: How India's Fund of Funds for Startups Works",
            "url": "https://growthoraadvisory.com/blog/master-fund-how-india-s-fund-of-funds-for-startups-works",
            "datePublished": "2026-09-14",
            "publisher": {
              "@id": "https://growthoraadvisory.com/#organization"
            }
          }
        },
        {
          "@type": "ListItem",
          "position": 6,
          "item": {
            "@type": "BlogPosting",
            "headline": "Growth Grant: How Growth-Stage Startup Funding Works in India",
            "url": "https://growthoraadvisory.com/blog/growth-grant",
            "datePublished": "2026-09-14",
            "publisher": {
              "@id": "https://growthoraadvisory.com/#organization"
            }
          }
        }
      ]
    }
  ]
};

export default async function BlogPage() {
  const blogs = await getSanityBlogs();

  const dynamicJsonLd = {
    ...blogJsonLd,
    "@graph": blogJsonLd["@graph"].map((node: any) => {
      if (node["@type"] === "ItemList" && blogs.length > 0) {
        return {
          ...node,
          numberOfItems: Math.min(blogs.length, 6),
          itemListElement: blogs.slice(0, 6).map((b, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            item: {
              "@type": "BlogPosting",
              headline: b.title,
              url: `https://growthoraadvisory.com/blog/${b.slug}`,
              datePublished: b.datePublished || "2026-10-15",
              publisher: {
                "@id": "https://growthoraadvisory.com/#organization",
              },
            },
          })),
        };
      }
      return node;
    }),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(dynamicJsonLd) }}
      />
      <BlogListClient blogs={blogs} />
    </>
  );
}

