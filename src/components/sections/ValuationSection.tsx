"use client"

import * as React from "react"
import Image from "next/image"
import { motion, useScroll, useTransform } from "framer-motion"
import { Reveal } from "@/components/ui/Reveal"
import { Button } from "@/components/ui/Button"
import { VALUATION } from "@/data/content"
import { selectInterest } from "@/lib/interest"

export function ValuationSection() {
  const ref = React.useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"])

  function go() {
    selectInterest("Get a home valuation")
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section ref={ref} className="relative overflow-hidden py-28 md:py-44" aria-labelledby="valuation-heading">
      <motion.div style={{ y }} className="absolute inset-0 -top-[10%] h-[120%]">
        <Image src="/images/116-lucerne-st-boston.jpg" alt="" aria-hidden fill sizes="100vw" className="object-cover" />
      </motion.div>
      <div aria-hidden className="absolute inset-0 bg-ink/45" />

      <div className="relative mx-auto max-w-[1400px] px-5 md:px-10">
        <Reveal y={50} className="max-w-xl bg-white p-8 md:p-14">
          <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-brass">Free home valuation</p>
          <h2 id="valuation-heading" className="mt-5 font-display text-4xl font-light leading-[1.05] md:text-6xl">
            What&apos;s your home <em className="text-brass">worth today?</em>
          </h2>
          <p className="mt-5 leading-relaxed text-muted-foreground">{VALUATION.body}</p>
          <Button onClick={go} showArrow className="mt-9">
            {VALUATION.cta}
          </Button>
        </Reveal>
      </div>
    </section>
  )
}
