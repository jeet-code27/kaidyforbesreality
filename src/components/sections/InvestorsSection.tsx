"use client"

import * as React from "react"
import Image from "next/image"
import { motion, useScroll, useTransform } from "framer-motion"
import { SectionLabel } from "@/components/ui/SectionLabel"
import { Button } from "@/components/ui/Button"
import { Reveal } from "@/components/ui/Reveal"
import { INVESTORS } from "@/data/content"
import { selectInterest } from "@/lib/interest"

export function InvestorsSection() {
  const stepsRef = React.useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: stepsRef, offset: ["start 75%", "end 55%"] })
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1])

  function join() {
    selectInterest("Invest in property")
    const msg = document.querySelector<HTMLTextAreaElement>("#contact textarea[name=message]")
    if (msg) msg.value = "Please add me to your investor list."
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section id="investors" className="relative overflow-hidden bg-navy-deep py-24 md:py-32 text-white scroll-mt-20">
      <Image src="/images/boston-skyline.jpg" alt="" aria-hidden fill sizes="100vw" className="object-cover object-bottom opacity-30" />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-navy-deep via-navy-deep/90 to-navy-deep/60" />
      <div aria-hidden className="absolute inset-0 bg-gold-grid [mask-image:linear-gradient(to_bottom,black,transparent)]" />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-16 px-5 md:px-8 lg:grid-cols-12">
        <div className="flex flex-col gap-7 self-start lg:sticky lg:top-28 lg:col-span-5">
          <Reveal>
            <SectionLabel tone="light">{INVESTORS.label}</SectionLabel>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="font-serif text-4xl md:text-6xl font-semibold leading-[1.08] tracking-tight">
              {INVESTORS.heading} <span className="italic text-gold-foil">{INVESTORS.headingAccent}</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-lg leading-relaxed text-white/70">{INVESTORS.body}</p>
          </Reveal>
          <Reveal delay={0.15} className="grid max-w-md grid-cols-3 divide-x divide-white/10 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md">
            {[
              ["9%", "Cap rate"],
              ["$1.475M", "List price"],
              ["9 BR", "Multifamily"],
            ].map(([v, l]) => (
              <div key={l} className="p-4 text-center">
                <div className="font-serif text-2xl font-semibold text-gold-foil">{v}</div>
                <div className="mt-1 text-[10px] font-bold uppercase tracking-[0.2em] text-white/50">{l}</div>
              </div>
            ))}
          </Reveal>
          <Reveal delay={0.2}>
            <Button onClick={join} showArrow>
              {INVESTORS.cta}
            </Button>
          </Reveal>
        </div>

        <ol ref={stepsRef} className="relative flex flex-col gap-5 pl-16 lg:col-span-7">
          <div aria-hidden className="absolute bottom-6 left-[23px] top-6 w-px bg-white/15" />
          <motion.div aria-hidden style={{ scaleY: lineScale }} className="absolute bottom-6 left-[23px] top-6 w-px origin-top bg-accent" />
          {INVESTORS.steps.map((s, i) => (
            <motion.li
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: i * 0.05 }}
              className="group relative"
            >
              <span className="absolute -left-16 top-5 flex h-12 w-12 items-center justify-center rounded-full border border-accent/50 bg-navy-deep font-serif text-xl font-semibold text-accent-light transition-colors duration-300 group-hover:bg-gold-foil group-hover:text-navy">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-md transition-all duration-300 group-hover:border-accent/40 group-hover:bg-white/[0.08]">
                <h3 className="font-serif text-2xl font-semibold">{s.title}</h3>
                <p className="mt-2 text-white/65">{s.body}</p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}
