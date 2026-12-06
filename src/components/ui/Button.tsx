import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost" | "primary-dark" | "secondary-dark";

const BASE =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold text-[0.95rem] transition-all duration-[150ms] ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass-500";

const VARIANTS: Record<Variant, string> = {
  primary:
    "bg-evergreen-700 px-7 py-3.5 text-white hover:bg-brass-500 hover:-translate-y-[1px] hover:shadow-[0_8px_24px_-8px_rgba(22,39,30,0.25)]",
  secondary:
    "border border-evergreen-700 bg-transparent px-7 py-3.5 text-evergreen-700 hover:border-brass-500 hover:text-evergreen-900 hover:bg-evergreen-100/50",
  ghost:
    "px-2 py-1 text-evergreen-700 underline decoration-brass-500 decoration-2 underline-offset-4 hover:decoration-[3px] active:scale-[0.98]",
  "primary-dark":
    "bg-white px-7 py-3.5 text-evergreen-900 hover:bg-brass-400 hover:text-white hover:-translate-y-[1px] hover:shadow-[0_8px_24px_-8px_rgba(0,0,0,0.3)]",
  "secondary-dark":
    "border border-white/25 bg-transparent px-7 py-3.5 text-white hover:border-white/60 hover:bg-white/10",
};

type Props = {
  href: string;
  variant?: Variant;
  children: ReactNode;
} & Omit<ComponentProps<typeof Link>, "href" | "children">;

/**
 * Brand link-button. Renders a Next.js Link styled per DESIGN.md button spec.
 *
 * @param variant - primary (dominant action), secondary (qualifier), or ghost.
 */
export function Button({ href, variant = "primary", children, className = "", ...rest }: Props) {
  return (
    <Link href={href} className={`${BASE} ${VARIANTS[variant]} ${className}`} {...rest}>
      {children}
    </Link>
  );
}
