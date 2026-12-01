import { Reveal } from "@/components/ui/Reveal"
import { SectionLabel } from "@/components/ui/SectionLabel"
import { Icon } from "@/components/ui/Icon"
import { SERVICES } from "@/data/content"
import { cn } from "@/lib/utils"

const ICON_BG = ["bg-accent", "bg-secondary", "bg-quaternary", "bg-tertiary", "bg-secondary", "bg-accent"]
const SHADOWS = ["shadow-pop", "shadow-pop-gold", "shadow-pop-pink"]

export function ServicesSection() {
  return (
    <section id="services" className="py-24 relative overflow-hidden scroll-mt-20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center text-center gap-4 mb-14">
          <Reveal>
            <SectionLabel color="mint">How I Can Help</SectionLabel>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="font-heading text-4xl md:text-5xl font-extrabold tracking-tight">
              What I can do <span className="font-serif italic">for you</span>
            </h2>
          </Reveal>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <Reveal key={s.n} delay={(i % 3) * 0.08}>
              <article
                className={cn(
                  "group h-full bg-card border-2 border-foreground rounded-2xl p-7 transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:-rotate-1 hover:scale-[1.02] relative overflow-hidden",
                  SHADOWS[i % SHADOWS.length]
                )}
              >
                <span
                  aria-hidden
                  className="absolute -right-2 -top-4 font-heading text-8xl font-extrabold text-foreground/5 group-hover:text-accent/20 transition-colors"
                >
                  {s.n}
                </span>
                <div
                  className={cn(
                    "w-14 h-14 rounded-xl border-2 border-foreground flex items-center justify-center shadow-[2px_2px_0px_0px_#0B1A33] transition-transform duration-300 group-hover:rotate-[-8deg] group-hover:scale-110",
                    ICON_BG[i]
                  )}
                >
                  <Icon name={s.icon} className="h-7 w-7 text-navy" />
                </div>
                <h3 className="font-heading text-2xl font-extrabold mt-6">{s.title}</h3>
                <p className="mt-3 text-foreground/75 leading-relaxed">{s.body}</p>
                <a href="#contact" className="mt-5 inline-flex items-center gap-1 font-bold text-foreground group-hover:text-accent transition-colors">
                  Let&apos;s talk <span className="transition-transform group-hover:translate-x-1">→</span>
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
