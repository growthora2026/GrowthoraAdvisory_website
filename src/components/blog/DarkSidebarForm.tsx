"use client";

import { useState } from "react";

export function DarkSidebarForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState<string>("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");
    
    const form = e.currentTarget;
    const formData = new FormData(form);
    
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          phone: formData.get("phone"),
          email: formData.get("email"),
          botcheck: formData.get("botcheck"),
          formName: "Dark Sidebar Form",
          sourceUrl: window.location.href
        }),
      });
      
      const resData = await response.json().catch(() => ({}));

      if (response.ok) {
        setStatus("success");
      } else {
        setErrorMsg(resData.error || "Failed to submit request. Please try again.");
        setStatus("error");
      }
    } catch {
      setErrorMsg("Network error. Please try again.");
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-white/5 bg-[#1C1A24] p-6 text-center shadow-sm">
        <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#25232F] text-[#F67537]">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
            <polyline points="22 4 12 14.01 9 11.01"></polyline>
          </svg>
        </div>
        <h4 className="mb-2 font-display text-[1.1rem] font-bold text-white">Thank You!</h4>
        <p className="text-[0.85rem] text-neutral-400">
          We have received your request and will get back to you shortly.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-white/5 bg-[#1C1A24] p-5 shadow-sm">
      <h4 className="mb-1 font-display text-[1.1rem] font-bold text-white">
        Get Expert Advice
      </h4>
      <p className="mb-5 text-[0.8rem] leading-relaxed text-neutral-400">
        Leave your details and our experts will reach out to you within 24 hours.
      </p>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <input type="text" name="botcheck" className="hidden" style={{ display: 'none' }} />
        {status === "error" && errorMsg && (
          <div className="rounded-lg bg-red-950/60 border border-red-500/40 p-2.5 text-xs text-red-300 font-semibold">
            {errorMsg}
          </div>
        )}
        <div>
          <label htmlFor="dark-sidebar-name" className="sr-only">Name</label>
          <input
            type="text"
            id="dark-sidebar-name"
            name="name"
            required
            placeholder="Full Name"
            className="w-full rounded-lg border border-white/10 bg-[#25232F] px-4 py-2.5 text-[0.85rem] text-white placeholder-neutral-500 outline-none transition-colors focus:border-[#F67537] focus:ring-1 focus:ring-[#F67537]"
          />
        </div>
        <div>
          <label htmlFor="dark-sidebar-phone" className="sr-only">Phone</label>
          <input
            type="tel"
            id="dark-sidebar-phone"
            name="phone"
            required
            placeholder="Phone Number"
            className="w-full rounded-lg border border-white/10 bg-[#25232F] px-4 py-2.5 text-[0.85rem] text-white placeholder-neutral-500 outline-none transition-colors focus:border-[#F67537] focus:ring-1 focus:ring-[#F67537]"
          />
        </div>
        <div>
          <label htmlFor="dark-sidebar-email" className="sr-only">Email</label>
          <input
            type="email"
            id="dark-sidebar-email"
            name="email"
            required
            placeholder="Email Address"
            className="w-full rounded-lg border border-white/10 bg-[#25232F] px-4 py-2.5 text-[0.85rem] text-white placeholder-neutral-500 outline-none transition-colors focus:border-[#F67537] focus:ring-1 focus:ring-[#F67537]"
          />
        </div>
        <button
          type="submit"
          disabled={status === "loading"}
          className="w-full rounded-lg bg-[#F67537] px-4 py-2.5 text-[0.85rem] font-semibold text-white transition-colors hover:bg-[#E06325] disabled:opacity-70"
        >
          {status === "loading" ? "Submitting..." : "Request Callback"}
        </button>
      </form>
    </div>
  );
}
