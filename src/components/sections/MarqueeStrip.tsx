import { Sparkle } from "lucide-react"
import { MARQUEE } from "@/data/content"

export function MarqueeStrip() {
  const items = [...MARQUEE, ...MARQUEE]
  return (
    <div className="relative bg-navy border-y-4 border-foreground py-5 overflow-hidden -rotate-1 scale-[1.02]">
      <div className="flex w-max animate-marquee gap-10 pr-10">
        {items.map((label, i) => (
          <span key={i} className="flex items-center gap-10 text-xl md:text-2xl font-heading font-extrabold text-white whitespace-nowrap">
            {label}
            <Sparkle className="h-5 w-5 text-accent fill-accent" aria-hidden />
          </span>
        ))}
      </div>
    </div>
  )
}
