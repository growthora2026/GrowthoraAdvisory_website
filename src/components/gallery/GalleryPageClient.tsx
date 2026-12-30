"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowDown,
  ChevronLeft,
  ChevronRight,
  Home,
  ImageIcon,
  X,
  ZoomIn,
} from "lucide-react";
import { GALLERY_ITEMS, type GalleryItem } from "@/data/galleryData";
import "./GalleryHero.css";

const WHEEL_PHOTOS = [
  "/gallery/1.webp",
  "/gallery/2.webp",
  "/gallery/3.webp",
  "/gallery/4.webp",
  "/gallery/5.webp",
];

// 16 cards evenly spaced around the 360-degree rotating wheel (22.5deg apart)
const WHEEL_CARDS = Array.from({ length: 16 }, (_, i) => ({
  id: i,
  deg: i * 22.5,
  src: WHEEL_PHOTOS[i % WHEEL_PHOTOS.length],
}));

export function GalleryPageClient() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const items: GalleryItem[] = GALLERY_ITEMS;

  const scrollToGallery = () => {
    const el = document.getElementById("gallery-grid");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxIndex(null);
      } else if (e.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % items.length
        );
      } else if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + items.length) % items.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, items.length]);

  const activeItem =
    lightboxIndex !== null ? items[lightboxIndex] ?? null : null;

  return (
    <div className="min-h-screen bg-[#FAF6F0] text-[#1F1A3A]">
      {/* 1. Rotating Arched Photo-Card Hero Section */}
      <section className="relative flex min-h-[580px] sm:min-h-[680px] lg:min-h-[750px] items-center justify-center overflow-hidden bg-[#0E0B1D] px-4 pt-32 pb-20 sm:pt-40 sm:pb-24 text-white">
        {/* Growthora Brand-Themed Background Image */}
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <img
            src="/gallery/hero-bg.webp"
            alt=""
            className="h-full w-full object-cover"
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(14,11,29,0.35)_0%,rgba(14,11,29,0.65)_100%)]" />
        </div>

        {/* Smooth Clockwise Rotating Circular Wheel of Photo Cards */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="gal-wheel">
            {WHEEL_CARDS.map((card) => (
              <div
                key={card.id}
                className="gal-wheel-card h-20 w-20 sm:h-28 sm:w-28 lg:h-32 lg:w-32 overflow-hidden rounded-2xl border border-white/15 bg-[#18181B] shadow-[0_18px_45px_rgba(0,0,0,0.65)]"
                style={{ "--deg": `${card.deg}deg` } as React.CSSProperties}
              >
                <img
                  src={card.src}
                  alt=""
                  className="h-full w-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Centered Hero Content with Staggered Entrance */}
        <div className="relative z-10 mx-auto flex max-w-[660px] flex-col items-center text-center pt-14 sm:pt-20">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="gal-stagger mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-[12.5px] font-medium text-neutral-300 backdrop-blur-sm"
            style={{ animationDelay: "0.1s" }}
          >
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-neutral-300 transition-colors hover:text-orange-400"
            >
              <Home className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Home</span>
            </Link>
            <ChevronRight
              className="h-3.5 w-3.5 text-neutral-500"
              aria-hidden="true"
            />
            <span className="font-semibold text-orange-400" aria-current="page">
              Gallery
            </span>
          </nav>

          {/* Heading */}
          <h1
            className="gal-stagger font-heading text-[34px] font-bold leading-[1.08] tracking-tight text-white sm:text-[50px] md:text-[58px]"
            style={{ animationDelay: "0.25s" }}
          >
            Moments That Define
            <br />
            the Growthora Journey
          </h1>

          {/* Sub-heading */}
          <p
            className="gal-stagger mt-5 max-w-[540px] text-[14.5px] leading-relaxed text-neutral-300 sm:text-[16px]"
            style={{ animationDelay: "0.45s" }}
          >
            From founder milestones and MSME workshops to team celebrations
            across India — explore the people and stories behind our impact.
          </p>

          {/* CTA Button */}
          <div className="gal-stagger mt-8" style={{ animationDelay: "0.65s" }}>
            <button
              type="button"
              onClick={scrollToGallery}
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#FF4D1C] px-7 py-3.5 text-[14.5px] font-semibold text-white shadow-[0_10px_30px_rgba(255,77,28,0.35)] transition-all hover:scale-[1.03] hover:bg-[#EA4215] active:scale-[0.98]"
            >
              <span>Explore Gallery</span>
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* 2. Gallery Images Section */}
      <section
        id="gallery-grid"
        className="mx-auto max-w-[1280px] scroll-mt-24 px-4 py-14 sm:px-6 sm:py-20"
        aria-label="Gallery images"
      >
        {items.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="group relative aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-2xl border border-orange-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500"
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1F1A3A]/75 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 text-left opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <div>
                    {item.title && (
                      <p className="text-[14px] font-bold text-white">
                        {item.title}
                      </p>
                    )}
                    {(item.event || item.category) && (
                      <span className="text-[12px] font-medium text-orange-200">
                        {item.event || item.category}
                      </span>
                    )}
                  </div>
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/90 text-[#1F1A3A] shadow">
                    <ZoomIn className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-orange-200 bg-white/80 px-6 py-20 text-center">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-50 text-orange-600">
              <ImageIcon className="h-7 w-7" aria-hidden="true" />
            </div>
            <h2 className="font-heading text-xl font-bold text-[#1F1A3A]">
              Gallery Photos Coming Soon
            </h2>
            <p className="mt-2 max-w-md text-sm text-slate-600">
              Upload your event and milestone photos to display them here.
            </p>
          </div>
        )}
      </section>

      {/* Lightbox Modal */}
      {activeItem && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.alt}
          onClick={() => setLightboxIndex(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            aria-label="Close image preview"
            className="absolute right-4 top-4 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/25"
          >
            <X className="h-5 w-5" />
          </button>

          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex(
                    (lightboxIndex - 1 + items.length) % items.length
                  );
                }}
                aria-label="Previous image"
                className="absolute left-4 top-1/2 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/25"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex((lightboxIndex + 1) % items.length);
                }}
                aria-label="Next image"
                className="absolute right-4 top-1/2 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/25"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </>
          )}

          <div
            className="relative max-h-[88vh] max-w-5xl overflow-hidden rounded-2xl bg-[#110E22] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={activeItem.src}
              alt={activeItem.alt}
              className="max-h-[78vh] w-auto max-w-full object-contain"
            />
            {(activeItem.title || activeItem.event || activeItem.category) && (
              <div className="flex items-center justify-between gap-4 border-t border-white/10 px-5 py-3 text-white">
                <p className="text-sm font-semibold">
                  {activeItem.title || activeItem.alt}
                </p>
                {(activeItem.event || activeItem.category) && (
                  <span className="rounded-full bg-orange-500/20 px-3 py-1 text-xs font-semibold text-orange-300">
                    {activeItem.event || activeItem.category}
                  </span>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
