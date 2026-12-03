import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, MapPin, Phone } from "lucide-react"
import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { PageHero } from "@/components/sections/PageHero"
import { ContactSection } from "@/components/sections/ContactSection"
import { Reveal } from "@/components/ui/Reveal"
import { ButtonLink } from "@/components/ui/Button"
import { Icon } from "@/components/ui/Icon"
import { GoldArc, GoldRule } from "@/components/ui/GoldArc"
import { Eyebrow, MoodTitle } from "@/components/ui/MoodTitle"
import { ABOUT_PAGE, HIGHLIGHTS, SITE } from "@/data/content"

export const metadata: Metadata = {
  title: ABOUT_PAGE.meta.title,
  description: ABOUT_PAGE.meta.description,
  alternates: { canonical: "/about" },
  openGraph: {
    title: `${ABOUT_PAGE.meta.title} | REALTOR® in Massachusetts`,
    description: ABOUT_PAGE.meta.description,
    url: "/about",
    images: [{ url: "/images/kaidy-forbes-realtor.webp", alt: "Kaidy Forbes, REALTOR" }],
  },
}

const { hero, story, pillars, clients, brokerage, lifestyle } = ABOUT_PAGE

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 overflow-x-clip">
        <PageHero
          crumb="About"
          eyebrow={hero.eyebrow}
          title={<MoodTitle as="h1" size="xl" tone="light" lead={hero.lead} accent={hero.accent} />}
          aside={<PortraitArch />}
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.4em] text-white/70">
            {SITE.title} · {SITE.brokerage}
          </p>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-white/75">{hero.body}</p>
          <div className="mt-10 flex flex-wrap items-center gap-5">
            <ButtonLink href="#contact" variant="gold" showArrow>
              Work With Kaidy
            </ButtonLink>
            <ButtonLink href={SITE.phoneHref} variant="outlineLight">
              Call {SITE.phone}
            </ButtonLink>
          </div>
        </PageHero>

        {/* Story */}
        <section className="bg-white py-24 md:py-32">
          <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-12 px-5 md:px-10 lg:grid-cols-12 lg:gap-20">
            <Reveal className="lg:col-span-5">
              <Eyebrow>{story.label}</Eyebrow>
              <MoodTitle className="mt-6" lead={story.heading} accent={story.headingAccent} />
              <GoldRule className="mt-8" />
            </Reveal>
            <div className="lg:col-span-7">
              {story.body.map((p, i) => (
                <Reveal key={i} delay={0.06 * i}>
                  <p className={i === 0 ? "text-xl leading-relaxed text-navy md:text-2xl" : "mt-6 text-lg leading-relaxed text-muted-foreground"}>
                    {p}
                  </p>
                </Reveal>
              ))}
              <Reveal delay={0.2} className="mt-12 flex items-end gap-6 border-t border-hairline pt-8">
                <Image src="/images/kaidy-forbes-logo-dark.png" alt="Kaidy Forbes signature" width={560} height={145} className="h-16 w-auto" />
              </Reveal>
            </div>
          </div>
        </section>

        {/* Pillars: Local expertise / Clear guidance / Real results */}
        <section className="relative overflow-hidden bg-cream py-24 md:py-32">
          <GoldArc variant="disc" className="-bottom-40 -right-40 h-80 w-80 opacity-90" />
          <div className="relative mx-auto max-w-[1400px] px-5 md:px-10">
            <Reveal className="max-w-2xl">
              <Eyebrow>How I Work</Eyebrow>
              <MoodTitle className="mt-6" lead="Local expertise." accent="Real results." />
            </Reveal>
            <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
              {pillars.map((p, i) => (
                <Reveal key={p.title} delay={0.08 * i}>
                  <article className="group h-full border border-gold/30 bg-white p-8 transition-[transform,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-[0_30px_60px_-35px_rgba(15,29,56,0.45)] md:p-10">
                    <span className="flex h-14 w-14 items-center justify-center rounded-full bg-navy text-gold-light transition-colors duration-500 group-hover:bg-gold group-hover:text-navy">
                      <Icon name={p.icon} className="h-6 w-6" strokeWidth={1.5} aria-hidden />
                    </span>
                    <h3 className="mt-8 font-body text-2xl font-semibold text-navy">{p.title}</h3>
                    <p className="mt-3 leading-relaxed text-muted-foreground">{p.body}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Quick facts */}
        <section className="bg-navy text-white">
          <dl className="mx-auto grid max-w-[1400px] grid-cols-2 px-5 md:px-10 lg:grid-cols-4">
            {HIGHLIGHTS.map((h, i) => (
              <Reveal
                key={h.value}
                delay={0.06 * i}
                className={`py-10 md:py-14 ${i % 2 === 1 ? "border-l border-white/10 pl-6" : "pr-6"} ${i >= 2 ? "border-t border-white/10 lg:border-t-0" : ""} ${i === 2 ? "lg:border-l lg:pl-6" : ""}`}
              >
                <dt className="text-gold-foil font-display text-3xl font-semibold italic md:text-4xl">{h.value}</dt>
                <dd className="mt-2 text-sm text-white/65">{h.label}</dd>
              </Reveal>
            ))}
          </dl>
        </section>

        {/* Who I help */}
        <section className="bg-white py-24 md:py-32">
          <div className="mx-auto max-w-[1400px] px-5 md:px-10">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <Reveal className="lg:col-span-7">
                <Eyebrow>{clients.label}</Eyebrow>
                <MoodTitle className="mt-6" lead={clients.heading} accent={clients.headingAccent} />
              </Reveal>
              <Reveal delay={0.1} className="flex items-end lg:col-span-5">
                <p className="text-lg leading-relaxed text-muted-foreground">{clients.body}</p>
              </Reveal>
            </div>

            <ul className="mt-16 grid grid-cols-1 border-l border-t border-hairline sm:grid-cols-2 lg:grid-cols-3">
              {clients.items.map((c, i) => (
                <li key={c.title} className="border-b border-r border-hairline">
                  <Reveal delay={0.04 * i} className="h-full">
                    <Link href={c.href} className="group relative flex h-full flex-col gap-5 overflow-hidden p-8 md:p-10">
                      <span aria-hidden className="absolute inset-0 origin-bottom scale-y-0 bg-navy transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-y-100" />
                      <span className="relative flex items-center justify-between">
                        <Icon name={c.icon} className="h-7 w-7 text-gold-dark transition-colors duration-500 group-hover:text-gold-light" strokeWidth={1.4} aria-hidden />
                        <ArrowUpRight className="h-5 w-5 text-navy/40 transition-all duration-500 group-hover:rotate-45 group-hover:text-gold-light" aria-hidden />
                      </span>
                      <h3 className="relative font-body text-xl font-semibold text-navy transition-colors duration-500 group-hover:text-white">{c.title}</h3>
                      <p className="relative leading-relaxed text-muted-foreground transition-colors duration-500 group-hover:text-white/70">{c.body}</p>
                    </Link>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Brokerage */}
        <section className="bg-cream py-24 md:py-32">
          <div className="mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-14 px-5 md:px-10 lg:grid-cols-12 lg:gap-20">
            <Reveal className="relative lg:col-span-5">
              <GoldArc variant="disc" className="-left-10 -top-10 h-40 w-40" />
              <div className="relative aspect-[4/5] overflow-hidden border-[10px] border-white shadow-[0_40px_80px_-40px_rgba(15,29,56,0.5)]">
                <Image
                  src="/images/kaidy-forbes-portrait-suit.webp"
                  alt="Kaidy Forbes in a black suit at the office"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-top"
                />
              </div>
            </Reveal>
            <div className="lg:col-span-7">
              <Reveal>
                <Eyebrow>{brokerage.label}</Eyebrow>
                <MoodTitle className="mt-6" lead={brokerage.heading} accent={brokerage.headingAccent} />
              </Reveal>
              {brokerage.body.map((p, i) => (
                <Reveal key={i} delay={0.06 * (i + 1)}>
                  <p className="mt-6 text-lg leading-relaxed text-muted-foreground">{p}</p>
                </Reveal>
              ))}
              <Reveal delay={0.2} className="mt-10 flex flex-col gap-8 border-t border-gold/30 pt-8 sm:flex-row sm:items-center">
                <Image src="/images/kw-elite-logo.png" alt="Keller Williams Elite" width={340} height={142} className="h-14 w-auto self-start rounded-sm bg-navy p-2 sm:self-center" />
                <div className="flex flex-col gap-2 text-navy">
                  <p className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" aria-hidden />
                    <span>
                      {SITE.office.name}, {SITE.office.street}, {SITE.office.city}
                    </span>
                  </p>
                  <a href={SITE.phoneHref} className="link-underline flex items-center gap-3 self-start font-semibold">
                    <Phone className="h-4 w-4 text-gold-dark" aria-hidden />
                    {SITE.phone}
                  </a>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Lifestyle band */}
        <section className="relative overflow-hidden bg-navy-deep py-24 text-center text-white md:py-32">
          <GoldArc className="left-1/2 top-1/2 h-[46rem] w-[46rem] -translate-x-1/2 -translate-y-1/2 opacity-30" />
          <GoldArc variant="disc" className="-right-24 -top-24 h-56 w-56 opacity-80" />
          <Reveal className="relative mx-auto max-w-3xl px-5">
            <MoodTitle tone="light" lead={lifestyle.lead} accent={lifestyle.accent} className="[&>em]:block" />
            <GoldRule className="mx-auto mt-8" />
            <p className="mx-auto mt-8 max-w-md text-lg text-white/70">{lifestyle.body}</p>
            <div className="mt-10 flex flex-wrap justify-center gap-5">
              <ButtonLink href="/services" variant="gold" showArrow>
                Explore Services
              </ButtonLink>
              <ButtonLink href="#contact" variant="outlineLight">
                Book a Call
              </ButtonLink>
            </div>
          </Reveal>
        </section>

        <ContactSection />
      </main>
      <Footer />
    </>
  )
}

/** Kaidy in a gold-edged arch, with the mood board's gold disc behind her. */
function PortraitArch() {
  return (
    <Reveal delay={0.15} className="relative mx-auto w-full max-w-[460px] lg:ml-auto lg:mr-0">
      <GoldArc variant="disc" className="-bottom-8 -right-8 h-3/5 w-auto sm:-right-14" />
      <div className="relative rounded-t-full bg-linear-to-b from-gold-light via-gold to-gold-dark p-[3px]">
        <div className="relative aspect-[4/5] overflow-hidden rounded-t-full bg-white">
          <Image
            src="/images/kaidy-forbes-realtor.webp"
            alt="Kaidy Forbes, REALTOR, with arms crossed"
            fill
            preload
            sizes="(max-width: 1024px) 90vw, 460px"
            className="object-cover object-top"
          />
        </div>
      </div>
      <div className="absolute -left-4 bottom-10 bg-white px-6 py-4 text-navy shadow-[0_30px_60px_-30px_rgba(0,0,0,0.6)] sm:-left-10">
        <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-gold-dark">Home base</p>
        <p className="mt-1 font-display text-2xl font-semibold">{SITE.homeBase}</p>
      </div>
    </Reveal>
  )
}
