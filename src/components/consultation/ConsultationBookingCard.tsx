"use client";

import React, { useState } from "react";
import { motion } from "motion/react";
import { ArrowRight, Loader2, CheckCircle2, ShieldCheck, Sparkles } from "lucide-react";

const BUSINESS_STAGES = [
  "Pre-revenue / Idea stage",
  "Early revenue & validation (0 - 50L)",
  "Growth stage & scaling (50L - 5 Cr)",
  "Established enterprise (5 Cr+)",
];

export function ConsultationBookingCard() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    company: "",
    stage: "Pre-revenue / Idea stage",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (error) setError("");
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    const cleanName = formData.name.trim();
    const cleanPhone = formData.phone.replace(/\D/g, "");
    const cleanEmail = formData.email.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;

    if (!cleanName || cleanName.length < 2) {
      setError("Please enter your full name.");
      return;
    }

    if (!cleanPhone || cleanPhone.length !== 10 || !/^[6-9]\d{9}$/.test(cleanPhone)) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }

    if (!cleanEmail || !emailRegex.test(cleanEmail)) {
      setError("Please enter a valid email address.");
      return;
    }

    setLoading(true);

    const formPayload = new FormData(e.currentTarget);

    const data = {
      name: cleanName,
      phone: cleanPhone,
      email: cleanEmail,
      company: formData.company || "Not Provided",
      stage: formData.stage,
      message: formData.message || "Consultation Request",
      formName: "Book a Consultation Page Form",
      sourceUrl: typeof window !== "undefined" ? window.location.href : "/book-a-consultation",
      botcheck: formPayload.get("botcheck"),
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.error || "Failed to submit booking request.");
      }

      setSuccess(true);
    } catch (err: any) {
      setError(err?.message || "Something went wrong. Please try again or reach out directly.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="relative rounded-[30px] bg-white/95 backdrop-blur-xl p-7 sm:p-9 shadow-[0_20px_50px_-10px_rgba(31,26,58,0.08)] border border-[#ebdcd0]"
    >
      {/* 3D Top Corner Glow Accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 -left-10 w-40 h-40 bg-orange-200/40 rounded-full blur-2xl"
      />

      <div className="relative border-b border-slate-100 pb-5 mb-6">
        <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#1F1A3A] tracking-tight flex items-center gap-2.5">
          <span>Request a consultation.</span>
        </h2>
        <p className="mt-1 text-xs sm:text-sm text-slate-500">
          Fill this form and we&apos;ll confirm a time within one working day.
        </p>
      </div>

      {success ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="py-12 px-4 text-center"
        >
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 mb-5 shadow-lg shadow-emerald-500/20">
            <CheckCircle2 className="h-9 w-9" />
          </div>
          <h3 className="font-display text-2xl font-bold text-[#1F1A3A]">
            Consultation Request Received!
          </h3>
          <p className="mt-3 text-slate-600 max-w-md mx-auto text-sm sm:text-base leading-relaxed">
            Thank you, <strong>{formData.name}</strong>. We will review your requirements and get in touch within one working day to confirm your preferred consultation slot.
          </p>
          <div className="mt-8">
            <button
              onClick={() => {
                setSuccess(false);
                setFormData({
                  name: "",
                  phone: "",
                  email: "",
                  company: "",
                  stage: "Pre-revenue / Idea stage",
                  message: "",
                });
              }}
              className="inline-flex items-center justify-center rounded-xl bg-[#1F1A3A] px-6 py-3 text-sm font-semibold text-white hover:bg-orange-600 transition-all cursor-pointer shadow-md"
            >
              Book Another Slot
            </button>
          </div>
        </motion.div>
      ) : (
        <form onSubmit={handleSubmit} className="relative space-y-4 sm:space-y-4.5">
          {/* Honeypot */}
          <input type="text" name="botcheck" className="hidden" style={{ display: "none" }} />

          {error && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-xl border border-red-200 bg-red-50 p-3.5 text-xs font-semibold text-red-700"
            >
              {error}
            </motion.div>
          )}

          {/* Full Name */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
              Full Name <span className="text-[#EA580C]">*</span>
            </label>
            <input
              type="text"
              name="name"
              required
              value={formData.name}
              onChange={handleChange}
              placeholder="Your full name"
              className="w-full rounded-xl border border-slate-200 bg-[#FAF6F0]/60 py-3 px-4 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-orange-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-orange-500/15 transition-all shadow-2xs"
            />
          </div>

          {/* Phone & Email Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Phone */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                Phone <span className="text-[#EA580C]">*</span>
              </label>
              <div className="relative flex items-center">
                <input
                  type="tel"
                  name="phone"
                  required
                  inputMode="numeric"
                  maxLength={10}
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      phone: e.target.value.replace(/\D/g, "").slice(0, 10),
                    })
                  }
                  placeholder="98765 43210"
                  className="w-full rounded-xl border border-slate-200 bg-[#FAF6F0]/60 py-3 px-4 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-orange-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-orange-500/15 transition-all font-medium shadow-2xs"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                Email <span className="text-[#EA580C]">*</span>
              </label>
              <input
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="you@business.in"
                className="w-full rounded-xl border border-slate-200 bg-[#FAF6F0]/60 py-3 px-4 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-orange-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-orange-500/15 transition-all shadow-2xs"
              />
            </div>
          </div>

          {/* Company Name */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
              Company Name
            </label>
            <input
              type="text"
              name="company"
              value={formData.company}
              onChange={handleChange}
              placeholder="Your company's full name"
              className="w-full rounded-xl border border-slate-200 bg-[#FAF6F0]/60 py-3 px-4 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-orange-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-orange-500/15 transition-all shadow-2xs"
            />
          </div>

          {/* Business Stage */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
              Business Stage
            </label>
            <div className="relative">
              <select
                name="stage"
                value={formData.stage}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-200 bg-[#FAF6F0]/60 py-3 px-4 pr-10 text-xs sm:text-sm text-slate-900 focus:border-orange-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-orange-500/15 transition-all appearance-none cursor-pointer shadow-2xs"
              >
                {BUSINESS_STAGES.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3.5 text-slate-400">
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
          </div>

          {/* What do you need help with? */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
              What do you need help with?
            </label>
            <textarea
              name="message"
              rows={3}
              value={formData.message}
              onChange={handleChange}
              placeholder="Funding, registration, compliance, branding, growth, or legal support."
              className="w-full rounded-xl border border-slate-200 bg-[#FAF6F0]/60 py-3 px-4 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-orange-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-orange-500/15 transition-all resize-none shadow-2xs"
            />
          </div>

          {/* Bottom Action Row with 3D Shimmer Button */}
          <div className="pt-2 flex flex-col sm:flex-row items-center gap-4">
            <motion.button
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98, y: 0 }}
              type="submit"
              disabled={loading}
              className="group relative w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 via-orange-600 to-amber-600 py-3.5 px-8 font-display text-sm font-bold text-white shadow-[0_10px_25px_-5px_rgba(234,88,12,0.4)] hover:shadow-[0_15px_30px_-5px_rgba(234,88,12,0.5)] transition-all duration-300 disabled:opacity-70 cursor-pointer shrink-0 overflow-hidden"
            >
              {/* 3D Button Shimmer Beam */}
              <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/25 to-transparent ease-in-out" />

              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Submitting...</span>
                </>
              ) : (
                <>
                  <span>Book consultation</span>
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
                </>
              )}
            </motion.button>

            <div className="flex items-center gap-2 text-[11px] text-slate-500 leading-tight">
              <ShieldCheck className="h-5 w-5 text-emerald-600 shrink-0" />
              <span>
                Your information is confidential and used only to schedule this consultation.
              </span>
            </div>
          </div>
        </form>
      )}
    </motion.div>
  );
}
