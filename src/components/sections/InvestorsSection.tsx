"use client"

import * as React from "react"
import Image from "next/image"
import { motion, useScroll, useTransform } from "framer-motion"
import { SectionLabel } from "@/components/ui/SectionLabel"
import { ButtonLink } from "@/components/ui/Button"
import { Reveal } from "@/components/ui/Reveal"
import { INVESTORS } from "@/data/content"

export function InvestorsSection() {
  const stepsRef = React.useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: stepsRef, offset: ["start 80%", "end 60%"] })
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <section id="investors" className="relative py-24 bg-navy text-white overflow-hidden scroll-mt-20">
      <Image
        src="/images/boston-skyline.jpg"
        alt=""
        aria-hidden
        fill
        sizes="100vw"
        className="object-cover object-bottom opacity-25"
      />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-navy via-navy/85 to-navy/60" />

      <div className="container mx-auto px-4 md:px-6 relative grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-16">
        <div className="flex flex-col gap-6 lg:sticky lg:top-28 self-start">
          <Reveal>
            <SectionLabel tone="light">{INVESTORS.label}</SectionLabel>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="font-heading text-4xl md:text-5xl font-extrabold tracking-tight leading-tight">
              {INVESTORS.heading} <span className="font-serif italic text-gold-foil">{INVESTORS.headingAccent}</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-lg text-white/80 leading-relaxed">{INVESTORS.body}</p>
          </Reveal>
          <Reveal delay={0.15} className="grid grid-cols-3 gap-3 max-w-md">
            {[
              ["9%", "Cap rate"],
              ["$1.475M", "List price"],
              ["9 BR", "Multifamily"],
            ].map(([v, l]) => (
              <div key={l} className="rounded-xl border-2 border-accent/70 bg-white/5 p-3 text-center backdrop-blur-sm">
                <div className="font-heading text-xl md:text-2xl font-extrabold text-accent">{v}</div>
                <div className="text-xs font-semibold text-white/70 uppercase tracking-wider">{l}</div>
              </div>
            ))}
          </Reveal>
          <Reveal delay={0.2}>
            <ButtonLink href="#contact" showArrow>
              {INVESTORS.cta}
            </ButtonLink>
          </Reveal>
        </div>

        <ol ref={stepsRef} className="relative flex flex-col gap-6 pl-14">
          <div aria-hidden className="absolute left-[22px] top-2 bottom-2 w-1 rounded-full bg-white/15" />
          <motion.div
            aria-hidden
            style={{ scaleY: lineScale }}
            className="absolute left-[22px] top-2 bottom-2 w-1 rounded-full bg-accent origin-top"
          />
          {INVESTORS.steps.map((s, i) => (
            <motion.li
              key={s.title}
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ type: "spring", stiffness: 200, damping: 22, delay: i * 0.05 }}
              className="relative"
            >
              <span className="absolute -left-14 top-4 flex h-12 w-12 items-center justify-center rounded-full bg-accent text-navy border-2 border-white font-heading text-xl font-extrabold shadow-[3px_3px_0px_0px_#FFFFFF]">
                {i + 1}
              </span>
              <div className="rounded-2xl bg-white text-foreground border-2 border-foreground p-6 shadow-pop-gold hover:-translate-y-1 transition-transform">
                <h3 className="font-heading text-2xl font-extrabold">{s.title}</h3>
                <p className="mt-2 text-foreground/75">{s.body}</p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}
