"use client";

import { useState, useMemo, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { BlogHero } from "@/components/blog/BlogHero";

const CATEGORIES = [
  "All",
  "Government Schemes",
  "Government Funding",
  "Informal Blog",
  "Certificates",
  "Startup Schemes",
  "Business Growth",
];

function formatDisplayCategory(cat?: string): string {
  if (!cat) return "General";
  const trimmed = cat.trim();
  const lower = trimmed.toLowerCase();
  if (lower === "infromal blog" || lower === "informal blog") return "Informal Blog";
  if (lower.includes("scheme") || lower.includes("yojna") || lower.includes("yojana")) return "Government Scheme";
  if (lower.includes("loan") || lower.includes("funding")) return "Funding & Loans";
  if (lower.includes("certif")) return "Certificates";
  return trimmed;
}


function checkCategoryMatch(blogCategory: string | undefined, selectedCat: string): boolean {
  if (selectedCat === "All") return true;
  if (!blogCategory) return false;

  const raw = blogCategory.trim().toLowerCase();
  const target = selectedCat.trim().toLowerCase();

  if (raw === target) return true;

  if (target === "government schemes" || target === "government scheme") {
    return (
      raw.includes("scheme") ||
      raw.includes("yojna") ||
      raw.includes("yojana") ||
      raw.includes("govt") ||
      raw.includes("government scheme") ||
      raw.includes("governtment scheme")
    );
  }

  if (target === "government funding" || target === "funding") {
    return (
      raw.includes("funding") ||
      raw.includes("finance") ||
      raw.includes("business") ||
      raw.includes("loan")
    );
  }

  if (target === "certificates" || target === "certifications") {
    return raw.includes("certificate") || raw.includes("certification");
  }

  if (target === "startup schemes" || target === "startup guides") {
    return raw.includes("startup") || raw.includes("guide");
  }

  if (target === "business growth" || target === "growth") {
    return raw.includes("growth") || raw.includes("scale") || raw.includes("revenue");
  }

  if (target === "informal blog") {
    return raw.includes("informal") || raw.includes("inform");
  }

  return raw.includes(target) || target.includes(raw);
}

export default function BlogListClient({ blogs = [] }: { blogs: any[] }) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [isPaused, setIsPaused] = useState(false);
  const feedRef = useRef<HTMLDivElement>(null);
  const feedSectionRef = useRef<HTMLDivElement>(null);

  // The first blog is featured in the Hero section
  const heroBlog = blogs[0];

  // Filter blogs based on category and search
  const filteredBlogs = useMemo(() => {
    return blogs.filter((blog) => {
      // In default view (no search and All category), Hero features the 1 latest blog,
      // and this section displays all remaining blogs ("baaki ke") without duplication.
      if (!searchQuery.trim() && selectedCategory === "All" && heroBlog && (blog.slug === heroBlog.slug || (blog._id && blog._id === heroBlog._id))) {
        return false;
      }
      const matchCategory = checkCategoryMatch(blog.category, selectedCategory);
      const matchSearch =
        searchQuery === "" ||
        blog.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        blog.summary?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        blog.category?.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCategory && matchSearch;
    });
  }, [blogs, selectedCategory, searchQuery, heroBlog]);

  // Slow ambient auto-scroll of the feed
  useEffect(() => {
    const el = feedRef.current;
    if (!el) return;

    let frameId: number;
    const speed = 0.35; // px per frame

    const tick = () => {
      if (!isPaused) {
        const atBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 1;
        el.scrollTop = atBottom ? 0 : el.scrollTop + speed;
      }
      frameId = requestAnimationFrame(tick);
    };
    frameId = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(frameId);
  }, [isPaused, filteredBlogs]);

  const handleCategoryChange = (cat: string) => {
    setSelectedCategory(cat);
  };

  const handleSearchChange = (val: string) => {
    setSearchQuery(val);
  };

  const handleSearchSubmit = () => {
    if (feedSectionRef.current) {
      feedSectionRef.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  const [newsletterStatus, setNewsletterStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterBotcheck, setNewsletterBotcheck] = useState("");

  const handleNewsletterSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setNewsletterStatus("loading");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: newsletterEmail,
          botcheck: newsletterBotcheck,
          formName: "Newsletter",
          sourceUrl: window.location.href,
        }),
      });
      if (response.ok) {
        setNewsletterStatus("success");
        setNewsletterEmail("");
      } else {
        setNewsletterStatus("error");
      }
    } catch {
      setNewsletterStatus("error");
    }
  };

  return (
    <>
      {/* Dynamic Interactive Blog Hero from Growthora */}
      <BlogHero
        posts={blogs}
        searchQuery={searchQuery}
        onSearchChange={handleSearchChange}
        selectedCategory={selectedCategory}
        onCategorySelect={handleCategoryChange}
        onSearchSubmit={handleSearchSubmit}
      />

      <div ref={feedSectionRef} className="bg-[#FAF9F6] min-h-screen text-ink py-14 px-4 sm:px-6 lg:px-8 font-sans border-t border-slate-200/60">
        <div className="max-w-7xl mx-auto">

          {/* Blog Feed: intro rail (22%) + auto-scrolling list (78%) */}
          <div className="flex flex-col lg:flex-row gap-10 lg:gap-12 mb-24">

            {/* Left: intro, search, categories - 22% */}
            <div className="lg:w-1/4 lg:shrink-0 lg:sticky lg:top-28 lg:self-start">
              <h2 className="text-3xl font-display font-semibold text-ink mb-3 leading-tight">
                All Articles
              </h2>
              <p className="text-neutral-600 text-[0.95rem] leading-relaxed mb-6">
                Explore our curated library of MSME funding guides, government schemes, and compliance advisories.
              </p>

              <div className="relative mb-6">
                <input 
                  type="text"
                  placeholder="Filter articles..."
                  value={searchQuery}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  className="w-full pl-5 pr-11 py-2.5 rounded-full border border-neutral-200 hover:border-[#3F1954] focus:border-[#3F1954] focus:outline-none focus:ring-0 bg-white text-ink placeholder:text-neutral-400 transition-colors duration-300 shadow-xs"
                />
                <svg className="w-4 h-4 text-neutral-400 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>

              <div className="flex flex-wrap lg:flex-col gap-2">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => handleCategoryChange(cat)}
                    className={`lg:text-left px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 border cursor-pointer ${
                      selectedCategory === cat 
                      ? "bg-[#3F1954] text-white border-[#3F1954] shadow-md" 
                      : "bg-white text-neutral-600 border-neutral-200 hover:border-neutral-300 hover:bg-neutral-50"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <p className="text-xs text-neutral-500 mt-6 font-medium">
                Showing {filteredBlogs.length} article{filteredBlogs.length === 1 ? "" : "s"}
              </p>
            </div>

            {/* Right: auto-scrolling feed - 78% */}
            <div className="lg:w-3/4 w-full min-w-0">
              {filteredBlogs.length > 0 ? (
                <div
                  ref={feedRef}
                  onMouseEnter={() => setIsPaused(true)}
                  onMouseLeave={() => setIsPaused(false)}
                  className="feed-scroll relative h-[82vh] min-h-[560px] overflow-y-auto [mask-image:linear-gradient(to_bottom,transparent,black_4%,black_96%,transparent)]"
                >
                  <div className="flex flex-col gap-5 pb-2">
                    {filteredBlogs.map((blog) => (
                      <div key={blog.slug || blog._id} className="group/card relative">
                        {/* subtle glow halo on hover */}
                        <div
                          className="absolute -inset-0.5 rounded-[1.4rem] bg-gradient-to-r from-brass-400 via-[#3F1954] to-evergreen-500 opacity-0 blur-xl transition-opacity duration-500 group-hover/card:opacity-50"
                          aria-hidden="true"
                        />
                        <Link
                          href={`/blog/${blog.slug}`}
                          className="relative flex items-center gap-6 bg-white rounded-2xl p-4 border border-neutral-200/90 transition-all duration-500 group-hover/card:border-transparent group-hover/card:bg-white group-hover/card:-translate-y-1 shadow-xs hover:shadow-md"
                        >
                          <div className="relative w-36 sm:w-44 aspect-[4/3] shrink-0 rounded-xl overflow-hidden bg-slate-100">
                            <Image 
                              src={blog.bannerImage?.url || "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80"}
                              alt={blog.bannerImage?.alt || blog.title}
                              fill
                              className="object-cover transition-transform duration-700 group-hover/card:scale-105"
                            />
                          </div>

                          <div className="flex-1 min-w-0 py-1">
                            <div className="flex items-center gap-3 text-[0.75rem] text-neutral-500 font-medium uppercase tracking-wider mb-2">
                              <span className="text-evergreen-700 font-semibold">{formatDisplayCategory(blog.category)}</span>
                              <span className="w-1 h-1 rounded-full bg-neutral-300"></span>
                              <span>
                                {blog.datePublished
                                  ? new Date(blog.datePublished).toLocaleDateString("en-US", {
                                      month: "short",
                                      day: "numeric",
                                      year: "numeric",
                                    })
                                  : "Recent"}
                              </span>
                            </div>

                            <h3 className="text-lg font-display font-semibold text-ink mb-1.5 line-clamp-1 transition-colors duration-300 group-hover/card:text-[#3F1954]">
                              {blog.title}
                            </h3>

                            <p className="text-[0.9rem] text-neutral-600 line-clamp-2 leading-relaxed">
                              {blog.summary}
                            </p>
                          </div>

                          <div className="hidden sm:flex shrink-0 w-9 h-9 rounded-full border border-neutral-200 items-center justify-center transition-all duration-300 group-hover/card:border-[#3F1954] group-hover/card:bg-[#3F1954]">
                            <svg className="w-4 h-4 text-neutral-500 transition-colors duration-300 group-hover/card:text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                          </div>
                        </Link>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center h-[300px] text-neutral-500 text-sm border border-dashed border-neutral-200 rounded-2xl bg-white p-8">
                  <p className="font-semibold text-base mb-1 text-ink">No articles found</p>
                  <p className="text-xs text-neutral-400 mb-4">Try clearing filters or searching for different keywords.</p>
                  <button
                    onClick={() => {
                      setSelectedCategory("All");
                      setSearchQuery("");
                    }}
                    className="px-4 py-2 rounded-full bg-[#3F1954] text-white text-xs font-semibold hover:bg-[#2d123d] transition-colors"
                  >
                    Reset filters
                  </button>
                </div>
              )}
            </div>
          </div>

          <style jsx global>{`
            .feed-scroll {
              scrollbar-width: none;
              -ms-overflow-style: none;
            }
            .feed-scroll::-webkit-scrollbar {
              display: none;
            }
          `}</style>

          {/* Newsletter Section */}
          <Reveal delay={0.2}>
            <div className="mt-28 relative rounded-3xl overflow-hidden bg-evergreen-900 border border-evergreen-800 p-10 md:p-16 text-center shadow-lg">
               <div className="max-w-2xl mx-auto relative z-10">
                 <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[#F5EDD8]">Stay Updated With Our Newsletter</h2>
                 <p className="text-[#F5EDD8]/70 mb-8">Subscribe for weekly updates on MSME grants, loan schemes, tax incentives, and startup policies.</p>
                 <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row max-w-lg mx-auto gap-3">
                   <input type="text" name="botcheck" className="hidden" style={{ display: "none" }} value={newsletterBotcheck} onChange={(e) => setNewsletterBotcheck(e.target.value)} />
                   <input 
                     type="email" 
                     value={newsletterEmail}
                     onChange={(e) => setNewsletterEmail(e.target.value)}
                     placeholder="Enter Your Email" 
                     className="flex-1 bg-white/10 border border-white/20 rounded-full px-6 py-3 text-[#F5EDD8] placeholder-[#F5EDD8]/50 focus:outline-none focus:border-brass-400 focus:ring-1 focus:ring-brass-400"
                     required
                   />
                   <button type="submit" disabled={newsletterStatus === "loading" || newsletterStatus === "success"} className="bg-brass-400 text-evergreen-900 px-8 py-3 rounded-full font-semibold hover:bg-brass-500 transition-colors whitespace-nowrap disabled:opacity-70 disabled:cursor-not-allowed">
                     {newsletterStatus === "loading" ? "Joining..." : newsletterStatus === "success" ? "Subscribed!" : "Join Now"}
                   </button>
                 </form>
                 {newsletterStatus === "error" && (
                   <p className="text-red-400 text-sm mt-3">An error occurred. Please try again.</p>
                 )}
                 <p className="text-xs text-[#F5EDD8]/50 mt-4">By joining, you agree to our Terms and Conditions.</p>
               </div>
            </div>
          </Reveal>

          {/* FAQ Section */}
          <div className="mt-28 grid md:grid-cols-2 gap-16 items-start">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-ink">Frequently Asked<br/>Questions</h2>
              <p className="text-neutral-600 mb-12">Find answers to common questions about our MSME advisory, funding, and growth services.</p>
              
              <div className="bg-white p-8 rounded-3xl border border-neutral-200 shadow-sm">
                <h3 className="font-semibold mb-2 text-ink">Still have questions?</h3>
                <p className="text-sm text-neutral-600 mb-6">Contact us for custom advisory and one-on-one consultation.</p>
                <Link href="/contact" className="inline-flex items-center space-x-2 bg-evergreen-700 text-[#F5EDD8] px-6 py-2.5 rounded-full text-sm font-medium hover:bg-evergreen-600 transition-colors">
                  <span>Contact Us</span>
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                </Link>
              </div>
            </div>
            
            <div className="space-y-4">
              {[
                { q: "What services does Growthora provide?", a: "We are a one-stop growth partner for Indian MSMEs and startups, providing end-to-end services in government schemes, funding, compliance, legal advisory, and operational growth." },
                { q: "How do you help businesses secure government schemes?", a: "We evaluate your business eligibility, handle all the complex documentation, and structure your application to maximize your chances of securing capital through loans, subsidies, and grants." },
                { q: "Who can benefit from your advisory services?", a: "Our services are tailored for MSMEs, emerging startups, and growing enterprises across manufacturing, services, trading, agriculture, and construction sectors." },
                { q: "Do you offer assistance with startup funding and valuation?", a: "Yes, we help startups with accurate financial modeling, business valuation, and connect them with the right equity or debt funding routes for sustainable growth." },
                { q: "How can I get started?", a: "Simply reach out via our contact page or book a free initial consultation through our website, and our experts will guide you on the best path forward." },
              ].map((faq, i) => (
                <details key={i} className="group bg-white rounded-2xl border border-neutral-200 overflow-hidden shadow-sm hover:border-neutral-300 transition-colors" open={i === 0}>
                  <summary className="cursor-pointer p-6 font-semibold flex justify-between items-center list-none text-ink">
                    {faq.q}
                    <span className="transform group-open:-rotate-180 transition-transform duration-300">
                      <svg className="w-5 h-5 text-neutral-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                    </span>
                  </summary>
                  <div className="px-6 pb-6 text-sm text-neutral-600">
                    {faq.a}
                  </div>
                </details>
              ))}
            </div>
          </div>

        </div>
      </div>
    </>
  );
}