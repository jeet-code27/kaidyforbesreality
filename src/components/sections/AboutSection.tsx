"use client"

import * as React from "react"
import Image from "next/image"
import { motion, useScroll, useTransform } from "framer-motion"
import { Reveal } from "@/components/ui/Reveal"
import { SectionLabel } from "@/components/ui/SectionLabel"
import { ButtonLink } from "@/components/ui/Button"
import { ABOUT, SITE } from "@/data/content"

export function AboutSection() {
  const ref = React.useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"])

  return (
    <section id="about" className="bg-stone py-24 md:py-36 scroll-mt-16">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-16 px-5 md:px-10 lg:grid-cols-12 lg:gap-20">
        <div className="lg:col-span-5">
          <Reveal>
            <SectionLabel index="01">{ABOUT.label}</SectionLabel>
          </Reveal>
          <div ref={ref} className="relative mt-10 aspect-[4/5] overflow-hidden">
            <motion.div style={{ y }} className="absolute inset-0 -top-[8%] h-[116%]">
              <Image
                src="/images/kaidy-forbes-realtor.webp"
                alt="Kaidy Forbes standing with arms crossed"
                fill
                sizes="(max-width: 1024px) 100vw, 520px"
                className="object-cover object-top"
              />
            </motion.div>
            <motion.div
              aria-hidden
              initial={{ scaleY: 1 }}
              whileInView={{ scaleY: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 origin-top bg-stone"
            />
          </div>
        </div>

        <div className="flex flex-col justify-end lg:col-span-7">
          <Reveal>
            <h2 className="mood-heading text-4xl sm:text-5xl xl:text-6xl">
              {ABOUT.heading} <em className="mood-accent text-gold-foil">{ABOUT.headingAccent}.</em>
            </h2>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
            {ABOUT.body.map((p, i) => (
              <Reveal key={i} delay={0.1 + i * 0.08}>
                <p className="leading-relaxed text-muted-foreground">{p}</p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.2}>
            <blockquote className="mt-12 border-y border-hairline py-8">
              <p className="font-display text-3xl italic md:text-4xl">“{ABOUT.quote}”</p>
              <footer className="mt-3 text-[11px] font-semibold uppercase tracking-[0.3em] text-muted-foreground">
                {SITE.agent} · {SITE.title}
              </footer>
            </blockquote>
          </Reveal>

          <Reveal delay={0.25}>
            <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
              {ABOUT.specialties.map((s) => (
                <li key={s} className="flex items-center gap-3 text-sm font-semibold">
                  <span className="h-1.5 w-1.5 rotate-45 bg-brass" aria-hidden />
                  {s}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.3} className="mt-12 flex flex-wrap items-center gap-8">
            <ButtonLink href="#contact" showArrow>
              Work With Kaidy
            </ButtonLink>
            <ButtonLink href="/about" variant="text" showArrow>
              More About Kaidy
            </ButtonLink>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
