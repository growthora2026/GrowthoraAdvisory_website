import Image from "next/image";
import Link from "next/link";
import { SITE } from "@/lib/site";
import NotFoundEffect from "./NotFoundEffect";

export default function NotFound() {
  return (
    <>
      <NotFoundEffect />
      <div
      id="not-found-page"
      className="fixed inset-0 z-[999999] flex min-h-screen w-full flex-col justify-between overflow-y-auto bg-[#FAF8FC] px-4 py-6 sm:px-8 sm:py-8 select-none"
    >
      {/* Background Decorative Gradient Orbs */}
      <div className="pointer-events-none absolute left-1/2 top-10 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-orange-300/20 via-purple-300/15 to-transparent blur-3xl -z-10" />
      <div className="pointer-events-none absolute bottom-10 right-10 h-[380px] w-[380px] rounded-full bg-gradient-to-br from-purple-300/20 to-orange-200/20 blur-3xl -z-10" />

      {/* ── Top Brand Bar ── */}
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-2 transition-transform hover:scale-105 active:scale-95"
        >
          <Image
            src="/logo.png"
            alt={`${SITE.name} Logo`}
            width={70}
            height={70}
            priority
            className="h-[40px] w-auto sm:h-[48px]"
            style={{ mixBlendMode: "multiply" }}
          />
          <span className="flex flex-col leading-tight">
            <span className="text-[1.05rem] sm:text-[1.15rem] font-black tracking-tight text-[#0D1836]">
              {SITE.name}
            </span>
            <span className="text-[0.62rem] sm:text-[0.68rem] font-bold tracking-wider text-[#E64A19] uppercase">
              Advisory Private Limited
            </span>
          </span>
        </Link>

        <Link
          href="/"
          className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-bold text-slate-700 shadow-xs transition-all hover:bg-slate-50 hover:text-[#E64A19]"
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
            <polyline points="9 22 9 12 15 12 15 22" />
          </svg>
          <span>Home</span>
        </Link>
      </div>

      {/* ── Center 404 Hero Card with Featured Growthora Logo ── */}
      <main className="my-auto mx-auto flex w-full max-w-xl flex-col items-center py-6 text-center">

        {/* Prominent Featured Growthora Logo Card */}
        <Link
          href="/"
          className="group mb-5 flex flex-col items-center transition-transform hover:scale-105 active:scale-95"
          aria-label="Go to Growthora Homepage"
        >
          <div className="relative flex h-20 w-20 sm:h-24 sm:w-24 items-center justify-center rounded-[24px] border border-[#E8E2F5] bg-white p-3 shadow-[0_12px_36px_rgba(42,31,82,0.12)] transition-shadow group-hover:shadow-[0_16px_40px_rgba(230,74,25,0.22)]">
            <Image
              src="/logo.png"
              alt={`${SITE.name} Official Logo`}
              width={90}
              height={90}
              priority
              className="h-full w-auto object-contain"
              style={{ mixBlendMode: "multiply" }}
            />
          </div>
        </Link>

        {/* 404 Graphic Visual */}
        <div className="relative mb-4 flex items-center justify-center">
          {/* 3x3 Dot Matrix Left */}
          <div className="absolute -left-7 -top-2 grid grid-cols-3 gap-1.5 opacity-30">
            {Array.from({ length: 9 }).map((_, i) => (
              <span key={i} className="h-1.5 w-1.5 rounded-full bg-[#8A63D2]" />
            ))}
          </div>

          {/* Giant 404 typography */}
          <span className="font-display text-[6.5rem] sm:text-[8.5rem] font-black leading-none tracking-tighter bg-gradient-to-r from-[#E64A19] via-[#8A63D2] to-[#FF9E66] bg-clip-text text-transparent drop-shadow-sm">
            404
          </span>

          {/* 3x3 Dot Matrix Right */}
          <div className="absolute -right-7 -bottom-1 grid grid-cols-3 gap-1.5 opacity-30">
            {Array.from({ length: 9 }).map((_, i) => (
              <span key={i} className="h-1.5 w-1.5 rounded-full bg-[#E64A19]" />
            ))}
          </div>
        </div>

        {/* Status Pill Badge */}
        <div className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-orange-200 bg-orange-50/90 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#E64A19] shadow-xs">
          <span className="h-2 w-2 rounded-full bg-[#E64A19] animate-ping" />
          <span>Page Not Found</span>
        </div>

        {/* Main Heading */}
        <h1 className="font-display text-2xl sm:text-3.5xl font-bold tracking-tight text-[#100C2A] mb-2">
          Oops! You&apos;ve Found a Missing Page
        </h1>

        {/* Subtitle Message */}
        <p className="max-w-md text-sm sm:text-base text-[#5A5666] leading-relaxed mb-6">
          The page you are looking for might have been moved, renamed, or is temporarily unavailable. Please use the button below to return to the homepage.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
          {/* Primary Homepage Redirect Button */}
          <Link
            href="/"
            className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#E64A19] via-[#D84315] to-[#BF360C] px-7 py-3 text-sm font-bold text-white shadow-[0_6px_22px_rgba(230,74,25,0.38)] transition-all duration-300 hover:scale-105 hover:shadow-[0_10px_28px_rgba(230,74,25,0.48)] active:scale-95 cursor-pointer"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
              <polyline points="9 22 9 12 15 12 15 22" />
            </svg>
            <span>Back to Homepage</span>
          </Link>

          {/* Secondary Schemes Link */}
          <Link
            href="/govtschemes"
            className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-full border border-[#E2DFEC] bg-white px-6 py-3 text-sm font-bold text-[#100C2A] shadow-xs transition-all duration-300 hover:border-[#E64A19] hover:bg-orange-50/50 hover:text-[#E64A19] active:scale-95 cursor-pointer"
          >
            <span>Explore Govt Schemes</span>
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </Link>
        </div>
      </main>

      {/* ── Bottom Footer ── */}
      <div className="mx-auto flex w-full max-w-5xl flex-col sm:flex-row items-center justify-between gap-2 border-t border-[#EAE7F2] pt-4 text-center sm:text-left text-xs text-[#7A7688]">
        <div>
          <span>© {new Date().getFullYear()} {SITE.name} Advisory Private Limited. All rights reserved.</span>
        </div>
        <div className="flex items-center gap-4">
          <a
            href={`tel:${SITE.phone.replace(/\s/g, "")}`}
            className="font-bold text-[#E64A19] hover:underline"
          >
            Helpline: {SITE.phone}
          </a>
        </div>
      </div>
    </div>
    </>
  );
}
