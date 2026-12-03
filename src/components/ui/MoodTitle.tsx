import * as React from "react"
import { cn } from "@/lib/utils"

/**
 * Mood-board headline: a clean sans line followed by a gold serif-italic accent,
 * e.g. "Buy, Sell or *Invest* in Massachusetts."
 */
export function MoodTitle({
  as: Tag = "h2",
  lead,
  accent,
  tail,
  tone = "dark",
  size = "lg",
  className,
}: {
  as?: "h1" | "h2" | "h3"
  lead?: React.ReactNode
  accent: React.ReactNode
  tail?: React.ReactNode
  tone?: "dark" | "light"
  size?: "xl" | "lg" | "md"
  className?: string
}) {
  const sizes = {
    xl: "text-[2.35rem] min-[400px]:text-[2.6rem] sm:text-6xl xl:text-[5.25rem]",
    lg: "text-4xl sm:text-5xl xl:text-6xl",
    md: "text-3xl sm:text-4xl",
  }
  return (
    <Tag
      className={cn(
        "mood-heading",
        tone === "light" ? "text-white" : "text-navy",
        sizes[size],
        className
      )}
    >
      {lead && <>{lead} </>}
      <em className="mood-accent text-gold-foil">{accent}</em>
      {tail && <> {tail}</>}
    </Tag>
  )
}

/** Small uppercase eyebrow with a gold dash. */
export function Eyebrow({ children, tone = "dark", className }: { children: React.ReactNode; tone?: "dark" | "light"; className?: string }) {
  return (
    <p
      className={cn(
        "flex items-center gap-4 text-[11px] font-semibold uppercase tracking-[0.32em]",
        tone === "light" ? "text-gold-light" : "text-gold-dark",
        className
      )}
    >
      <span aria-hidden className="h-px w-10 bg-current" />
      {children}
    </p>
  )
}
