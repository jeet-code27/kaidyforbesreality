import * as React from "react"
import { cn } from "@/lib/utils"

export interface SectionLabelProps extends React.HTMLAttributes<HTMLDivElement> {
  tone?: "dark" | "light"
  center?: boolean
}

/** Small gold eyebrow with hairlines, used above every section heading. */
export function SectionLabel({ children, className, tone = "dark", center, ...props }: SectionLabelProps) {
  return (
    <div className={cn("inline-flex items-center gap-3", className)} {...props}>
      <span className="h-px w-10 bg-accent" aria-hidden />
      <span
        className={cn(
          "text-xs font-bold uppercase tracking-[0.35em]",
          tone === "dark" ? "text-accent-dark" : "text-accent-light"
        )}
      >
        {children}
      </span>
      {center && <span className="h-px w-10 bg-accent" aria-hidden />}
    </div>
  )
}
