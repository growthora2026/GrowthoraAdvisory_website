"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ASSESSMENT_QUESTIONS } from "@/lib/site";
import { StepperHeader, StepperPanel } from "@/components/Stepper";

type Answers = Record<string, string>;

type Result = {
  heading: string;
  body: string;
  route: { label: string; href: string };
  secondary?: { label: string; href: string };
};

function getResult(answers: Answers): Result {
  const notIncorporated = answers.structure === "Not yet incorporated";
  const notRegistered = answers.registration !== "Yes, registered";

  if (notIncorporated || notRegistered) {
    return {
      heading: "Start with registration and compliance.",
      body: "Funding routes and most schemes assume Udyam registration and a clear legal structure are already in place. That's the fastest first step for your business.",
      route: { label: "See registration & compliance", href: "/services/registration-compliance" },
      secondary: { label: "Read the Udyam guide", href: "/resources/blog/udyam-registration-step-by-step" },
    };
  }

  if (answers.debt === "Yes, under stress or restructuring") {
    return {
      heading: "Clean up the existing debt position first.",
      body: "Lenders and most schemes will hold a new application until an existing facility under stress is resolved or restructured. Legal and CA support should come before a new funding push.",
      route: { label: "See legal & CA support", href: "/services/legal-ca" },
      secondary: { label: "Talk to an advisor", href: "/book-a-consultation" },
    };
  }

  if (answers.turnover === "Under ₹40 lakh" || answers.turnover === "₹40 lakh - ₹5 Cr") {
    return {
      heading: "CGTMSE or Mudra is the most likely fit.",
      body: "At this turnover band, collateral-free routes through CGTMSE-backed term loans or the PMMY Mudra scheme are usually the fastest path to capital, assuming Udyam registration is current.",
      route: { label: "See the CGTMSE route", href: "/govtschemes/empoweredge-mse-cgtmse" },
      secondary: { label: "See the Mudra loan route", href: "/govtschemes/prime-minister-mudra-yojna" },
    };
  }

  if (answers.turnover === "₹5 Cr - ₹50 Cr") {
    return {
      heading: "A structured debt or equity route fits this stage.",
      body: "At this band, lenders and investors will expect a proper financial model and project report before reviewing a structured debt or equity proposal.",
      route: { label: "See funding & finance", href: "/services/funding" },
      secondary: { label: "See business strategy support", href: "/services/certifications" },
    };
  }

  return {
    heading: "Growth and strategy support fits best from here.",
    body: "With turnover above ₹50 Cr, most government scheme ticket sizes are already behind you. The leverage now is usually in growth marketing, brand, or strategic scale-up planning.",
    route: { label: "See operations", href: "/services/operations" },
    secondary: { label: "See business strategy support", href: "/services/certifications" },
  };
}

const SHORT_LABELS = [
  "Turnover",
  "Registration",
  "Debt",
  "Structure",
  "Industry",
  "Certifications",
] as const;

const steps = ASSESSMENT_QUESTIONS.map((q, i) => ({
  label: SHORT_LABELS[i] ?? q.id,
}));

export function AssessmentQuiz() {
  const [stepIndex, setStepIndex] = useState(0); // 0-indexed
  const [answers, setAnswers] = useState<Answers>({});
  const [direction, setDirection] = useState<1 | -1>(1);

  const total = ASSESSMENT_QUESTIONS.length;
  const done = stepIndex >= total;
  const current = ASSESSMENT_QUESTIONS[stepIndex];
  const currentStep1Indexed = done ? total + 1 : stepIndex + 1;

  const result = useMemo(() => (done ? getResult(answers) : null), [done, answers]);

  function go(nextIndex: number, dir: 1 | -1) {
    setDirection(dir);
    setStepIndex(nextIndex);
  }

  function selectAnswer(option: string) {
    if (!current) return;
    setAnswers((prev) => ({ ...prev, [current.id]: option }));
    go(stepIndex + 1, 1);
  }

  function jumpTo(target1Indexed: number) {
    const targetIndex = target1Indexed - 1;
    if (targetIndex < 0 || targetIndex >= total) return;
    go(targetIndex, targetIndex > stepIndex ? 1 : -1);
  }

  function restart() {
    setAnswers({});
    setDirection(-1);
    setStepIndex(0);
  }

  const visitedHigh = Math.max(
    stepIndex,
    ...ASSESSMENT_QUESTIONS.map((q, i) => (answers[q.id] ? i + 1 : 0)),
  );

  return (
    <div className="overflow-hidden rounded-2xl border border-neutral-300 bg-[#F1E9DF]">
      {/* Header - visible stepper bar */}
      <div className="border-b border-neutral-300 px-6 pb-7 pt-7 sm:px-8 sm:pt-8">
        <StepperHeader
          steps={steps}
          currentStep={currentStep1Indexed}
          onStepClick={done ? undefined : jumpTo}
          canJumpTo={(n) => n <= visitedHigh + 1}
        />
      </div>

      {/* Body - animated content panel */}
      <div className="px-6 py-8 sm:px-8 sm:py-10">
        <StepperPanel
          stepKey={done ? "result" : current?.id ?? "q"}
          direction={direction}
        >
          {!done && current && (
            <div>
              <h3 className="font-display text-[clamp(1.35rem,2.2vw,1.75rem)] font-semibold leading-[1.2] tracking-[-0.015em] text-ink text-balance">
                {current.prompt}
              </h3>
              <p className="mt-3 text-[0.98rem] leading-[1.65] text-neutral-600">
                {current.helper}
              </p>

              <div className="mt-7 grid gap-3 sm:grid-cols-2">
                {current.options.map((option) => {
                  const selected = answers[current.id] === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => selectAnswer(option)}
                      className={`group relative rounded-2xl border px-5 py-4 text-left text-[0.98rem] font-medium transition-colors ${
                        selected
                          ? "border-evergreen-700 bg-evergreen-100/60 text-ink"
                          : "border-neutral-300 bg-bg text-ink hover:border-evergreen-700/60 hover:bg-evergreen-100/40"
                      }`}
                    >
                      <span className="flex items-start justify-between gap-4">
                        <span className="leading-[1.4]">{option}</span>
                        <span
                          aria-hidden
                          className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors ${
                            selected
                              ? "border-evergreen-700 bg-evergreen-700 text-white"
                              : "border-neutral-300 text-transparent group-hover:border-evergreen-700/60"
                          }`}
                        >
                          <svg width="10" height="10" viewBox="0 0 24 24" fill="none">
                            <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {done && result && (
            <div>
              <p className="text-[0.85rem] font-medium text-brass-600">
                Your likely route
              </p>
              <h3 className="mt-3 font-display text-[clamp(1.5rem,2.8vw,2.1rem)] font-semibold leading-[1.15] tracking-[-0.025em] text-ink text-balance">
                {result.heading}
              </h3>
              <p className="mt-5 max-w-[58ch] text-[1rem] leading-[1.7] text-neutral-600">
                {result.body}
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href={result.route.href}
                  className="inline-flex items-center justify-center rounded-full bg-evergreen-700 px-6 py-3 font-semibold text-white transition-colors hover:bg-evergreen-900"
                >
                  {result.route.label}
                </Link>
                {result.secondary && (
                  <Link
                    href={result.secondary.href}
                    className="inline-flex items-center justify-center rounded-full border border-evergreen-700 px-6 py-3 font-semibold text-evergreen-700 transition-colors hover:border-brass-500"
                  >
                    {result.secondary.label}
                  </Link>
                )}
              </div>
            </div>
          )}
        </StepperPanel>
      </div>

      {/* Footer nav */}
      <div className="flex items-center justify-between gap-4 border-t border-neutral-300 bg-[#F1E9DF]/60 px-6 py-4 sm:px-8">
        {!done ? (
          <>
            <button
              type="button"
              onClick={() => stepIndex > 0 && go(stepIndex - 1, -1)}
              disabled={stepIndex === 0}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md px-3 py-2.5 text-[0.92rem] font-semibold text-neutral-600 transition-colors hover:text-evergreen-700 disabled:pointer-events-none disabled:opacity-40"
            >
              <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden>
                <path d="M13 8 H3 M7 4 L3 8 L7 12" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Back
            </button>
            <p className="text-[0.82rem] text-neutral-600">
              <span className="hidden sm:inline">Select an option to continue · </span>
              Nothing saved unless you book.
            </p>
          </>
        ) : (
          <>
            <button
              type="button"
              onClick={restart}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md px-3 py-2.5 text-[0.92rem] font-semibold text-neutral-600 transition-colors hover:text-evergreen-700"
            >
              <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden>
                <path
                  d="M3 8 a5 5 0 1 0 5 -5 M3 8 V4 M3 8 H7"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              Retake assessment
            </button>
            <p className="text-[0.82rem] text-neutral-600">
              6 of 6 answered
            </p>
          </>
        )}
      </div>
    </div>
  );
}
