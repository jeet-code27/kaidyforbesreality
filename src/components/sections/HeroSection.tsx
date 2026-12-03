"use client"

import * as React from "react"
import Image from "next/image"
import { motion, useScroll, useTransform } from "framer-motion"
import { ArrowRight, ArrowDown } from "lucide-react"
import { Button, ButtonLink } from "@/components/ui/Button"
import { FEATURED_LISTING, HERO, HIGHLIGHTS } from "@/data/content"
import { selectInterest } from "@/lib/interest"
import { cn } from "@/lib/utils"
import { GoldArc } from "@/components/ui/GoldArc"

const ease = [0.22, 1, 0.36, 1] as const

/** Each line slides up out of a mask. */
function Line({ children, delay, className }: { children: React.ReactNode; delay: number; className?: string }) {
  return (
    <span className="block overflow-hidden pb-[0.06em]">
      <motion.span
        className={cn("block", className)}
        initial={{ y: "105%" }}
        animate={{ y: 0 }}
        transition={{ duration: 1.1, ease, delay }}
      >
        {children}
      </motion.span>
    </span>
  )
}

export function HeroSection() {
  const ref = React.useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] })
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "-8%"])

  const [tab, setTab] = React.useState<(typeof HERO.intents)[number]>(HERO.intents[0])
  const [area, setArea] = React.useState<string>(HERO.areas[0])

  function start() {
    selectInterest(tab.interest)
    const msg = document.querySelector<HTMLTextAreaElement>("#contact textarea[name=message]")
    if (msg && !msg.value) msg.value = tab.message.replace("{area}", area)
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section ref={ref} id="top" className="relative bg-white">
      <div className="grid min-h-[100svh] grid-cols-1 lg:grid-cols-12">
        {/* Copy column */}
        <div className="relative flex flex-col justify-center overflow-hidden bg-navy px-5 pb-14 pt-32 text-white md:px-10 lg:col-span-6 lg:pb-16 lg:pl-[max(2.5rem,calc((100vw-1400px)/2+2.5rem))] lg:pr-14 lg:pt-36">
          {/* Mood-board backdrop: soft light and gold rings */}
          <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_10%_0%,var(--navy-soft),transparent_60%)]" />
          <GoldArc className="-bottom-64 -left-48 h-[30rem] w-[30rem] opacity-50" />
          <GoldArc className="-right-56 top-24 h-[22rem] w-[22rem] opacity-30" />

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="relative mb-8 flex items-center gap-4 text-[11px] font-semibold uppercase tracking-[0.3em] text-gold-light"
          >
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1, ease, delay: 0.4 }}
              className="h-px w-12 origin-left bg-gold"
            />
            {HERO.badge}
          </motion.p>

          <h1 className="relative font-display font-light leading-[0.92] tracking-[-0.01em] text-[4rem] sm:text-[5.5rem] xl:text-[7.25rem]">
            <Line delay={0.35}>Kaidy</Line>
            <Line delay={0.5} className="text-gold-foil pr-[0.08em] font-medium italic">
              Forbes
            </Line>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 0.9 }}
            className="relative mt-6 font-body text-xl font-semibold tracking-[-0.01em] text-white md:text-2xl"
          >
            {HERO.h1} {HERO.h1Accent}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 1.0 }}
            className="relative mt-5 max-w-lg leading-relaxed text-white/70"
          >
            {HERO.body}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 1.1 }}
            className="relative mt-9 flex flex-wrap items-center gap-5"
          >
            <ButtonLink href={HERO.ctaPrimary.href} variant="gold" showArrow>
              {HERO.ctaPrimary.label}
            </ButtonLink>
            <ButtonLink href={HERO.ctaSecondary.href} variant="outlineLight">
              {HERO.ctaSecondary.label}
            </ButtonLink>
          </motion.div>

          {/* Minimal property search */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 1.25 }}
            className="relative mt-12 max-w-xl border-t border-white/15 pt-6"
          >
            <div className="flex gap-7" role="tablist" aria-label="What are you looking to do?">
              {HERO.intents.map((t) => {
                const active = tab.label === t.label
                return (
                  <button
                    key={t.label}
                    role="tab"
                    aria-selected={active}
                    onClick={() => setTab(t)}
                    className={cn(
                      "relative pb-2 text-[12px] font-semibold uppercase tracking-[0.22em] transition-colors",
                      active ? "text-white" : "text-white/55 hover:text-white"
                    )}
                  >
                    {t.label}
                    {active && <motion.span layoutId="hero-tab" className="absolute inset-x-0 bottom-0 h-px bg-gold" />}
                  </button>
                )
              })}
            </div>
            <div className="mt-4 flex flex-col gap-3 sm:flex-row">
              <label className="flex flex-1 items-center border-b border-white/30 focus-within:border-gold">
                <span className="sr-only">Area</span>
                <select
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                  className="w-full bg-transparent py-3 font-display text-xl text-white outline-none [&>option]:text-ink"
                >
                  {HERO.areas.map((a) => (
                    <option key={a}>{a}</option>
                  ))}
                </select>
              </label>
              <Button onClick={start} variant="gold" showArrow className="px-6 py-3.5">
                {tab.cta}
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Image column, full bleed to the right edge */}
        <div className="relative min-h-[70svh] overflow-hidden lg:col-span-6 lg:min-h-0">
          {/* On desktop the photo starts below the fixed navbar so her face is never hidden behind it */}
          <div className="absolute inset-x-0 bottom-0 top-0 overflow-hidden lg:top-[88px]">
            <motion.div style={{ y: imgY }} className="absolute inset-x-0 top-0 h-[112%]">
              <Image
                src="/images/kaidy-forbes-portrait-suit.webp"
                alt="Kaidy Forbes, REALTOR with Keller Williams Elite"
                fill
                preload
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-[50%_0%] origin-top animate-slow-zoom"
              />
            </motion.div>
          </div>
          {/* Curtain reveal */}
          <motion.div
            aria-hidden
            initial={{ scaleX: 1 }}
            animate={{ scaleX: 0 }}
            transition={{ duration: 1.4, ease, delay: 0.15 }}
            className="absolute inset-0 origin-right bg-stone"
          />

          <motion.a
            href="#listings"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 1.4 }}
            className="group absolute bottom-6 left-5 right-5 flex items-center gap-4 bg-white p-3 pr-6 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.5)] sm:right-auto md:bottom-10 md:left-10"
          >
            <div className="relative h-20 w-24 shrink-0 overflow-hidden">
              <Image src={FEATURED_LISTING.image} alt="" fill sizes="96px" className="object-cover transition-transform duration-700 group-hover:scale-110" />
            </div>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-brass">Featured listing</p>
              <p className="font-display text-2xl leading-tight">{FEATURED_LISTING.address}</p>
              <p className="text-sm text-muted-foreground">
                {FEATURED_LISTING.price} · {FEATURED_LISTING.stats[3].value} cap rate
              </p>
            </div>
            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
          </motion.a>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.8 }}
            className="absolute right-6 top-28 hidden flex-col items-center gap-3 text-white lg:flex"
          >
            <span className="text-[10px] font-semibold uppercase tracking-[0.3em] [writing-mode:vertical-rl]">Scroll</span>
            <motion.span animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2 }}>
              <ArrowDown className="h-4 w-4" aria-hidden />
            </motion.span>
          </motion.div>
        </div>
      </div>

      {/* Highlights */}
      <dl className="mx-auto grid max-w-[1400px] grid-cols-2 border-b border-hairline px-5 md:px-10 lg:grid-cols-4">
        {HIGHLIGHTS.map((h, i) => (
          <motion.div
            key={h.value}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease, delay: i * 0.1 }}
            className={cn(
              "py-8 lg:py-10",
              i % 2 === 1 && "border-l border-hairline pl-6",
              i >= 2 && "border-t border-hairline lg:border-t-0",
              i === 2 && "lg:border-l lg:pl-6",
              i === 0 && "pr-6"
            )}
          >
            <dt className="font-display text-3xl md:text-4xl">{h.value}</dt>
            <dd className="mt-1 text-sm text-muted-foreground">{h.label}</dd>
          </motion.div>
        ))}
      </dl>
    </section>
  )
}
