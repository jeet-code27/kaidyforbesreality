"use client"

import * as React from "react"
import { ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"

type Variant = "solid" | "outline" | "light" | "gold" | "outlineLight" | "text"

/*
 * Hover effects, all CSS-driven except the pointer tracking:
 *  - magnetic: the button leans a few px toward the cursor (mouse only, off for reduced motion)
 *  - fill: a circle grows from the exact point the cursor entered and shrinks toward where it left
 *  - text roll: the label slides up and an identical copy rises in from below
 *  - arrow swap: the arrow exits right while a new one slides in from the left
 */

const base =
  "group/btn relative isolate inline-flex whitespace-nowrap items-center justify-center gap-3 overflow-hidden text-[13px] font-semibold uppercase tracking-[0.2em] transition-[color,box-shadow] duration-500 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass focus-visible:ring-offset-2"

const variants: Record<Variant, string> = {
  solid: "bg-ink px-8 py-4 text-white hover:text-ink hover:shadow-[0_18px_40px_-18px_rgba(168,133,78,0.9)]",
  outline: "border border-ink px-8 py-4 text-ink hover:text-white",
  light: "bg-white px-8 py-4 text-ink hover:shadow-[0_18px_40px_-18px_rgba(0,0,0,0.6)]",
  gold: "bg-gold px-8 py-4 text-navy-deep hover:shadow-[0_18px_40px_-18px_rgba(201,161,90,0.9)]",
  outlineLight: "border border-white/40 px-8 py-4 text-white hover:text-navy-deep",
  text: "py-2 text-ink",
}

const fills: Record<Variant, string | null> = {
  solid: "bg-brass",
  outline: "bg-ink",
  light: "bg-brass-light",
  gold: "bg-gold-light",
  outlineLight: "bg-white",
  text: null,
}

function useButtonFx<T extends HTMLElement>(magnetic: boolean) {
  const ref = React.useRef<T>(null)

  const track = React.useCallback(
    (e: React.MouseEvent<T>, pull: boolean) => {
      const el = ref.current
      if (!el) return
      const r = el.getBoundingClientRect()
      const x = e.clientX - r.left
      const y = e.clientY - r.top
      el.style.setProperty("--fx-x", `${x}px`)
      el.style.setProperty("--fx-y", `${y}px`)
      if (!magnetic || !pull) return
      if (window.matchMedia("(pointer: coarse), (prefers-reduced-motion: reduce)").matches) return
      el.style.transform = `translate(${(x - r.width / 2) * 0.15}px, ${(y - r.height / 2) * 0.3}px)`
    },
    [magnetic]
  )

  return {
    ref,
    onMouseEnter: (e: React.MouseEvent<T>) => track(e, false),
    onMouseMove: (e: React.MouseEvent<T>) => track(e, true),
    onMouseLeave: (e: React.MouseEvent<T>) => {
      track(e, false)
      if (ref.current) ref.current.style.transform = ""
    },
  }
}

function Inner({ variant, showArrow, children }: { variant: Variant; showArrow?: boolean; children: React.ReactNode }) {
  const fill = fills[variant]
  return (
    <>
      {fill && (
        <span
          aria-hidden
          className={cn(
            "pointer-events-none absolute -z-10 aspect-square w-[240%] -translate-x-1/2 -translate-y-1/2 scale-0 rounded-full transition-transform duration-[650ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/btn:scale-100",
            fill
          )}
          style={{ left: "var(--fx-x, 50%)", top: "var(--fx-y, 50%)" }}
        />
      )}

      {/* Text roll */}
      <span className="relative block overflow-hidden">
        <span className="flex items-center gap-2 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/btn:-translate-y-full">
          {children}
        </span>
        <span
          aria-hidden
          className="absolute inset-0 flex translate-y-full items-center gap-2 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/btn:translate-y-0"
        >
          {children}
        </span>
      </span>

      {/* Arrow swap */}
      {showArrow && (
        <span aria-hidden className="relative h-4 w-4 overflow-hidden">
          <ArrowRight className="absolute inset-0 h-4 w-4 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/btn:translate-x-[160%]" />
          <ArrowRight className="absolute inset-0 h-4 w-4 -translate-x-[160%] transition-transform delay-100 duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/btn:translate-x-0" />
        </span>
      )}

      {/* Underline for the text variant: wipes away on hover, returns on leave */}
      {variant === "text" && (
        <span
          aria-hidden
          className="absolute bottom-0 left-0 h-px w-full origin-right bg-ink transition-transform duration-500 group-hover/btn:scale-x-0 group-hover/btn:origin-right"
        />
      )}
    </>
  )
}

const MAGNET_STYLE: React.CSSProperties = { transition: "transform 0.35s cubic-bezier(0.22,1,0.36,1), color 0.5s, box-shadow 0.5s" }

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  showArrow?: boolean
}

export function Button({ className, variant = "solid", showArrow, children, style, ...props }: ButtonProps) {
  const fx = useButtonFx<HTMLButtonElement>(variant !== "text")
  return (
    <button {...props} {...fx} style={{ ...MAGNET_STYLE, ...style }} className={cn(base, variants[variant], className)}>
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

export function ButtonLink({ className, variant = "solid", showArrow, children, style, ...props }: ButtonLinkProps) {
  const fx = useButtonFx<HTMLAnchorElement>(variant !== "text")
  return (
    <a {...props} {...fx} style={{ ...MAGNET_STYLE, ...style }} className={cn(base, variants[variant], className)}>
      <Inner variant={variant} showArrow={showArrow}>
        {children}
      </Inner>
    </a>
  )
}
