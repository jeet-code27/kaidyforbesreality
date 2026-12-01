import * as React from "react"
import { cn } from "@/lib/utils"

export interface SectionLabelProps extends React.HTMLAttributes<HTMLDivElement> {
  index?: string
  tone?: "dark" | "light"
}

/** Editorial eyebrow: "01 — About". */
export function SectionLabel({ children, className, index, tone = "dark", ...props }: SectionLabelProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-4 text-[11px] font-semibold uppercase tracking-[0.3em]",
        tone === "dark" ? "text-muted-foreground" : "text-white/60",
        className
      )}
      {...props}
    >
      {index && <span className="text-brass">{index}</span>}
      <span className={cn("h-px w-10", tone === "dark" ? "bg-hairline" : "bg-white/25")} aria-hidden />
      <span>{children}</span>
    </div>
  )
}
