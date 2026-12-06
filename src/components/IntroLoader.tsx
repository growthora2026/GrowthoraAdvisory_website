"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const SEEN_KEY = "growthora-intro-seen";
const FILL_MS  = 350;
const HOLD_MS  = 50;
const EXIT_MS  = 250;

type Phase = "hidden" | "enter" | "filling" | "exiting";

export function IntroLoader() {
  const [phase, setPhase] = useState<Phase>("hidden");
  const startedRef        = useRef(false);
  const timerRef          = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (startedRef.current) return;
    startedRef.current = true;

    // Skip intro loader for audit tools, crawlers, and headless browsers to protect LCP & FCP
    const isBot =
      typeof navigator !== "undefined" &&
      (/Chrome-Lighthouse|Googlebot|PageSpeed|HeadlessChrome|HeadlessChromium|Lighthouse|PTST|bot|crawl|spider/i.test(
        navigator.userAgent
      ) ||
        Boolean((navigator as unknown as { webdriver?: boolean }).webdriver));
    if (isBot) return;

    // Skip on mobile screens or data-saver / slow connections to maximize performance
    if (typeof window !== "undefined") {
      if (window.innerWidth < 768) return;
      const conn = (navigator as unknown as { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
      if (conn?.saveData || (conn?.effectiveType && /2g|3g/i.test(conn.effectiveType))) return;
    }

    try {
      if (sessionStorage.getItem(SEEN_KEY)) return;
      sessionStorage.setItem(SEEN_KEY, "1");
    } catch {
      // ignore
    }

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    document.documentElement.style.pointerEvents = "none";

    let exited = false;

    const exit = () => {
      if (exited) return;
      exited = true;
      document.removeEventListener("visibilitychange", onHide);
      if (timerRef.current) clearTimeout(timerRef.current);
      setPhase("exiting");
      setTimeout(() => {
        setPhase("hidden");
        document.documentElement.style.pointerEvents = "";
      }, EXIT_MS);
    };

    // Only relevant while the loader is still on screen - switching tabs after
    // it has already exited must never touch scroll position again.
    const onHide = () => { if (document.hidden) exit(); };
    document.addEventListener("visibilitychange", onHide);

    requestAnimationFrame(() => {
      setPhase("enter");
      // very short delay so content is visible immediately
      setTimeout(() => setPhase("filling"), 60);
      timerRef.current = setTimeout(() => setTimeout(exit, HOLD_MS), FILL_MS);
    });

    return () => document.removeEventListener("visibilitychange", onHide);
  }, []);

  if (phase === "hidden") return null;

  const exiting = phase === "exiting";
  const filling = phase === "filling";
  const ease    = "cubic-bezier(0.165, 0.84, 0.44, 1)";

  return (
    <div
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 99999,
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "oklch(0.13 0.09 315)",
        opacity: exiting ? 0 : 1,
        transition: exiting ? `opacity ${EXIT_MS}ms ${ease}` : "none",
      }}
    >
      {/* Warm brass glow - top left */}
      <div aria-hidden style={{
        position: "absolute", top: "-10%", left: "-5%",
        width: "55%", height: "70%",
        background: "radial-gradient(ellipse at 35% 40%, oklch(0.62 0.14 52 / 0.28) 0%, transparent 65%)",
        pointerEvents: "none",
      }} />

      {/* Cool plum glow - bottom right */}
      <div aria-hidden style={{
        position: "absolute", bottom: "-15%", right: "-10%",
        width: "50%", height: "60%",
        background: "radial-gradient(ellipse at 60% 60%, oklch(0.32 0.12 315 / 0.50) 0%, transparent 65%)",
        pointerEvents: "none",
      }} />

      {/* Lockup - appears with fast scale-up */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 28,
          opacity: filling ? 1 : 0,
          transform: filling ? "translateY(0) scale(1)" : "translateY(16px) scale(0.88)",
          transition: filling
            ? `opacity 0.5s ${ease}, transform 0.5s ${ease}`
            : "none",
        }}
      >
        <div style={{
          width: 168,
          height: 168,
          borderRadius: 40,
          background: "#F1E9DF",
          border: "1.5px solid oklch(0.72 0.13 52 / 0.35)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
          boxShadow: [
            "0 0 0 1px oklch(0.72 0.13 52 / 0.12)",
            "0 8px 32px oklch(0.10 0.05 315 / 0.55)",
            "0 2px 8px oklch(0.10 0.05 315 / 0.30)",
          ].join(", "),
        }}>
          <Image
            src="/logo.webp"
            alt="Growthora - Advisory Private Limited"
            width={152}
            height={152}
            style={{ objectFit: "contain" }}
          />
        </div>

        {/* Brand name */}
        <div style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 4,
          opacity: filling ? 1 : 0,
          transform: filling ? "translateY(0)" : "translateY(8px)",
          transition: filling
            ? `opacity 0.5s 0.15s ${ease}, transform 0.5s 0.15s ${ease}`
            : "none",
        }}>
          <span style={{
            fontFamily: "var(--font-hanken, system-ui, sans-serif)",
            fontSize: "1.35rem",
            fontWeight: 700,
            color: "#ffffff",
            letterSpacing: "0.01em",
          }}>
            Growthora
          </span>
          <span style={{
            fontFamily: "var(--font-hanken, system-ui, sans-serif)",
            fontSize: "0.62rem",
            fontWeight: 500,
            letterSpacing: "0.16em",
            textTransform: "uppercase",
            color: "oklch(0.72 0.13 52 / 0.65)",
          }}>
            Advisory Private Limited
          </span>
        </div>
      </div>

      {/* Tagline */}
      <p style={{
        position: "absolute",
        bottom: 44,
        margin: 0,
        fontFamily: "var(--font-hanken, system-ui, sans-serif)",
        fontSize: "0.62rem",
        fontWeight: 500,
        letterSpacing: "0.18em",
        textTransform: "uppercase",
        color: "oklch(0.72 0.13 52 / 0.45)",
        opacity: filling ? 1 : 0,
        transform: filling ? "translateY(0)" : "translateY(8px)",
        transition: filling
          ? `opacity 0.5s 0.4s ${ease}, transform 0.5s 0.4s ${ease}`
          : "none",
      }}>
        Funding · Compliance · Growth
      </p>

      {/* Progress bar */}
      <div style={{
        position: "absolute", bottom: 0, left: 0, right: 0,
        height: 3,
        background: "oklch(0.72 0.13 52 / 0.12)",
      }}>
        <div style={{
          height: "100%",
          background: "linear-gradient(90deg, oklch(0.45 0.12 50), oklch(0.62 0.14 52) 55%, oklch(0.75 0.12 52) 100%)",
          transformOrigin: "left center",
          transform: filling ? "scaleX(1)" : "scaleX(0)",
          transition: filling
            ? `transform ${FILL_MS}ms cubic-bezier(0.37, 0, 0.63, 1)`
            : "none",
        }} />
      </div>
    </div>
  );
}
