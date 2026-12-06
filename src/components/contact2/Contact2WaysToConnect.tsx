"use client";

import Image from "next/image";
import { Phone, Mail, MapPin, ArrowUpRight } from "lucide-react";
import { SITE } from "@/lib/site";

export function Contact2WaysToConnect() {
  return (
    <section
      className="relative overflow-hidden py-16 lg:py-24 border-y border-[#ebdcd0] bg-cover bg-center bg-no-repeat bg-[#FAF5EE]"
      style={{ backgroundImage: "url('/images/multiple-ways-bg.png')" }}
    >
      {/* Explicit Foreground Background Layer for maximum compatibility */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <Image
          src="/images/multiple-ways-bg.png"
          alt="Multiple Ways to Connect Background"
          fill
          priority
          className="object-cover object-center"
        />
      </div>

      <div className="relative mx-auto max-w-[1280px] px-6 z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#1F1A3A] tracking-tight">
            Multiple Ways to{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 via-amber-600 to-orange-500">
              Connect
            </span>
          </h2>
          <p className="mt-2 text-slate-600 text-xs sm:text-sm">
            Choose your preferred method to get in touch with our senior advisory team.
          </p>
        </div>

        {/* 3 Elevated White Cards */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7">
          {/* 1. Phone Card */}
          <div className="group rounded-3xl bg-white/95 backdrop-blur-sm p-7 shadow-md border border-[#ebdcd0] hover:border-orange-300 hover:shadow-lg transition-all duration-300">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#1D1435] text-white shadow-md mb-5 group-hover:scale-105 transition-transform">
              <Phone className="h-5 w-5 text-orange-400 fill-orange-400" />
            </div>
            <h3 className="font-display text-lg font-bold text-[#1F1A3A]">
              Phone
            </h3>
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mt-0.5">
              SUPPORT LINES
            </p>
            <div className="mt-3 space-y-1">
              <div>
                <a
                  href={`tel:${SITE.phone.replace(/\s/g, "")}`}
                  className="text-base font-bold text-[#1F1A3A] hover:text-orange-600 transition-colors inline-flex items-center gap-1"
                >
                  {SITE.phone}
                  <ArrowUpRight className="w-3.5 h-3.5 text-orange-500" />
                </a>
              </div>
              <div className="text-xs text-slate-500">
                Toll-free Number:{" "}
                <a
                  href={`tel:${SITE.tollFree.replace(/\s/g, "")}`}
                  className="font-semibold text-slate-800 hover:text-orange-600 transition-colors"
                >
                  {SITE.tollFree}
                </a>
              </div>
              <div className="text-xs text-slate-500 pt-2 border-t border-slate-100">
                Mon – Sat | 9:00 AM – 6:00 PM IST
              </div>
            </div>
          </div>

          {/* 2. Email Card */}
          <div className="group rounded-3xl bg-white/95 backdrop-blur-sm p-7 shadow-md border border-[#ebdcd0] hover:border-orange-300 hover:shadow-lg transition-all duration-300">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EA580C] text-white shadow-md shadow-orange-500/25 mb-5 group-hover:scale-105 transition-transform">
              <Mail className="h-5 w-5" />
            </div>
            <h3 className="font-display text-lg font-bold text-[#1F1A3A]">
              Email
            </h3>
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mt-0.5">
              DIRECT INQUIRIES
            </p>
            <div className="mt-3 space-y-1">
              <div>
                <a
                  href={`mailto:${SITE.email}`}
                  className="text-base font-bold text-[#1F1A3A] hover:text-orange-600 transition-colors inline-flex items-center gap-1"
                >
                  {SITE.email}
                  <ArrowUpRight className="w-3.5 h-3.5 text-orange-500" />
                </a>
              </div>
              <div className="text-xs text-orange-600 font-semibold pt-4 border-t border-slate-100">
                We reply within 24 hours
              </div>
            </div>
          </div>

          {/* 3. Location Card */}
          <div className="group rounded-3xl bg-white/95 backdrop-blur-sm p-7 shadow-md border border-[#ebdcd0] hover:border-orange-300 hover:shadow-lg transition-all duration-300">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EA580C] text-white shadow-md shadow-orange-500/25 mb-5 group-hover:scale-105 transition-transform">
              <MapPin className="h-5 w-5" />
            </div>
            <h3 className="font-display text-lg font-bold text-[#1F1A3A]">
              Location
            </h3>
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mt-0.5">
              CORPORATE PRESENCE
            </p>
            <div className="mt-3 space-y-2">
              <div className="flex flex-wrap gap-1.5">
                {SITE.offices.map((o) => (
                  <a
                    key={o.city}
                    href={o.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-orange-50/80 text-[#1F1A3A] border border-orange-100 hover:bg-orange-500 hover:text-white transition-all group/btn"
                    title={`View ${o.city} office on Google Maps`}
                  >
                    <span>{o.city}</span>
                    <ArrowUpRight className="w-3 h-3 text-orange-500 group-hover/btn:text-white" />
                  </a>
                ))}
              </div>
              <div className="text-xs text-slate-500 leading-relaxed pt-2 border-t border-slate-100">
                <a
                  href="#map-section"
                  className="font-bold text-orange-600 hover:text-orange-700 transition-colors inline-flex items-center gap-1"
                >
                  View Interactive Map ↓
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
