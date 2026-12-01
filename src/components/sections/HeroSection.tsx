"use client"

import * as React from "react"
import Image from "next/image"
import { motion, useScroll, useTransform } from "framer-motion"
import { ArrowRight, BadgeCheck, CalendarCheck, MapPin } from "lucide-react"
import { ButtonLink } from "@/components/ui/Button"
import { FEATURED_LISTING, HERO, HIGHLIGHTS } from "@/data/content"
import { selectInterest } from "@/lib/interest"
import { cn } from "@/lib/utils"

const ease = [0.22, 1, 0.36, 1] as const

/** Words rise out of an overflow mask one after another. */
function RevealWords({ text, className, delay = 0 }: { text: string; className?: string; delay?: number }) {
  return (
    <span className={className}>
      {text.split(" ").map((w, i) => (
        <span key={i} className="inline-block overflow-hidden align-bottom pb-[0.08em] -mb-[0.08em]">
          <motion.span
            className="inline-block"
            initial={{ y: "110%" }}
            animate={{ y: 0 }}
            transition={{ duration: 0.9, ease, delay: delay + i * 0.07 }}
          >
            {w}&nbsp;
          </motion.span>
        </span>
      ))}
    </span>
  )
}

export function HeroSection() {
  const ref = React.useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] })
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 90])
  const glowY = useTransform(scrollYProgress, [0, 1], [0, -120])

  const [tab, setTab] = React.useState<(typeof HERO.intents)[number]>(HERO.intents[0])
  const [area, setArea] = React.useState<string>(HERO.areas[0])

  function start() {
    selectInterest(tab.interest)
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
    const msg = document.querySelector<HTMLTextAreaElement>("#contact textarea[name=message]")
    if (msg && !msg.value) msg.value = tab.message.replace("{area}", area)
  }

  return (
    <section ref={ref} id="top" className="relative isolate overflow-hidden bg-navy-deep text-white">
      {/* Atmosphere */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gold-grid [mask-image:radial-gradient(ellipse_at_70%_40%,black_20%,transparent_75%)]" />
        <motion.div style={{ y: glowY }} className="absolute -top-40 right-[-10%] h-[700px] w-[700px] rounded-full bg-accent/20 blur-[140px]" />
        <div className="absolute bottom-[-20%] left-[-15%] h-[520px] w-[520px] rounded-full bg-rose/15 blur-[140px]" />
        <div className="absolute inset-x-0 bottom-0 h-64 opacity-40 [mask-image:linear-gradient(to_top,black,transparent)]">
          <Image src="/images/boston-skyline.jpg" alt="" fill sizes="100vw" className="object-cover object-bottom" />
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-5 md:px-8 pt-32 md:pt-40 pb-16 lg:pb-24 grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-10 items-center lg:min-h-[100svh]">
        {/* Copy */}
        <div className="lg:col-span-7 flex flex-col gap-7">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease }}
            className="inline-flex w-fit items-center gap-2 rounded-full border border-accent/30 bg-white/5 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.25em] text-accent-light backdrop-blur-md"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            {HERO.badge}
          </motion.div>

          <div>
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease, delay: 0.15 }}
              className="font-serif italic text-2xl md:text-3xl text-gold-foil"
            >
              {HERO.greeting}
            </motion.p>
            <h1 className="mt-3 font-serif text-[2.6rem] leading-[1.05] sm:text-6xl lg:text-[4.6rem] font-semibold tracking-tight">
              <RevealWords text={HERO.h1} delay={0.25} />
              <br />
              <RevealWords text={HERO.h1Accent} delay={0.6} className="italic text-gold-foil" />
            </h1>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.9 }}
            className="max-w-xl text-lg leading-relaxed text-white/70"
          >
            {HERO.body}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 1.05 }}
            className="flex flex-wrap gap-4"
          >
            <ButtonLink href={HERO.ctaPrimary.href} showArrow>
              {HERO.ctaPrimary.label}
            </ButtonLink>
            <ButtonLink href={HERO.ctaSecondary.href} variant="outline-light">
              {HERO.ctaSecondary.label}
            </ButtonLink>
          </motion.div>

          {/* Property-site style intent search */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 1.2 }}
            className="mt-2 w-full max-w-2xl rounded-2xl bg-white p-2 text-navy shadow-[0_30px_60px_-25px_rgba(0,0,0,0.7)]"
          >
            <div className="flex gap-1 p-1" role="tablist" aria-label="What are you looking to do?">
              {HERO.intents.map((t) => (
                <button
                  key={t.label}
                  role="tab"
                  aria-selected={tab.label === t.label}
                  onClick={() => setTab(t)}
                  className={cn(
                    "relative flex-1 rounded-xl px-3 py-2 text-sm font-bold transition-colors",
                    tab.label === t.label ? "text-navy" : "text-navy/50 hover:text-navy"
                  )}
                >
                  {tab.label === t.label && (
                    <motion.span layoutId="intent-pill" className="absolute inset-0 rounded-xl bg-accent/20" transition={{ type: "spring", stiffness: 400, damping: 32 }} />
                  )}
                  <span className="relative">{t.label}</span>
                </button>
              ))}
            </div>
            <div className="flex flex-col sm:flex-row gap-2 p-1">
              <label className="flex flex-1 items-center gap-3 rounded-xl border border-border bg-background px-4 py-3">
                <MapPin className="h-5 w-5 shrink-0 text-accent-dark" aria-hidden />
                <span className="sr-only">Area</span>
                <select
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                  className="w-full bg-transparent font-semibold outline-none"
                >
                  {HERO.areas.map((a) => (
                    <option key={a}>{a}</option>
                  ))}
                </select>
              </label>
              <button
                onClick={start}
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-navy px-6 py-3 font-bold text-white transition-colors hover:bg-navy-soft"
              >
                {tab.cta}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
              </button>
            </div>
          </motion.div>
        </div>

        {/* Portrait */}
        <motion.div style={{ y: portraitY }} className="lg:col-span-5 relative mx-auto w-full max-w-[440px] lg:max-w-none">
          <motion.div
            initial={{ opacity: 0, x: 20, y: 20 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 1, ease, delay: 0.5 }}
            aria-hidden
            className="absolute inset-0 translate-x-4 translate-y-4 md:translate-x-5 md:translate-y-5 rounded-[2rem] border border-accent/60"
          />
          <motion.div
            initial={{ clipPath: "inset(100% 0% 0% 0% round 2rem)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0% round 2rem)" }}
            transition={{ duration: 1.3, ease, delay: 0.2 }}
            className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-navy-soft shadow-[0_40px_80px_-30px_rgba(0,0,0,0.8)]"
          >
            <Image
              src="/images/kaidy-forbes-portrait-office.webp"
              alt="Kaidy Forbes, REALTOR with Keller Williams Elite"
              fill
              preload
              sizes="(max-width: 1024px) 90vw, 500px"
              className="object-cover object-top animate-ken-burns"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/60 via-transparent to-transparent" />

            <div className="absolute top-4 right-4 rounded-xl bg-navy-deep/80 p-2 backdrop-blur-md border border-white/10">
              <Image src="/images/kw-elite-logo.png" alt="Keller Williams Elite" width={340} height={142} className="h-9 w-auto" />
            </div>

            <p className="absolute bottom-16 right-5 flex items-center gap-1.5 rounded-full bg-navy-deep/70 px-3 py-1.5 text-xs font-semibold text-white/85 backdrop-blur-md">
              <BadgeCheck className="h-4 w-4 text-accent" aria-hidden /> Licensed REALTOR®
            </p>
          </motion.div>

          {/* Floating featured listing */}
          <motion.a
            href="#listings"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 1.3 }}
            className="group absolute -bottom-10 left-3 right-3 sm:right-auto sm:-left-6 xl:-left-16 flex items-center gap-3 rounded-2xl bg-white p-2.5 pr-5 text-navy shadow-[0_30px_60px_-20px_rgba(0,0,0,0.7)] hover:-translate-y-1 transition-transform"
          >
            <div className="relative h-16 w-20 shrink-0 overflow-hidden rounded-xl">
              <Image src={FEATURED_LISTING.image} alt="" fill sizes="80px" className="object-cover transition-transform duration-500 group-hover:scale-110" />
            </div>
            <div className="min-w-0">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-accent-dark">Featured · {FEATURED_LISTING.stats[3].value} Cap Rate</p>
              <p className="font-serif text-lg font-semibold leading-tight">{FEATURED_LISTING.address}</p>
              <p className="text-sm font-semibold text-navy/60">{FEATURED_LISTING.price}</p>
            </div>
          </motion.a>

          <motion.div
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 16, delay: 1.6 }}
            className="absolute -top-5 left-4 sm:-left-5 flex items-center gap-1 rounded-full bg-gold-foil px-4 py-2 text-xs font-bold text-navy shadow-gold"
          >
            <CalendarCheck className="h-4 w-4" aria-hidden />
            <span>First consultation free</span>
          </motion.div>
        </motion.div>
      </div>

      {/* Highlights band */}
      <div className="relative border-t border-white/10 bg-navy/60 backdrop-blur-md">
        <dl className="mx-auto max-w-7xl px-5 md:px-8 grid grid-cols-2 lg:grid-cols-4">
          {HIGHLIGHTS.map((h, i) => (
            <motion.div
              key={h.value}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease, delay: i * 0.1 }}
              className={cn(
                "py-7 px-4 lg:px-8 text-center lg:text-left",
                i % 2 === 1 && "border-l border-white/10",
                i >= 2 && "border-t lg:border-t-0 border-white/10",
                i === 2 && "lg:border-l"
              )}
            >
              <dt className="font-serif text-2xl md:text-3xl font-semibold text-gold-foil">{h.value}</dt>
              <dd className="mt-1 text-sm text-white/60">{h.label}</dd>
            </motion.div>
          ))}
        </dl>
      </div>
    </section>
  )
}
