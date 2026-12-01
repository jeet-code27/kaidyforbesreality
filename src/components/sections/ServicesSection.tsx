import { ArrowUpRight } from "lucide-react"
import { Reveal } from "@/components/ui/Reveal"
import { SectionLabel } from "@/components/ui/SectionLabel"
import { Icon } from "@/components/ui/Icon"
import { SERVICES } from "@/data/content"

export function ServicesSection() {
  return (
    <section id="services" className="relative overflow-hidden py-24 md:py-32 scroll-mt-20">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="mb-16 flex flex-col items-center gap-5 text-center">
          <Reveal>
            <SectionLabel center>How I Can Help</SectionLabel>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="font-serif text-4xl md:text-6xl font-semibold tracking-tight">
              What I can do <span className="italic text-gold-foil">for you</span>
            </h2>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <Reveal key={s.n} delay={(i % 3) * 0.08}>
              <a
                href="#contact"
                className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card p-8 transition-all duration-500 hover:-translate-y-2 hover:border-transparent hover:shadow-lift"
              >
                {/* Navy fill sweeps up on hover */}
                <span aria-hidden className="absolute inset-0 origin-bottom scale-y-0 bg-navy transition-transform duration-500 ease-out group-hover:scale-y-100" />
                <span aria-hidden className="absolute -right-3 -top-6 font-serif text-[7rem] font-semibold leading-none text-navy/5 transition-colors duration-500 group-hover:text-accent/15">
                  {s.n}
                </span>
                <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-accent/15 transition-all duration-500 group-hover:rotate-[-8deg] group-hover:bg-gold-foil">
                  <Icon name={s.icon} className="h-7 w-7 text-accent-dark transition-colors group-hover:text-navy" />
                </div>
                <h3 className="relative mt-7 font-serif text-2xl font-semibold transition-colors duration-500 group-hover:text-white">{s.title}</h3>
                <p className="relative mt-3 leading-relaxed text-foreground/70 transition-colors duration-500 group-hover:text-white/70">{s.body}</p>
                <span className="relative mt-6 inline-flex items-center gap-1.5 text-sm font-bold uppercase tracking-[0.15em] text-accent-dark transition-colors group-hover:text-accent-light">
                  Let&apos;s talk
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
