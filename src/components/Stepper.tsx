"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ReactNode, useId, useLayoutEffect, useRef, useState } from "react";

/**
 * Brand-themed multi-step indicator + content slide.
 *
 * Composed of two pieces so the consumer can place them apart in layout:
 *  - <StepperHeader/> the numbered indicators + connectors + step label
 *  - <StepperPanel/>  the animated content area for the active step
 *
 * Both are controlled - the consumer owns `currentStep` (1-indexed) and
 * `direction` (1 forward, -1 back). Motion respects `prefers-reduced-motion`.
 */

type StepperHeaderProps = {
  steps: { label: string }[];
  /** 1-indexed; pass totalSteps + 1 to signal "all complete". */
  currentStep: number;
  /** Optional click-to-jump. Receives 1-indexed step. Disabled by default. */
  onStepClick?: (step: number) => void;
  /** Optional: cap which steps are jump-targets (e.g. only previously visited). */
  canJumpTo?: (step: number) => boolean;
  className?: string;
};

export function StepperHeader({
  steps,
  currentStep,
  onStepClick,
  canJumpTo,
  className = "",
}: StepperHeaderProps) {
  const total = steps.length;
  const completed = currentStep > total;
  const safeCurrent = completed ? total : currentStep;

  return (
    <div className={className}>
      {/* Indicator row */}
      <ol className="flex items-center gap-0" aria-label="Assessment progress">
        {steps.map((_, index) => {
          const stepNumber = index + 1;
          const status: "complete" | "active" | "upcoming" =
            stepNumber < safeCurrent || completed
              ? "complete"
              : stepNumber === safeCurrent
                ? "active"
                : "upcoming";
          const isLast = index === total - 1;
          const jumpable =
            !!onStepClick && stepNumber !== currentStep && (canJumpTo ? canJumpTo(stepNumber) : true);

          return (
            <li key={stepNumber} className="flex flex-1 items-center last:flex-none">
              <StepIndicator
                stepNumber={stepNumber}
                status={status}
                jumpable={jumpable}
                onClick={jumpable ? () => onStepClick!(stepNumber) : undefined}
              />
              {!isLast && <StepConnector active={status === "complete"} />}
            </li>
          );
        })}
      </ol>

      {/* Active step label */}
      {!completed && (
        <div className="mt-5 flex items-baseline justify-between gap-4">
          <p className="text-[0.78rem] font-medium uppercase tracking-[0.06em] text-neutral-600">
            Step{" "}
            <span className="tabular text-ink">
              {String(safeCurrent).padStart(2, "0")}
            </span>{" "}
            <span aria-hidden>·</span>{" "}
            <span className="tabular">{String(total).padStart(2, "0")}</span>
          </p>
          <p className="text-[0.85rem] font-medium text-evergreen-700">
            {steps[safeCurrent - 1]?.label}
          </p>
        </div>
      )}
    </div>
  );
}

function StepIndicator({
  stepNumber,
  status,
  jumpable,
  onClick,
}: {
  stepNumber: number;
  status: "complete" | "active" | "upcoming";
  jumpable: boolean;
  onClick?: () => void;
}) {
  const base =
    "relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-display text-[0.92rem] font-semibold tabular transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass-500";

  const variants = {
    complete:
      "bg-evergreen-700 text-white ring-1 ring-inset ring-evergreen-700/10",
    active:
      "bg-white text-evergreen-700 ring-2 ring-evergreen-700",
    upcoming:
      "bg-white text-neutral-600 ring-1 ring-neutral-300",
  } as const;

  const Component = jumpable ? "button" : "div";
  const aria = status === "active" ? { "aria-current": "step" as const } : {};

  return (
    <Component
      type={jumpable ? "button" : undefined}
      onClick={onClick}
      className={`${base} ${variants[status]} ${jumpable ? "cursor-pointer hover:ring-evergreen-700" : ""}`}
      {...aria}
    >
      {status === "complete" ? (
        <CheckIcon className="h-4 w-4" />
      ) : status === "active" ? (
        <ActiveDot />
      ) : (
        <span>{String(stepNumber).padStart(2, "0")}</span>
      )}
    </Component>
  );
}

function StepConnector({ active }: { active: boolean }) {
  const reduced = useReducedMotion();
  return (
    <div className="relative mx-2 h-px flex-1 overflow-hidden bg-neutral-300">
      <motion.div
        className="absolute inset-y-0 left-0 bg-evergreen-700"
        initial={false}
        animate={{ width: active ? "100%" : "0%" }}
        transition={
          reduced
            ? { duration: 0 }
            : { duration: 0.4, ease: [0.16, 1, 0.3, 1] }
        }
      />
    </div>
  );
}

function ActiveDot() {
  const reduced = useReducedMotion();
  return (
    <motion.span
      className="block h-2 w-2 rounded-full bg-brass-500"
      initial={false}
      animate={reduced ? undefined : { scale: [1, 1.25, 1] }}
      transition={reduced ? { duration: 0 } : { duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
    />
  );
}

function CheckIcon(props: { className?: string }) {
  const reduced = useReducedMotion();
  return (
    <svg
      className={props.className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <motion.path
        d="M5 13l4 4L19 7"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={reduced ? { duration: 0 } : { delay: 0.08, duration: 0.32, ease: "easeOut" }}
      />
    </svg>
  );
}

/* ---------------- Panel ---------------- */

type StepperPanelProps = {
  /** 1-indexed key matching currentStep. */
  stepKey: number | string;
  /** 1 forward, -1 back. Drives slide direction. */
  direction: 1 | -1;
  children: ReactNode;
  className?: string;
};

const slideVariants = {
  enter: (dir: 1 | -1) => ({
    x: dir > 0 ? 48 : -48,
    opacity: 0,
  }),
  center: { x: 0, opacity: 1 },
  exit: (dir: 1 | -1) => ({
    x: dir > 0 ? -48 : 48,
    opacity: 0,
  }),
};

export function StepperPanel({ stepKey, direction, children, className = "" }: StepperPanelProps) {
  const [height, setHeight] = useState<number | "auto">("auto");
  const reduced = useReducedMotion();
  const id = useId();

  return (
    <motion.div
      className={`relative overflow-hidden ${className}`}
      animate={{ height }}
      transition={
        reduced
          ? { duration: 0 }
          : { type: "spring", stiffness: 240, damping: 28, mass: 0.7 }
      }
    >
      <AnimatePresence initial={false} mode="popLayout" custom={direction}>
        <Measured
          key={stepKey}
          direction={direction}
          onMeasure={setHeight}
          id={id}
          reduced={!!reduced}
        >
          {children}
        </Measured>
      </AnimatePresence>
    </motion.div>
  );
}

function Measured({
  children,
  direction,
  onMeasure,
  id,
  reduced,
}: {
  children: ReactNode;
  direction: 1 | -1;
  onMeasure: (h: number) => void;
  id: string;
  reduced: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (ref.current) onMeasure(ref.current.offsetHeight);
  }, [children, onMeasure]);

  return (
    <motion.div
      ref={ref}
      id={id}
      custom={direction}
      variants={slideVariants}
      initial="enter"
      animate="center"
      exit="exit"
      transition={
        reduced
          ? { duration: 0 }
          : { duration: 0.34, ease: [0.16, 1, 0.3, 1] }
      }
    >
      {children}
    </motion.div>
  );
}
