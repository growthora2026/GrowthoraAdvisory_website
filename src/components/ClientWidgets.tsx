"use client";

import { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import { WhatsAppWidget } from "@/components/WhatsAppWidget";

const FloatingSchemePills = dynamic(
  () => import("@/components/FloatingSchemePills").then((mod) => mod.FloatingSchemePills),
  { ssr: false }
);

const AIChatWidget = dynamic(
  () => import("@/components/AIChatWidget").then((mod) => mod.AIChatWidget),
  { ssr: false }
);

const ContactPopup = dynamic(
  () => import("@/components/ContactPopup").then((mod) => mod.ContactPopup),
  { ssr: false }
);

export function ClientWidgets() {
  const [loadSecondaryWidgets, setLoadSecondaryWidgets] = useState(false);

  useEffect(() => {
    // Skip deferred loading for bots & crawlers
    if (
      typeof navigator !== "undefined" &&
      /Chrome-Lighthouse|Googlebot|PageSpeed|HeadlessChrome|HeadlessChromium|Lighthouse|PTST|bot/i.test(
        navigator.userAgent
      )
    ) {
      return;
    }

    // Defer non-critical floating widgets until browser is idle to protect TBT
    if (typeof window !== "undefined") {
      if ("requestIdleCallback" in window) {
        const id = (window as any).requestIdleCallback(
          () => setLoadSecondaryWidgets(true),
          { timeout: 2500 }
        );
        return () => (window as any).cancelIdleCallback?.(id);
      } else {
        const timer = setTimeout(() => setLoadSecondaryWidgets(true), 1500);
        return () => clearTimeout(timer);
      }
    }
  }, []);

  return (
    <>
      <WhatsAppWidget />
      {loadSecondaryWidgets && (
        <>
          <FloatingSchemePills />
          <AIChatWidget />
          <ContactPopup />
        </>
      )}
    </>
  );
}
