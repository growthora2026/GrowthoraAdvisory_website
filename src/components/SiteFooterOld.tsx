"use client";

import Image from "next/image";
import Link from "next/link";
import { Phone, Mail, MapPin, ArrowRight } from "lucide-react";
import { SERVICES, SITE } from "@/lib/site";

const COMPANY_LINKS = [
  { label: "About", href: "/about" },
  { label: "Success Stories", href: "/success-stories" },
  { label: "Growthora Insights", href: "/growthora-insights" },
  { label: "Blogs", href: "/blog" },
  { label: "Business Suchna", href: "/business-suchna" },
  { label: "Govt Schemes", href: "/govtschemes" },
  { label: "Schemes", href: "/schemes" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
  { label: "Company Profile (PDF)", href: "/company-profile.pdf" },
];

const INDUSTRIES_LIST = [
  "Manufacturing",
  "Service",
  "Trading",
  "Construction",
  "Agriculture",
];

export function SiteFooterOld() {
  return (
    <footer className="relative overflow-hidden bg-[#070d1e] text-white border-t border-slate-800">
      {/* Desktop Background Image (Black & White Grayscale Burnout) */}
      <div className="absolute inset-0 pointer-events-none z-0 hidden md:block overflow-hidden">
        <Image
          src="/desktop-version.png"
          alt="Growthora Footer Background"
          fill
          priority={false}
          className="object-[90% 80%] object-center grayscale contrast-125 brightness-75 opacity-15"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#070d1e] via-[#070d1e]/85 to-[#070d1e]/50" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,#070d1e_80%)]" />
      </div>

      {/* Mobile Background Image (Black & White Grayscale Burnout) */}
      <div className="absolute inset-0 pointer-events-none z-0 block md:hidden overflow-hidden">
        <Image
          src="/mobile-version.png"
          alt="Growthora Mobile Footer Background"
          fill
          priority={false}
          className="object-cover object-top grayscale contrast-125 brightness-75 opacity-75"
        />
      </div>

      <div className="relative mx-auto max-w-[1340px] px-6 pt-10 pb-8 sm:pt-12 lg:pt-14 lg:pb-10 z-10">
        {/* Top Brand Statement Row */}
        <div className="grid gap-6 pb-8 lg:grid-cols-[1.3fr_1fr] lg:items-end lg:pb-10 border-b border-white/10">
          <div>
            <Link href="/" className="inline-flex items-center gap-3.5 group">
              <span className="flex h-12 w-12 sm:h-14 sm:w-14 shrink-0 items-center justify-center rounded-xl bg-white/95  border border-white/20 group-hover:scale-105 transition-transform">
                <Image
                  src="/logo.png"
                  alt={`${SITE.name} Logo`}
                  width={100}
                  height={100}
                  className="h-full w-full object-cover"
                />
              </span>
              <span className="flex flex-col leading-tight">
                <span className="text-lg sm:text-xl font-bold font-display text-white">
                  {SITE.name}
                </span>
                <span className="text-[11px] font-semibold text-orange-400 tracking-wide">
                  Advisory Private Limited
                </span>
                <span className="text-xs sm:text-[0.85rem] font-bold text-slate-200 mt-0.5 tracking-normal leading-snug">
                  हम बढ़ाएँ आपका बिज़नेस
                </span>
              </span>
            </Link>

            <p className="mt-3.5 max-w-[36ch] font-display text-xl sm:text-2xl lg:text-[1.7rem] font-semibold leading-[1.25] text-white text-balance">
              The One Stop{" "}
              <span className="text-[#f97316]">Growth Partner</span>{" "}
              For Every Stage Of Business.
            </p>
          </div>

          {/* Right Action & Handwritten Stamp */}
          <div className="flex flex-col items-start lg:items-end justify-between gap-4">
            <div className="italic font-serif text-xs sm:text-sm text-amber-200/90 tracking-wide text-left lg:text-right max-w-xs">
              &ldquo;From Enterprises to a Stronger Tomorrow&rdquo;
            </div>

            <div className="flex flex-col items-start lg:items-end gap-1.5">
              <Link
                href="/book-a-consultation"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-orange-500 via-orange-600 to-amber-600 px-6 py-2.5 text-xs sm:text-sm font-bold text-white shadow-md shadow-orange-500/25 hover:shadow-orange-500/40 hover:-translate-y-0.5 transition-all duration-300"
              >
                <span>Book a consultation</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <span className="text-[9.5px] font-extrabold uppercase tracking-[0.2em] text-slate-400 pr-1">
                LET&apos;S BUILD WHAT&apos;S NEXT
              </span>
            </div>
          </div>
        </div>

        {/* Directory Columns */}
        <div className="mt-8 sm:mt-9 grid grid-cols-2 gap-x-6 gap-y-7 sm:grid-cols-3 lg:grid-cols-5 lg:gap-x-8">
          {/* 1. Services */}
          <div>
            <div className="mb-2.5 sm:mb-3">
              <h3 className="font-display text-xs sm:text-sm font-bold uppercase tracking-wider text-orange-400">
                Services
              </h3>
              <div className="w-5 h-0.5 bg-orange-500/80 rounded-full mt-1" />
            </div>
            <ul className="space-y-1.5 sm:space-y-2 text-xs sm:text-[13px] text-slate-300">
              {SERVICES.slice(0, 6).map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services/${s.slug}`}
                    className="inline-block hover:text-orange-400 hover:translate-x-1 transition-all duration-200"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/services"
              className="mt-2.5 inline-flex items-center gap-1 text-[11px] sm:text-xs font-bold text-orange-400 hover:text-orange-300 hover:translate-x-1 transition-all duration-200"
            >
              <span>View all services</span>
              <span>→</span>
            </Link>
          </div>

          {/* 2. Industries */}
          <div>
            <div className="mb-2.5 sm:mb-3">
              <h3 className="font-display text-xs sm:text-sm font-bold uppercase tracking-wider text-orange-400">
                Industries
              </h3>
              <div className="w-5 h-0.5 bg-orange-500/80 rounded-full mt-1" />
            </div>
            <ul className="space-y-1.5 sm:space-y-2 text-xs sm:text-[13px] text-slate-300">
              {INDUSTRIES_LIST.map((i) => (
                <li key={i}>
                  <Link
                    href={`/industries/${i.toLowerCase().replace(/[\s&]+/g, "-")}`}
                    className="inline-block hover:text-orange-400 hover:translate-x-1 transition-all duration-200"
                  >
                    {i}
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/industries"
              className="mt-2.5 inline-flex items-center gap-1 text-[11px] sm:text-xs font-bold text-orange-400 hover:text-orange-300 hover:translate-x-1 transition-all duration-200"
            >
              <span>View all industries</span>
              <span>→</span>
            </Link>
          </div>

          {/* 3. Company */}
          <div>
            <div className="mb-2.5 sm:mb-3">
              <h3 className="font-display text-xs sm:text-sm font-bold uppercase tracking-wider text-orange-400">
                Company
              </h3>
              <div className="w-5 h-0.5 bg-orange-500/80 rounded-full mt-1" />
            </div>
            <ul className="space-y-1.5 sm:space-y-2 text-xs sm:text-[13px] text-slate-300">
              {COMPANY_LINKS.map((c) => (
                <li key={c.href}>
                  {c.href.endsWith(".pdf") ? (
                    <a
                      href={c.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block hover:text-orange-400 hover:translate-x-1 transition-all duration-200"
                    >
                      {c.label}
                    </a>
                  ) : (
                    <Link
                      href={c.href}
                      className="inline-block hover:text-orange-400 hover:translate-x-1 transition-all duration-200"
                    >
                      {c.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* 4. Talk to us */}
          <div>
            <div className="mb-2.5 sm:mb-3">
              <h3 className="font-display text-xs sm:text-sm font-bold uppercase tracking-wider text-orange-400">
                Talk to us
              </h3>
              <div className="w-5 h-0.5 bg-orange-500/80 rounded-full mt-1" />
            </div>
            <ul className="space-y-2 text-xs sm:text-[13px] text-slate-300">
              <li>
                <a
                  href={`tel:${SITE.phone.replace(/\s/g, "")}`}
                  className="flex items-center gap-2 p-1.5 -mx-1.5 rounded-lg bg-white/[0.02] hover:bg-white/[0.06]  transition-all duration-200 group"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-orange-500/20 text-orange-400 border border-orange-500/30 group-hover:bg-orange-500 group-hover:text-white transition-colors">
                    <Phone className="h-3 w-3" />
                  </span>
                  <div>
                    <span className="font-semibold block leading-tight text-white group-hover:text-orange-400 transition-colors">{SITE.phone}</span>
                    <span className="text-[9.5px] text-slate-400 font-normal">Direct Helpline</span>
                  </div>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${SITE.tollFree.replace(/\s/g, "")}`}
                  className="flex items-center gap-2 p-1.5 -mx-1.5 rounded-lg bg-white/[0.02] hover:bg-white/[0.06]  transition-all duration-200 group"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-orange-500/20 text-orange-400 border border-orange-500/30 group-hover:bg-orange-500 group-hover:text-white transition-colors">
                    <Phone className="h-3 w-3" />
                  </span>
                  <div>
                    <span className="font-semibold block leading-tight text-white group-hover:text-orange-400 transition-colors">{SITE.tollFree}</span>
                    <span className="text-[9.5px] text-slate-400 font-normal">Toll-Free Number</span>
                  </div>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  className="flex items-center gap-2 p-1.5 -mx-1.5 rounded-lg bg-white/[0.02] hover:bg-white/[0.06] transition-all duration-200 group"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-orange-500/20 text-orange-400 border border-orange-500/30 group-hover:bg-orange-500 group-hover:text-white transition-colors">
                    <Mail className="h-3 w-3" />
                  </span>
                  <span className="truncate max-w-[125px] font-semibold text-white group-hover:text-orange-400 transition-colors">{SITE.email}</span>
                </a>
              </li>
            </ul>
          </div>

          {/* 5. Our Offices */}
          <div>
            <div className="mb-2.5 sm:mb-3">
              <h3 className="font-display text-xs sm:text-sm font-bold uppercase tracking-wider text-orange-400">
                Our Offices
              </h3>
              <div className="w-5 h-0.5 bg-orange-500/80 rounded-full mt-1" />
            </div>
            <ul className="space-y-2 text-xs text-slate-300">
              {SITE.offices.map((o) => (
                <li key={o.city} className="leading-snug">
                  <a
                    href={o.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block hover:text-white transition-colors"
                    title={`View ${o.city} office on Google Maps`}
                  >
                    <div className="flex items-start gap-1.5 font-bold text-orange-400 group-hover:text-orange-300 transition-colors">
                      <MapPin className="h-3 w-3 shrink-0 mt-0.5 text-orange-400 group-hover:scale-110 transition-transform" />
                      <span className="group-hover:underline underline-offset-2">{o.city}</span>
                      <span className="text-[9px] opacity-0 group-hover:opacity-100 transition-opacity ml-0.5">↗</span>
                    </div>
                    {o.line && (
                      <p className="mt-0.5 pl-4 text-[10.5px] text-slate-400 leading-snug group-hover:text-slate-300 transition-colors">
                        {o.line}
                      </p>
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Social Bar */}
        <div className="mt-8 pt-5 sm:mt-10 sm:pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="text-[11px] font-bold uppercase tracking-widest text-slate-400">
              FOLLOW US
            </span>
            <div className="flex items-center gap-2">
              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com/company/growthora-advisory-private-limited/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-800 text-slate-300 hover:bg-orange-500 hover:text-white border border-slate-700 transition-all duration-200"
                aria-label="LinkedIn"
              >
                <span className="font-bold text-[11px]">in</span>
              </a>

              {/* Instagram */}
              <a
                href="https://www.instagram.com/growthora_advisory"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-800 text-slate-300 hover:bg-orange-500 hover:text-white border border-slate-700 transition-all duration-200"
                aria-label="Instagram"
              >
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>

              {/* YouTube */}
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-800 text-slate-300 hover:bg-orange-500 hover:text-white border border-slate-700 transition-all duration-200"
                aria-label="YouTube"
              >
                <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>
            </div>
          </div>

          <div className="text-[11px] text-slate-400 flex flex-wrap items-center gap-1.5">
            <span className="font-semibold text-orange-400">Disclaimer</span>
            <span>|</span>
            <span>Growthora offers guidance, advisory, and consultation services only.</span>
          </div>
        </div>

        {/* Bottom Legal Copyright */}
        <div className="mt-4 pt-4 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-slate-400">
          <p>© {new Date().getFullYear()} Growthora. All rights reserved.</p>
          <div className="flex items-center gap-3">
            <Link href="/legal/privacy-policy" className="hover:text-orange-400 transition-colors">
              Privacy
            </Link>
            <span>|</span>
            <Link href="/legal/terms" className="hover:text-orange-400 transition-colors">
              Terms
            </Link>
            <span>|</span>
            <Link href="/legal/refund-policy" className="hover:text-orange-400 transition-colors">
              Refund Policy
            </Link>
          </div>
          <p className="text-[10.5px] text-slate-500">
            Designed &amp; developed by Oryxus
          </p>
        </div>
      </div>
    </footer>
  );
}

export const FooterOld = SiteFooterOld;
export default SiteFooterOld;
