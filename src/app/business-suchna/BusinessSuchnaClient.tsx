"use client";

import { useState } from "react";
import { BreakingTicker } from "@/components/suchna/BreakingTicker";
import { SuchnaHero } from "@/components/suchna/SuchnaHero";
import { SuchnaStats } from "@/components/suchna/SuchnaStats";
import { LiveWhatsNewFeed } from "@/components/suchna/LiveWhatsNewFeed";
import { SuchnaCategories } from "@/components/suchna/SuchnaCategories";
import { FeaturedScheme } from "@/components/suchna/FeaturedScheme";
import { SchemesAndTracker } from "@/components/suchna/SchemesAndTracker";
import { SchemeComparisonModal } from "@/components/suchna/SchemeComparisonModal";
import { NotificationSubscriptionModal } from "@/components/suchna/NotificationSubscriptionModal";
import { BusinessTools } from "@/components/suchna/BusinessTools";
import { NewsAndStates } from "@/components/suchna/NewsAndStates";
import { SuchnaBlogCarousel } from "@/components/suchna/SuchnaBlogCarousel";
import { SuchnaBottomRow } from "@/components/suchna/SuchnaBottomRow";
import { SuchnaCTA } from "@/components/suchna/SuchnaCTA";
import { CalculatorModals } from "@/components/suchna/CalculatorModals";

export function BusinessSuchnaClient({ blogs = [] }: { blogs?: any[] }) {
  const [activeModal, setActiveModal] = useState<string | null>(null);
  const [modalData, setModalData] = useState<any>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>("Manufacturing");
  const [isCompareOpen, setIsCompareOpen] = useState(false);
  const [isSubscribeOpen, setIsSubscribeOpen] = useState(false);

  const handleSearch = (query: string) => {
    setActiveModal("ai_results");
    setModalData({
      businessType: query,
      state: "All India",
      turnover: "Any",
    });
  };

  const handleCheckEligible = (filters: {
    businessType: string;
    state: string;
    turnover: string;
    employees: string;
  }) => {
    setActiveModal("ai_results");
    setSelectedCategory(filters.businessType);
    setModalData(filters);
  };

  const handleSelectCategory = (category: string) => {
    setSelectedCategory(category);
    setActiveModal("ai_results");
    setModalData({
      businessType: category,
      state: "All India",
      turnover: "All Ranges",
    });
  };

  const handleApplyScheme = (schemeName: string, schemeSlug?: string) => {
    const slug = schemeSlug || schemeName.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
    setActiveModal(`apply_${slug}`);
    setModalData({
      title: `Apply for ${schemeName} Scheme`,
      scheme: schemeName,
      slug: slug,
    });
  };

  const handleTrackApplication = (appIdOrItem?: any) => {
    setActiveModal("tracker");
    setModalData(appIdOrItem || "APP-8921");
  };

  const handleOpenTool = (toolName: string) => {
    setActiveModal(toolName);
  };

  const handleSelectState = (stateName: string) => {
    setActiveModal("ai_results");
    setModalData({
      businessType: "All MSME Categories",
      state: stateName,
      turnover: "State Specific Schemes",
      slug: `state-${stateName.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-")}`,
    });
  };

  const handleReadNews = (newsTitle: string) => {
    const slug = "news-" + newsTitle.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").slice(0, 40);
    setActiveModal("consultation");
    setModalData({
      title: `Advisory on: ${newsTitle}`,
      slug: slug,
    });
  };

  const handleBookConsultation = () => {
    setActiveModal("consultation");
    setModalData({
      title: "Book a Free 1-on-1 MSME Consultation",
      slug: "business-suchna-consultation",
    });
  };

  const handleRegisterEvent = (eventName: string) => {
    const slug = "event-" + eventName.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").slice(0, 40);
    setActiveModal("consultation");
    setModalData({
      title: `Register for: ${eventName}`,
      slug: slug,
    });
  };

  const handleDownloadResource = (resourceName: string) => {
    const slug = "resource-" + resourceName.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").slice(0, 40);
    setActiveModal("consultation");
    setModalData({
      title: `Download Resource: ${resourceName}`,
      slug: slug,
    });
  };

  const handleBlogConsultation = (topic?: string) => {
    const slug = topic
      ? "blog-" + topic.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").slice(0, 40)
      : "business-suchna-blog-advisory";
    setActiveModal("consultation");
    setModalData({
      title: topic ? `Expert Advisory: ${topic}` : "Book a Free 1-on-1 MSME Consultation",
      slug: slug,
    });
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col font-sans pt-[72px] sm:pt-[80px] lg:pt-[88px]">
      
      {/* 1. Hero Section with AI Scheme Finder Form */}
      <SuchnaHero
        onSearch={handleSearch}
        onCheckEligible={handleCheckEligible}
      />

      {/* 2. Breaking News Ticker Bar (Below Hero) */}
      <BreakingTicker />

      {/* 3. 5 Impact Stats Band */}
      <SuchnaStats />

      {/* 3.5 Live Government Notification Engine & What's New Today Feed */}
      <LiveWhatsNewFeed
        onApplyScheme={handleApplyScheme}
        onOpenSubscribeModal={() => setIsSubscribeOpen(true)}
      />

      {/* 4. Explore MSME Schemes & Support by Category */}
      <SuchnaCategories
        onSelectCategory={handleSelectCategory}
        activeCategory={selectedCategory}
      />

      {/* 5. Featured Scheme Showcase Banner (PMEGP) */}
      <FeaturedScheme onApply={handleApplyScheme} />

      {/* 6. Top Government Schemes + Track Your Applications Grid */}
      <SchemesAndTracker
        onApply={handleApplyScheme}
        onTrack={handleTrackApplication}
        onOpenCompare={() => setIsCompareOpen(true)}
      />

      {/* 7. Business Tools & Calculators Grid */}
      <BusinessTools onOpenTool={handleOpenTool} />

      {/* 8. Latest MSME News & Updates + Schemes Across India Map */}
      <NewsAndStates
        onSelectState={handleSelectState}
        onReadNews={handleReadNews}
      />

      {/* 8.5 MSME Knowledge Hub & Scheme Playbooks Blog Carousel */}
      <SuchnaBlogCarousel blogs={blogs} onConsultation={handleBlogConsultation} />

      {/* 9. 3-Column Bottom Row: Success Stories, Events & Resources */}
      <SuchnaBottomRow
        onRegisterEvent={handleRegisterEvent}
        onDownloadResource={handleDownloadResource}
      />

      {/* 10. Bottom Consultation CTA Banner */}
      <SuchnaCTA onBookConsultation={handleBookConsultation} />

      {/* Interactive Modal Dialogs */}
      <CalculatorModals
        activeModal={activeModal}
        modalData={modalData}
        onClose={() => {
          setActiveModal(null);
          setModalData(null);
        }}
      />

      {/* Scheme Comparison Modal */}
      <SchemeComparisonModal
        isOpen={isCompareOpen}
        onClose={() => setIsCompareOpen(false)}
        onApplyScheme={handleApplyScheme}
      />

      {/* Real-Time Notification & WhatsApp Alerts Subscription Modal */}
      <NotificationSubscriptionModal
        isOpen={isSubscribeOpen}
        onClose={() => setIsSubscribeOpen(false)}
      />

    </div>
  );
}
