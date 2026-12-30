import type { MetadataRoute } from "next";
import { INDUSTRIES, SITE, SCHEMES, SERVICES } from "@/lib/site";
import { getAllSchemeSlugs } from "@/data/schemeDetailPagesData";
import { ALL_INSIGHTS } from "@/data/insightsData";
import { client } from "@/lib/sanity";

const slug = (s: string) => s.toLowerCase().replace(/[\s&,]+/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "");

export const revalidate = 3600; // revalidate sitemap at most every hour

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  // 1. Static base pages
  const staticPages: MetadataRoute.Sitemap = [
    { url: `${SITE.url}/`, lastModified: now, changeFrequency: "weekly", priority: 1.0 },
    { url: `${SITE.url}/schemes`, lastModified: now, changeFrequency: "daily", priority: 0.9 },
    { url: `${SITE.url}/govtschemes`, lastModified: now, changeFrequency: "daily", priority: 0.9 },
    { url: `${SITE.url}/govtschemes`, lastModified: now, changeFrequency: "daily", priority: 0.9 },
    { url: `${SITE.url}/business-suchna`, lastModified: now, changeFrequency: "daily", priority: 0.9 },
    { url: `${SITE.url}/services`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE.url}/industries`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE.url}/growthora-insights`, lastModified: now, changeFrequency: "daily", priority: 0.8 },
    { url: `${SITE.url}/blog`, lastModified: now, changeFrequency: "daily", priority: 0.8 },
    { url: `${SITE.url}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE.url}/gallery`, lastModified: now, changeFrequency: "weekly", priority: 0.7 },
    { url: `${SITE.url}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE.url}/book-a-consultation`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE.url}/case-studies`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE.url}/careers`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
    { url: `${SITE.url}/legal/privacy-policy`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE.url}/legal/terms`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE.url}/legal/refund-policy`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
  ];

  // 2. Industry static pages
  const industryPages: MetadataRoute.Sitemap = INDUSTRIES.map((i) => ({
    url: `${SITE.url}/industries/${slug(i)}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  // 3. Local Scheme pages (/schemes/[slug])
  const localSchemeSlugs = Array.from(new Set([...getAllSchemeSlugs(), ...SCHEMES.map(s => s.slug)]));
  const localSchemePages: MetadataRoute.Sitemap = localSchemeSlugs.map((s) => ({
    url: `${SITE.url}/schemes/${s}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  // 4. Local Insights pages (/growthora-insights/[slug])
  const localInsightPages: MetadataRoute.Sitemap = ALL_INSIGHTS.map((item: any) => ({
    url: `${SITE.url}/growthora-insights/${item.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  // 5. Dynamic schemes from Sanity
  let sanitySchemePages: MetadataRoute.Sitemap = [];
  try {
    const sanitySchemes: { slug: string; _updatedAt?: string }[] = await client.fetch(
      `*[_type == "schemePage" && defined(slug.current)]{ "slug": slug.current, _updatedAt }`
    );
    sanitySchemePages = sanitySchemes.map((s) => {
      const cleanSlug = s.slug.replace(/^\/+/, "").replace(/^schemes\//, "").replace(/^\/+/, "");
      return {
        url: `${SITE.url}/govtschemes/${cleanSlug}`,
        lastModified: s._updatedAt ? new Date(s._updatedAt) : now,
        changeFrequency: "weekly",
        priority: 0.8,
      };
    });
  } catch (err) {
    console.error("Error generating sitemap for schemes:", err);
  }

  // 6. Dynamic blogs from Sanity
  let sanityBlogPages: MetadataRoute.Sitemap = [];
  try {
    const sanityBlogs: { slug: string; _type: string; _updatedAt?: string }[] = await client.fetch(
      `*[_type in ["growthoraInsight", "blogArticle"] && defined(slug.current)]{ "slug": slug.current, _type, _updatedAt }`
    );
    sanityBlogPages = sanityBlogs.map((b) => {
      const cleanSlug = b.slug.replace(/^\/+/, "").replace(/^blog\//, "").replace(/^\/+/, "");
      const basePath = b._type === "blogArticle" ? "/blog" : "/growthora-insights";
      return {
        url: `${SITE.url}${basePath}/${cleanSlug}`,
        lastModified: b._updatedAt ? new Date(b._updatedAt) : now,
        changeFrequency: "weekly",
        priority: 0.8,
      };
    });
  } catch (err) {
    console.error("Error generating sitemap for blogs:", err);
  }

  // 7. Core static service pages
  const staticServiceSlugs = [
    "msme-benefits",
    "finance-funding",
    "digital-marketing",
    "registration",
    "certifications",
    "ipo",
    "valuation",
    "operations",
    "legal-ca",
  ];
  const staticServicePages: MetadataRoute.Sitemap = staticServiceSlugs.map((s) => ({
    url: `${SITE.url}/services/${s}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  // Deduplicate URLs by URL string
  const allEntries = [
    ...staticPages,
    ...industryPages,
    ...staticServicePages,
    ...localSchemePages,
    ...localInsightPages,
    ...sanitySchemePages,
    ...sanityBlogPages,
  ];

  const uniqueMap = new Map<string, (typeof allEntries)[0]>();
  for (const entry of allEntries) {
    if (!uniqueMap.has(entry.url)) {
      uniqueMap.set(entry.url, entry);
    }
  }

  return Array.from(uniqueMap.values());
}
