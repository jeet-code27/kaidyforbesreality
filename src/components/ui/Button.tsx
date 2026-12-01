import * as React from "react"
import { ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"

type Variant = "primary" | "secondary" | "dark" | "light"

const base =
  "group/btn relative inline-flex items-center justify-center gap-2 rounded-full border-2 border-foreground px-6 py-3 text-base font-bold transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] active:translate-x-0 active:translate-y-0 active:shadow-pop-active focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-accent/40 overflow-hidden"

const variants: Record<Variant, string> = {
  primary:
    "bg-accent text-accent-foreground shadow-pop hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-pop-hover",
  secondary: "bg-transparent text-foreground hover:bg-tertiary",
  dark: "bg-navy text-white shadow-pop-gold hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_0px_#D4A437]",
  light:
    "bg-white text-foreground shadow-pop-gold hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_0px_#D4A437]",
}

function Inner({ variant, showArrow, children }: { variant: Variant; showArrow?: boolean; children: React.ReactNode }) {
  return (
    <>
      {variant === "primary" && (
        <span
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-white/40 animate-shine"
        />
      )}
      <span className="relative">{children}</span>
      {showArrow && (
        <span
          className={cn(
            "relative flex h-6 w-6 items-center justify-center rounded-full transition-transform duration-300 group-hover/btn:translate-x-1",
            variant === "dark" ? "bg-accent text-navy" : "bg-navy text-accent"
          )}
        >
          <ArrowRight className="h-4 w-4" />
        </span>
      )}
    </>
  )
}

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  showArrow?: boolean
}

export function Button({ className, variant = "primary", showArrow, children, ...props }: ButtonProps) {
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

export function ButtonLink({ className, variant = "primary", showArrow, children, ...props }: ButtonLinkProps) {
  return (
    <a className={cn(base, variants[variant], className)} {...props}>
      <Inner variant={variant} showArrow={showArrow}>
        {children}
      </Inner>
    </a>
  )
}
