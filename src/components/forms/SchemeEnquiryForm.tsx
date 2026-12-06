"use client";

import { useState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";

export function SchemeEnquiryForm({ schemeName }: { schemeName: string }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    const cleanName = name.trim();
    const cleanPhone = phone.replace(/\D/g, "");
    const cleanEmail = email.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;

    if (!cleanName || cleanName.length < 2) {
      setError("Please enter your Full Name (at least 2 characters).");
      return;
    }

    if (!cleanPhone || cleanPhone.length !== 10 || !/^[6-9]\d{9}$/.test(cleanPhone)) {
      setError("Please enter a valid 10-digit mobile number starting with 6, 7, 8, or 9.");
      return;
    }

    if (!cleanEmail || !emailRegex.test(cleanEmail)) {
      setError("Please enter a valid email address (e.g. name@company.com).");
      return;
    }

    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const data = {
      name: cleanName,
      phone: cleanPhone,
      email: cleanEmail,
      formName: `Scheme Enquiry: ${schemeName}`,
      stage: "Govt Scheme Enquiry",
      message: `Enquiry for Scheme: ${schemeName}`,
      sourceUrl: typeof window !== "undefined" ? window.location.href : `/govtschemes`,
      botcheck: formData.get("botcheck"),
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const resData = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(resData.error || "Failed to submit form");
      }

      setSuccess(true);
    } catch (err: any) {
      setError(err?.message || "Something went wrong. Please try again or contact us directly.");
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="flex flex-col items-center justify-center text-center p-6 bg-green-50/50 border border-green-100 rounded-2xl">
        <div className="w-16 h-16 bg-green-100 text-green-500 rounded-full flex items-center justify-center mb-4">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <h4 className="text-xl font-bold text-slate-900 mb-2">Request Received!</h4>
        <p className="text-sm text-slate-600">
          Thank you for your interest in <strong>{schemeName}</strong>. One of our expert consultants will contact you shortly.
        </p>
      </div>
    );
  }

  return (
    <form className="space-y-5" onSubmit={handleSubmit}>
      <input type="text" name="botcheck" className="hidden" style={{ display: 'none' }} />
      {error && (
        <div className="p-3 text-sm text-red-600 bg-red-50 border border-red-100 rounded-xl">
          {error}
        </div>
      )}
      <div>
        <label className="text-xs font-bold text-slate-700 uppercase tracking-wider ml-1">Full Name *</label>
        <input
          name="name"
          required
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full mt-1.5 px-5 py-3.5 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500/30 focus:border-orange-500 transition-all placeholder:text-slate-400"
          placeholder="John Doe"
        />
      </div>
      <div>
        <div className="flex items-center justify-between ml-1">
          <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Phone Number *</label>
          <span className="text-[11px] text-slate-400 font-medium">{phone.length}/10 digits</span>
        </div>
        <div className="relative flex items-center mt-1.5">
          <span className="absolute left-3 text-xs font-bold text-slate-500 bg-slate-100 px-2 py-1.5 rounded-lg border border-slate-200 select-none">
            +91
          </span>
          <input
            name="phone"
            required
            type="tel"
            inputMode="numeric"
            pattern="[0-9]*"
            maxLength={10}
            value={phone}
            onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
            className="w-full pl-16 pr-5 py-3.5 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500/30 focus:border-orange-500 transition-all placeholder:text-slate-400 font-medium"
            placeholder="9876543210"
          />
        </div>
      </div>
      <div>
        <label className="text-xs font-bold text-slate-700 uppercase tracking-wider ml-1">Email Address *</label>
        <input
          name="email"
          required
          type="email"
          inputMode="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full mt-1.5 px-5 py-3.5 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500/30 focus:border-orange-500 transition-all placeholder:text-slate-400"
          placeholder="john@company.com"
        />
      </div>
      
      <button disabled={loading} type="submit" className="w-full py-4 mt-4 bg-gradient-to-r from-orange-500 to-amber-500 text-white font-bold rounded-xl shadow-[0_8px_20px_rgba(249,115,22,0.25)] hover:shadow-[0_12px_25px_rgba(249,115,22,0.4)] hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer">
        {loading ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            Submitting...
          </>
        ) : (
          <>
            Submit Enquiry
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </>
        )}
      </button>
      
      <p className="text-[11px] text-slate-400 text-center font-medium px-2">By submitting this form, you agree to our Terms of Service and Privacy Policy.</p>
    </form>
  );
}

