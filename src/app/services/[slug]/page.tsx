import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import type { Metadata } from "next";
import { PortableText } from "@portabletext/react";
import { CheckCircle2, FileText, Settings, ShieldCheck, Briefcase } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { serviceSchema } from "@/lib/jsonld";
import { getSanityService, getSanityServices } from "@/lib/sanity";
import { SERVICES } from "@/lib/site";
import { SchemeEnquiryForm } from "@/components/forms/SchemeEnquiryForm";

type Params = { slug: string };

export async function generateStaticParams() {
  const services = await getSanityServices();
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  let service = await getSanityService(slug);
  if (!service) {
    const local = SERVICES.find(s => s.slug === slug);
    if (local) {
      return {
        title: `${local.title} - Growthora Advisory`,
        description: local.blurb,
        alternates: { canonical: `/services/${local.slug}` },
        keywords: local.items,
      };
    }
    return {};
  }
  return {
    title: `${service.title} - Growthora Advisory`,
    description: service.blurb,
    alternates: { canonical: `/services/${service.slug}` },
    keywords: service.items,
    openGraph: {
      title: `${service.title} - Growthora`,
      description: service.blurb,
      url: `/services/${service.slug}`,
      type: "website",
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  let service = await getSanityService(slug);
  if (!service) {
    const local = SERVICES.find(s => s.slug === slug);
    if (local) {
      service = {
        title: local.title,
        slug: local.slug,
        blurb: local.blurb,
        description: local.description,
        items: local.items,
        idealFor: local.idealFor,
        outcomes: local.outcomes,
        timeline: local.timeline,
        detailedDescription: [{ _type: 'block', children: [{ _type: 'span', text: local.description }] }],
        benefits: local.items?.map((i: string) => ({ _type: 'block', children: [{ _type: 'span', text: i }] })) || [],
      };
    } else {
      redirect('/services');
    }
  }

  // If detailedDescription doesn't exist, we fallback to old pseudo block arrays to gracefully handle missing data
  const hasRichContent = !!(service.detailedDescription || service.benefits || service.process);

  if (!hasRichContent) {
    // Generate pseudo block content for legacy data
    service.detailedDescription = [{ _type: 'block', children: [{ _type: 'span', text: service.description }] }];
    if (service.items) {
      service.benefits = service.items.map((i: string) => ({ _type: 'block', children: [{ _type: 'span', text: i }] }));
    }
  }

  return (
    <>
      <JsonLd
        id={`service-${service.slug}`}
        data={serviceSchema({
          name: service.title,
          description: service.blurb,
          path: `/services/${service.slug}`,
          offers: service.items || [],
        })}
      />

      <div className="bg-[#FAFAFA] min-h-screen">
        {/* Hero Section */}
        <section className="relative pt-32 pb-20 overflow-hidden bg-white">
          {/* Background Image with Overlay */}
          <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-[url('/images/hero-new.jpg')] bg-cover bg-center bg-no-repeat opacity-40" />
            <div className="absolute inset-0 bg-gradient-to-br from-white/95 via-white/80 to-blue-50/90" />
          </div>

          <div className="container mx-auto px-4 max-w-4xl text-center relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-blue-100 bg-blue-50 mb-6">
              <div className="w-1.5 h-1.5 rounded-full bg-blue-600" />
              <span className="text-xs font-bold tracking-widest uppercase text-blue-700">
                Service
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-display mb-6 leading-tight text-[#0D1836]">
              {service.title}
            </h1>
            <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto">
              {service.blurb}
            </p>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-start">

              {/* Left Column: Service Content */}
              <div className="flex-1 space-y-12 lg:space-y-16 w-full max-w-4xl">

                {/* Detailed Description */}
                {service.detailedDescription && service.detailedDescription.length > 0 && (
                  <div className="bg-white rounded-3xl p-8 md:p-12 shadow-[0_8px_30px_rgba(0,0,0,0.04)] border border-slate-100 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/5 rounded-bl-full transition-transform duration-500 group-hover:scale-110" />
                    <h2 className="text-2xl font-bold text-[#0D1836] mb-6 flex items-center gap-3 relative z-10">
                      <Briefcase className="w-6 h-6 text-orange-500" /> About this Service
                    </h2>
                    <div className="prose prose-slate prose-lg max-w-none text-slate-600 relative z-10">
                      <PortableText value={service.detailedDescription} />
                    </div>
                  </div>
                )}

                {/* Benefits / Why Choose Us */}
                {service.benefits && service.benefits.length > 0 && (
                  <div>
                    <h2 className="text-2xl font-bold text-[#0D1836] mb-6 flex items-center gap-3">
                      <ShieldCheck className="w-6 h-6 text-blue-600" /> Key Benefits & Features
                    </h2>
                    <div className="prose prose-slate prose-lg max-w-none text-slate-600 bg-white p-8 md:p-12 rounded-3xl shadow-[0_8px_30px_rgba(0,0,0,0.04)] border border-slate-100">
                      <PortableText
                        value={service.benefits}
                        components={{
                          listItem: {
                            bullet: ({ children }) => <li className="flex items-start gap-4 mb-4"><CheckCircle2 className="w-6 h-6 text-blue-600 shrink-0 mt-0.5" /><span>{children}</span></li>
                          }
                        }}
                      />
                    </div>
                  </div>
                )}

                {/* Process / How It Works */}
                {service.process && service.process.length > 0 && (
                  <div className="bg-white rounded-3xl p-8 md:p-12 shadow-[0_8px_30px_rgba(0,0,0,0.04)] border border-slate-100">
                    <h2 className="text-2xl font-bold text-[#0D1836] mb-6 flex items-center gap-3">
                      <Settings className="w-6 h-6 text-orange-500" /> How It Works
                    </h2>
                    <div className="prose prose-slate prose-lg max-w-none text-slate-600">
                      <PortableText
                        value={service.process}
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
                {service.documentsRequired && service.documentsRequired.length > 0 && (
                  <div>
                    <h2 className="text-2xl font-bold text-[#0D1836] mb-6 flex items-center gap-3">
                      <FileText className="w-6 h-6 text-blue-600" /> Documents Required
                    </h2>
                    <div className="bg-blue-50/50 rounded-3xl p-8 md:p-12 shadow-sm border border-blue-100 relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-blue-200/40 to-white/20 blur-[60px]" />
                      <div className="prose prose-slate prose-lg max-w-none text-slate-700 relative z-10">
                        <PortableText
                          value={service.documentsRequired}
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
                {service.faqs && service.faqs.length > 0 && (
                  <div>
                    <h2 className="text-2xl font-bold text-[#0D1836] mb-6 flex items-center gap-3">
                      <Settings className="w-6 h-6 text-orange-500" /> Frequently Asked Questions
                    </h2>
                    <div className="space-y-4">
                      {service.faqs.map((faq: any, index: number) => (
                        <details key={index} className="group bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                          <summary className="flex cursor-pointer items-center justify-between gap-1.5 p-6 text-slate-900 font-semibold marker:content-none hover:bg-slate-50 transition-colors">
                            {faq.question}
                            <svg className="w-5 h-5 shrink-0 transition duration-300 group-open:-rotate-180 text-blue-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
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
              </div>

              {/* Right Column: Sticky Enquiry Form */}
              <div className="w-full lg:w-[420px] shrink-0 sticky top-32">
                <div className="bg-white rounded-[2rem] p-8 shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden relative">
                  <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-br from-orange-400/10 to-blue-500/10 blur-[50px] rounded-full -translate-y-1/2 translate-x-1/2" />

                  <div className="relative z-10">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-50 text-orange-600 text-xs font-bold tracking-widest uppercase mb-6 border border-orange-100">
                      <span className="w-1.5 h-1.5 rounded-full bg-orange-600" />
                      Free Consultation
                    </div>
                    <h3 className="text-2xl font-bold text-[#0D1836] mb-2 leading-tight">Expert Assistance for<br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-500">{service.title}</span></h3>
                    <p className="text-slate-500 text-sm mb-8 leading-relaxed">Fill out the form below and our experts will contact you shortly to guide you through the process.</p>

                    <SchemeEnquiryForm schemeName={service.title} />
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>
      </div>
    </>
  );
}
