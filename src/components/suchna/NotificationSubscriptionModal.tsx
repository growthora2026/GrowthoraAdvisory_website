"use client";

import { useState } from "react";
import { createPortal } from "react-dom";

interface NotificationSubscriptionModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const CATEGORIES = [
  "PMEGP & Margin Money Subsidy",
  "CGTMSE Collateral-Free Loans",
  "Mudra & Micro Credit",
  "RBI Lending Circulars",
  "GST & CBIC Compliance Relief",
  "Karnataka MSME Policies",
  "Maharashtra MSME Policies",
  "Startup India Seed Grants",
];

export function NotificationSubscriptionModal({
  isOpen,
  onClose,
}: NotificationSubscriptionModalProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [channel, setChannel] = useState<"whatsapp" | "email">("whatsapp");
  const [selectedCats, setSelectedCats] = useState<string[]>([
    "PMEGP & Margin Money Subsidy",
    "CGTMSE Collateral-Free Loans",
  ]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const toggleCategory = (cat: string) => {
    setSelectedCats((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);

    const cleanPhone = phone.trim().replace(/\D/g, "");
    if (!name.trim()) {
      setError("Please enter your name.");
      setIsSubmitting(false);
      return;
    }
    if (!cleanPhone || cleanPhone.length !== 10) {
      setError("Please enter a valid 10-digit mobile number.");
      setIsSubmitting(false);
      return;
    }
    if (selectedCats.length === 0) {
      setError("Please select at least one notification category.");
      setIsSubmitting(false);
      return;
    }

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          phone: cleanPhone,
          email: email.trim() || `${cleanPhone}@alerts.growthora.in`,
          company: `Channel: ${channel.toUpperCase()}`,
          stage: "Alerts Subscription",
          message: `[Alert Subscription] Preferred Channel: ${channel.toUpperCase()} | Subscribed Categories: ${selectedCats.join(", ")}`,
          formName: "Live MSME Alerts Subscription",
          sourceUrl: typeof window !== "undefined" ? window.location.href : "/business-suchna",
          slug: "msme-alert-subscription",
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.message || data.error || "Subscription failed");
      }

      setIsSuccess(true);
    } catch (err: any) {
      setError(err?.message || "Failed to subscribe. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return createPortal(
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-3 sm:p-5 bg-slate-950/75 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-lg max-h-[92vh] overflow-y-auto bg-white rounded-3xl shadow-2xl border border-slate-200 p-6 sm:p-7">
        
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 sm:top-5 sm:right-5 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold flex items-center justify-center transition-all cursor-pointer"
          aria-label="Close Modal"
        >
          ✕
        </button>

        {/* Modal Header */}
        <div className="mb-5">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-emerald-50 border border-emerald-200 text-[11px] font-extrabold text-emerald-700 mb-2 uppercase">
            <span>⚡ Instant Notification System</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 font-display">
            Get Real-Time Government Scheme Alerts
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Never miss a subsidy deadline, RBI circular, or PMEGP update. Verified alerts sent directly to your phone.
          </p>
        </div>

        {isSuccess ? (
          <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-center my-4">
            <div className="text-4xl mb-2">🎉</div>
            <h3 className="text-base font-bold text-emerald-900">Subscription Confirmed!</h3>
            <p className="text-xs text-emerald-700 mt-1">
              You will now receive instant verified government updates on {channel.toUpperCase()} for your selected categories.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-6 py-2.5 rounded-xl transition-all shadow-sm cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="p-2.5 rounded-xl bg-red-50 text-red-700 text-xs border border-red-200">
                {error}
              </div>
            )}

            {/* Delivery Channel Radio */}
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                Preferred Notification Channel:
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setChannel("whatsapp")}
                  className={`p-2.5 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 cursor-pointer transition-all ${
                    channel === "whatsapp"
                      ? "border-emerald-500 bg-emerald-50/70 text-emerald-800 ring-2 ring-emerald-500/20"
                      : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  <span>💬 WhatsApp Alerts</span>
                </button>
                <button
                  type="button"
                  onClick={() => setChannel("email")}
                  className={`p-2.5 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 cursor-pointer transition-all ${
                    channel === "email"
                      ? "border-[#e05626] bg-orange-50/70 text-[#e05626] ring-2 ring-orange-500/20"
                      : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  <span>✉️ Email Bulletin</span>
                </button>
              </div>
            </div>

            {/* User Details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Ramesh Patel"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 outline-none focus:border-emerald-600"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">
                  Mobile Number (WhatsApp) *
                </label>
                <input
                  type="tel"
                  required
                  maxLength={10}
                  placeholder="10-digit mobile"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                  className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 outline-none focus:border-emerald-600"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-600 mb-1">
                Email Address (Optional)
              </label>
              <input
                type="email"
                placeholder="name@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 outline-none focus:border-emerald-600"
              />
            </div>

            {/* Category Checkboxes */}
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                Select Alert Categories to Monitor:
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 max-h-44 overflow-y-auto p-2 bg-slate-50 rounded-2xl border border-slate-200">
                {CATEGORIES.map((cat) => {
                  const isChecked = selectedCats.includes(cat);
                  return (
                    <label
                      key={cat}
                      className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-white transition-colors cursor-pointer text-xs select-none"
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => toggleCategory(cat)}
                        className="rounded text-emerald-600 focus:ring-emerald-500 cursor-pointer"
                      />
                      <span className={`text-[11px] ${isChecked ? "font-bold text-slate-900" : "text-slate-600"}`}>
                        {cat}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-xl text-xs transition-all shadow-md active:scale-95 disabled:opacity-50 cursor-pointer"
            >
              {isSubmitting ? "Subscribing..." : "Activate Real-Time Alerts →"}
            </button>

            <p className="text-[10px] text-center text-slate-400">
              🔒 No spam. Only verified official notifications from official government gazettes.
            </p>
          </form>
        )}

      </div>
    </div>,
    document.body
  );
}
