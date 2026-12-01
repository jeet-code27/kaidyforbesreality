import * as React from "react"
import { cn } from "@/lib/utils"

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  color?: "white" | "ink" | "brass"
}

export function Badge({ className, color = "white", children, ...props }: BadgeProps) {
  const colors = {
    white: "bg-white text-ink",
    ink: "bg-ink text-white",
    brass: "bg-brass text-white",
  }[color]

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.25em]",
        colors,
        className
      )}
      {...props}
    >
      {children}
    </span>
  )
}
