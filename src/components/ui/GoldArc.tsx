import { cn } from "@/lib/utils"

/**
 * The gold shapes from the Instagram mood board:
 *  - "ring": a thin gold circle outline that bleeds off an edge
 *  - "disc": a solid gold circle, usually tucked into a corner
 * Purely decorative; position it with className.
 */
export function GoldArc({ variant = "ring", className }: { variant?: "ring" | "disc"; className?: string }) {
  if (variant === "disc") {
    return (
      <span
        aria-hidden
        className={cn(
          "pointer-events-none absolute aspect-square rounded-full bg-[radial-gradient(circle_at_30%_30%,var(--gold-light),var(--gold)_45%,var(--gold-dark))]",
          className
        )}
      />
    )
  }
  return (
    <svg aria-hidden viewBox="0 0 200 200" className={cn("pointer-events-none absolute", className)} fill="none">
      <defs>
        <linearGradient id="gold-ring" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--gold-light)" />
          <stop offset="0.5" stopColor="var(--gold)" />
          <stop offset="1" stopColor="var(--gold-dark)" />
        </linearGradient>
      </defs>
      <circle cx="100" cy="100" r="98" stroke="url(#gold-ring)" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
    </svg>
  )
}

/** Short gold rule used under headings in the mood board. */
export function GoldRule({ className }: { className?: string }) {
  return <span aria-hidden className={cn("block h-[3px] w-16 bg-linear-to-r from-gold-dark via-gold-light to-gold", className)} />
}
