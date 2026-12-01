import { MapPin } from "lucide-react"
import { Reveal } from "@/components/ui/Reveal"
import { SectionLabel } from "@/components/ui/SectionLabel"
import { AREAS } from "@/data/content"

export function AreasSection() {
  return (
    <section className="relative overflow-hidden bg-muted py-24 md:py-28" aria-labelledby="areas-heading">
      <div className="mx-auto max-w-7xl px-5 md:px-8 text-center">
        <Reveal>
          <SectionLabel center>Areas Served</SectionLabel>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 id="areas-heading" className="mt-5 font-serif text-3xl md:text-5xl font-semibold tracking-tight">
            {AREAS.heading} <span className="italic text-gold-foil">{AREAS.headingAccent}</span>
          </h2>
        </Reveal>
        <ul className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {AREAS.towns.map((t, i) => (
            <li key={t}>
              <Reveal delay={i * 0.06}>
                <div className="group flex h-full flex-col items-center gap-3 rounded-2xl border border-border bg-card px-4 py-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-accent hover:shadow-soft">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-accent/15 transition-colors group-hover:bg-gold-foil">
                    <MapPin className="h-5 w-5 text-accent-dark group-hover:text-navy" aria-hidden />
                  </span>
                  <span className="font-serif text-lg font-semibold">{t}</span>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
