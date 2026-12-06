import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import Script from "next/script";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { BorderGlow } from "@/components/ui/BorderGlow";
import { Reveal } from "@/components/Reveal";
import { BlogToC } from "@/components/blog/BlogToC";
import { isRestrictedSlug } from "@/lib/restrictedBlogSlugs";
import { SidebarForm } from "@/components/blog/SidebarForm";
import { SidebarSchemesCarousel } from "@/components/blog/SidebarSchemesCarousel";
import { getSanityBlogs, getSanityBlog } from "@/lib/sanity";
import { PortableTextRenderer } from "@/components/blog/PortableTextRenderer";

type Params = { slug: string };

export async function generateStaticParams() {
  const blogs = await getSanityBlogs();
  return blogs
    .filter((post) => post.slug && /^[a-z0-9-_]+$/i.test(post.slug) && post.slug.length <= 120)
    .map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const post = await getSanityBlog(slug);
  
  if (!post) {
    return {
      title: "Growthora Insights & Articles",
      description: "Read business advisory, government schemes, and compliance insights from Growthora.",
    };
  }
  
  const image = post.bannerImage?.url || "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80";
  
  return {
    title: post.seoTitle || `${post.title} | Growthora Blog`,
    description: post.seoDescription || post.summary,
    keywords: post.keywords?.join(", "),
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      title: post.seoTitle || post.title,
      description: post.seoDescription || post.summary,
      type: "article",
      publishedTime: post.datePublished,
      modifiedTime: post.dateModified,
      authors: [post.author || "Admin"],
      section: post.category,
      images: [{ url: image, width: 1200, height: 630, alt: post.bannerImage?.alt || post.title }],
    },
  };
}

export default async function BlogDetailsPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const [post, allBlogs] = await Promise.all([
    getSanityBlog(slug),
    getSanityBlogs(),
  ]);
  
  if (!post) {
    redirect(`/growthora-insights/${slug}`);
  }

  const related = allBlogs.filter(b => b.slug !== slug).slice(0, 2);
  
  const headings = Array.isArray(post.body) ? post.body.filter((block: any) => 
    block._type === 'block' && ['h1', 'h2', 'h3'].includes(block.style)
  ).map((block: any) => {
    const text = block.children?.map((c: any) => c.text).join('') || '';
    const id = text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
    return { text, id: id, heading: text, style: block.style };
  }) : [];
  
  const tocItems = headings.map((h: { id: string; heading: string }) => ({ id: h.id, heading: h.heading }));
  
  const postImage = post.bannerImage?.url || "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80";
  const imgAlt = post.bannerImage?.alt || post.title;
  const imgTitle = post.bannerImage?.title || undefined;

  return (
    <>
      {post.schemaMarkup && (
        <Script
          id={`schema-${post.slug}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: post.schemaMarkup }}
        />
      )}
      {post.headScript && (
        <Script
          id={`head-${post.slug}`}
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{ __html: post.headScript }}
        />
      )}
      
      <PageHeader
        title={post.title}
        lede={post.summary}
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Blogs", href: "/blog" },
          { label: post.title.length > 32 ? post.title.slice(0, 32) + "…" : post.title, href: `/blog/${post.slug}` },
        ]}
        rightContent={
          <div className="relative w-full max-w-[600px] aspect-[16/10] lg:aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border border-white/10">
            <Image
              src={postImage}
              alt={imgAlt}
              title={imgTitle}
              fill
              priority
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px"
              className="object-cover transition-transform duration-700 hover:scale-105"
            />
          </div>
        }
      />

      {/* Two-column: article + ToC sidebar */}
      <div className="w-[95%] max-w-[1600px] mx-auto px-4 sm:px-6 py-14 lg:py-20 overflow-hidden">
        <div className="grid gap-12 lg:grid-cols-[1fr_250px] xl:grid-cols-[1fr_280px] xl:gap-16 items-start">

          {/* Article body */}
          <article className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 border-b border-neutral-200 pb-6 text-[0.875rem] font-medium">
              {post.category && (
                <span className="rounded-full bg-brass-500/15 px-3 py-1 text-[0.75rem] font-bold uppercase tracking-wider text-brass-600">
                  {post.category}
                </span>
              )}
              {post.category && <span className="hidden sm:inline h-1 w-1 rounded-full bg-neutral-300" />}
              <span className="text-neutral-500">{post.datePublished ? new Date(post.datePublished).toLocaleDateString("en-IN", { year: "numeric", month: "long", day: "numeric" }) : 'Recent'}</span>
              <span className="hidden sm:inline h-1 w-1 rounded-full bg-neutral-300" />
              <span className="text-neutral-500">{post.author || "Growthora Advisory"}</span>
            </div>

            <div className="mt-8">
              <BlogToC items={tocItems} variant="mobile" />
            </div>

            <div className="mt-8 prose prose-lg max-w-none text-neutral-700 prose-headings:font-display prose-headings:font-bold prose-headings:text-ink prose-a:text-[#3F1954] hover:prose-a:text-[#2d123d] prose-a:underline prose-a:decoration-[#3F1954]/50 hover:prose-a:decoration-[#2d123d]">
              {post.body && Array.isArray(post.body) ? (
                <PortableTextRenderer value={post.body} />
              ) : (
                <p className="text-[1.1rem] leading-[1.82] font-medium text-ink">{post.summary}</p>
              )}
            </div>

            {/* FAQ Section */}
            {post.faqs && post.faqs.length > 0 && (
              <div className="mt-16 pt-10 border-t border-neutral-200">
                <h2 className="font-display text-[clamp(1.35rem,2vw,1.75rem)] font-semibold text-ink mb-8">
                  Frequently Asked Questions
                </h2>
                <div className="space-y-4">
                  {post.faqs.map((faq: any, i: number) => (
                    <details key={i} className="group rounded-2xl border border-neutral-200 bg-[#F1E9DF] overflow-hidden" open={i === 0}>
                      <summary className="cursor-pointer p-6 font-semibold flex justify-between items-center list-none outline-none text-ink">
                        {faq.question}
                        <span className="transform group-open:-rotate-180 transition-transform duration-300 text-neutral-500">
                          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                        </span>
                      </summary>
                      <div className="px-6 pb-6 text-[0.95rem] text-neutral-600 leading-relaxed">
                        {faq.answer}
                      </div>
                    </details>
                  ))}
                </div>
              </div>
            )}

            {/* CTA block - Hidden on restricted consumer welfare articles */}
            {!isRestrictedSlug(slug) && (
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
            )}
            
            {/* Back to blog */}
            <div className="mt-8">
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 text-[0.88rem] font-medium text-neutral-500 transition-colors hover:text-evergreen-700"
              >
                <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M13 8H3M7 4L3 8L7 12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                Back to all blogs
              </Link>
            </div>
          </article>

          {/* Desktop Sidebar */}
          <aside className="sticky top-28 self-start hidden lg:flex flex-col gap-8">
            <BlogToC items={tocItems} variant="desktop" />
            {!isRestrictedSlug(slug) && <SidebarSchemesCarousel />}
            {!isRestrictedSlug(slug) && <SidebarForm />}
          </aside>
        </div>
      </div>

      {/* Related reads */}
      {related.length > 0 && (
        <section className="border-t border-neutral-200 bg-[#F1E9DF]">
          <div className="w-[95%] max-w-[1600px] mx-auto px-6 py-16 lg:py-20">
            <h2 className="font-display text-[clamp(1.35rem,2vw,1.75rem)] font-semibold text-ink">
              Related Blogs
            </h2>
            <ul className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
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
                      href={`/blog/${item.slug}`}
                      className="group flex h-full flex-col justify-between p-7"
                    >
                      <div>
                        <div className="flex items-center justify-between text-xs font-semibold">
                          <span className="uppercase tracking-wider text-[oklch(0.72_0.13_52)]">{item.category || "Blog"}</span>
                          <span className="text-[#F1E9DF]/50">{new Date(item.datePublished).toLocaleDateString("en-IN", { year: "numeric", month: "short", day: "numeric" })}</span>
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
      )}
      
      {post.bodyScript && (
        <div dangerouslySetInnerHTML={{ __html: post.bodyScript }} />
      )}
    </>
  );
}
