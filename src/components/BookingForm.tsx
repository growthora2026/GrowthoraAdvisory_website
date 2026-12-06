"use client";

import { useState, type FormEvent } from "react";
import { SITE } from "@/lib/site";
import { BorderGlow } from "@/components/ui/BorderGlow";

const STAGES = [
  "Pre-revenue / idea stage",
  "Early revenue, not yet registered",
  "Registered, seeking first funding",
  "Operating, seeking growth or compliance support",
] as const;

const inputBase =
  "w-full rounded-[10px] border border-white/15 bg-white/8 px-4 py-3.5 text-[1rem] text-[#F1E9DF] placeholder:text-[#F1E9DF]/40 transition-[border-color,box-shadow] duration-150 focus:border-[oklch(0.72_0.13_52)/60] focus:outline-none focus:ring-[3px] focus:ring-[oklch(0.72_0.13_52)/20] focus:placeholder:text-[#F1E9DF]/30";

const SELECT_ARROW =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 16 16'%3E%3Cpath d='M4 6l4 4 4-4' stroke='%236f6970' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round' fill='none'/%3E%3C/svg%3E";

interface BookingFormProps {
  dark?: boolean;
  plain?: boolean;
}

export function BookingForm({ dark = false, plain = false }: BookingFormProps) {
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const email = String(data.get("email") || "").trim();
    const stage = String(data.get("stage") || "").trim();
    const message = String(data.get("message") || "").trim();
    const botcheck = String(data.get("botcheck") || "").trim();

    if (!name || !phone || !email) {
      setError("Name, phone, and email are required.");
      return;
    }
    if (!/^\d{10}$/.test(phone)) {
      setError("Enter a valid 10-digit mobile number.");
      return;
    }

    try {
      setError(null);
      setSubmitting(true);
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          name, 
          phone, 
          email, 
          stage, 
          message,
          botcheck,
          formName: "Booking Form",
          sourceUrl: window.location.href
        }),
      });
      const result = await response.json();
      if (response.ok && result.success) {
        setSent(true);
      } else {
        setError(result.error || "Failed to send. Please try again.");
      }
    } catch {
      setError("Network error. Please check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  }

  const successState = (
    <div className="flex flex-col items-center justify-center px-8 py-16 sm:px-14 sm:py-20 text-center min-h-[420px]">
      {/* Icon */}
      <div
        className="relative mb-8 flex h-20 w-20 items-center justify-center rounded-full"
        style={{
          background: "oklch(0.72 0.13 52 / 0.12)",
          border: "1px solid oklch(0.72 0.13 52 / 0.35)",
          boxShadow: "0 0 48px oklch(0.72 0.13 52 / 0.18)",
        }}
      >
        <div
          className="absolute inset-0 rounded-full"
          style={{ background: "radial-gradient(circle at 40% 35%, oklch(0.72 0.13 52 / 0.18), transparent 70%)" }}
        />
        <svg
          className="h-8 w-8 relative z-10"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
          aria-hidden="true"
          style={{ color: "oklch(0.72 0.13 52)" }}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
        </svg>
      </div>

      {/* Heading */}
      <p className="font-display text-[1.6rem] font-semibold leading-tight" style={{ color: "oklch(0.72 0.13 52)" }}>
        Request received.
      </p>

      {/* Body */}
      <p className="mt-4 max-w-[340px] text-[0.925rem] leading-[1.75] text-[#F1E9DF]/60">
        One of our advisors will review your business stage and reach out shortly.
      </p>

      {/* Divider */}
      <div className="my-8 h-px w-16" style={{ background: "oklch(0.72 0.13 52 / 0.25)" }} />

      {/* CTA */}
      <p className="text-[0.8rem] uppercase tracking-[0.1em] text-[#F1E9DF]/35 mb-3">Need immediate help?</p>
      <a
        href={`tel:${SITE.phone.replace(/\s/g, "")}`}
        className="text-[1.05rem] font-semibold text-[#F1E9DF] transition-colors hover:text-[oklch(0.72_0.13_52)]"
      >
        {SITE.phone}
      </a>

      {/* Reset */}
      <button
        type="button"
        onClick={() => setSent(false)}
        className="mt-10 text-[0.8rem] text-[#F1E9DF]/30 underline decoration-[#F1E9DF]/15 underline-offset-4 transition-colors hover:text-[#F1E9DF]/55"
      >
        Submit another request
      </button>
    </div>
  );

  const formBody = (
    <form onSubmit={handleSubmit} className="p-7 sm:p-9">
      <input type="text" name="botcheck" className="hidden" style={{ display: 'none' }} />
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label
            htmlFor="name"
            className="block text-[0.78rem] font-semibold uppercase tracking-[0.05em] text-[#F1E9DF]/60"
          >
            Full name{" "}
            <span className="font-normal text-danger" aria-hidden="true">
              *
            </span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            className={`mt-2 ${inputBase}`}
            placeholder="Your full name"
          />
        </div>

        <div>
          <label
            htmlFor="phone"
            className="block text-[0.78rem] font-semibold uppercase tracking-[0.05em] text-[#F1E9DF]/60"
          >
            Phone{" "}
            <span className="font-normal text-danger" aria-hidden="true">
              *
            </span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            maxLength={10}
            inputMode="numeric"
            className={`mt-2 ${inputBase}`}
            placeholder="98765 43210"
            onKeyDown={(e) => {
              if (
                !/^\d$/.test(e.key) &&
                !["Backspace", "Delete", "Tab", "ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key) &&
                !(e.metaKey || e.ctrlKey)
              ) e.preventDefault();
            }}
            onPaste={(e) => {
              e.preventDefault();
              const digits = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 10);
              const input = e.currentTarget;
              const nativeSetter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value")?.set;
              nativeSetter?.call(input, digits);
              input.dispatchEvent(new Event("input", { bubbles: true }));
            }}
          />
        </div>

        <div>
          <label
            htmlFor="email"
            className="block text-[0.78rem] font-semibold uppercase tracking-[0.05em] text-[#F1E9DF]/60"
          >
            Email{" "}
            <span className="font-normal text-danger" aria-hidden="true">
              *
            </span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className={`mt-2 ${inputBase}`}
            placeholder="you@business.in"
          />
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="company"
            className="block text-[0.78rem] font-semibold uppercase tracking-[0.05em] text-[#F1E9DF]/60"
          >
            Company name
          </label>
          <input
            id="company"
            name="company"
            type="text"
            autoComplete="organization"
            className={`mt-2 ${inputBase}`}
            placeholder="Your company's full name"
          />
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="stage"
            className="block text-[0.78rem] font-semibold uppercase tracking-[0.05em] text-[#F1E9DF]/60"
          >
            Business stage
          </label>
          <select
            id="stage"
            name="stage"
            defaultValue={STAGES[0]}
            className={`mt-2 w-full cursor-pointer appearance-none rounded-[10px] border border-white/15 bg-white/8 px-4 py-3.5 text-[1rem] text-[#F1E9DF] transition-[border-color,box-shadow] duration-150 focus:border-[oklch(0.72_0.13_52)/60] focus:outline-none focus:ring-[3px] focus:ring-[oklch(0.72_0.13_52)/20]`}
            style={{
              backgroundImage: `url("${SELECT_ARROW}")`,
              backgroundRepeat: "no-repeat",
              backgroundPosition: "right 14px center",
              paddingRight: "40px",
            }}
          >
            {STAGES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="message"
            className="block text-[0.78rem] font-semibold uppercase tracking-[0.05em] text-[#F1E9DF]/60"
          >
            What do you need help with?
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            className={`mt-2 resize-none ${inputBase}`}
            placeholder="Funding, registration, compliance, branding, growth, or legal support."
          />
        </div>
      </div>

      {error && (
        <div
          role="alert"
          className="mt-5 flex items-start gap-2.5 rounded-[8px] bg-danger/8 px-4 py-3.5"
        >
          <svg
            className="mt-px h-4 w-4 shrink-0 text-danger"
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.5" />
            <path
              d="M8 5v3.5M8 10.5h.01"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
          <p className="text-[0.875rem] font-medium text-danger">{error}</p>
        </div>
      )}

      <div className="mt-7 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:gap-5">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center gap-2.5 rounded-full px-8 py-3.5 font-semibold transition-[opacity] duration-150 hover:opacity-85 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-55"
          style={{ background: "oklch(0.72 0.13 52)", color: "oklch(0.22 0.08 315)" }}
        >
          {submitting ? (
            <>
              <svg
                className="h-4 w-4 animate-spin"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <circle
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeOpacity="0.3"
                />
                <path
                  d="M22 12a10 10 0 0 1-10 10"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
              <span>Sending&hellip;</span>
            </>
          ) : (
            "Book consultation"
          )}
        </button>
        <p className="text-center text-[0.8rem] leading-snug text-[#F1E9DF]/40 sm:max-w-[26ch] sm:text-left">
          Confidential. Our team reviews and confirms within one working day.
        </p>
      </div>
    </form>
  );

  const inner = sent ? successState : formBody;

  if (plain) return <>{inner}</>;

  if (dark) {
    return (
      <div
        className="overflow-hidden rounded-[20px] bg-bg"
        style={{
          boxShadow:
            "0 0 0 1px rgba(255,255,255,0.07), 0 28px 72px -12px rgba(42,17,41,0.65), 0 8px 20px -8px rgba(42,17,41,0.32)",
        }}
      >
        {inner}
      </div>
    );
  }

  return (
    <BorderGlow
      borderRadius={16}
      glowRadius={40}
      glowIntensity={1.0}
      backgroundColor="oklch(0.22 0.08 315)"
      className="w-full"
    >
      {inner}
    </BorderGlow>
  );
}
