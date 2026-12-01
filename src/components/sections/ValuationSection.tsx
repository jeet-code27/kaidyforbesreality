"use client"

import Image from "next/image"
import { Home } from "lucide-react"
import { Reveal } from "@/components/ui/Reveal"
import { Button } from "@/components/ui/Button"
import { VALUATION } from "@/data/content"
import { selectInterest } from "@/lib/interest"

export function ValuationSection() {
  function go() {
    selectInterest("Get a home valuation")
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section className="py-24 md:py-32" aria-labelledby="valuation-heading">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] bg-navy p-8 text-white shadow-lift md:p-16">
            <Image
              src="/images/116-lucerne-st-boston.jpg"
              alt=""
              aria-hidden
              fill
              sizes="(max-width: 1280px) 100vw, 1200px"
              className="object-cover opacity-20 animate-ken-burns"
            />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-navy via-navy/90 to-navy/40" />
            <div className="relative grid grid-cols-1 items-center gap-10 md:grid-cols-[1fr_auto]">
              <div>
                <span className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-gold-foil">
                  <Home className="h-7 w-7 text-navy" aria-hidden />
                </span>
                <h2 id="valuation-heading" className="font-serif text-3xl md:text-5xl font-semibold tracking-tight">
                  What&apos;s your home <span className="italic text-gold-foil">worth today?</span>
                </h2>
                <p className="mt-4 max-w-2xl text-lg text-white/70">{VALUATION.body}</p>
              </div>
              <Button onClick={go} showArrow className="justify-self-start">
                {VALUATION.cta}
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
