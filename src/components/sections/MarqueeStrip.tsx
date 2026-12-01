import { MARQUEE } from "@/data/content"

export function MarqueeStrip() {
  const items = [...MARQUEE, ...MARQUEE]
  return (
    <div className="relative overflow-hidden border-y border-accent/30 bg-background py-6" aria-hidden>
      <div className="flex w-max animate-marquee items-center gap-12 pr-12">
        {items.map((label, i) => (
          <span key={i} className="flex items-center gap-12 whitespace-nowrap font-serif text-2xl italic text-navy/80 md:text-3xl">
            {label}
            <span className="h-2 w-2 rotate-45 bg-accent" />
          </span>
        ))}
      </div>
    </div>
  )
}
