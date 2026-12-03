import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Check, Plus } from "lucide-react"
import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { PageHero } from "@/components/sections/PageHero"
import { ContactSection } from "@/components/sections/ContactSection"
import { Reveal } from "@/components/ui/Reveal"
import { Icon } from "@/components/ui/Icon"
import { InterestLink } from "@/components/ui/InterestLink"
import { ButtonLink } from "@/components/ui/Button"
import { GoldArc, GoldRule } from "@/components/ui/GoldArc"
import { Eyebrow, MoodTitle } from "@/components/ui/MoodTitle"
import { FEATURED_LISTING, SERVICES, SERVICES_PAGE, SITE } from "@/data/content"
import { cn } from "@/lib/utils"

export const metadata: Metadata = {
  title: SERVICES_PAGE.meta.title,
  description: SERVICES_PAGE.meta.description,
  alternates: { canonical: "/services" },
  openGraph: {
    title: `${SERVICES_PAGE.meta.title} | Kaidy Forbes, REALTOR®`,
    description: SERVICES_PAGE.meta.description,
    url: "/services",
  },
}

const { hero, details, valuation, faq } = SERVICES_PAGE

type Detail = (typeof details)[number]

/** Background per block, in page order: white, cream, navy, white, cream. */
const TONES = ["white", "cream", "navy", "white", "cream"] as const

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.items.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
}

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 overflow-x-clip">
        <PageHero
          crumb="Services"
          eyebrow={hero.eyebrow}
          title={<MoodTitle as="h1" size="xl" tone="light" lead={hero.lead} accent={hero.accent} tail={hero.tail} />}
          aside={<ServiceIndex />}
        >
          <ul className="flex flex-col gap-1 text-xl font-medium text-white md:text-2xl">
            {hero.pillars.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-white/70">{hero.body}</p>
        </PageHero>

        {details.map((d, i) => (
          <ServiceBlock key={d.slug} d={d} tone={TONES[i]} />
        ))}

        {/* Free valuation */}
        <section id={valuation.slug} className="relative scroll-mt-24 overflow-hidden bg-navy-deep py-24 text-white md:py-32">
          <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_85%_100%,var(--navy-soft),transparent_60%)]" />
          <GoldArc className="-right-32 -top-48 h-[36rem] w-[36rem] opacity-60" />
          <GoldArc variant="disc" className="-bottom-28 -left-28 h-64 w-64" />
          <div className="relative mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-12 px-5 md:px-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <Eyebrow tone="light">
                {valuation.n} · {valuation.label}
              </Eyebrow>
              <MoodTitle className="mt-6" tone="light" lead={valuation.lead} accent={valuation.accent} />
              <GoldRule className="mt-8" />
              <p className="mt-8 max-w-xl text-lg leading-relaxed text-white/75">{valuation.body}</p>
            </Reveal>
            <Reveal delay={0.1} className="flex lg:col-span-5 lg:justify-end">
              <ButtonLink href="/home-value" variant="gold" showArrow>
                {valuation.cta}
              </ButtonLink>
            </Reveal>
          </div>
        </section>

        {/* FAQ */}
        <section className="bg-white py-24 md:py-32">
          <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-12 px-5 md:px-10 lg:grid-cols-12 lg:gap-20">
            <Reveal className="lg:col-span-4">
              <Eyebrow>{faq.label}</Eyebrow>
              <MoodTitle className="mt-6" lead={faq.heading} accent={faq.headingAccent} />
              <GoldRule className="mt-8" />
              <p className="mt-8 leading-relaxed text-muted-foreground">
                Something else on your mind? Call or text{" "}
                <a href={SITE.phoneHref} className="link-underline font-semibold text-navy">
                  {SITE.phone}
                </a>
                .
              </p>
            </Reveal>
            <div className="border-t border-navy lg:col-span-8">
              {faq.items.map((f, i) => (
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

/** Hero aside: every service as a jump link, framed by a gold roofline. */
function ServiceIndex() {
  return (
    <Reveal delay={0.15} className="relative mx-auto w-full max-w-[520px] lg:ml-auto lg:mr-0">
      <svg aria-hidden viewBox="0 0 520 120" className="absolute -top-[86px] left-0 hidden w-full sm:block" fill="none">
        <path d="M2 118 L260 6 L518 118" stroke="url(#roof)" strokeWidth="2" />
        <defs>
          <linearGradient id="roof" x1="0" x2="1">
            <stop offset="0" stopColor="var(--gold-dark)" />
            <stop offset="0.5" stopColor="var(--gold-light)" />
            <stop offset="1" stopColor="var(--gold-dark)" />
          </linearGradient>
        </defs>
      </svg>
      <ol className="border border-gold/40 bg-navy-deep/60 backdrop-blur-sm">
        {SERVICES.map((s) => (
          <li key={s.slug} className="border-b border-white/10 last:border-b-0">
            <Link href={`#${s.slug}`} className="group flex items-center gap-5 px-6 py-[1.15rem] transition-colors duration-300 hover:bg-white/[0.04] md:px-8">
              <span className="font-display text-lg italic text-gold">{s.n}</span>
              <span className="flex-1 font-semibold tracking-wide text-white">{s.title}</span>
              <ArrowRight className="h-4 w-4 text-gold-light transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
            </Link>
          </li>
        ))}
      </ol>
    </Reveal>
  )
}

function ServiceBlock({ d, tone }: { d: Detail; tone: (typeof TONES)[number] }) {
  const dark = tone === "navy"
  return (
    <section
      id={d.slug}
      className={cn(
        "relative scroll-mt-24 overflow-hidden py-24 md:py-32",
        tone === "white" && "bg-white",
        tone === "cream" && "bg-cream",
        dark && "bg-navy text-white"
      )}
    >
      {dark && <GoldArc className="-left-48 -top-48 h-[32rem] w-[32rem] opacity-50" />}
      {tone === "cream" && <GoldArc variant="disc" className="-right-32 -top-32 h-64 w-64 opacity-90" />}

      <div className="relative mx-auto grid max-w-[1400px] grid-cols-1 gap-14 px-5 md:px-10 lg:grid-cols-12 lg:gap-16">
        {/* Heading column */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <Reveal>
              <Eyebrow tone={dark ? "light" : "dark"}>
                {d.n} · {d.label}
              </Eyebrow>
              <MoodTitle className="mt-6" tone={dark ? "light" : "dark"} lead={d.lead} accent={d.accent} />
              <GoldRule className="mt-8" />
              <p className={cn("mt-8 text-lg leading-relaxed", dark ? "text-white/75" : "text-muted-foreground")}>{d.intro}</p>
            </Reveal>

            <Reveal delay={0.1}>
              <ul className="mt-10 flex flex-col gap-3">
                {d.includes.map((item) => (
                  <li key={item} className={cn("flex items-start gap-3", dark ? "text-white/85" : "text-navy")}>
                    <span className={cn("mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full", dark ? "bg-gold text-navy" : "bg-navy text-gold-light")}>
                      <Check className="h-3 w-3" strokeWidth={3} aria-hidden />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <InterestLink interest={d.interest} variant={dark ? "gold" : "solid"} showArrow className={cn("mt-10", !dark && "bg-navy")}>
                {d.cta}
              </InterestLink>
            </Reveal>
          </div>
        </div>

        {/* Steps column */}
        <div className="lg:col-span-7">
          <Reveal className="flex items-end gap-5">
            <span className="text-gold-foil inline-block py-[0.12em] pl-[0.04em] pr-[0.12em] font-display text-[7rem] font-semibold italic leading-none [font-variant-numeric:lining-nums] md:text-[9rem]">{d.steps.length}</span>
            <p className={cn("max-w-[14rem] pb-8 font-display text-3xl italic leading-tight md:text-4xl", dark ? "text-white" : "text-navy")}>{d.stepsTitle}</p>
          </Reveal>

          <ol className="mt-12 flex flex-col">
            {d.steps.map((s, i) => (
              <li key={s.title}>
                <Reveal delay={0.06 * i}>
                  <div
                    className={cn(
                      "group grid grid-cols-[auto_1fr] gap-6 border-t py-8 md:gap-8 md:py-10",
                      dark ? "border-white/15" : "border-navy/15"
                    )}
                  >
                    <span
                      className={cn(
                        "flex h-16 w-16 items-center justify-center rounded-full transition-colors duration-500",
                        dark ? "bg-white/10 text-gold-light group-hover:bg-gold group-hover:text-navy" : "bg-navy text-gold-light group-hover:bg-gold group-hover:text-navy"
                      )}
                    >
                      <Icon name={s.icon} className="h-7 w-7" strokeWidth={1.4} aria-hidden />
                    </span>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-gold-dark">Step {i + 1}</p>
                      <h3 className={cn("mt-2 font-body text-2xl font-semibold md:text-3xl", dark ? "text-white" : "text-navy")}>{s.title}</h3>
                      <p className={cn("mt-3 max-w-xl leading-relaxed", dark ? "text-white/70" : "text-muted-foreground")}>{s.body}</p>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>

          {d.slug === "invest" && <FeaturedDeal />}
        </div>
      </div>
    </section>
  )
}

/** The live 9% cap multifamily, shown inside the investing block. */
function FeaturedDeal() {
  return (
    <Reveal delay={0.1}>
      <Link href="/#listings" className="group mt-6 grid grid-cols-1 overflow-hidden border border-gold/40 bg-navy-deep sm:grid-cols-[220px_1fr]">
        <div className="relative aspect-[4/3] overflow-hidden sm:aspect-auto">
          <Image src={FEATURED_LISTING.image} alt={`${FEATURED_LISTING.address}, ${FEATURED_LISTING.city}`} fill sizes="(max-width: 640px) 100vw, 220px" className="object-cover transition-transform duration-700 group-hover:scale-110" />
        </div>
        <div className="flex flex-col justify-center gap-2 p-6 md:p-8">
          <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-gold-light">Featured investment</p>
          <p className="font-display text-3xl text-white">{FEATURED_LISTING.address}</p>
          <p className="text-white/65">
            {FEATURED_LISTING.neighborhood}, Boston · {FEATURED_LISTING.price}
          </p>
          <p className="mt-2 flex items-center gap-2 font-semibold text-gold-light">
            {FEATURED_LISTING.stats[3].value} cap rate · See the listing
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
          </p>
        </div>
      </Link>
    </Reveal>
  )
}
