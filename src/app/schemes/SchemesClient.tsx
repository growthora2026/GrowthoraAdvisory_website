"use client";

import { useState } from "react";
import { SchemesHeroSection } from "@/components/schemes/SchemesHeroSection";
// import { Trustbar } from "@/components/schemes/Trustbar";
import { SchemeFinder } from "@/components/schemes/SchemeFinder";
import { CategoriesSection } from "@/components/schemes/CategoriesSection";
import { SchemesGrid } from "@/components/schemes/SchemesGrid";
import { SupportSection } from "@/components/schemes/SupportSection";
import { SuccessStories } from "@/components/schemes/SuccessStories";
import { CtaSection } from "@/components/schemes/CtaSection";
import { ConsultationModal } from "@/components/schemes/ConsultationModal";
import { SCHEMES, Scheme } from "@/data/schemesData";

export function SchemesClient() {
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [filteredSchemes, setFilteredSchemes] = useState<Scheme[]>(SCHEMES);
  const [activeFilters, setActiveFilters] = useState<{
    lookingFor: string;
    businessType: string;
    fundingAmount: string;
  } | null>(null);

  const handleFinderFilter = (
    filters: {
      lookingFor: string;
      businessType: string;
      fundingAmount: string;
    },
    matches: Scheme[]
  ) => {
    setActiveFilters(filters);
    setSelectedCategory(null);
    setFilteredSchemes(matches.length > 0 ? matches : SCHEMES);
  };

  const handleResetFilters = () => {
    setActiveFilters(null);
    setSelectedCategory(null);
    setFilteredSchemes(SCHEMES);
  };

  const handleFindSchemeClick = () => {
    const finderEl = document.getElementById("finder");
    finderEl?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFA]">
      <main className="flex-1">
        {/* 1. Hero Section */}
        <SchemesHeroSection
          onFindScheme={handleFindSchemeClick}
          onOpenConsultation={() => setIsConsultationOpen(true)}
        />

        {/* 2. Trustbar (hidden — already covered in SchemesHeroSection) */}
        {/* <Trustbar /> */}

        {/* 3. Interactive 3-Step Scheme Finder */}
        <SchemeFinder onFilterChange={handleFinderFilter} />

        {/* 4. 8-Category Browse Grid */}
        <CategoriesSection
          selectedCategory={selectedCategory}
          onSelectCategory={(catId) => {
            setSelectedCategory(catId);
            setActiveFilters(null);
            if (catId) {
              setFilteredSchemes(SCHEMES.filter((s) => s.categories.includes(catId)));
            } else {
              setFilteredSchemes(SCHEMES);
            }
          }}
        />

        {/* 5. Featured Schemes Showcase Grid + Active Filter Banner + Help Strip */}
        <SchemesGrid
          schemes={filteredSchemes}
          onOpenConsultation={() => setIsConsultationOpen(true)}
          selectedCategory={selectedCategory}
          activeFilters={activeFilters}
          onResetFilters={handleResetFilters}
        />

        {/* 6. End-to-End Support Section */}
        <SupportSection onOpenConsultation={() => setIsConsultationOpen(true)} />

        {/* 7. Success Stories & Testimonials */}
        <SuccessStories />

        {/* 8. Conversion CTA Section */}
        <CtaSection onOpenConsultation={() => setIsConsultationOpen(true)} />
      </main>

      {/* Free Consultation Booking Modal */}
      <ConsultationModal
        isOpen={isConsultationOpen}
        onClose={() => setIsConsultationOpen(false)}
      />
    </div>
  );
}
