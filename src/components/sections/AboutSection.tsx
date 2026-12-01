import Image from "next/image"
import { BadgeCheck, Quote } from "lucide-react"
import { Reveal } from "@/components/ui/Reveal"
import { SectionLabel } from "@/components/ui/SectionLabel"
import { ButtonLink } from "@/components/ui/Button"
import { ABOUT, SITE } from "@/data/content"

const PILL_COLORS = ["bg-accent", "bg-secondary text-white", "bg-quaternary", "bg-tertiary", "bg-white"]

export function AboutSection() {
  return (
    <section id="about" className="py-24 relative overflow-hidden scroll-mt-20">
      <div className="container mx-auto px-4 md:px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <Reveal x={-30} y={0} className="relative max-w-md mx-auto lg:mx-0 w-full">
          <div className="absolute inset-0 translate-x-5 translate-y-5 rounded-3xl bg-secondary border-4 border-foreground" />
          <div className="relative aspect-[4/5] rounded-3xl border-4 border-foreground overflow-hidden bg-white rotate-[-2deg] hover:rotate-0 transition-transform duration-500">
            <Image
              src="/images/kaidy-forbes-realtor.webp"
              alt="Kaidy Forbes standing with arms crossed"
              fill
              sizes="(max-width: 1024px) 90vw, 448px"
              className="object-cover object-top"
            />
          </div>
          <div className="absolute -bottom-6 right-4 bg-white border-2 border-foreground rounded-full px-4 py-2 shadow-pop flex items-center gap-2 font-bold text-sm">
            <BadgeCheck className="h-5 w-5 text-accent" aria-hidden />
            Licensed REALTOR® · {SITE.brokerage}
          </div>
        </Reveal>

        <div className="flex flex-col gap-6">
          <Reveal>
            <SectionLabel>{ABOUT.label}</SectionLabel>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="font-heading text-4xl md:text-5xl font-extrabold tracking-tight leading-tight">
              {ABOUT.heading}{" "}
              <span className="relative inline-block font-serif italic">
                <span className="relative z-10">{ABOUT.headingAccent}</span>
                <span className="absolute left-0 bottom-1 h-3 w-full bg-accent/60 -z-0 -rotate-1" aria-hidden />
              </span>
              .
            </h2>
          </Reveal>
          {ABOUT.body.map((p, i) => (
            <Reveal key={i} delay={0.1 + i * 0.05}>
              <p className="text-lg text-foreground/80 leading-relaxed">{p}</p>
            </Reveal>
          ))}

          <Reveal delay={0.2}>
            <blockquote className="relative bg-navy text-white rounded-2xl border-2 border-foreground p-6 pl-16 shadow-pop-gold">
              <Quote className="absolute left-5 top-5 h-8 w-8 text-accent" aria-hidden />
              <p className="font-serif italic text-2xl md:text-3xl text-gold-foil">“{ABOUT.quote}”</p>
              <footer className="mt-2 text-sm text-white/70 font-semibold">— {SITE.agent}</footer>
            </blockquote>
          </Reveal>

          <Reveal delay={0.25}>
            <ul className="flex flex-wrap gap-3">
              {ABOUT.specialties.map((s, i) => (
                <li
                  key={s}
                  className={`rounded-full border-2 border-foreground px-4 py-1.5 text-sm font-bold shadow-[2px_2px_0px_0px_#0B1A33] hover:-translate-y-0.5 transition-transform ${PILL_COLORS[i % PILL_COLORS.length]}`}
                >
                  {s}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.3}>
            <ButtonLink href="#contact" showArrow className="mt-2">
              Work With Kaidy
            </ButtonLink>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
