import Image from "next/image"
import { Check } from "lucide-react"
import { Reveal } from "@/components/ui/Reveal"
import { SectionLabel } from "@/components/ui/SectionLabel"
import { ButtonLink } from "@/components/ui/Button"
import { ABOUT, SITE } from "@/data/content"

export function AboutSection() {
  return (
    <section id="about" className="relative overflow-hidden py-24 md:py-32 scroll-mt-20">
      <div className="mx-auto max-w-7xl px-5 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        {/* Image collage */}
        <Reveal x={-40} y={0} className="lg:col-span-5 relative mx-auto w-full max-w-md lg:max-w-none">
          <div aria-hidden className="absolute -left-5 -top-5 h-40 w-40 rounded-[2rem] bg-gold-grid border border-accent/30" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-white shadow-lift">
            <Image
              src="/images/kaidy-forbes-realtor.webp"
              alt="Kaidy Forbes standing with arms crossed"
              fill
              sizes="(max-width: 1024px) 90vw, 480px"
              className="object-cover object-top transition-transform duration-1000 hover:scale-105"
            />
          </div>
          <div className="absolute -bottom-8 -right-3 sm:-right-8 rounded-2xl bg-navy p-5 text-white shadow-lift">
            <Image
              src="/images/kaidy-forbes-logo.png"
              alt=""
              width={560}
              height={145}
              className="h-12 w-auto"
            />
            <p className="mt-1 text-xs font-semibold uppercase tracking-[0.2em] text-white/60">{SITE.brokerage}</p>
          </div>
        </Reveal>

        <div className="lg:col-span-7 flex flex-col gap-7 lg:pl-8">
          <Reveal>
            <SectionLabel>{ABOUT.label}</SectionLabel>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="font-serif text-4xl md:text-6xl font-semibold leading-[1.08] tracking-tight">
              {ABOUT.heading} <span className="italic text-gold-foil">{ABOUT.headingAccent}.</span>
            </h2>
          </Reveal>
          {ABOUT.body.map((p, i) => (
            <Reveal key={i} delay={0.1 + i * 0.05}>
              <p className="text-lg leading-relaxed text-foreground/70">{p}</p>
            </Reveal>
          ))}

          <Reveal delay={0.2}>
            <blockquote className="border-l-2 border-accent pl-6">
              <p className="font-serif text-2xl md:text-3xl italic text-navy">“{ABOUT.quote}”</p>
              <footer className="mt-2 text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground">— {SITE.agent}</footer>
            </blockquote>
          </Reveal>

          <Reveal delay={0.25}>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3">
              {ABOUT.specialties.map((s) => (
                <li key={s} className="flex items-center gap-3 font-semibold">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent/15">
                    <Check className="h-4 w-4 text-accent-dark" aria-hidden />
                  </span>
                  {s}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.3} className="flex flex-wrap gap-4 pt-2">
            <ButtonLink href="#contact" variant="navy" showArrow>
              Work With Kaidy
            </ButtonLink>
            <ButtonLink href={SITE.phoneHref} variant="outline">
              Call {SITE.phone}
            </ButtonLink>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
