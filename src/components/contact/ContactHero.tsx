"use client";

import Image from "next/image";
import { Phone, Mail, Clock } from "lucide-react";
import { SITE } from "@/lib/site";

export function ContactHero() {
  return (
    <section className="relative overflow-hidden bg-[#FAF4ED] pt-28 sm:pt-32 lg:pt-36 pb-12 lg:pb-16 border-b border-[#ebdcd0]">
      {/* Soft warm background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-1/4 w-[500px] h-[500px] bg-orange-200/25 blur-[120px] rounded-full"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 -left-20 w-[400px] h-[400px] bg-amber-100/30 blur-[100px] rounded-full"
      />

      <div className="relative mx-auto max-w-[1380px] px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
          {/* Left Column: Headings & Floating Quick Contact Cards */}
          <div className="lg:col-span-7 z-10">
            <h1 className="font-display text-[clamp(2.1rem,3.8vw,3.4rem)] font-extrabold text-[#1F1A3A] leading-[1.12] tracking-tight">
              Contact Growthora:
              <span className="block mt-1">
                Expert MSME Loan and
              </span>
              <span className="block text-[#EA580C]">
                Business Consulting
              </span>
              <span className="block">
                <span className="text-[#EA580C]">Services</span> in India
              </span>
            </h1>

            <p className="mt-5 text-sm sm:text-base text-slate-600 font-normal leading-relaxed max-w-xl">
              Have questions about MSME funding, government subsidies, registration, or quality certifications? We&apos;re here to provide expert guidance.
            </p>

            {/* Business Hours Pill */}
            <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-white/95 border border-[#e8dcd2] px-3.5 py-1.5 text-xs font-semibold text-slate-700 shadow-sm">
              <Clock className="w-3.5 h-3.5 text-[#EA580C]" />
              <span>Mon - Sat | 9:00 AM - 6:00 PM IST</span>
            </div>

            {/* 2 Quick Action Cards Side by Side */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-xl">
              {/* Call Us Card */}
              <a
                href={`tel:${SITE.phone.replace(/\s/g, "")}`}
                className="group flex items-center gap-4 rounded-2xl bg-white p-4.5 border border-[#e8dcd2] shadow-sm hover:shadow-md hover:border-orange-300 transition-all duration-300"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#EA580C] text-white shadow-md shadow-orange-500/25 group-hover:scale-105 transition-transform">
                  <Phone className="h-5 w-5 fill-white" />
                </div>
                <div className="min-w-0">
                  <div className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest">
                    CALL US
                  </div>
                  <div className="text-sm sm:text-[15px] font-bold text-[#1F1A3A] group-hover:text-[#EA580C] transition-colors">
                    {SITE.phone}
                  </div>
                  <div className="text-[11px] text-slate-500">
                    Talk to our expert team
                  </div>
                </div>
              </a>

              {/* Email Card */}
              <a
                href={`mailto:${SITE.email}`}
                className="group flex items-center gap-4 rounded-2xl bg-white p-4.5 border border-[#e8dcd2] shadow-sm hover:shadow-md hover:border-orange-300 transition-all duration-300"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#EA580C] text-white shadow-md shadow-orange-500/25 group-hover:scale-105 transition-transform">
                  <Mail className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <div className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest">
                    EMAIL
                  </div>
                  <div className="text-sm sm:text-[15px] font-bold text-[#1F1A3A] group-hover:text-[#EA580C] transition-colors truncate">
                    {SITE.email}
                  </div>
                  <div className="text-[11px] text-slate-500">
                    We reply within 24 hours
                  </div>
                </div>
              </a>
            </div>
          </div>

          {/* Right Column: Hero Graphic Seamlessly Blended */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[480px] lg:max-w-[540px]">
              <Image
                src="/images/contact-hero-msme.jpg"
                alt="Empowering MSMEs - Building a Stronger India - Growthora Consulting"
                width={540}
                height={510}
                priority
                className="w-full h-auto object-contain rounded-2xl"
                sizes="(max-width: 768px) 100vw, 540px"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
