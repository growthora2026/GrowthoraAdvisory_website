"use client";

import {
  Building2,
  MapPin,
  Award,
  FileCheck2,
  HelpCircle,
  Clock,
  ShieldCheck,
  Globe2,
} from "lucide-react";

const WHY_POINTS = [
  {
    icon: FileCheck2,
    title: "End-to-End Consultation",
    desc: "From scheme strategy to sanction — your funding & growth expedite.",
  },
  {
    icon: HelpCircle,
    title: "Expert Guidance on 500+ Schemes",
    desc: "We help you identify the right central, state and private collateral-free for your business.",
  },
  {
    icon: Clock,
    title: "24-Hour Response Time",
    desc: "Dedicated senior consultants to assist you with clarity.",
  },
  {
    icon: ShieldCheck,
    title: "100% Transparent Process",
    desc: "Clean documentation, no hidden fees, and clean industry compliance.",
  },
  {
    icon: Globe2,
    title: "Pan-India Service Network",
    desc: "Physical advisory hubs and digital consulting across all 28+ Indian states.",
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
      "A-204, Empire Business Hub, Nr. Shukan Mall, Science City Road, Sola, Ahmedabad",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Empire+Business+Hub+Science+City+Road+Sola+Ahmedabad",
    isHQ: true,
  },
  {
    city: "Jaipur",
    address:
      "Plot No. 350, Ramkripa Tower, 3rd Floor, Tonk Road, Near Nagar, Raja Park, Jaipur, Rajasthan",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Plot+No+350+Ramkripa+Tower+Himmat+Nagar+Bajaj+Nagar+Tonk+Road+Jaipur",
  },
  {
    city: "Bengaluru",
    address:
      "MFAR Silver Line Tech Park, 3rd Floor, 180, EPIP Zone, 2nd Phase, Whitefield, Bengaluru, Karnataka 560066",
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

export function Contact2InfoCards() {
  return (
    <div className="space-y-6">
      {/* 1. Why Contact Us? - Deep Purple/Navy Card */}
      <div className="relative overflow-hidden rounded-3xl bg-[#1D1435] p-7 sm:p-8 text-white shadow-xl border border-purple-900/40">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-20 w-60 h-60 rounded-full bg-orange-500/10 blur-3xl"
        />

        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-md bg-orange-500/20 text-orange-400">
              <Award className="h-3.5 w-3.5" />
            </span>
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-orange-400">
              GROWTHORA ADVANTAGE
            </span>
          </div>

          <h3 className="font-display text-2xl font-bold text-white tracking-tight">
            Why Contact Us?
          </h3>
          <p className="mt-1 text-xs text-slate-300">
            Trusted by 2,170+ Indian MSMEs & startups for funding and statutory growth.
          </p>

          <ul className="mt-6 space-y-5">
            {WHY_POINTS.map((item, idx) => {
              const IconComp = item.icon;
              return (
                <li key={idx} className="flex items-start gap-3.5">
                  <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-orange-500/15 text-orange-400 border border-orange-500/30">
                    <IconComp className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-xs sm:text-sm font-bold text-white">
                      {item.title}
                    </div>
                    <div className="text-[11px] text-slate-300 leading-relaxed mt-0.5">
                      {item.desc}
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      {/* 2. Office Locations Card */}
      <div className="rounded-3xl bg-white p-7 sm:p-8 shadow-lg border border-[#ebdcd0]">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-5">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-50 text-orange-600 border border-orange-100">
              <Building2 className="h-4.5 w-4.5" />
            </div>
            <div>
              <h3 className="font-display text-base font-bold text-[#1F1A3A]">
                Office Locations
              </h3>
              <p className="text-[11px] text-slate-500">Physical advisory hubs across India</p>
            </div>
          </div>
          <span className="text-[11px] font-bold text-orange-600 bg-orange-50 px-2.5 py-0.5 rounded-full border border-orange-200/60">
            5 Locations
          </span>
        </div>

        <div className="space-y-3.5">
          {OFFICE_LOCATIONS.map((loc, i) => (
            <a
              key={i}
              href={loc.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-3 rounded-2xl bg-[#FAF6F0]/80 p-3.5 border border-[#ebdcd0]/60 hover:border-orange-400 hover:bg-orange-50/50 hover:shadow-sm transition-all group cursor-pointer block"
              title={`View ${loc.city} on Google Maps`}
            >
              <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-orange-100 text-orange-600 group-hover:scale-110 group-hover:bg-orange-500 group-hover:text-white transition-all">
                <MapPin className="h-4 w-4" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-[#1F1A3A] group-hover:text-orange-600 transition-colors">
                      {loc.city}
                    </span>
                    {loc.isHQ && (
                      <span className="text-[9px] font-bold uppercase tracking-wider text-orange-700 bg-orange-100 px-2 py-0.5 rounded-full">
                        HQ
                      </span>
                    )}
                  </div>
                  <span className="text-[11px] font-bold text-orange-500 opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-0.5">
                    View Map ↗
                  </span>
                </div>
                <p className="mt-1 text-[11px] text-slate-600 leading-relaxed group-hover:text-slate-800 transition-colors">
                  {loc.address}
                </p>
              </div>
            </a>
          ))}
        </div>

        <div className="mt-4 pt-3 border-t border-slate-100 text-center">
          <p className="text-[11px] font-medium text-slate-500">
            Serving businesses across all <strong className="text-[#1F1A3A]">28+ states</strong> in India
          </p>
        </div>
      </div>
    </div>
  );
}
