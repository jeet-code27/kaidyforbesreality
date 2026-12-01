import { MapPin } from "lucide-react"
import { Reveal } from "@/components/ui/Reveal"
import { AREAS } from "@/data/content"

const COLORS = ["bg-accent", "bg-white", "bg-secondary text-white", "bg-tertiary", "bg-quaternary", "bg-navy text-white"]
const TILTS = ["-rotate-2", "rotate-1", "-rotate-1", "rotate-2", "-rotate-1", "rotate-1"]

export function AreasSection() {
  return (
    <section className="py-24 bg-tertiary/25 border-y-2 border-foreground relative overflow-hidden" aria-labelledby="areas-heading">
      <div className="container mx-auto px-4 md:px-6 text-center">
        <Reveal>
          <h2 id="areas-heading" className="font-heading text-3xl md:text-5xl font-extrabold tracking-tight">
            {AREAS.heading} <span className="font-serif italic">{AREAS.headingAccent}</span>
          </h2>
        </Reveal>
        <ul className="mt-12 flex flex-wrap justify-center gap-5">
          {AREAS.towns.map((t, i) => (
            <li key={t}>
              <Reveal delay={i * 0.06}>
                <span
                  className={`inline-flex items-center gap-2 rounded-full border-2 border-foreground px-6 py-3 text-lg font-heading font-extrabold shadow-pop transition-all duration-300 hover:rotate-0 hover:-translate-y-1 hover:shadow-pop-hover ${COLORS[i % COLORS.length]} ${TILTS[i % TILTS.length]}`}
                >
                  <MapPin className="h-5 w-5" aria-hidden />
                  {t}
                </span>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
