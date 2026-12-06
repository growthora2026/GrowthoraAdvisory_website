import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

/**
 * Robots policy. Search and AI-search crawlers are welcomed across all public
 * routes; only server API endpoints are excluded. AI crawlers are listed
 * explicitly so answer engines (ChatGPT, Perplexity, Gemini, Claude) can index
 * and cite Growthora content.
 */
export default function robots(): MetadataRoute.Robots {
  const allowAll = { allow: "/", disallow: ["/api/"] };
  const aiAgents = [
    "GPTBot",
    "OAI-SearchBot",
    "ChatGPT-User",
    "PerplexityBot",
    "Perplexity-User",
    "Google-Extended",
    "ClaudeBot",
    "Claude-User",
    "anthropic-ai",
    "Applebot-Extended",
    "CCBot",
  ];

  return {
    rules: [
      { userAgent: "*", ...allowAll },
      ...aiAgents.map((userAgent) => ({ userAgent, ...allowAll })),
    ],
    sitemap: `${SITE.url}/sitemap.xml`,
    host: SITE.url,
  };
}
