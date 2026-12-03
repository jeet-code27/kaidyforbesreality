import type { Metadata } from "next"
import Image from "next/image"
import { Check, Plus, X } from "lucide-react"
import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { PageHero } from "@/components/sections/PageHero"
import { ContactSection } from "@/components/sections/ContactSection"
import { ValuationWizard } from "@/components/home-value/ValuationWizard"
import { NetProceedsCalculator } from "@/components/home-value/NetProceedsCalculator"
import { Reveal } from "@/components/ui/Reveal"
import { ButtonLink } from "@/components/ui/Button"
import { Icon } from "@/components/ui/Icon"
import { GoldArc, GoldRule } from "@/components/ui/GoldArc"
import { Eyebrow, MoodTitle } from "@/components/ui/MoodTitle"
import { HOME_VALUE, SITE } from "@/data/content"

export const metadata: Metadata = {
  title: HOME_VALUE.meta.title,
  description: HOME_VALUE.meta.description,
  alternates: { canonical: "/home-value" },
  openGraph: {
    title: "What's your home worth? | Free valuation from Kaidy Forbes, REALTOR®",
    description: HOME_VALUE.meta.description,
    url: "/home-value",
  },
}

const { hero, steps, compare, calculator, faq } = HOME_VALUE

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
}

export default function HomeValuePage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 overflow-x-clip">
        <PageHero
          crumb="Home Value"
          eyebrow={hero.eyebrow}
          title={<MoodTitle as="h1" size="xl" tone="light" lead={hero.lead} accent={hero.accent} />}
          aside={
            <Reveal delay={0.15} className="relative mx-auto w-full max-w-[560px] lg:ml-auto lg:mr-0">
              <GoldArc variant="disc" className="-right-10 -top-10 h-40 w-40" />
              <div className="relative">
                <ValuationWizard />
              </div>
            </Reveal>
          }
        >
          <p className="max-w-md text-lg leading-relaxed text-white/75">{hero.body}</p>
          <ul className="mt-8 flex flex-col gap-3">
            {hero.points.map((p) => (
              <li key={p} className="flex items-center gap-3 text-white">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gold text-navy">
                  <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden />
                </span>
                {p}
              </li>
            ))}
          </ul>
          <div className="mt-10 flex items-center gap-4 border-t border-white/10 pt-8">
            <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full ring-2 ring-gold">
              <Image src="/images/kaidy-forbes-realtor.webp" alt="" fill sizes="56px" className="object-cover object-top" />
            </span>
            <p className="text-sm leading-snug text-white/70">
              Prepared personally by <span className="font-semibold text-white">{SITE.agent}</span>
              <br />
              {SITE.title} · {SITE.brokerage}
            </p>
          </div>
        </PageHero>

        {/* How it works */}
        <section className="bg-white py-24 md:py-32">
          <div className="mx-auto max-w-[1400px] px-5 md:px-10">
            <Reveal className="max-w-2xl">
              <Eyebrow>How It Works</Eyebrow>
              <MoodTitle className="mt-6" lead="Three steps to" accent="your number." />
            </Reveal>
            <ol className="relative mt-16 grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-8">
              <span aria-hidden className="absolute left-8 right-8 top-8 hidden h-px bg-linear-to-r from-gold via-gold-light to-gold md:block" />
              {steps.map((s, i) => (
                <li key={s.title}>
                  <Reveal delay={0.1 * i}>
                    <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-navy text-gold-light ring-8 ring-white">
                      <Icon name={s.icon} className="h-7 w-7" strokeWidth={1.4} aria-hidden />
                      <span className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full bg-gold font-display text-sm font-semibold italic text-navy">{i + 1}</span>
                    </span>
                    <h3 className="mt-8 font-body text-2xl font-semibold text-navy">{s.title}</h3>
                    <p className="mt-3 max-w-sm leading-relaxed text-muted-foreground">{s.body}</p>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Online estimate vs a real valuation */}
        <section className="relative overflow-hidden bg-cream py-24 md:py-32">
          <GoldArc variant="disc" className="-left-32 -bottom-32 h-72 w-72 opacity-90" />
          <div className="relative mx-auto max-w-[1400px] px-5 md:px-10">
            <Reveal className="max-w-3xl">
              <Eyebrow>{compare.label}</Eyebrow>
              <MoodTitle className="mt-6" lead={compare.heading} accent={compare.headingAccent} />
            </Reveal>
            <div className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-2">
              <Reveal>
                <div className="h-full border border-hairline bg-white/60 p-8 md:p-10">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-muted-foreground">Online estimate</p>
                  <ul className="mt-8 flex flex-col gap-5">
                    {compare.online.map((t) => (
                      <li key={t} className="flex items-start gap-4 text-muted-foreground">
                        <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-hairline">
                          <X className="h-3.5 w-3.5" aria-hidden />
                        </span>
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
              <Reveal delay={0.1}>
                <div className="relative h-full overflow-hidden bg-navy p-8 text-white shadow-[0_40px_80px_-40px_rgba(15,29,56,0.7)] md:p-10">
                  <GoldArc className="-right-20 -top-20 h-56 w-56 opacity-60" />
                  <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-gold-light">Valuation from Kaidy</p>
                  <ul className="relative mt-8 flex flex-col gap-5">
                    {compare.kaidy.map((t) => (
                      <li key={t} className="flex items-start gap-4">
                        <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold text-navy">
                          <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden />
                        </span>
                        {t}
                      </li>
                    ))}
                  </ul>
                  <ButtonLink href="#top" variant="gold" showArrow className="relative mt-10">
                    Start My Valuation
                  </ButtonLink>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Seller net sheet */}
        <section id="net-sheet" className="scroll-mt-24 bg-white py-24 md:py-32">
          <div className="mx-auto max-w-[1400px] px-5 md:px-10">
            <div className="mb-14 grid grid-cols-1 gap-6 lg:grid-cols-12">
              <Reveal className="lg:col-span-7">
                <Eyebrow>{calculator.label}</Eyebrow>
                <MoodTitle className="mt-6" lead={calculator.heading} accent={calculator.headingAccent} />
              </Reveal>
              <Reveal delay={0.1} className="flex items-end lg:col-span-5">
                <p className="text-lg leading-relaxed text-muted-foreground">{calculator.body}</p>
              </Reveal>
            </div>
            <Reveal>
              <NetProceedsCalculator />
            </Reveal>
          </div>
        </section>

        {/* Personal note */}
        <section className="relative overflow-hidden bg-navy-deep py-24 text-white md:py-32">
          <GoldArc className="-right-40 top-1/2 h-[40rem] w-[40rem] -translate-y-1/2 opacity-40" />
          <div className="relative mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-14 px-5 md:px-10 lg:grid-cols-12">
            <Reveal className="relative mx-auto w-full max-w-sm lg:col-span-4">
              <GoldArc variant="disc" className="-bottom-6 -left-6 h-32 w-32" />
              <div className="relative aspect-[4/5] overflow-hidden rounded-t-full border-[3px] border-gold">
                <Image src="/images/kaidy-forbes-portrait-suit.webp" alt="Kaidy Forbes, REALTOR" fill sizes="(max-width: 1024px) 80vw, 380px" className="object-cover object-top" />
              </div>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-7 lg:col-start-6">
              <p className="mood-accent text-gold-foil block text-4xl md:text-5xl">“</p>
              <p className="mt-2 font-body text-2xl font-medium leading-snug md:text-3xl">
                Every home has a story that public records can&apos;t tell. Share yours, and I&apos;ll give you a number you can actually plan around.
              </p>
              <GoldRule className="mt-8" />
              <p className="mt-6 text-sm uppercase tracking-[0.3em] text-white/60">
                {SITE.agent} · {SITE.title}
              </p>
              <div className="mt-10 flex flex-wrap gap-5">
                <ButtonLink href="#top" variant="gold" showArrow>
                  Get My Free Valuation
                </ButtonLink>
                <ButtonLink href={SITE.phoneHref} variant="outlineLight">
                  Call {SITE.phone}
                </ButtonLink>
              </div>
            </Reveal>
          </div>
        </section>

        {/* FAQ */}
        <section className="bg-white py-24 md:py-32">
          <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-12 px-5 md:px-10 lg:grid-cols-12 lg:gap-20">
            <Reveal className="lg:col-span-4">
              <Eyebrow>Questions</Eyebrow>
              <MoodTitle className="mt-6" lead="Before you" accent="ask." />
              <GoldRule className="mt-8" />
            </Reveal>
            <div className="border-t border-navy lg:col-span-8">
              {faq.map((f, i) => (
                <Reveal key={f.q} delay={0.04 * i}>
                  <details className="group border-b border-hairline">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 font-body text-lg font-semibold text-navy md:text-xl [&::-webkit-details-marker]:hidden">
                      {f.q}
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold/50 text-gold-dark transition-all duration-300 group-open:rotate-45 group-open:bg-navy group-open:text-gold-light">
                        <Plus className="h-4 w-4" aria-hidden />
                      </span>
                    </summary>
                    <p className="max-w-2xl pb-7 leading-relaxed text-muted-foreground">{f.a}</p>
                  </details>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <ContactSection />
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
    </>
  )
}
