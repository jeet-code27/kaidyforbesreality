import { MARQUEE } from "@/data/content"

export function MarqueeStrip() {
  const items = [...MARQUEE, ...MARQUEE]
  return (
    <div className="overflow-hidden border-y border-gold/30 bg-navy py-10" aria-hidden>
      <div className="flex w-max animate-marquee items-center gap-14 pr-14">
        {items.map((label, i) => (
          <span key={i} className="flex items-center gap-14 whitespace-nowrap text-4xl md:text-6xl">
            <span className={i % 2 ? "mood-accent text-gold-foil" : "font-body font-semibold tracking-[-0.02em] text-white"}>{label}</span>
            <span className="h-2 w-2 rotate-45 bg-gold" />
          </span>
        ))}
      </div>
    </div>
  )
}
