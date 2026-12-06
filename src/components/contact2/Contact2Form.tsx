"use client";

import { useState } from "react";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Briefcase,
  MessageSquare,
  ArrowRight,
  Loader2,
  CheckCircle2,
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

export function Contact2Form() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    state: "",
    service: "",
    message: "",
    agreed: true,
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    if (type === "checkbox") {
      const { checked } = e.target as HTMLInputElement;
      setFormData({ ...formData, [name]: checked });
    } else {
      setFormData({ ...formData, [name]: value });
    }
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

    if (!formData.agreed) {
      setError("Please agree to be contacted for advisory services.");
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
      formName: "Contact Us 2 Form",
      sourceUrl: typeof window !== "undefined" ? window.location.href : "/contact-2",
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
    <div className="rounded-3xl bg-white p-7 sm:p-9 shadow-lg border border-[#ebdcd0] relative">
      {/* Header */}
      <div className="border-b border-slate-100 pb-5 mb-6">
        <div className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-orange-600 mb-1">
          <Sparkles className="w-3.5 h-3.5" />
          <span>PRIORITY TURNAROUND IN UNDER 24H</span>
        </div>
        <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#1F1A3A] tracking-tight">
          Send us a Message
        </h2>
        <p className="mt-1 text-xs sm:text-sm text-slate-500">
          Fill out this form and our senior consultant will get back to you within 24 hours.
        </p>

        {/* Quick Help Badges */}
        <div className="mt-4 flex flex-wrap items-center gap-2 sm:gap-3">
          <a
            href={`tel:${SITE.phone.replace(/\s/g, "")}`}
            className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 hover:bg-blue-100 transition-colors border border-blue-200/60"
          >
            <Headphones className="w-3.5 h-3.5 text-blue-600" />
            <span>Helpline: {SITE.phone}</span>
          </a>
          <a
            href={`tel:${SITE.tollFree.replace(/\s/g, "")}`}
            className="inline-flex items-center gap-1.5 rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold text-orange-700 hover:bg-orange-100 transition-colors border border-orange-200/60"
          >
            <PhoneCall className="w-3.5 h-3.5 text-orange-600" />
            <span>Toll-Free Number: {SITE.tollFree}</span>
          </a>
        </div>
      </div>

      {success ? (
        <div className="py-12 px-4 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 mb-5 animate-bounce">
            <CheckCircle2 className="h-9 w-9" />
          </div>
          <h3 className="font-display text-2xl font-bold text-[#1F1A3A]">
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
                  agreed: true,
                });
              }}
              className="inline-flex items-center justify-center rounded-xl bg-[#1F1A3A] px-6 py-3 text-sm font-semibold text-white hover:bg-orange-600 transition-all cursor-pointer shadow-md"
            >
              Send Another Message
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-4.5">
          {/* Honeypot */}
          <input type="text" name="botcheck" className="hidden" style={{ display: "none" }} />

          {error && (
            <div className="rounded-xl border border-red-200 bg-red-50 p-3.5 text-xs font-semibold text-red-700">
              {error}
            </div>
          )}

          {/* Full Name */}
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1">
              YOUR NAME <span className="text-orange-500">*</span>
            </label>
            <div className="relative">
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                <User className="h-4 w-4" />
              </div>
              <input
                type="text"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your full name"
                className="w-full rounded-xl border border-slate-200 bg-[#FAF6F0]/50 py-3 pl-10 pr-4 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-orange-500 focus:bg-white focus:outline-none focus:ring-3 focus:ring-orange-500/15 transition-all"
              />
            </div>
          </div>

          {/* Email Address */}
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1">
              EMAIL ADDRESS <span className="text-orange-500">*</span>
            </label>
            <div className="relative">
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                <Mail className="h-4 w-4" />
              </div>
              <input
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="yourname@example.com"
                className="w-full rounded-xl border border-slate-200 bg-[#FAF6F0]/50 py-3 pl-10 pr-4 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-orange-500 focus:bg-white focus:outline-none focus:ring-3 focus:ring-orange-500/15 transition-all"
              />
            </div>
          </div>

          {/* Phone Number */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700">
                PHONE NUMBER <span className="text-orange-500">*</span>
              </label>
              <span className="text-[10px] font-semibold text-slate-400">
                {formData.phone.length}/10 digits
              </span>
            </div>
            <div className="relative flex items-center">
              <span className="absolute left-3 flex items-center gap-1 text-xs font-bold text-slate-700 bg-orange-100/70 px-2 py-1 rounded-md border border-orange-200/60 select-none">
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
                className="w-full rounded-xl border border-slate-200 bg-[#FAF6F0]/50 py-3 pl-18 pr-4 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-orange-500 focus:bg-white focus:outline-none focus:ring-3 focus:ring-orange-500/15 transition-all font-medium"
              />
            </div>
          </div>

          {/* State Dropdown */}
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1">
              STATE <span className="text-orange-500">*</span>
            </label>
            <div className="relative">
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                <MapPin className="h-4 w-4" />
              </div>
              <select
                name="state"
                required
                value={formData.state}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-200 bg-[#FAF6F0]/50 py-3 pl-10 pr-9 text-xs sm:text-sm text-slate-900 focus:border-orange-500 focus:bg-white focus:outline-none focus:ring-3 focus:ring-orange-500/15 transition-all appearance-none cursor-pointer"
              >
                <option value="">Select Your State *</option>
                {INDIAN_STATES.map((st) => (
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

          {/* Service Required Dropdown */}
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1">
              SERVICE REQUIRED <span className="text-orange-500">*</span>
            </label>
            <div className="relative">
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                <Briefcase className="h-4 w-4" />
              </div>
              <select
                name="service"
                required
                value={formData.service}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-200 bg-[#FAF6F0]/50 py-3 pl-10 pr-9 text-xs sm:text-sm text-slate-900 focus:border-orange-500 focus:bg-white focus:outline-none focus:ring-3 focus:ring-orange-500/15 transition-all appearance-none cursor-pointer"
              >
                <option value="">Select a service *</option>
                {SERVICES_LIST.map((srv) => (
                  <option key={srv} value={srv}>
                    {srv}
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

          {/* Your Message */}
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1">
              YOUR MESSAGE (OPTIONAL)
            </label>
            <div className="relative">
              <div className="pointer-events-none absolute top-3 left-0 flex items-center pl-3.5 text-slate-400">
                <MessageSquare className="h-4 w-4" />
              </div>
              <textarea
                name="message"
                rows={3}
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell us about your loan/scheme requirements, funding, or current business bottlenecks..."
                className="w-full rounded-xl border border-slate-200 bg-[#FAF6F0]/50 py-2.5 pl-10 pr-4 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-orange-500 focus:bg-white focus:outline-none focus:ring-3 focus:ring-orange-500/15 transition-all resize-none"
              />
            </div>
          </div>

          {/* Agreement Checkbox */}
          <div className="flex items-start gap-2.5 pt-1">
            <input
              type="checkbox"
              id="agreed"
              name="agreed"
              checked={formData.agreed}
              onChange={handleChange}
              className="mt-0.5 h-4 w-4 rounded border-slate-300 text-orange-600 focus:ring-orange-500 cursor-pointer accent-orange-600"
            />
            <label htmlFor="agreed" className="text-xs text-slate-600 cursor-pointer select-none">
              I agree to be contacted by Growthora for advisory services.
            </label>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="group relative w-full overflow-hidden rounded-xl bg-gradient-to-r from-orange-500 via-orange-600 to-amber-600 py-3.5 px-6 font-display text-base font-bold text-white shadow-md shadow-orange-500/25 transition-all duration-300 hover:shadow-lg hover:shadow-orange-500/35 hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" />
                <span>Submitting Message...</span>
              </>
            ) : (
              <>
                <span>Send Message</span>
                <ArrowRight className="h-4.5 w-4.5 transition-transform group-hover:translate-x-1" />
              </>
            )}
          </button>

          {/* Privacy Note */}
          <p className="text-center text-[11px] text-slate-400 font-medium pt-1">
            We respect your privacy. Your information is 100% secure with us.
          </p>
        </form>
      )}
    </div>
  );
}
