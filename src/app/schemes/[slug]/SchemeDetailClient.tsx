"use client";

import { useState } from "react";
import { SchemePageData } from "@/data/schemeDetailPagesData";
import { SchemeDetailPage } from "@/components/schemes/SchemeDetailPage";
import { ConsultationModal } from "@/components/schemes/ConsultationModal";

export function SchemeDetailClient({ pageData }: { pageData: SchemePageData }) {
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);

  return (
    <>
      <SchemeDetailPage
        pageData={pageData}
        onOpenConsultation={() => setIsConsultationOpen(true)}
      />
      <ConsultationModal
        isOpen={isConsultationOpen}
        onClose={() => setIsConsultationOpen(false)}
        defaultScheme={pageData.title}
      />
    </>
  );
}
