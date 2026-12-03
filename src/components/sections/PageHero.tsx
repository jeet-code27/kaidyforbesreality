import * as React from "react"
import Link from "next/link"
import { ChevronRight } from "lucide-react"
import { Reveal } from "@/components/ui/Reveal"
import { GoldArc, GoldRule } from "@/components/ui/GoldArc"
import { Eyebrow } from "@/components/ui/MoodTitle"

/** Navy hero used at the top of inner pages, styled after the Instagram mood board. */
export function PageHero({
  crumb,
  eyebrow,
  title,
  children,
  aside,
}: {
  crumb: string
  eyebrow: string
  title: React.ReactNode
  children?: React.ReactNode
  aside?: React.ReactNode
}) {
  return (
    <section id="top" className="relative overflow-hidden bg-navy pt-[88px] text-white">
      {/* Soft light from the top-left, like the mood board backgrounds */}
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_15%_0%,var(--navy-soft),transparent_60%)]" />
      <GoldArc className="-right-40 -top-40 h-[34rem] w-[34rem] opacity-70" />
      <GoldArc className="-bottom-72 -left-56 h-[30rem] w-[30rem] opacity-40" />

      <div className="relative mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-14 px-5 pb-20 pt-12 md:px-10 md:pb-28 lg:grid-cols-12 lg:gap-10 lg:pt-16">
        <div className="lg:col-span-6">
          <Reveal>
            <nav aria-label="Breadcrumb" className="mb-10 flex items-center gap-2 text-xs text-white/55">
              <Link href="/" className="link-underline hover:text-white">
                Home
              </Link>
              <ChevronRight className="h-3 w-3" aria-hidden />
              <span aria-current="page" className="text-white/85">
                {crumb}
              </span>
            </nav>
            <Eyebrow tone="light">{eyebrow}</Eyebrow>
          </Reveal>
          <Reveal delay={0.08} className="mt-7">
            {title}
          </Reveal>
          <Reveal delay={0.14}>
            <GoldRule className="mt-8" />
          </Reveal>
          {children && (
            <Reveal delay={0.2} className="mt-8">
              {children}
            </Reveal>
          )}
        </div>
        {aside && <div className="lg:col-span-6">{aside}</div>}
      </div>
    </section>
  )
}
