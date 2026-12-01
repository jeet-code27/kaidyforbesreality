"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { CalendarCheck, Check, Expand, FileText, KeyRound, MapPin } from "lucide-react"
import { Reveal } from "@/components/ui/Reveal"
import { SectionLabel } from "@/components/ui/SectionLabel"
import { Badge } from "@/components/ui/Badge"
import { Button } from "@/components/ui/Button"
import { Icon } from "@/components/ui/Icon"
import { FEATURED_LISTING as L, RENTAL as R } from "@/data/content"
import { selectInterest } from "@/lib/interest"

function goContact(interest: string, message: string) {
  selectInterest(interest)
  const msg = document.querySelector<HTMLTextAreaElement>("#contact textarea[name=message]")
  if (msg) msg.value = message
  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
}

export function ListingsSection() {
  return (
    <section id="listings" className="relative overflow-hidden bg-muted py-24 md:py-32 scroll-mt-20">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal className="flex flex-col gap-5">
            <SectionLabel>Listings</SectionLabel>
            <h2 className="font-serif text-4xl md:text-6xl font-semibold tracking-tight">
              Properties I&apos;m <span className="italic text-gold-foil">representing</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-md text-lg text-muted-foreground">
              An income property in Boston for investors, and a rental ready for your next move.
            </p>
          </Reveal>
        </div>

        {/* Featured sale listing */}
        <Reveal>
          <article className="group grid grid-cols-1 overflow-hidden rounded-[2rem] bg-card shadow-lift lg:grid-cols-12">
            <div className="relative min-h-[340px] overflow-hidden lg:col-span-7 lg:min-h-[560px]">
              <Image
                src={L.image}
                alt={`Front of ${L.address}, ${L.city}, a three-story multifamily`}
                fill
                sizes="(max-width: 1024px) 100vw, 720px"
                className="object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/90 via-navy-deep/10 to-transparent" />
              <div className="absolute left-5 top-5 flex flex-wrap gap-2">
                <Badge color="gold">For Sale</Badge>
                <Badge color="glass">Investment · {L.stats[3].value} Cap</Badge>
              </div>
              <a
                href={L.flyer}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View the full listing flyer"
                className="absolute right-5 top-5 inline-flex items-center gap-2 rounded-full bg-white/15 p-2.5 sm:px-3.5 sm:py-2 text-xs font-bold text-white backdrop-blur-md transition-colors hover:bg-white/25"
              >
                <Expand className="h-3.5 w-3.5" aria-hidden /> <span className="hidden sm:inline">View flyer</span>
              </a>
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <p className="flex items-center gap-1.5 text-sm font-semibold text-white/80">
                  <MapPin className="h-4 w-4 text-accent" aria-hidden /> {L.neighborhood}, Boston
                </p>
                <h3 className="mt-1 font-serif text-4xl md:text-5xl font-semibold">{L.address}</h3>
                <p className="font-semibold text-white/80">{L.city}</p>
              </div>
            </div>

            <div className="flex flex-col gap-7 p-7 md:p-10 lg:col-span-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.25em] text-accent-dark">{L.headline}</p>
                <p className="mt-2 font-serif text-5xl font-semibold tracking-tight">{L.price}</p>
                <p className="mt-2 text-sm font-semibold text-muted-foreground">MLS # {L.mls}</p>
              </div>

              <dl className="grid grid-cols-4 divide-x divide-border rounded-2xl border border-border">
                {L.stats.map((s) => (
                  <div key={s.label} className="flex flex-col items-center px-1 py-4 text-center">
                    <Icon name={s.icon} className="h-5 w-5 text-accent-dark" />
                    <dd className="mt-1.5 font-serif text-2xl font-semibold">{s.value}</dd>
                    <dt className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">{s.label}</dt>
                  </div>
                ))}
              </dl>

              <ul className="flex flex-col gap-3">
                {L.features.map((f, i) => (
                  <motion.li
                    key={f}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + i * 0.08 }}
                    className="flex items-start gap-3 font-medium text-foreground/80"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-navy">
                      <Check className="h-3 w-3 text-accent" aria-hidden />
                    </span>
                    {f}
                  </motion.li>
                ))}
              </ul>

              <div className="mt-auto flex flex-wrap gap-3">
                <Button
                  onClick={() => goContact("Invest in property", `I'd like a private showing of ${L.address} (MLS # ${L.mls}).`)}
                >
                  <CalendarCheck className="h-4 w-4" aria-hidden /> Request a Showing
                </Button>
                <Button
                  variant="outline"
                  onClick={() => goContact("Invest in property", `Please send me the rent roll for ${L.address} (MLS # ${L.mls}).`)}
                >
                  <FileText className="h-4 w-4" aria-hidden /> Get the Rent Roll
                </Button>
              </div>
            </div>
          </article>
        </Reveal>

        {/* Rental */}
        <Reveal delay={0.05} className="mt-10">
          <article className="relative grid grid-cols-1 overflow-hidden rounded-[2rem] bg-navy text-white shadow-lift lg:grid-cols-12">
            <div className="relative flex min-h-[260px] items-center justify-center overflow-hidden bg-navy-deep lg:col-span-5">
              <div aria-hidden className="absolute inset-0 bg-gold-grid" />
              <div aria-hidden className="absolute h-72 w-72 rounded-full bg-accent/20 blur-3xl" />
              <div className="relative flex flex-col items-center gap-3 text-center">
                <span className="flex h-20 w-20 items-center justify-center rounded-full border border-accent/40 bg-white/5">
                  <KeyRound className="h-9 w-9 text-accent-light" aria-hidden />
                </span>
                <p className="text-xs font-bold uppercase tracking-[0.3em] text-white/50">Photos coming soon</p>
              </div>
              <div className="absolute left-5 top-5">
                <Badge color="rose">For Rent</Badge>
              </div>
            </div>

            <div className="flex flex-col gap-7 p-7 md:p-10 lg:col-span-7">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <h3 className="font-serif text-3xl md:text-4xl font-semibold">{R.title}</h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {R.stats.map((s) => (
                      <span key={s.label} className="inline-flex items-center gap-2 rounded-full border border-white/15 px-3.5 py-1.5 text-sm font-semibold">
                        <Icon name={s.icon} className="h-4 w-4 text-accent" /> {s.value} {s.label}
                      </span>
                    ))}
                  </div>
                </div>
                <p>
                  <span className="font-serif text-5xl font-semibold text-gold-foil">{R.price}</span>
                  <span className="ml-1 text-white/60">{R.period}</span>
                </p>
              </div>

              <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                <div>
                  <h4 className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-accent-light">Included</h4>
                  <ul className="flex flex-col gap-3">
                    {R.amenities.map((a) => (
                      <li key={a.label} className="flex items-center gap-3 text-white/85">
                        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/5">
                          <Icon name={a.icon} className="h-4 w-4 text-accent" />
                        </span>
                        {a.label}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-accent-light">Utilities</h4>
                  <ul className="flex flex-col gap-3">
                    {R.utilities.map((u) => (
                      <li key={u.label} className="flex items-center gap-3 text-white/85">
                        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/5">
                          <Icon name={u.icon} className="h-4 w-4 text-accent" />
                        </span>
                        <span>
                          <span className="font-semibold text-white">{u.label}</span> · {u.who}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div>
                <Button onClick={() => goContact("Rent a home", `I'd like to view the ${R.price}/month 3-bedroom rental.`)} showArrow>
                  Schedule a Viewing
                </Button>
              </div>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  )
}
