import { Reveal } from "@/components/ui/Reveal"
import { SectionLabel } from "@/components/ui/SectionLabel"
import { AREAS } from "@/data/content"

export function AreasSection() {
  return (
    <section className="bg-white py-24 md:py-32" aria-labelledby="areas-heading">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <Reveal>
          <SectionLabel>Areas Served</SectionLabel>
          <h2 id="areas-heading" className="mt-6 max-w-3xl font-display text-4xl font-light leading-[1.05] md:text-6xl">
            {AREAS.heading} <em className="text-brass">{AREAS.headingAccent}</em>
          </h2>
        </Reveal>
        <ul className="mt-14 flex flex-wrap items-baseline gap-x-6 gap-y-2">
          {AREAS.towns.map((t, i) => (
            <li key={t} className="flex items-baseline gap-6">
              <Reveal delay={i * 0.06}>
                <span className="group relative inline-block cursor-default font-display text-4xl font-light text-ink/35 transition-colors duration-500 hover:text-ink md:text-6xl">
                  {t}
                  <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-brass transition-transform duration-500 group-hover:scale-x-100" />
                </span>
              </Reveal>
              {i < AREAS.towns.length - 1 && <span className="font-display text-3xl text-brass md:text-5xl">/</span>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
