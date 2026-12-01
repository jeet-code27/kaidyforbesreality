import * as React from "react"
import { cn } from "@/lib/utils"

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  color?: "gold" | "pink" | "sun" | "mint" | "navy" | "white"
}

export function Badge({ className, color = "gold", children, ...props }: BadgeProps) {
  const colors = {
    gold: "bg-accent text-navy",
    pink: "bg-secondary text-white",
    sun: "bg-tertiary text-navy",
    mint: "bg-quaternary text-navy",
    navy: "bg-navy text-white",
    white: "bg-white text-navy",
  }[color]

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border-2 border-foreground px-3 py-1 text-xs font-bold shadow-[2px_2px_0px_0px_#0B1A33]",
        colors,
        className
      )}
      {...props}
    >
      {children}
    </span>
  )
}
