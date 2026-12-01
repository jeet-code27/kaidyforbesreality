import { Reveal } from "@/components/ui/Reveal"
import { HIGHLIGHTS } from "@/data/content"
import { cn } from "@/lib/utils"

const BORDER = {
  gold: "border-l-accent",
  pink: "border-l-secondary",
  mint: "border-l-quaternary",
  sun: "border-l-tertiary",
}

export function HighlightsSection() {
  return (
    <section className="py-20" aria-label="At a glance">
      <div className="container mx-auto px-4 md:px-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {HIGHLIGHTS.map((h, i) => (
          <Reveal key={h.value} delay={i * 0.08}>
            <div
              className={cn(
                "h-full bg-card border-2 border-foreground border-l-[8px] rounded-xl p-6 shadow-pop transition-all duration-300 hover:-translate-y-1 hover:shadow-pop-hover",
                BORDER[h.color]
              )}
            >
              <div className="font-heading text-3xl sm:text-4xl font-extrabold tracking-tight">{h.value}</div>
              <div className="mt-2 text-muted-foreground font-medium">{h.label}</div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
