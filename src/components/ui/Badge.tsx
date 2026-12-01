import * as React from "react"
import { cn } from "@/lib/utils"

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  color?: "gold" | "navy" | "white" | "rose" | "glass"
}

export function Badge({ className, color = "gold", children, ...props }: BadgeProps) {
  const colors = {
    gold: "bg-gold-foil text-navy",
    navy: "bg-navy text-white",
    white: "bg-white text-navy",
    rose: "bg-rose text-white",
    glass: "bg-white/10 text-white border border-white/20 backdrop-blur-md",
  }[color]

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em]",
        colors,
        className
      )}
      {...props}
    >
      {children}
    </span>
  )
}
