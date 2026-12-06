"use client";

import React from "react";
import Link from "next/link";

interface SuchnaCategoriesProps {
  onSelectCategory: (category: string) => void;
  activeCategory?: string;
}

const CATEGORIES = [
  {
    name: "Manufacturing",
    displayName: "Manufacturing",
    icon: (
      <svg className="w-5 h-5 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
    border: "hover:border-orange-400 hover:bg-orange-50/50 hover:shadow-md",
    iconBg: "bg-orange-100/70 border-orange-200",
  },
  {
    name: "IT & Technology",
    displayName: "IT & Technology",
    icon: (
      <svg className="w-5 h-5 text-sky-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    border: "hover:border-sky-400 hover:bg-sky-50/50 hover:shadow-md",
    iconBg: "bg-sky-100/70 border-sky-200",
  },
  {
    name: "Food Processing",
    displayName: "Food Processing",
    icon: (
      <svg className="w-5 h-5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    border: "hover:border-emerald-400 hover:bg-emerald-50/50 hover:shadow-md",
    iconBg: "bg-emerald-100/70 border-emerald-200",
  },
  {
    name: "Textile & Garments",
    displayName: "Textile & Garments",
    icon: (
      <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
      </svg>
    ),
    border: "hover:border-purple-400 hover:bg-purple-50/50 hover:shadow-md",
    iconBg: "bg-purple-100/70 border-purple-200",
  },
  {
    name: "Agriculture & Allied",
    displayName: "Agriculture & Allied",
    icon: (
      <svg className="w-5 h-5 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
      </svg>
    ),
    border: "hover:border-teal-400 hover:bg-teal-50/50 hover:shadow-md",
    iconBg: "bg-teal-100/70 border-teal-200",
  },
  {
    name: "Healthcare",
    displayName: "Healthcare",
    icon: (
      <svg className="w-5 h-5 text-rose-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
    border: "hover:border-rose-400 hover:bg-rose-50/50 hover:shadow-md",
    iconBg: "bg-rose-100/70 border-rose-200",
  },
  {
    name: "Logistics & Transport",
    displayName: "Logistics & Transport",
    icon: (
      <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 4H6a2 2 0 00-2 2v12a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-2m-4-1v8m0 0l3-3m-3 3L9 8m-5 5h2.586a1 1 0 01.707.293l2.414 2.414a1 1 0 00.707.293h3.172a1 1 0 00.707-.293l2.414-2.414a1 1 0 01.707-.293H20" />
      </svg>
    ),
    border: "hover:border-blue-400 hover:bg-blue-50/50 hover:shadow-md",
    iconBg: "bg-blue-100/70 border-blue-200",
  },
  {
    name: "Retail & Trading",
    displayName: "Retail & Trading",
    icon: (
      <svg className="w-5 h-5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
      </svg>
    ),
    border: "hover:border-amber-400 hover:bg-amber-50/50 hover:shadow-md",
    iconBg: "bg-amber-100/70 border-amber-200",
  },
  {
    name: "Services",
    displayName: "Services",
    icon: (
      <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    border: "hover:border-indigo-400 hover:bg-indigo-50/50 hover:shadow-md",
    iconBg: "bg-indigo-100/70 border-indigo-200",
  },
];

export function SuchnaCategories({ onSelectCategory, activeCategory }: SuchnaCategoriesProps) {
  return (
    <section className="py-10 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 gap-2">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 font-display">
              Explore MSME Schemes &amp; Support by Category
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              Click on any industry to view eligible subsidies, government schemes, and financial grants.
            </p>
          </div>
          <Link
            href="/govtschemes"
            className="text-xs sm:text-sm font-bold text-[#e05626] hover:text-[#c84618] flex items-center gap-1 group whitespace-nowrap"
          >
            <span>View All Schemes</span>
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </Link>
        </div>

        {/* 9 Category Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-9 gap-3">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.name;
            return (
              <button
                key={cat.name}
                type="button"
                onClick={() => onSelectCategory(cat.name)}
                className={`suchna-cat-pill relative flex flex-col items-center justify-center p-3 rounded-2xl bg-white border ${
                  isActive
                    ? "border-[#e05626] bg-orange-50/60 shadow-md ring-2 ring-[#e05626]/20"
                    : "border-slate-200/90 shadow-2xs " + cat.border
                } transition-all duration-200 cursor-pointer text-center group min-h-[105px]`}
              >
                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center mb-2 border ${cat.iconBg} transition-transform group-hover:scale-110`}
                >
                  {cat.icon}
                </div>
                <span className="text-[11.5px] font-bold text-slate-800 group-hover:text-slate-950 leading-tight text-center px-0.5">
                  {cat.displayName}
                </span>
              </button>
            );
          })}
        </div>

      </div>
    </section>
  );
}

export default SuchnaCategories;
