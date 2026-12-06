"use client";

import React, { useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Play, Volume2, ShieldCheck } from "lucide-react";

interface VideoModalProps {
  isOpen: boolean;
  onClose: () => void;
  videoUrl?: string;
  title: string;
  company?: string;
  category?: string;
  fundingAmount?: string;
}

export function VideoModal({
  isOpen,
  onClose,
  videoUrl,
  title,
  company,
  category,
  fundingAmount,
}: VideoModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 md:p-10">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#070D1E]/85 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="relative w-full max-w-4xl overflow-hidden rounded-3xl bg-[#0D1836] border border-white/15 shadow-2xl z-10 flex flex-col"
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-[#0A122A]">
              <div>
                <div className="flex items-center gap-2">
                  {category && (
                    <span className="px-2.5 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider bg-orange-500/20 text-orange-400 border border-orange-500/30">
                      {category}
                    </span>
                  )}
                  {fundingAmount && (
                    <span className="px-2.5 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                      Funding: {fundingAmount}
                    </span>
                  )}
                </div>
                <h3 className="mt-1 font-display text-base sm:text-lg font-bold text-white">
                  {title} {company ? `— ${company}` : ""}
                </h3>
              </div>

              <button
                onClick={onClose}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white hover:bg-orange-500 hover:text-white transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Video Player Frame / Video Element */}
            <div className="relative aspect-video w-full bg-black flex items-center justify-center">
              {videoUrl ? (
                <video
                  src={videoUrl}
                  controls
                  autoPlay
                  className="w-full h-full object-contain"
                />
              ) : (
                <div className="relative w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-[#0D1836] to-black p-6 text-center">
                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-xl shadow-orange-500/30 mb-4 animate-pulse">
                    <Play className="h-9 w-9 ml-1" />
                  </div>
                  <h4 className="font-display text-xl font-bold text-white max-w-md">
                    {title}
                  </h4>
                  <p className="mt-2 text-xs sm:text-sm text-slate-400 max-w-sm">
                    Success story video will play here once video file is linked.
                  </p>
                </div>
              )}
            </div>

            {/* Bottom info footer */}
            <div className="px-6 py-3.5 bg-[#0A122A] border-t border-white/10 flex flex-wrap items-center justify-between text-xs text-slate-400">
              <span className="flex items-center gap-1.5 text-emerald-400 font-semibold">
                <ShieldCheck className="h-4 w-4" /> Verified Client Case Study
              </span>
              <span>Growthora Advisory Private Limited</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
