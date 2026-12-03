"use client"

import * as React from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { SectionLabel } from "@/components/ui/SectionLabel"
import { Button } from "@/components/ui/Button"
import { Reveal } from "@/components/ui/Reveal"
import { INVESTORS } from "@/data/content"
import { selectInterest } from "@/lib/interest"

const FIGURES = [
  ["9%", "Cap rate"],
  ["$1.475M", "List price"],
  ["9", "Bedrooms"],
  ["6", "Bathrooms"],
]

export function InvestorsSection() {
  const stepsRef = React.useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: stepsRef, offset: ["start 85%", "end 60%"] })
  const line = useTransform(scrollYProgress, [0, 1], [0, 1])

  function join() {
    selectInterest("Invest in property")
    const msg = document.querySelector<HTMLTextAreaElement>("#contact textarea[name=message]")
    if (msg) msg.value = "Please add me to your investor list."
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section id="investors" className="bg-stone py-24 md:py-36 scroll-mt-16">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <SectionLabel index="04">{INVESTORS.label}</SectionLabel>
            <h2 className="mt-6 mood-heading text-4xl sm:text-5xl xl:text-6xl">
              {INVESTORS.heading} <em className="mood-accent text-gold-foil">{INVESTORS.headingAccent}</em>
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="flex flex-col justify-end gap-8 lg:col-span-5 lg:col-start-8">
            <p className="leading-relaxed text-muted-foreground">{INVESTORS.body}</p>
            <div>
              <Button onClick={join} showArrow>
                {INVESTORS.cta}
              </Button>
            </div>
          </Reveal>
        </div>

        {/* Featured deal figures */}
        <Reveal delay={0.1} className="mt-16 grid grid-cols-2 border-y border-hairline md:grid-cols-4">
          {FIGURES.map(([v, l], i) => (
            <div
              key={l}
              className={`min-w-0 py-8 ${i % 2 === 1 ? "border-l border-hairline pl-5" : ""} ${i >= 2 ? "border-t border-hairline md:border-t-0" : ""} ${i > 0 ? "md:border-l md:border-hairline md:pl-8" : ""}`}
            >
              <div className="font-display text-4xl sm:text-5xl md:text-6xl">{v}</div>
              <div className="mt-1 text-[10px] font-semibold uppercase leading-relaxed tracking-[0.2em] text-muted-foreground sm:text-[11px]">
                {l} · 116 Lucerne St
              </div>
            </div>
          ))}
        </Reveal>

        {/* Process */}
        <ol ref={stepsRef} className="relative mt-20 grid grid-cols-1 gap-10 md:grid-cols-5 md:gap-6">
          <div aria-hidden className="absolute left-0 right-0 top-[11px] hidden h-px bg-hairline md:block" />
          <motion.div aria-hidden style={{ scaleX: line }} className="absolute left-0 right-0 top-[11px] hidden h-px origin-left bg-brass md:block" />
          {INVESTORS.steps.map((s, i) => (
            <motion.li
              key={s.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: i * 0.1 }}
              className="relative"
            >
              <span className="relative z-10 flex h-6 w-6 items-center justify-center rounded-full border border-brass bg-stone">
                <span className="h-2 w-2 rounded-full bg-brass" />
              </span>
              <p className="mt-6 font-display text-lg text-brass">Step {String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-1 font-display text-3xl">{s.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}
