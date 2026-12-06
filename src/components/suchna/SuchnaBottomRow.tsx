"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

interface SuchnaBottomRowProps {
  onRegisterEvent: (eventName: string) => void;
  onDownloadResource: (resourceName: string) => void;
}

const SUCCESS_STORIES = [
  {
    quote: "With Growthora, we received ₹50 Lakh under PMEGP. The process was smooth and transparent.",
    name: "Rakesh Sharma",
    role: "Manufacturing Unit, Pune",
    avatar: "/images/team/placeholder-1.jpg",
  },
  {
    quote: "We got ₹2.5 Crore CGTMSE collateral-free loan sanction within 45 days. Excellent guidance!",
    name: "Pooja Hegde",
    role: "Textile Exporter, Surat",
    avatar: "/images/team/placeholder-2.jpg",
  },
  {
    quote: "Growthora simplified our ISO certification & ZED Gold subsidy documentation completely.",
    name: "Anil Deshmukh",
    role: "Agro Processing, Nashik",
    avatar: "/images/team/placeholder-3.jpg",
  },
];

const EVENTS = [
  {
    date: "10",
    month: "OCT",
    title: "MSME Export Opportunities Webinar",
    location: "Online Event",
    isOnline: true,
  },
  {
    date: "18",
    month: "OCT",
    title: "Startup India Investor Meet",
    location: "Bengaluru",
    isOnline: false,
  },
  {
    date: "25",
    month: "OCT",
    title: "Government Tender Workshop",
    location: "New Delhi",
    isOnline: false,
  },
];

const RESOURCES = [
  {
    name: "Scheme Application Forms",
    tag: "PDF Downloads",
    color: "text-red-700 bg-red-50 border-red-200",
    icon: (
      <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    name: "DPR Templates",
    tag: "Editable Files",
    color: "text-blue-700 bg-blue-50 border-blue-200",
    icon: (
      <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
  },
  {
    name: "Business Plan Template",
    tag: "For Startups & MSMEs",
    color: "text-purple-700 bg-purple-50 border-purple-200",
    icon: (
      <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
      </svg>
    ),
  },
  {
    name: "Compliance Checklist",
    tag: "State-wise",
    color: "text-amber-700 bg-amber-50 border-amber-200",
    icon: (
      <svg className="w-5 h-5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
      </svg>
    ),
  },
];

export function SuchnaBottomRow({ onRegisterEvent, onDownloadResource }: SuchnaBottomRowProps) {
  const [storyIndex, setStoryIndex] = useState(0);

  const prevStory = () => {
    setStoryIndex((prev) => (prev === 0 ? SUCCESS_STORIES.length - 1 : prev - 1));
  };

  const nextStory = () => {
    setStoryIndex((prev) => (prev === SUCCESS_STORIES.length - 1 ? 0 : prev + 1));
  };

  const currentStory = SUCCESS_STORIES[storyIndex];

  return (
    <section className="py-10 bg-[#fdfbf7] border-t border-slate-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          
          {/* Column 1: Success Stories */}
          <div className="suchna-glass-card rounded-2xl p-5 sm:p-6 flex flex-col justify-between">
            <div>
              {/* Header with Carousel Controls */}
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-lg font-bold text-slate-900 font-display">
                    Success Stories
                  </h3>
                  <p className="text-xs text-slate-500">Real MSMEs. Real Growth.</p>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={prevStory}
                    className="w-7 h-7 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center text-xs transition-colors cursor-pointer"
                    aria-label="Previous story"
                  >
                    ‹
                  </button>
                  <button
                    type="button"
                    onClick={nextStory}
                    className="w-7 h-7 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center text-xs transition-colors cursor-pointer"
                    aria-label="Next story"
                  >
                    ›
                  </button>
                </div>
              </div>

              {/* Testimonial Quote */}
              <div className="p-4 rounded-xl bg-amber-50/50 border border-amber-100/80 mb-4">
                <p className="text-xs sm:text-sm text-slate-700 italic leading-relaxed">
                  &ldquo;{currentStory.quote}&rdquo;
                </p>
              </div>
            </div>

            {/* Author Profile */}
            <div className="flex items-center justify-between pt-3 border-t border-slate-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-500 to-orange-600 text-white font-black flex items-center justify-center text-sm shadow-2xs">
                  {currentStory.name.charAt(0)}
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900">{currentStory.name}</div>
                  <div className="text-[11px] text-slate-500 font-medium">{currentStory.role}</div>
                </div>
              </div>

              {/* Dots */}
              <div className="flex items-center gap-1">
                {SUCCESS_STORIES.map((_, idx) => (
                  <span
                    key={idx}
                    className={`w-1.5 h-1.5 rounded-full transition-all ${
                      storyIndex === idx ? "bg-[#e05626] w-3" : "bg-slate-300"
                    }`}
                  ></span>
                ))}
              </div>
            </div>
          </div>

          {/* Column 2: Upcoming Events & Webinars */}
          <div className="suchna-glass-card rounded-2xl p-5 sm:p-6 flex flex-col justify-between">
            <div>
              {/* Header */}
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-slate-900 font-display">
                  Upcoming Events &amp; Webinars
                </h3>
                <button
                  type="button"
                  onClick={() => onRegisterEvent("All Events")}
                  className="text-xs font-bold text-[#e05626] hover:text-[#c84618] flex items-center gap-1 cursor-pointer"
                >
                  <span>View All</span>
                  <span>→</span>
                </button>
              </div>

              {/* Event items */}
              <div className="space-y-3">
                {EVENTS.map((event, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition-colors group"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      {/* Date Badge */}
                      <div className="w-11 h-11 rounded-xl bg-orange-50 border border-orange-200/80 flex flex-col items-center justify-center shrink-0">
                        <span className="text-xs font-black text-[#e05626] leading-none">
                          {event.date}
                        </span>
                        <span className="text-[9px] font-extrabold text-orange-950 uppercase mt-0.5">
                          {event.month}
                        </span>
                      </div>

                      {/* Event Title & Location */}
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-slate-900 truncate group-hover:text-[#e05626] transition-colors">
                          {event.title}
                        </div>
                        <div className="text-[11px] text-slate-500 flex items-center gap-1 mt-0.5">
                          <span>{event.isOnline ? "🌐" : "📍"}</span>
                          <span>{event.location}</span>
                        </div>
                      </div>
                    </div>

                    {/* Register link */}
                    <button
                      type="button"
                      onClick={() => onRegisterEvent(event.title)}
                      className="shrink-0 text-[11px] font-bold text-[#e05626] hover:underline whitespace-nowrap cursor-pointer"
                    >
                      Register Now →
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Column 3: Download Important Resources */}
          <div className="suchna-glass-card rounded-2xl p-5 sm:p-6 flex flex-col justify-between">
            <div>
              {/* Header */}
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-slate-900 font-display">
                  Download Important Resources
                </h3>
                <button
                  type="button"
                  onClick={() => onDownloadResource("Resource Hub")}
                  className="text-xs font-bold text-[#e05626] hover:text-[#c84618] flex items-center gap-1 cursor-pointer"
                >
                  <span>View All</span>
                  <span>→</span>
                </button>
              </div>

              {/* Resource list */}
              <div className="space-y-2.5">
                {RESOURCES.map((res, idx) => (
                  <div
                    key={idx}
                    onClick={() => onDownloadResource(res.name)}
                    className="flex items-center justify-between p-2.5 rounded-xl border border-slate-200/80 bg-white hover:border-slate-300 hover:shadow-2xs transition-all cursor-pointer group"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="shrink-0">{res.icon}</div>
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-slate-800 truncate group-hover:text-[#e05626] transition-colors">
                          {res.name}
                        </div>
                        <div className="text-[10px] text-slate-500 font-medium">
                          {res.tag}
                        </div>
                      </div>
                    </div>

                    <span className="text-slate-400 group-hover:text-slate-800 text-xs font-bold px-1.5 py-0.5 rounded">
                      ↓
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
