import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { Reveal } from "@/components/ui/Reveal"
import { SectionLabel } from "@/components/ui/SectionLabel"
import { SERVICES } from "@/data/content"
import { ButtonLink } from "@/components/ui/Button"

export function ServicesSection() {
  return (
    <section id="services" className="bg-white pb-24 md:pb-36 scroll-mt-16">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="mb-14 grid grid-cols-1 gap-8 border-t border-hairline pt-24 md:pt-32 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <SectionLabel index="03">How I Can Help</SectionLabel>
            <h2 className="mt-6 mood-heading text-4xl sm:text-5xl xl:text-6xl">
              What I can do <em className="mood-accent text-gold-foil">for you</em>
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="flex items-end lg:col-span-7 lg:justify-end">
            <ButtonLink href="/services" variant="text" showArrow>
              All services in detail
            </ButtonLink>
          </Reveal>
        </div>

        {/* Editorial list: each row fills with ink on hover */}
        <ul className="border-t border-ink">
          {SERVICES.map((s, i) => (
            <li key={s.n}>
              <Reveal delay={i * 0.04}>
                <Link
                  href={s.slug === "value" ? "/home-value" : `/services#${s.slug}`}
                  className="group relative grid grid-cols-12 items-center gap-4 overflow-hidden border-b border-hairline py-8 md:py-10"
                >
                  <span aria-hidden className="absolute inset-0 origin-bottom scale-y-0 bg-ink transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-y-100" />
                  <span className="relative col-span-2 font-display text-xl text-brass md:col-span-1 md:pl-4">{s.n}</span>
                  <h3 className="relative col-span-10 font-body text-2xl font-semibold tracking-[-0.01em] transition-all duration-500 group-hover:translate-x-3 group-hover:text-white md:col-span-4 md:text-3xl">
                    {s.title}
                  </h3>
                  <p className="relative col-span-12 text-muted-foreground transition-colors duration-500 group-hover:text-white/70 md:col-span-6">
                    {s.body}
                  </p>
                  <span className="relative col-span-1 hidden justify-end pr-4 md:flex">
                    <ArrowUpRight className="h-6 w-6 text-ink transition-all duration-500 group-hover:rotate-45 group-hover:text-brass-light" strokeWidth={1.25} aria-hidden />
                  </span>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
