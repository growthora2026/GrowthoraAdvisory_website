import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { BorderGlow } from "@/components/ui/BorderGlow";
import { Reveal } from "@/components/Reveal";
import { BlogToC } from "@/components/blog/BlogToC";
import { INSIGHTS, type BlogSection } from "@/lib/site";
import { getSanityInsights } from "@/lib/sanity";
import { PortableTextRenderer } from "@/components/blog/PortableTextRenderer";
import { SidebarForm } from "@/components/blog/SidebarForm";
import { SidebarSchemesCarousel } from "@/components/blog/SidebarSchemesCarousel";

type Params = { slug: string };

function slugifyHeading(text: string) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export async function generateStaticParams() {
  const sanityInsights = await getSanityInsights();
  const allInsights = [...sanityInsights, ...INSIGHTS];
  return allInsights.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const sanityInsights = await getSanityInsights();
  const allInsights = [...sanityInsights, ...INSIGHTS];
  const post = allInsights.find((item) => item.slug === slug);
  if (!post) return {};
  const image = bannerImages[post.slug] ?? "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80";
  return {
    title: post.title,
    description: post.summary,
    keywords: post.keywords,
    authors: [{ name: "Growthora Advisory", url: "https://growthoraadvisory.com" }],
    alternates: { canonical: `/growthora-insights/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.summary,
      type: "article",
      publishedTime: post.datePublished,
      modifiedTime: post.dateModified,
      authors: ["Growthora Advisory"],
      section: post.category,
      tags: post.keywords,
      images: [{ url: image, width: 1200, height: 630, alt: post.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.summary,
      images: [image],
    },
  };
}

const bannerImages: Record<string, string> = {
  "cgtmse-eligibility-2026": "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80",
  "udyam-registration-step-by-step": "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=1200&q=80",
  "msme-financial-model-template": "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1200&q=80",
  "udyam-registration-2026": "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=1200&q=80",
  "gst-compliance-msme-2026": "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1200&q=80",
  "msme-business-loan-10-lakh": "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=1200&q=80",
  "pmegp-scheme-2026-guide": "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?auto=format&fit=crop&w=1200&q=80",
  "dpiit-startup-india-recognition-2026": "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&q=80",
  "mudra-loan-vs-cgtmse-2026": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=1200&q=80",
  "private-limited-vs-llp-vs-opc-india": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1200&q=80",
  "stand-up-india-scheme-2026": "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&q=80",
  "msme-subsidy-schemes-india-2026": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=1200&q=80",
  "gem-registration-msme-2026": "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80",
  "iso-certification-msme-guide": "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80",
  "pmfme-scheme-food-processing-subsidy": "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1200&q=80",
};

function SectionBlock({ section }: { section: BlogSection }) {
  const headingId = section.heading ? slugifyHeading(section.heading) : undefined;

  return (
    <div>
      {section.heading && (
        <h2
          id={headingId}
          className="scroll-mt-28 font-display text-[clamp(1.3rem,2vw,1.65rem)] font-semibold leading-tight text-ink"
        >
          {section.heading}
        </h2>
      )}

      {section.body && typeof section.body === "string" && (
        <p className="mt-4 text-[1.02rem] leading-[1.82] text-neutral-700">{section.body}</p>
      )}

      {section.body && Array.isArray(section.body) && (
        <PortableTextRenderer value={section.body} />
      )}

      {section.bullets && section.bullets.length > 0 && (
        <ul className="mt-5 space-y-3.5">
          {section.bullets.map((b, i) => (
            <li key={i} className="flex items-start gap-3.5">
              <span className="mt-[0.48rem] h-2 w-2 shrink-0 rounded-full bg-brass-400" aria-hidden="true" />
              <p className="text-[1rem] leading-[1.78] text-neutral-700">
                {b.term && <span className="font-semibold text-ink">{b.term}: </span>}
                {b.desc}
              </p>
            </li>
          ))}
        </ul>
      )}

      {section.table && (
        <div className="mt-6 overflow-x-auto rounded-xl border border-neutral-200 shadow-sm">
          <table className="w-full text-[0.92rem]">
            <thead>
              <tr className="bg-evergreen-900 text-left">
                {section.table.headers.map((h) => (
                  <th key={h} className="px-5 py-3.5 font-semibold text-white/90 first:rounded-tl-xl last:rounded-tr-xl">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {section.table.rows.map((row, ri) => (
                <tr key={ri} className={ri % 2 === 0 ? "bg-[#F1E9DF]" : "bg-[#F1E9DF]/80"}>
                  {row.map((cell, ci) => (
                    <td
                      key={ci}
                      className={`border-t border-neutral-100 px-5 py-3.5 leading-snug text-neutral-700 ${ci === 0 ? "font-medium text-ink" : ""}`}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {section.steps && section.steps.length > 0 && (
        <ol className="mt-6 space-y-5">
          {section.steps.map((step, i) => (
            <li key={i} className="flex items-start gap-4">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-evergreen-900 font-display text-[0.88rem] font-bold text-brass-400">
                {i + 1}
              </span>
              <div className="pt-1.5">
                <p className="font-semibold text-ink">{step.title}</p>
                <p className="mt-1 text-[0.97rem] leading-[1.72] text-neutral-600">{step.desc}</p>
              </div>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}

export default async function BlogPostPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const sanityInsights = await getSanityInsights();
  const allInsights = [...sanityInsights, ...INSIGHTS];
  allInsights.sort((a, b) => new Date(b.datePublished).getTime() - new Date(a.datePublished).getTime());

  const idx = allInsights.findIndex((item) => item.slug === slug);
  if (idx === -1) notFound();

  const post = allInsights[idx];
  const prevPost = idx > 0 ? allInsights[idx - 1] : null;
  const nextPost = idx < allInsights.length - 1 ? allInsights[idx + 1] : null;
  const related = allInsights.filter((item) => item.slug !== slug).slice(0, 2);

  const hasRichContent = !!post.sections?.length;

  const tocItems =
    post.sections
      ?.filter((s) => !!s.heading)
      .map((s) => ({ id: slugifyHeading(s.heading!), heading: s.heading! })) ?? [];

  const postImage = bannerImages[post.slug] ?? "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80";

  const blogPostingSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": post.title,
    "description": post.summary,
    "image": postImage,
    "datePublished": post.datePublished,
    "dateModified": post.dateModified,
    "author": {
      "@type": "Organization",
      "name": "Growthora Advisory",
      "url": "https://growthoraadvisory.com",
    },
    "publisher": {
      "@type": "Organization",
      "name": "Growthora Advisory Private Limited",
      "logo": {
        "@type": "ImageObject",
        "url": "https://growthoraadvisory.com/favicon.png",
      },
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `https://growthoraadvisory.com/blog/${post.slug}`,
    },
    "keywords": post.keywords.join(", "),
    "articleSection": post.category,
    "inLanguage": "en-IN",
    "timeRequired": `PT${post.minutes}M`,
  };

  return (
    <>
      <JsonLd id={`blog-schema-${post.slug}`} data={blogPostingSchema} />
      <PageHeader
        title={post.title}
        lede={post.summary}
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Growthora Insights", href: "/growthora-insights" },
          { label: post.title.length > 32 ? post.title.slice(0, 32) + "…" : post.title, href: `/growthora-insights/${post.slug}` },
        ]}
      />

      {/* Cover banner */}
      <div className="mx-auto max-w-[1380px] px-6 mt-12 lg:mt-16">
        <div className="relative aspect-[21/9] overflow-hidden rounded-2xl border border-neutral-200 shadow-sm bg-[#F1E9DF]">
          <Image
            src={bannerImages[post.slug] ?? "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80"}
            alt={post.title}
            fill
            priority
            sizes="(max-width: 1200px) 100vw, 1380px"
            className="object-cover"
          />
        </div>
      </div>

      {/* Two-column: article + ToC sidebar */}
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 py-14 lg:py-20 overflow-hidden">
        <div className="grid gap-12 lg:grid-cols-[1fr_220px] xl:grid-cols-[1fr_240px] xl:gap-16 items-start">

          {/* Article body */}
          <article className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 border-b border-neutral-200 pb-6 text-[0.875rem] font-medium">
              <span className="rounded-full bg-brass-500/15 px-3 py-1 text-[0.75rem] font-bold uppercase tracking-wider text-brass-600">
                {post.category}
              </span>
              <span className="hidden sm:inline h-1 w-1 rounded-full bg-neutral-300" />
              <span className="text-neutral-500">{post.minutes} min read</span>
              <span className="hidden sm:inline h-1 w-1 rounded-full bg-neutral-300" />
              <time dateTime={post.datePublished} className="text-neutral-500">
                {new Date(post.datePublished).toLocaleDateString("en-IN", { year: "numeric", month: "long", day: "numeric" })}
              </time>
              <span className="hidden sm:inline h-1 w-1 rounded-full bg-neutral-300" />
              <span className="text-neutral-500">Growthora Advisory</span>
            </div>

            <div className="mt-8">
              <BlogToC items={tocItems} variant="mobile" />
            </div>

            {hasRichContent ? (
              <p className="text-[1.08rem] leading-[1.85] text-neutral-700 font-medium">
                {post.intro ?? post.summary}
              </p>
            ) : (
              <p className="mt-8 text-[1.1rem] leading-[1.82] text-ink font-medium">
                This article focuses on the practical decision a founder needs to make. The goal is to make the route visible, the documentation requirements understandable, and the next step obvious.
              </p>
            )}

            {/* Key takeaways */}
            <div className="mt-10 rounded-2xl border border-neutral-200 bg-[#F1E9DF] p-6 lg:p-8">
              <p className="text-[0.72rem] font-bold uppercase tracking-[0.15em] text-evergreen-700">Key takeaways</p>
              <ol className="mt-5 space-y-5">
                {post.takeaways.map((item, i) => (
                  <Reveal as="li" key={item} delay={i * 70} className="flex items-start gap-5">
                    <span className="tabular shrink-0 font-display text-[1.45rem] font-bold leading-none text-brass-400">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <p className="text-[1rem] leading-[1.72] text-neutral-700 pt-0.5">{item}</p>
                  </Reveal>
                ))}
              </ol>
            </div>

            {/* Rich sections */}
            {hasRichContent && (
              <div className="mt-12 space-y-12">
                {post.sections!.map((section, i) => (
                  <SectionBlock key={i} section={section} />
                ))}
              </div>
            )}

            {!hasRichContent && (
              <p className="mt-12 text-[1.03rem] leading-[1.78] text-neutral-600">
                Uncertainty around eligibility is the single biggest bottleneck for Indian MSMEs trying to scale. In our experience, resolving registrations and mapping schemes correctly in week one saves months of back-and-forth bank queries later.
              </p>
            )}

            {/* CTA block */}
            <div className="mt-14 rounded-2xl bg-evergreen-900 p-8 lg:p-10">
              <p className="text-[0.72rem] font-bold uppercase tracking-[0.15em] text-brass-400">Next step</p>
              <h3 className="mt-3 font-display text-[1.35rem] font-semibold leading-tight text-white">
                Apply this to your business.
              </h3>
              <p className="mt-3 text-[0.95rem] leading-[1.65] text-white/60">
                Confirm whether this applies to your legal structure, industry classification, and credit history - in under 30 minutes with an advisor.
              </p>
              <div className="mt-7">
                <Link
                  href="/book-a-consultation"
                  className="inline-flex items-center justify-center rounded-full bg-brass-400 px-6 py-3 text-[0.9rem] font-semibold text-evergreen-900 transition-colors hover:bg-brass-500"
                >
                  Book a free consultation
                </Link>
              </div>
            </div>

            {/* Prev / Next navigation */}
            <nav aria-label="Article navigation" className="mt-12 grid gap-3 sm:grid-cols-2">
              {prevPost ? (
                <Link
                  href={`/growthora-insights/${prevPost.slug}`}
                  className="group flex flex-col gap-1.5 rounded-xl border border-neutral-200 bg-[#F1E9DF] p-5 transition-all hover:border-evergreen-700/40 hover:shadow-[0_4px_20px_-4px_oklch(0.35_0.13_315_/_0.12)]"
                >
                  <span className="flex items-center gap-1.5 text-[0.72rem] font-bold uppercase tracking-[0.14em] text-neutral-400 transition-colors group-hover:text-evergreen-700">
                    <svg width="12" height="12" viewBox="0 0 16 16" aria-hidden="true">
                      <path d="M13 8H3M7 4L3 8L7 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    Previous
                  </span>
                  <p className="text-[0.92rem] font-semibold leading-snug text-ink line-clamp-2 transition-colors group-hover:text-evergreen-700">
                    {prevPost.title}
                  </p>
                  <span className="text-[0.78rem] text-neutral-400">{prevPost.category}</span>
                </Link>
              ) : (
                <div />
              )}

              {nextPost ? (
                <Link
                  href={`/growthora-insights/${nextPost.slug}`}
                  className="group flex flex-col gap-1.5 rounded-xl border border-neutral-200 bg-[#F1E9DF] p-5 text-right transition-all hover:border-evergreen-700/40 hover:shadow-[0_4px_20px_-4px_oklch(0.35_0.13_315_/_0.12)]"
                >
                  <span className="flex items-center justify-end gap-1.5 text-[0.72rem] font-bold uppercase tracking-[0.14em] text-neutral-400 transition-colors group-hover:text-evergreen-700">
                    Next
                    <svg width="12" height="12" viewBox="0 0 16 16" aria-hidden="true">
                      <path d="M3 8H13M9 4L13 8L9 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  <p className="text-[0.92rem] font-semibold leading-snug text-ink line-clamp-2 transition-colors group-hover:text-evergreen-700">
                    {nextPost.title}
                  </p>
                  <span className="text-[0.78rem] text-neutral-400">{nextPost.category}</span>
                </Link>
              ) : (
                <div />
              )}
            </nav>

            {/* Back to blog */}
            <div className="mt-8">
              <Link
                href="/growthora-insights"
                className="inline-flex items-center gap-2 text-[0.88rem] font-medium text-neutral-500 transition-colors hover:text-evergreen-700"
              >
                <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M13 8H3M7 4L3 8L7 12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                Back to all articles
              </Link>
            </div>
          </article>

          {/* Desktop Sidebar */}
          <aside className="sticky top-28 self-start hidden lg:flex flex-col gap-8">
            <BlogToC items={tocItems} variant="desktop" />
            <SidebarSchemesCarousel />
            <SidebarForm />
          </aside>
        </div>
      </div>

      {/* Related reads */}
      <section className="border-t border-neutral-200 bg-[#F1E9DF]">
        <div className="mx-auto max-w-[1380px] px-6 py-16 lg:py-20">
          <h2 className="font-display text-[clamp(1.35rem,2vw,1.75rem)] font-semibold text-ink">
            Related reads
          </h2>
          <ul className="mt-8 grid gap-5 md:grid-cols-2">
            {related.map((item, i) => (
              <Reveal as="li" key={item.slug} delay={i * 80}>
                <BorderGlow
                  className="h-full"
                  borderRadius={16}
                  backgroundColor="oklch(0.22 0.08 315)"
                  animated={true}
                  glowColor="24 70 70"
                  colors={["oklch(0.18 0.10 315)", "oklch(0.32 0.12 315)", "oklch(0.62 0.14 52)"]}
                  fillOpacity={0.12}
                >
                  <Link
                    href={`/growthora-insights/${item.slug}`}
                    className="group flex h-full flex-col justify-between p-7"
                  >
                    <div>
                      <div className="flex items-center justify-between text-xs font-semibold">
                        <span className="uppercase tracking-wider text-[oklch(0.72_0.13_52)]">{item.category}</span>
                        <span className="text-[#F1E9DF]/50">{item.minutes} min read</span>
                      </div>
                      <h3 className="mt-4 font-display text-[1.18rem] font-semibold leading-[1.3] text-[#F1E9DF] transition-colors group-hover:text-[oklch(0.72_0.13_52)]">
                        {item.title}
                      </h3>
                      <p className="mt-3 text-[0.92rem] leading-[1.62] text-[#F1E9DF]/60 line-clamp-2">
                        {item.summary}
                      </p>
                    </div>
                    <div className="mt-6 flex items-center gap-1.5 text-[0.8rem] font-semibold text-[oklch(0.72_0.13_52)] transition-colors group-hover:text-[oklch(0.82_0.13_52)]">
                      <span>Read article</span>
                      <svg width="13" height="13" viewBox="0 0 16 16" aria-hidden="true" className="transition-transform group-hover:translate-x-1">
                        <path d="M3 8H12M9 5L12 8L9 11" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                  </Link>
                </BorderGlow>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
