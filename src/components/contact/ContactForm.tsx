"use client";

import { useState } from "react";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Briefcase,
  MessageSquare,
  Send,
  Loader2,
  CheckCircle2,
  Shield,
  Headphones,
  PhoneCall,
  Sparkles,
} from "lucide-react";
import { SITE } from "@/lib/site";

const INDIAN_STATES = [
  "Gujarat",
  "Rajasthan",
  "Karnataka",
  "Maharashtra",
  "Delhi NCR",
  "Uttar Pradesh",
  "Madhya Pradesh",
  "Tamil Nadu",
  "Telangana",
  "Andhra Pradesh",
  "Haryana",
  "Punjab",
  "West Bengal",
  "Kerala",
  "Bihar",
  "Odisha",
  "Assam",
  "Goa",
  "Jharkhand",
  "Chhattisgarh",
  "Himachal Pradesh",
  "Uttarakhand",
  "Other States / UT",
];

const SERVICES_LIST = [
  "MSME Loan & Finance Funding (PMEGP, CGTMSE, Mudra)",
  "Government Subsidy & Schemes (PMFME, CLCSS, RIPS)",
  "Business & Company Registration (Udyam, GST, Pvt Ltd)",
  "Quality Certifications (ISO, ZED, FSSAI, Startup India)",
  "Brand Identity, Website & Growth Marketing",
  "Legal, CA & Post-Registration Compliance",
  "SME & Mainboard IPO Readiness Advisory",
  "Business Valuation & Financial Modeling",
  "General Business Consulting & Growth Assessment",
];

export function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    state: "",
    service: "",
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
      setError("Please enter your full name (at least 2 characters).");
      return;
    }

    if (!cleanEmail || !emailRegex.test(cleanEmail)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (!cleanPhone || cleanPhone.length !== 10 || !/^[6-9]\d{9}$/.test(cleanPhone)) {
      setError("Please enter a valid 10-digit mobile number starting with 6, 7, 8, or 9.");
      return;
    }

    if (!formData.state) {
      setError("Please select your state.");
      return;
    }

    if (!formData.service) {
      setError("Please select the service required.");
      return;
    }

    setLoading(true);

    const formPayload = new FormData(e.currentTarget);

    const data = {
      name: cleanName,
      email: cleanEmail,
      phone: cleanPhone,
      company: `State: ${formData.state}`,
      stage: formData.service,
      message: `State: ${formData.state} | Service: ${formData.service} \n\nMessage: ${formData.message || "None"}`,
      formName: "Contact Us Page Form",
      sourceUrl: typeof window !== "undefined" ? window.location.href : "/contact",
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
        throw new Error(errorData.error || "Failed to submit message. Please try again.");
      }

      setSuccess(true);
    } catch (err: any) {
      setError(err?.message || "Something went wrong. Please try again or reach us on WhatsApp/Call.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="rounded-3xl bg-white p-6 sm:p-8 lg:p-10 shadow-xl border border-orange-100/60 transition-shadow hover:shadow-2xl relative">
      {/* Card Header */}
      <div className="border-b border-slate-100 pb-6 mb-7">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-orange-500 mb-1.5">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Priority Turnaround In Under 24h</span>
        </div>
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0D1836] tracking-tight">
          Send us a Message
        </h2>
        <p className="mt-1.5 text-sm sm:text-base text-slate-500">
          Fill out this form and our senior consultant will get back to you within 24 hours.
        </p>

        {/* Quick Help Badges */}
        <div className="mt-4 flex flex-wrap items-center gap-2 sm:gap-3">
          <a
            href={`tel:${SITE.phone.replace(/\s/g, "")}`}
            className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 hover:bg-blue-100 transition-colors border border-blue-200/60"
          >
            <Headphones className="w-3.5 h-3.5 text-blue-600" />
            <span>Helpline: {SITE.phone}</span>
          </a>
          <a
            href={`tel:${SITE.tollFree.replace(/\s/g, "")}`}
            className="inline-flex items-center gap-1.5 rounded-full bg-orange-50 px-3 py-1.5 text-xs font-semibold text-orange-700 hover:bg-orange-100 transition-colors border border-orange-200/60"
          >
            <PhoneCall className="w-3.5 h-3.5 text-orange-600" />
            <span>Toll-Free: {SITE.tollFree}</span>
          </a>
        </div>
      </div>

      {success ? (
        <div className="py-12 px-4 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-orange-100 text-orange-600 mb-5 animate-bounce">
            <CheckCircle2 className="h-9 w-9" />
          </div>
          <h3 className="font-display text-2xl font-bold text-[#0D1836]">
            Message Sent Successfully!
          </h3>
          <p className="mt-3 text-slate-600 max-w-md mx-auto text-sm sm:text-base leading-relaxed">
            Thank you, <strong>{formData.name}</strong>. We have received your query for <strong>{formData.service}</strong>. One of our senior advisors will reach out to you within 24 hours.
          </p>
          <div className="mt-8">
            <button
              onClick={() => {
                setSuccess(false);
                setFormData({
                  name: "",
                  email: "",
                  phone: "",
                  state: "",
                  service: "",
                  message: "",
                });
              }}
              className="inline-flex items-center justify-center rounded-xl bg-[#0D1836] px-6 py-3 text-sm font-semibold text-white hover:bg-orange-500 transition-all cursor-pointer shadow-md"
            >
              Send Another Message
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Honeypot */}
          <input type="text" name="botcheck" className="hidden" style={{ display: "none" }} />

          {error && (
            <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700 animate-fade-in">
              {error}
            </div>
          )}

          {/* Full Name */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#0D1836] mb-1.5">
              Your Name <span className="text-orange-500">*</span>
            </label>
            <div className="relative">
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-slate-400">
                <User className="h-4.5 w-4.5" />
              </div>
              <input
                type="text"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your full name"
                className="w-full rounded-xl border border-slate-200 bg-[#fffaf5]/70 py-3.5 pl-11 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-orange-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-orange-500/15 transition-all font-medium"
              />
            </div>
          </div>

          {/* Email Address */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#0D1836] mb-1.5">
              Email Address <span className="text-orange-500">*</span>
            </label>
            <div className="relative">
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-slate-400">
                <Mail className="h-4.5 w-4.5" />
              </div>
              <input
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="yourname@example.com"
                className="w-full rounded-xl border border-slate-200 bg-[#fffaf5]/70 py-3.5 pl-11 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-orange-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-orange-500/15 transition-all font-medium"
              />
            </div>
          </div>

          {/* Phone Number */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="block text-xs font-bold uppercase tracking-wider text-[#0D1836]">
                Phone Number <span className="text-orange-500">*</span>
              </label>
              <span className="text-[11px] font-medium text-slate-400">
                {formData.phone.length}/10 digits
              </span>
            </div>
            <div className="relative flex items-center">
              <span className="absolute left-3.5 flex items-center gap-1 text-xs font-bold text-slate-700 bg-orange-100/70 px-2 py-1.5 rounded-lg border border-orange-200/60 select-none">
                <Phone className="w-3 h-3 text-orange-600" />
                +91
              </span>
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
                placeholder="10 digit mobile number"
                className="w-full rounded-xl border border-slate-200 bg-[#fffaf5]/70 py-3.5 pl-20 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-orange-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-orange-500/15 transition-all font-medium"
              />
            </div>
          </div>

          {/* State Dropdown */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#0D1836] mb-1.5">
              State <span className="text-orange-500">*</span>
            </label>
            <div className="relative">
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-slate-400">
                <MapPin className="h-4.5 w-4.5" />
              </div>
              <select
                name="state"
                required
                value={formData.state}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-200 bg-[#fffaf5]/70 py-3.5 pl-11 pr-10 text-sm text-slate-900 focus:border-orange-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-orange-500/15 transition-all font-medium appearance-none cursor-pointer"
              >
                <option value="">Select Your State *</option>
                {INDIAN_STATES.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-4 text-slate-400">
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
          </div>

          {/* Service Required Dropdown */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#0D1836] mb-1.5">
              Service Required <span className="text-orange-500">*</span>
            </label>
            <div className="relative">
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-slate-400">
                <Briefcase className="h-4.5 w-4.5" />
              </div>
              <select
                name="service"
                required
                value={formData.service}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-200 bg-[#fffaf5]/70 py-3.5 pl-11 pr-10 text-sm text-slate-900 focus:border-orange-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-orange-500/15 transition-all font-medium appearance-none cursor-pointer"
              >
                <option value="">Select a service *</option>
                {SERVICES_LIST.map((srv) => (
                  <option key={srv} value={srv}>
                    {srv}
                  </option>
                ))}
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-4 text-slate-400">
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
          </div>

          {/* Your Message */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#0D1836] mb-1.5">
              Your Message (Optional)
            </label>
            <div className="relative">
              <div className="pointer-events-none absolute top-3.5 left-0 flex items-center pl-4 text-slate-400">
                <MessageSquare className="h-4.5 w-4.5" />
              </div>
              <textarea
                name="message"
                rows={3}
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell us about your loan/scheme requirements, timeline, or current business bottlenecks..."
                className="w-full rounded-xl border border-slate-200 bg-[#fffaf5]/70 py-3 pl-11 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-orange-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-orange-500/15 transition-all font-medium resize-none"
              />
            </div>
          </div>

          {/* Security & Verification Card */}
          <div className="flex items-center justify-between rounded-xl bg-orange-50/50 border border-orange-100 px-4 py-3">
            <div className="flex items-center gap-2.5">
              <Shield className="w-5 h-5 text-orange-600 shrink-0" />
              <div className="text-xs text-slate-600">
                <span className="font-bold text-[#0D1836]">256-Bit SSL Encryption</span>
                <span className="hidden sm:inline"> • 100% Confidential Data Handling</span>
              </div>
            </div>
            <div className="text-[10px] font-semibold tracking-wider uppercase text-orange-600 bg-white px-2 py-1 rounded border border-orange-200">
              Verified
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="group relative w-full overflow-hidden rounded-xl bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 py-4 px-6 font-display text-base font-bold text-white shadow-[0_8px_25px_rgba(249,115,22,0.28)] transition-all duration-300 hover:shadow-[0_12px_30px_rgba(249,115,22,0.4)] hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer"
          >
            <div className="relative z-10 flex items-center justify-center gap-2">
              {loading ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" />
                  <span>Submitting Message...</span>
                </>
              ) : (
                <>
                  <Send className="h-4.5 w-4.5 transition-transform group-hover:translate-x-0.5" />
                  <span>Send Message</span>
                </>
              )}
            </div>
            <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
          </button>

          {/* Privacy Note */}
          <p className="text-center text-[11px] text-slate-500 font-medium">
            We respect your privacy. Your information is 100% secure with us.
          </p>
        </form>
      )}
    </div>
  );
}
