import * as React from "react"
import { ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"

type Variant = "gold" | "outline" | "outline-light" | "navy"

const base =
  "group/btn relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-7 py-3.5 text-[15px] font-semibold tracking-wide transition-all duration-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-accent/40 active:scale-[0.98]"

const variants: Record<Variant, string> = {
  gold: "bg-gold-foil text-navy shadow-gold hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-12px_rgb(201_161_74_/_0.8)]",
  navy: "bg-navy text-white shadow-soft hover:-translate-y-0.5 hover:bg-navy-soft hover:shadow-lift",
  outline: "border border-navy/25 text-navy hover:border-accent hover:bg-accent/10",
  "outline-light": "border border-white/30 text-white backdrop-blur-sm hover:border-accent hover:bg-white/10",
}

function Inner({ variant, showArrow, children }: { variant: Variant; showArrow?: boolean; children: React.ReactNode }) {
  return (
    <>
      {variant === "gold" && (
        <span aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-white/50 blur-sm animate-shine" />
      )}
      <span className="relative inline-flex items-center gap-2">{children}</span>
      {showArrow && (
        <ArrowRight aria-hidden className="relative h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
      )}
    </>
  )
}

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  showArrow?: boolean
}

export function Button({ className, variant = "gold", showArrow, children, ...props }: ButtonProps) {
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

export function ButtonLink({ className, variant = "gold", showArrow, children, ...props }: ButtonLinkProps) {
  return (
    <a className={cn(base, variants[variant], className)} {...props}>
      <Inner variant={variant} showArrow={showArrow}>
        {children}
      </Inner>
    </a>
  )
}
