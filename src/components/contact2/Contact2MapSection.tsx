"use client";

import { useState } from "react";
import {
  MapPin,
  Navigation,
  Phone,
  Clock,
  Star,
  Building,
} from "lucide-react";
import { SITE } from "@/lib/site";

interface OfficeLocation {
  id: string;
  name: string;
  tabLabel: string;
  fullAddress: string;
  phone: string;
  hours: string;
  mapEmbedUrl: string;
  directionsUrl: string;
  rating?: string;
  reviewCount?: number;
}

const OFFICES: OfficeLocation[] = [
  {
    id: "ahmedabad",
    name: "Growthora Advisory – Ahmedabad (HQ)",
    tabLabel: "Ahmedabad Office",
    fullAddress:
      "A-204, Empire Business Hub, Nr. Shukan Mall, Science City Road, Sola, Ahmedabad",
    phone: SITE.phone,
    hours: "Mon – Sat | 9:00 AM – 6:00 PM IST",
    mapEmbedUrl:
      "https://maps.google.com/maps?q=Empire+Business+Hub+Science+City+Road+Sola+Ahmedabad&t=&z=15&ie=UTF8&iwloc=&output=embed",
    directionsUrl:
      "https://www.google.com/maps/search/?api=1&query=Empire+Business+Hub+Science+City+Road+Sola+Ahmedabad",
    rating: "4.9",
    reviewCount: 180,
  },
  {
    id: "jaipur",
    name: "Growthora Advisory – Jaipur Branch",
    tabLabel: "Jaipur Office",
    fullAddress:
      "Plot No. 350, Ramkripa Tower, 3rd Floor, Tonk Road, Near Nagar, Raja Park, Jaipur, Rajasthan",
    phone: SITE.phone,
    hours: "Mon – Sat | 9:00 AM – 6:00 PM IST",
    mapEmbedUrl:
      "https://maps.google.com/maps?q=Plot+No+350+Ramkripa+Tower+Himmat+Nagar+Bajaj+Nagar+Tonk+Road+Jaipur&t=&z=15&ie=UTF8&iwloc=&output=embed",
    directionsUrl:
      "https://www.google.com/maps/search/?api=1&query=Plot+No+350+Ramkripa+Tower+Himmat+Nagar+Bajaj+Nagar+Tonk+Road+Jaipur",
    rating: "4.9",
    reviewCount: 140,
  },
  {
    id: "lucknow",
    name: "Growthora Advisory – Lucknow Branch",
    tabLabel: "Lucknow Office",
    fullAddress:
      "Unit No. 806A, 8th Floor, Levana Cyber Heights, Vibhuti Khand, Gomti Nagar, Lucknow, Uttar Pradesh - 226010",
    phone: SITE.phone,
    hours: "Mon – Sat | 9:00 AM – 6:00 PM IST",
    mapEmbedUrl:
      "https://maps.google.com/maps?q=Levana+Cyber+Heights+Vibhuti+Khand+Gomti+Nagar+Lucknow+226010&t=&z=15&ie=UTF8&iwloc=&output=embed",
    directionsUrl:
      "https://www.google.com/maps/search/?api=1&query=Levana+Cyber+Heights+Vibhuti+Khand+Gomti+Nagar+Lucknow+226010",
  },
  {
    id: "bengaluru",
    name: "Growthora Advisory – Bengaluru Hub",
    tabLabel: "Bengaluru Office",
    fullAddress:
      "MFAR Silver Line Tech Park, 3rd Floor, 180, EPIP Zone, 2nd Phase, Whitefield, Bengaluru, Karnataka 560066",
    phone: SITE.phone,
    hours: "Mon – Sat | 9:00 AM – 6:00 PM IST",
    mapEmbedUrl:
      "https://maps.google.com/maps?q=MFAR+Silver+Line+Tech+Park+Whitefield+Bengaluru&t=&z=15&ie=UTF8&iwloc=&output=embed",
    directionsUrl:
      "https://www.google.com/maps/search/?api=1&query=MFAR+Silver+Line+Tech+Park+Whitefield+Bengaluru",
    rating: "4.8",
    reviewCount: 165,
  },
  {
    id: "pune",
    name: "Growthora Advisory – Pune Branch",
    tabLabel: "Pune Office",
    fullAddress:
      "Office No. 902, Maruti Millennium Tower, Pune-Mumbai Highway, Baner, Pune, Maharashtra",
    phone: SITE.phone,
    hours: "Mon – Sat | 9:00 AM – 6:00 PM IST",
    mapEmbedUrl:
      "https://maps.google.com/maps?q=Maruti+Millennium+Tower+Baner+Pune+Maharashtra&t=&z=15&ie=UTF8&iwloc=&output=embed",
    directionsUrl:
      "https://www.google.com/maps/search/?api=1&query=Maruti+Millennium+Tower+Baner+Pune+Maharashtra",
    rating: "4.9",
    reviewCount: 75,
  },
  {
    id: "chennai",
    name: "Growthora Advisory – Chennai Branch",
    tabLabel: "Chennai Office",
    fullAddress:
      "Workzen Business Centre, 73C, Secretariat Colony, Venkatapuram, Ambattur, Chennai, Tamil Nadu - 600053",
    phone: SITE.phone,
    hours: "Mon – Sat | 9:00 AM – 6:00 PM IST",
    mapEmbedUrl:
      "https://maps.google.com/maps?q=Workzen+Business+Centre+Secretariat+Colony+Ambattur+Chennai&t=&z=15&ie=UTF8&iwloc=&output=embed",
    directionsUrl:
      "https://www.google.com/maps/search/?api=1&query=Workzen+Business+Centre+73C+Secretariat+Colony+Venkatapuram+Ambattur+Chennai+Tamil+Nadu+600053",
    rating: "4.9",
    reviewCount: 95,
  },
];

export function Contact2MapSection() {
  const [activeOfficeId, setActiveOfficeId] = useState<string>("ahmedabad");

  const activeOffice =
    OFFICES.find((o) => o.id === activeOfficeId) || OFFICES[0];

  return (
    <section id="map-section" className="bg-[#FAF6F0] py-16 lg:py-24 relative overflow-hidden">
      <div className="mx-auto max-w-[1280px] px-6">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#1F1A3A] tracking-tight">
            Find Us on{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 via-amber-600 to-orange-500">
              the Map
            </span>
          </h2>
          <p className="mt-2 text-slate-600 text-xs sm:text-sm">
            Visit one of our offices across India for face-to-face MSME & business consultations.
          </p>
        </div>

        {/* Office Selection Tabs */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          {OFFICES.map((office) => {
            const isActive = office.id === activeOfficeId;
            return (
              <button
                key={office.id}
                onClick={() => setActiveOfficeId(office.id)}
                className={`rounded-full px-5 py-2 text-xs sm:text-sm font-bold transition-all duration-300 cursor-pointer shadow-sm ${isActive
                  ? "bg-gradient-to-r from-orange-500 to-orange-600 text-white shadow-md shadow-orange-500/25 scale-105"
                  : "bg-white text-slate-700 hover:bg-orange-50/50 border border-[#ebdcd0]"
                  }`}
              >
                {office.tabLabel}
              </button>
            );
          })}
        </div>

        {/* Map Container with Floating Card */}
        <div className="mt-8 relative overflow-hidden rounded-3xl bg-white shadow-lg border border-[#ebdcd0]">
          {/* Google Map iframe */}
          <div className="relative w-full h-[440px] sm:h-[480px] bg-slate-100">
            <iframe
              title={`Map showing location of ${activeOffice.name}`}
              src={activeOffice.mapEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full grayscale-[10%] contrast-[1.05]"
            />
          </div>

          {/* Floating Location Details Card */}
          <div className="absolute scale-[0.6] -top-10 -left-16 sm:scale-[0.85] sm:-top-4 sm:-left-6 sm:-right-4 sm:right-auto sm:max-w-sm rounded-2xl bg-white/95 backdrop-blur-md p-4.5 shadow-xl border border-slate-200/80 z-10">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <span className="inline-flex items-center gap-1 rounded-md bg-orange-50 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-orange-700 border border-orange-200/60 mb-1">
                  <Building className="w-3 h-3" />
                  OFFICE LOCATION
                </span>
                <h3 className="font-display text-sm font-bold text-[#1F1A3A] truncate">
                  {activeOffice.name}
                </h3>
              </div>
              <a
                href={activeOffice.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-orange-50 text-orange-600 hover:bg-orange-500 hover:text-white transition-colors"
                title="Open in Google Maps"
              >
                <Navigation className="h-3.5 w-3.5" />
              </a>
            </div>

            {/* Rating */}
            {activeOffice.rating && (
            <div className="mt-1.5 flex items-center gap-1.5 text-[11px] text-slate-600">
              <div className="flex items-center text-amber-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <span className="font-bold text-[#1F1A3A]">{activeOffice.rating}</span>
              <span className="text-slate-400">({activeOffice.reviewCount}+ reviews)</span>
            </div>
            )}

            {/* Address */}
            <a
              href={activeOffice.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2.5 flex items-start gap-2 text-[11px] text-slate-600 leading-relaxed border-t border-slate-100 pt-2.5 hover:text-orange-600 transition-colors group cursor-pointer"
              title="Open address on Google Maps"
            >
              <MapPin className="w-3.5 h-3.5 text-orange-500 shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
              <span className="group-hover:underline">{activeOffice.fullAddress}</span>
            </a>

            {/* Hours */}
            <div className="mt-1.5 flex items-center gap-2 text-[11px] text-slate-600">
              <Clock className="w-3.5 h-3.5 text-orange-500 shrink-0" />
              <span>{activeOffice.hours}</span>
            </div>

            {/* Action Buttons */}
            <div className="mt-3.5 grid grid-cols-2 gap-2 pt-2 border-t border-slate-100">
              <a
                href={activeOffice.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 rounded-xl bg-[#1F1A3A] py-2 px-3 text-xs font-bold text-white hover:bg-orange-600 transition-colors shadow-sm"
              >
                <Navigation className="w-3 h-3" />
                <span>Get Directions</span>
              </a>
              <a
                href={`tel:${activeOffice.phone.replace(/\s/g, "")}`}
                className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 py-2 px-3 text-xs font-bold text-[#1F1A3A] hover:bg-slate-100 transition-colors"
              >
                <Phone className="w-3 h-3 text-orange-500" />
                <span>Call Office</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
