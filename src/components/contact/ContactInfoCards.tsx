"use client";

import {
  CheckCircle2,
  Building2,
  MapPin,
  Clock,
  Award,
} from "lucide-react";

const WHY_CONTACT_POINTS = [
  {
    title: "1-on-1 Initial Consultation",
    desc: "Free 30-minute strategic evaluation of your funding & growth eligibility.",
  },
  {
    title: "Expert Guidance on 500+ Schemes",
    desc: "End-to-end support for central, state MSME subsidies & CGTMSE collateral-free loans.",
  },
  {
    title: "24-Hour Response Time",
    desc: "Dedicated senior consultants assigned to your file with priority turnaround.",
  },
  {
    title: "100% Transparent Process",
    desc: "Clean documentation, no hidden fees, and clear statutory compliance roadmaps.",
  },
  {
    title: "Pan-India Service Network",
    desc: "Physical advisory hubs and digital processing across all 28+ Indian states.",
  },
];

interface OfficeItem {
  city: string;
  address: string;
  mapUrl: string;
  isHQ?: boolean;
}

const OFFICE_LOCATIONS: OfficeItem[] = [
  {
    city: "Ahmedabad (Headquarters)",
    address:
      "A-204, Empire Business Hub, Nr Shukan Mall, Science City Road, Sola, Ahmedabad",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Empire+Business+Hub+Science+City+Road+Sola+Ahmedabad",
    isHQ: true,
  },
  {
    city: "Jaipur",
    address:
      "Plot No. 350 Ramkripa Tower, 3rd Floor, Himmat Nagar, Bajaj Nagar, Tonk Road, Jaipur, Rajasthan",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Plot+No+350+Ramkripa+Tower+Himmat+Nagar+Bajaj+Nagar+Tonk+Road+Jaipur",
  },
  {
    city: "Lucknow",
    address:
      "Unit No. 806A, 8th Floor, Levana Cyber Heights, Vibhuti Khand, Gomti Nagar, Lucknow, Uttar Pradesh - 226010",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Levana+Cyber+Heights+Vibhuti+Khand+Gomti+Nagar+Lucknow+226010",
  },
  {
    city: "Bengaluru",
    address:
      "MFAR Silver Line Tech Park - Hub.iTrosys 3rd floor Plot No. 180, EPIP Zone, 2nd Phase, Whitefield Industrial Area (Brookefield/Chinnapanahalli), Bengaluru, Karnataka 560066",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=MFAR+Silver+Line+Tech+Park+Whitefield+Bengaluru",
  },
  {
    city: "Pune",
    address:
      "Office No. 902, Maruti Millennium Tower, Pune-Mumbai Highway, Baner, Pune, Maharashtra",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Maruti+Millennium+Tower+Baner+Pune+Maharashtra",
  },
  {
    city: "Chennai",
    address:
      "Workzen Business Centre, 73C, Secretariat Colony, Venkatapuram, Ambattur, Chennai, Tamil Nadu - 600053",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Workzen+Business+Centre+73C+Secretariat+Colony+Venkatapuram+Ambattur+Chennai+Tamil+Nadu+600053",
  },
];

export function ContactInfoCards() {
  return (
    <div className="space-y-6">
      {/* 1. Why Contact Us? - Growthora Deep Navy & Orange Glow Card */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0D1836] via-[#162447] to-[#0b132b] p-7 sm:p-8 text-white shadow-xl border border-orange-500/20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-20 w-60 h-60 rounded-full bg-orange-500/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-grid-pattern-dark opacity-15"
        />

        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-orange-500/20 text-orange-400">
              <Award className="h-4 w-4" />
            </span>
            <span className="text-xs font-bold uppercase tracking-widest text-orange-400">
              Growthora Advantage
            </span>
          </div>

          <h3 className="font-display text-2xl font-bold text-white tracking-tight">
            Why Contact Us?
          </h3>
          <p className="mt-1 text-xs sm:text-sm text-slate-300">
            Trusted by 2,170+ Indian MSMEs & startups for funding and statutory growth.
          </p>

          <ul className="mt-6 space-y-4">
            {WHY_CONTACT_POINTS.map((item, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-orange-500/20 text-orange-400 border border-orange-500/40">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">
                    {item.title}
                  </div>
                  <div className="text-xs text-slate-300 leading-relaxed mt-0.5">
                    {item.desc}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* 2. Office Locations Card */}
      <div className="rounded-3xl bg-white p-7 sm:p-8 shadow-xl border border-orange-100/60">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-5">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-50 text-orange-600 border border-orange-100">
              <Building2 className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display text-lg font-bold text-[#0D1836]">
                Office Locations
              </h3>
              <p className="text-xs text-slate-500">Physical advisory hubs across India</p>
            </div>
          </div>
          <span className="text-xs font-semibold text-orange-600 bg-orange-50 px-2.5 py-1 rounded-full border border-orange-200/60">
            6 Locations
          </span>
        </div>

        <div className="space-y-3.5">
          {OFFICE_LOCATIONS.map((loc, i) => (
            <a
              key={i}
              href={loc.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-start gap-3 rounded-2xl bg-[#fffaf5]/80 p-3.5 border border-orange-100/50 hover:border-orange-300 hover:bg-orange-50/60 hover:shadow-sm transition-all cursor-pointer block"
              title={`View ${loc.city} on Google Maps`}
            >
              <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-orange-100 text-orange-600 group-hover:scale-105 group-hover:bg-orange-500 group-hover:text-white transition-all">
                <MapPin className="h-4 w-4" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-[#0D1836] group-hover:text-orange-600 transition-colors">
                      {loc.city}
                    </span>
                    {loc.isHQ && (
                      <span className="text-[10px] font-bold uppercase tracking-wider text-orange-700 bg-orange-100 px-2 py-0.5 rounded-full">
                        HQ
                      </span>
                    )}
                  </div>
                  <span className="text-[11px] font-bold text-orange-500 opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-0.5">
                    View Map ↗
                  </span>
                </div>
                <p className="mt-1 text-xs text-slate-600 leading-relaxed group-hover:text-slate-800 transition-colors">
                  {loc.address}
                </p>
              </div>
            </a>
          ))}
        </div>

        <div className="mt-4 pt-3 border-t border-slate-100 text-center">
          <p className="text-xs font-medium text-slate-500">
            Serving businesses across all <strong className="text-[#0D1836]">28+ states</strong> in India
          </p>
        </div>
      </div>

      {/* 3. Business Hours Card */}
      <div className="rounded-3xl bg-white p-6 sm:p-7 shadow-xl border border-orange-100/60">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-orange-50 text-orange-600 border border-orange-100">
            <Clock className="h-5 w-5" />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-display text-base font-bold text-[#0D1836]">
              Business Hours
            </h3>
            <div className="mt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 text-xs border-t border-slate-100 pt-2">
              <span className="text-slate-600 font-medium">Monday – Saturday:</span>
              <span className="font-bold text-[#0D1836]">9:00 AM – 6:00 PM IST</span>
            </div>
            <div className="mt-1 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 text-xs">
              <span className="text-slate-500">Sunday:</span>
              <span className="font-semibold text-orange-600">Closed (WhatsApp Support Active)</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
