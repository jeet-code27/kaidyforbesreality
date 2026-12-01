import * as React from "react"
import { cn } from "@/lib/utils"

export interface SectionLabelProps extends React.HTMLAttributes<HTMLDivElement> {
  color?: "gold" | "pink" | "mint"
  tone?: "dark" | "light"
}

export function SectionLabel({ children, className, color = "gold", tone = "dark", ...props }: SectionLabelProps) {
  const stroke = { gold: "#D4A437", pink: "#E0457B", mint: "#7CC6B6" }[color]

  return (
    <div className={cn("inline-flex flex-col items-start gap-1", className)} {...props}>
      <span
        className={cn(
          "text-sm font-bold uppercase tracking-[0.2em]",
          tone === "dark" ? "text-foreground" : "text-white"
        )}
      >
        {children}
      </span>
      <svg width="48" height="6" viewBox="0 0 48 6" fill="none" aria-hidden className="w-12">
        <path
          d="M1 4.5C2.5 4.5 4 1.5 6 1.5C8 1.5 9.5 4.5 11 4.5C12.5 4.5 14 1.5 16 1.5C18 1.5 19.5 4.5 21 4.5C22.5 4.5 24 1.5 26 1.5C28 1.5 29.5 4.5 31 4.5C32.5 4.5 34 1.5 36 1.5C38 1.5 39.5 4.5 41 4.5C42.5 4.5 44 1.5 46 1.5"
          stroke={stroke}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  )
}
