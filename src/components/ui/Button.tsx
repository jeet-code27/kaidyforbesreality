import * as React from "react"
import { ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"

type Variant = "solid" | "outline" | "light" | "text"

const base =
  "group/btn relative inline-flex items-center justify-center gap-3 overflow-hidden text-[13px] font-semibold uppercase tracking-[0.2em] transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass focus-visible:ring-offset-2"

const variants: Record<Variant, string> = {
  // Ink button; a brass panel wipes in from the left on hover.
  solid: "bg-ink px-8 py-4 text-white",
  outline: "border border-ink px-8 py-4 text-ink hover:text-white",
  light: "bg-white px-8 py-4 text-ink",
  text: "py-2 text-ink",
}

function Inner({ variant, showArrow, children }: { variant: Variant; showArrow?: boolean; children: React.ReactNode }) {
  return (
    <>
      {variant !== "text" && (
        <span
          aria-hidden
          className={cn(
            "absolute inset-0 -translate-x-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/btn:translate-x-0",
            variant === "outline" ? "bg-ink" : "bg-brass"
          )}
        />
      )}
      <span className="relative inline-flex items-center gap-2">{children}</span>
      {showArrow && (
        <ArrowRight aria-hidden className="relative h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
      )}
      {variant === "text" && (
        <span aria-hidden className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-100 bg-ink transition-transform duration-500 group-hover/btn:scale-x-0 group-hover/btn:origin-right" />
      )}
    </>
  )
}

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  showArrow?: boolean
}

export function Button({ className, variant = "solid", showArrow, children, ...props }: ButtonProps) {
  return (
    <button className={cn(base, variants[variant], className)} {...props}>
      <Inner variant={variant} showArrow={showArrow}>
        {children}
      </Inner>
    </button>
  )
}

export interface ButtonLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: Variant
  showArrow?: boolean
}

export function ButtonLink({ className, variant = "solid", showArrow, children, ...props }: ButtonLinkProps) {
  return (
    <a className={cn(base, variants[variant], className)} {...props}>
      <Inner variant={variant} showArrow={showArrow}>
        {children}
      </Inner>
    </a>
  )
}
