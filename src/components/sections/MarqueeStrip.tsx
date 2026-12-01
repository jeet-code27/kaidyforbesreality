import { MARQUEE } from "@/data/content"

export function MarqueeStrip() {
  const items = [...MARQUEE, ...MARQUEE]
  return (
    <div className="overflow-hidden border-y border-hairline bg-white py-10" aria-hidden>
      <div className="flex w-max animate-marquee items-center gap-14 pr-14">
        {items.map((label, i) => (
          <span key={i} className="flex items-center gap-14 whitespace-nowrap font-display text-5xl font-light md:text-7xl">
            <span className={i % 2 ? "italic text-brass" : "text-ink"}>{label}</span>
            <span className="h-2 w-2 rotate-45 bg-brass" />
          </span>
        ))}
      </div>
    </div>
  )
}
