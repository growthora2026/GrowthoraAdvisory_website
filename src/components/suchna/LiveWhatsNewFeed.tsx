"use client";

import { useState } from "react";
import { LIVE_GOVT_NOTIFICATIONS, GovtNotificationItem } from "@/data/liveGovernmentNotifications";

interface LiveWhatsNewFeedProps {
  onApplyScheme: (schemeName: string, schemeSlug: string) => void;
  onOpenSubscribeModal: () => void;
}

const CATEGORY_TABS = ["All", "Scheme Update", "Circular", "Notification", "Subsidy", "Policy"];

export function LiveWhatsNewFeed({ onApplyScheme, onOpenSubscribeModal }: LiveWhatsNewFeedProps) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchFilter, setSearchFilter] = useState("");
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>(() => {
    if (typeof window !== "undefined") {
      try {
        return JSON.parse(localStorage.getItem("growthora_bookmarked_notifs") || "[]");
      } catch {
        return [];
      }
    }
    return [];
  });

  const toggleBookmark = (id: string) => {
    setBookmarkedIds((prev) => {
      const updated = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
      if (typeof window !== "undefined") {
        try {
          localStorage.setItem("growthora_bookmarked_notifs", JSON.stringify(updated));
        } catch {
          // Ignore local storage error
        }
      }
      return updated;
    });
  };

  const filteredItems = LIVE_GOVT_NOTIFICATIONS.filter((item) => {
    const matchesCategory = activeCategory === "All" || item.category === activeCategory;
    const matchesSearch =
      searchFilter.trim() === "" ||
      item.title.toLowerCase().includes(searchFilter.toLowerCase()) ||
      item.source.toLowerCase().includes(searchFilter.toLowerCase()) ||
      item.tags.some((t) => t.toLowerCase().includes(searchFilter.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <section className="py-10 bg-white border-b border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-7 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-50 border border-orange-200 text-[#e05626] text-xs font-extrabold uppercase tracking-wider mb-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#e05626]"></span>
              </span>
              <span>Live Government Notification Engine</span>
              <span className="text-slate-400 font-normal">| Auto-Refreshed</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 font-display tracking-tight">
              What&apos;s New Today &bull; Official Circulars &amp; Updates
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-2xl">
              Live updates directly verified from Ministry of MSME, RBI, GST Council, CGTMSE &amp; State Departments.
            </p>
          </div>

          {/* Action CTAs: Subscribe Alerts & Live Status */}
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={onOpenSubscribeModal}
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl transition-all shadow-sm flex items-center gap-1.5 cursor-pointer active:scale-95"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
              <span>Get WhatsApp Alerts</span>
            </button>

            <span className="text-[11px] font-semibold text-slate-500 bg-slate-100 border border-slate-200 px-3 py-2 rounded-xl flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span>18 Updates Today</span>
            </span>
          </div>
        </div>

        {/* Filter Toolbar: Category Pills + Search input */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 mb-6 bg-slate-50 p-2.5 rounded-2xl border border-slate-200/80">

          {/* Category Chips */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 sm:pb-0">
            {CATEGORY_TABS.map((tab) => {
              const isSelected = activeCategory === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveCategory(tab)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${isSelected
                      ? "bg-[#e05626] text-white shadow-xs"
                      : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-100"
                    }`}
                >
                  {tab === "All" ? "All Updates" : tab}
                </button>
              );
            })}
          </div>

          {/* Quick Search */}
          <div className="relative min-w-[200px] sm:w-64">
            <input
              type="text"
              value={searchFilter}
              onChange={(e) => setSearchFilter(e.target.value)}
              placeholder="Search circulars, RBI, PMEGP..."
              className="w-full bg-white text-xs text-slate-800 placeholder:text-slate-400 pl-8 pr-3 py-2 rounded-xl border border-slate-200 outline-none focus:border-[#e05626]"
            />
            <svg
              className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>

        {/* Feed List Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredItems.map((item) => {
            const isBookmarked = bookmarkedIds.includes(item.id);

            return (
              <div
                key={item.id}
                className="rounded-2xl bg-white border border-slate-200/90 p-5 shadow-2xs hover:shadow-md hover:border-orange-300 transition-all duration-200 flex flex-col justify-between group relative"
              >
                <div>
                  {/* Top Header: Source Badge + Time Ago + Bookmark */}
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span
                        className={`text-[11px] font-extrabold px-2.5 py-0.5 rounded-md border ${item.sourceBadge.bg} ${item.sourceBadge.text} ${item.sourceBadge.border}`}
                      >
                        {item.source}
                      </span>

                      <span className="text-[11px] font-semibold text-slate-500 flex items-center gap-1">
                        <span>🕒</span>
                        <span>{item.timeAgo}</span>
                      </span>

                      {item.isNew && (
                        <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-red-50 text-red-600 border border-red-200 animate-pulse">
                          NEW
                        </span>
                      )}
                    </div>

                    {/* Bookmark Button */}
                    <button
                      type="button"
                      onClick={() => toggleBookmark(item.id)}
                      className="text-slate-400 hover:text-amber-500 transition-colors p-1 rounded-lg cursor-pointer"
                      title={isBookmarked ? "Remove Bookmark" : "Bookmark this Circular"}
                      aria-label="Bookmark Notification"
                    >
                      <svg
                        className={`w-4 h-4 ${isBookmarked ? "fill-amber-400 text-amber-500" : ""}`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                      </svg>
                    </button>
                  </div>

                  {/* Title */}
                  <h3 className="text-sm sm:text-base font-bold text-slate-900 group-hover:text-[#e05626] transition-colors leading-snug mb-2 font-display">
                    {item.title}
                  </h3>

                  {/* Summary */}
                  <p className="text-xs text-slate-600 leading-relaxed mb-3">
                    {item.summary}
                  </p>

                  {/* Tags & Deadline Pill */}
                  <div className="flex flex-wrap items-center gap-1.5 mb-3.5">
                    {item.tags.map((t, tIdx) => (
                      <span
                        key={tIdx}
                        className="text-[10px] font-medium px-2 py-0.5 rounded-md bg-slate-100 text-slate-600"
                      >
                        #{t}
                      </span>
                    ))}
                    {item.deadline && (
                      <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-md bg-amber-50 text-amber-700 border border-amber-200">
                        ⏳ {item.deadline}
                      </span>
                    )}
                  </div>
                </div>

                {/* Footer Controls */}
                <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2.5 text-xs">

                  {/* Verified badge with timestamp */}
                  <div className="flex items-center gap-1 text-[11px] text-slate-500">
                    <span className="text-emerald-600 font-bold">✓</span>
                    <span>Verified: {item.verifiedTime}</span>
                  </div>

                  {/* Links & CTA */}
                  <div className="flex items-center gap-2">
                    {/* {item.pdfUrl && (
                      <a
                        href={item.pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-slate-600 hover:text-slate-900 hover:bg-slate-100 px-2.5 py-1 rounded-lg font-bold transition-all text-xs border border-slate-200 flex items-center gap-1"
                        title="Download / View Official Circular PDF"
                      >
                        <span>📄</span>
                        <span>PDF</span>
                      </a>
                    )} */}

                    <a
                      href={item.officialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-600 hover:text-[#e05626] hover:bg-orange-50 px-2.5 py-1 rounded-lg font-bold transition-all text-xs border border-slate-200 flex items-center gap-1"
                      title="Open Official Government Portal"
                    >
                      <span>Govt Source ↗</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => onApplyScheme(item.title, item.schemeSlug)}
                      className="bg-[#e05626] hover:bg-[#c84618] text-white font-bold px-3 py-1 rounded-lg transition-all text-xs shadow-2xs cursor-pointer"
                    >
                      Quick Enquiry →
                    </button>
                  </div>

                </div>

              </div>
            );
          })}
        </div>

        {filteredItems.length === 0 && (
          <div className="text-center py-12 bg-slate-50 rounded-2xl border border-slate-200">
            <div className="text-3xl mb-2">🔍</div>
            <h4 className="text-sm font-bold text-slate-800">No notifications found for this filter</h4>
            <p className="text-xs text-slate-500 mt-1">Try selecting &apos;All Updates&apos; or clear your search term.</p>
          </div>
        )}

      </div>
    </section>
  );
}
