import { getSanityScheme } from "@/lib/sanity";
import { PortableText } from "@portabletext/react";
import { notFound, redirect } from "next/navigation";
import { CheckCircle2, FileText, Settings, ShieldCheck, Sparkles } from "lucide-react";
import { Metadata } from "next";
import { SCHEMES } from "@/lib/site";
import { SchemeEnquiryForm } from "@/components/forms/SchemeEnquiryForm";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  let scheme = await getSanityScheme(slug);
  if (!scheme) {
    const localScheme = SCHEMES.find(s => s.slug === slug);
    if (!localScheme) {
      return {
        title: "Government Schemes | Growthora",
        description: "Explore government subsidies, grants, loans, and business support schemes.",
      };
    }
    return {
      title: `${localScheme.name} - Growthora Advisory`,
      description: localScheme.about,
    };
  }

  return {
    title: scheme.seoTitle || `${scheme.name} - Growthora Advisory`,
    description: scheme.seoDescription || scheme.shortDescription,
    keywords: scheme.seoKeywords,
  };
}

export default async function SchemePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  let scheme = await getSanityScheme(slug);

  if (!scheme) {
    // Fallback to local schemes
    const localScheme = SCHEMES.find(s => s.slug === slug);
    if (!localScheme) {
      redirect(`/schemes/${slug}`);
    }

    // Map local scheme string arrays to pseudo block text arrays so PortableText can render them (or we render them conditionally)
    scheme = {
      name: localScheme.name,
      category: localScheme.tag,
      shortDescription: localScheme.about,
      benefits: localScheme.benefits?.map((b: string) => ({ _type: 'block', children: [{ _type: 'span', text: b }] })) || [],
      eligibility: localScheme.eligibility?.map((e: string) => ({ _type: 'block', children: [{ _type: 'span', text: e }] })) || [],
      documentsRequired: [],
      faqs: []
    };
  }

  return (
    <>
      {scheme.headScript && (
        <div dangerouslySetInnerHTML={{ __html: scheme.headScript }} />
      )}
      {scheme.schemaMarkup && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: scheme.schemaMarkup }}
        />
      )}
      <div className="bg-[#FAFAFA] min-h-screen">
        {/* Hero Section */}
        <section className="relative !pt-36 pb-20 overflow-hidden bg-white">
          {/* Background Image with Overlay */}
          <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-[url('/images/hero-new.jpg')] bg-cover bg-center bg-no-repeat opacity-40" />
            <div className="absolute inset-0 bg-gradient-to-br from-white/95 via-white/80 to-blue-50/90" />
          </div>

          <div className="container mx-auto px-4 max-w-4xl text-center relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-blue-100 bg-blue-50 mb-6">
              <div className="w-1.5 h-1.5 rounded-full bg-blue-600" />
              <span className="text-xs font-bold tracking-widest uppercase text-blue-700">
                {scheme.category || "Service"}
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-display mb-6 leading-tight text-[#0D1836]">
              {scheme.name}
            </h1>
            <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto">
              {scheme.shortDescription}
            </p>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-start">

              {/* Left Column: Scheme Content */}
              <div className="flex-1 space-y-12 lg:space-y-16 w-full max-w-4xl">

                {/* Detailed Description */}
                {scheme.detailedDescription && scheme.detailedDescription.length > 0 && (
                  <div className="bg-white rounded-3xl p-8 md:p-12 shadow-[0_8px_30px_rgba(0,0,0,0.04)] border border-slate-100 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/5 rounded-bl-full transition-transform duration-500 group-hover:scale-110" />
                    <h2 className="text-2xl font-bold text-[#0D1836] mb-6 flex items-center gap-3 relative z-10">
                      <Settings className="w-6 h-6 text-orange-500" /> About this Service
                    </h2>
                    <div className="prose prose-slate prose-lg max-w-none text-slate-600 relative z-10">
                      <PortableText value={scheme.detailedDescription} />
                    </div>
                  </div>
                )}

                {/* Benefits */}
                {scheme.benefits && scheme.benefits.length > 0 && (
                  <div>
                    <h2 className="text-2xl font-bold text-[#0D1836] mb-6 flex items-center gap-3">
                      <ShieldCheck className="w-6 h-6 text-blue-600" /> Key Benefits
                    </h2>
                    <div className="prose prose-slate prose-lg max-w-none text-slate-600 bg-white p-8 md:p-12 rounded-3xl shadow-[0_8px_30px_rgba(0,0,0,0.04)] border border-slate-100">
                      <PortableText
                        value={scheme.benefits}
                        components={{
                          listItem: {
                            bullet: ({ children }) => <li className="flex items-start gap-4 mb-4"><CheckCircle2 className="w-6 h-6 text-blue-600 shrink-0 mt-0.5" /><span>{children}</span></li>
                          }
                        }}
                      />
                    </div>
                  </div>
                )}

                {/* Eligibility */}
                {scheme.eligibility && scheme.eligibility.length > 0 && (
                  <div className="bg-white rounded-3xl p-8 md:p-12 shadow-[0_8px_30px_rgba(0,0,0,0.04)] border border-slate-100">
                    <h2 className="text-2xl font-bold text-[#0D1836] mb-6 flex items-center gap-3">
                      <CheckCircle2 className="w-6 h-6 text-orange-500" /> Eligibility Criteria
                    </h2>
                    <div className="prose prose-slate prose-lg max-w-none text-slate-600">
                      <PortableText
                        value={scheme.eligibility}
                        components={{
                          listItem: {
                            bullet: ({ children }) => <li className="flex items-start gap-4 mb-4"><div className="w-2 h-2 rounded-full bg-orange-500 mt-2 shrink-0" /><span>{children}</span></li>
                          }
                        }}
                      />
                    </div>
                  </div>
                )}

                {/* Documents Required */}
                {scheme.documentsRequired && scheme.documentsRequired.length > 0 && (
                  <div>
                    <h2 className="text-2xl font-bold text-[#0D1836] mb-6 flex items-center gap-3">
                      <FileText className="w-6 h-6 text-blue-600" /> Documents Required
                    </h2>
                    <div className="bg-blue-50/50 rounded-3xl p-8 md:p-12 shadow-sm border border-blue-100 relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-blue-200/40 to-white/20 blur-[60px]" />
                      <div className="prose prose-slate prose-lg max-w-none text-slate-700 relative z-10">
                        <PortableText
                          value={scheme.documentsRequired}
                          components={{
                            listItem: {
                              bullet: ({ children }) => <li className="flex items-start gap-4 mb-4"><CheckCircle2 className="w-5 h-5 text-blue-600 shrink-0 mt-1" /><span>{children}</span></li>
                            }
                          }}
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* FAQs */}
                {scheme.faqs && scheme.faqs.length > 0 && (
                  <div>
                    <h2 className="text-2xl font-bold text-[#0D1836] mb-6 flex items-center gap-3">
                      <Settings className="w-6 h-6 text-orange-500" /> Frequently Asked Questions
                    </h2>
                    <div className="space-y-4">
                      {scheme.faqs.map((faq: any, index: number) => (
                        <details key={index} className="group bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                          <summary className="flex cursor-pointer items-center justify-between gap-1.5 p-6 text-slate-900 font-semibold marker:content-none hover:bg-slate-50 transition-colors">
                            {faq.question}
                            <svg className="w-5 h-5 shrink-0 transition duration-300 group-open:-rotate-180 text-[#0095F6]" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                            </svg>
                          </summary>
                          <div className="px-6 pb-6 text-slate-600 leading-relaxed prose prose-slate max-w-none">
                            <PortableText value={faq.answer} />
                          </div>
                        </details>
                      ))}
                    </div>
                  </div>
                )}

                {/* Conclusion */}
                {scheme.conclusion && scheme.conclusion.length > 0 && (
                  <div>
                    <h2 className="text-2xl font-bold text-[#0D1836] mb-6 flex items-center gap-3">
                      <Sparkles className="w-6 h-6 text-orange-500" /> Conclusion
                    </h2>
                    <div className="bg-white rounded-3xl p-8 md:p-12 shadow-[0_8px_30px_rgba(0,0,0,0.04)] border border-slate-100 relative overflow-hidden group">
                      {/* Decorative subtle gradient background */}
                      <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-bl from-orange-500/10 via-amber-500/5 to-transparent rounded-bl-full pointer-events-none transition-transform duration-500 group-hover:scale-110" />
                      <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-blue-500/5 rounded-full blur-2xl pointer-events-none" />

                      <div className="relative z-10 prose prose-slate prose-lg max-w-none text-slate-700 leading-relaxed font-normal">
                        <PortableText value={scheme.conclusion} />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Right Column: Sticky Enquiry Form */}
              <div className="w-full lg:w-[420px] shrink-0 sticky top-32">
                <div className="bg-white rounded-[2rem] p-8 shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden relative">
                  {/* Decorative background blur */}
                  <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-br from-orange-400/10 to-blue-500/10 blur-[50px] rounded-full -translate-y-1/2 translate-x-1/2" />

                  <div className="relative z-10">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-50 text-orange-600 text-xs font-bold tracking-widest uppercase mb-6 border border-orange-100">
                      <span className="w-1.5 h-1.5 rounded-full bg-orange-600" />
                      Free Consultation
                    </div>
                    <h3 className="text-2xl font-bold text-[#0D1836] mb-2 leading-tight">Expert Assistance for<br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-500">{scheme.name}</span></h3>
                    <p className="text-slate-500 text-sm mb-8 leading-relaxed">Fill out the form below and our experts will contact you shortly to guide you through the process.</p>

                    <SchemeEnquiryForm schemeName={scheme.name} />
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {scheme.bodyScript && (
          <div dangerouslySetInnerHTML={{ __html: scheme.bodyScript }} />
        )}
      </div>
    </>
  );
}
