import { revalidatePath } from "next/cache";
import { type NextRequest, NextResponse } from "next/server";
import { SITE } from "@/lib/site";

// Secret token to verify request comes from Sanity Webhook
const SANITY_WEBHOOK_SECRET = process.env.SANITY_WEBHOOK_SECRET;

/**
 * Pings IndexNow (Bing / Search Engine Crawlers) for instantaneous indexing
 */
async function submitToIndexNow(url: string) {
  try {
    const host = new URL(SITE.url).host;
    const apiKey = process.env.INDEXNOW_API_KEY;
    if (!apiKey) return;

    await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: {
        "Content-Type": "application/json; charset=utf-8",
      },
      body: JSON.stringify({
        host,
        key: apiKey,
        keyLocation: `${SITE.url}/${apiKey}.txt`,
        urlList: [url],
      }),
    });
  } catch (e) {
    console.error("IndexNow ping failed:", e);
  }
}

/**
 * Pings Google Sitemap crawler to notify Googlebot of updated URLs
 */
async function pingGoogleSitemap() {
  try {
    const sitemapUrl = encodeURIComponent(`${SITE.url}/sitemap.xml`);
    await fetch(`https://www.google.com/ping?sitemap=${sitemapUrl}`);
  } catch (e) {
    console.error("Google sitemap ping failed:", e);
  }
}

export async function POST(req: NextRequest) {
  try {
    const secret = req.headers.get("x-sanity-webhook-secret") || req.nextUrl.searchParams.get("secret");

    if (SANITY_WEBHOOK_SECRET && secret !== SANITY_WEBHOOK_SECRET) {
      return NextResponse.json({ message: "Invalid secret token" }, { status: 401 });
    }

    const body = await req.json();
    const { _type, slug } = body;

    const revalidatedPaths: string[] = [];
    const submittedUrls: string[] = [];

    // 1. Revalidate routes based on document type
    if (_type === "schemePage") {
      revalidatedPaths.push("/govtschemes");
      revalidatedPaths.push("/");
      if (slug?.current || typeof slug === "string") {
        const schemeSlug = slug?.current || slug;
        const pagePath = `/govtschemes/${schemeSlug}`;
        revalidatedPaths.push(pagePath);
        submittedUrls.push(`${SITE.url}${pagePath}`);
      }
    } else if (_type === "blogArticle") {
      revalidatedPaths.push("/blog");
      revalidatedPaths.push("/growthora-insights");
      revalidatedPaths.push("/");
      if (slug?.current || typeof slug === "string") {
        const blogSlug = slug?.current || slug;
        const pagePath = `/blog/${blogSlug}`;
        revalidatedPaths.push(pagePath);
        submittedUrls.push(`${SITE.url}${pagePath}`);
      }
    } else if (_type === "growthoraInsight") {
      revalidatedPaths.push("/growthora-insights");
      revalidatedPaths.push("/blog");
      revalidatedPaths.push("/");
      if (slug?.current || typeof slug === "string") {
        const insightSlug = slug?.current || slug;
        const pagePath = `/growthora-insights/${insightSlug}`;
        revalidatedPaths.push(pagePath);
        submittedUrls.push(`${SITE.url}${pagePath}`);
      }
    } else if (_type === "servicePage") {
      revalidatedPaths.push("/services");
      revalidatedPaths.push("/");
      if (slug?.current || typeof slug === "string") {
        const serviceSlug = slug?.current || slug;
        const pagePath = `/services/${serviceSlug}`;
        revalidatedPaths.push(pagePath);
        submittedUrls.push(`${SITE.url}${pagePath}`);
      }
    } else {
      // General revalidation
      revalidatedPaths.push("/");
      revalidatedPaths.push("/govtschemes");
    }

    // Always revalidate dynamic sitemap
    revalidatedPaths.push("/sitemap.xml");

    // Execute Next.js on-demand revalidation
    for (const path of revalidatedPaths) {
      revalidatePath(path);
    }

    // Ping search engines for updated URLs
    for (const url of submittedUrls) {
      await submitToIndexNow(url);
    }
    await pingGoogleSitemap();

    return NextResponse.json({
      revalidated: true,
      paths: revalidatedPaths,
      indexedUrls: submittedUrls,
      now: Date.now(),
    });
  } catch (err: any) {
    console.error("Revalidation error:", err);
    return NextResponse.json({ message: err.message || "Error revalidating" }, { status: 500 });
  }
}
