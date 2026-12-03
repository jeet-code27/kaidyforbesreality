"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { ArrowUpRight, KeyRound, MapPin } from "lucide-react"
import { Reveal } from "@/components/ui/Reveal"
import { SectionLabel } from "@/components/ui/SectionLabel"
import { Badge } from "@/components/ui/Badge"
import { Button } from "@/components/ui/Button"
import { Icon } from "@/components/ui/Icon"
import { FEATURED_LISTING as L, RENTAL as R } from "@/data/content"
import { selectInterest } from "@/lib/interest"
import { cn } from "@/lib/utils"

const ease = [0.22, 1, 0.36, 1] as const

function goContact(interest: string, message: string) {
  selectInterest(interest)
  const msg = document.querySelector<HTMLTextAreaElement>("#contact textarea[name=message]")
  if (msg) msg.value = message
  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
}

export function ListingsSection() {
  return (
    <section id="listings" className="bg-white py-24 md:py-36 scroll-mt-16">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="mb-16 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <SectionLabel index="02">Listings</SectionLabel>
            <h2 className="mt-6 mood-heading text-4xl sm:text-5xl xl:text-6xl">
              Properties I&apos;m <em className="mood-accent text-gold-foil">representing</em>
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-4 lg:col-start-9">
            <p className="leading-relaxed text-muted-foreground">
              An income property in Boston for investors, and a rental ready for your next move.
            </p>
          </Reveal>
        </div>

        {/* Featured sale listing */}
        <article className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="group relative overflow-hidden lg:col-span-7">
            <div className="relative aspect-[4/3]">
              <Image
                src={L.image}
                alt={`Front of ${L.address}, ${L.city}, a three-story multifamily`}
                fill
                sizes="(max-width: 1024px) 100vw, 780px"
                className="object-cover transition-transform duration-[1.6s] ease-out group-hover:scale-105"
              />
            </div>
            <motion.div
              aria-hidden
              initial={{ scaleX: 1 }}
              whileInView={{ scaleX: 0 }}
              viewport={{ once: true, margin: "-120px" }}
              transition={{ duration: 1.3, ease }}
              className="absolute inset-0 origin-left bg-stone"
            />
            <div className="absolute left-5 top-5 flex gap-2">
              <Badge color="ink">For Sale</Badge>
              <Badge>Investment</Badge>
            </div>
            <a
              href={L.flyer}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute bottom-5 right-5 inline-flex items-center gap-2 bg-white px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] transition-colors hover:bg-ink hover:text-white"
            >
              View flyer <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
            </a>
          </div>

          <div className="flex flex-col lg:col-span-5">
            <Reveal>
              <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.3em] text-muted-foreground">
                <MapPin className="h-3.5 w-3.5 text-brass" aria-hidden /> {L.neighborhood}, Boston
              </p>
              <h3 className="mt-4 font-display text-5xl font-light md:text-6xl">{L.address}</h3>
              <p className="mt-1 text-muted-foreground">{L.city}</p>
            </Reveal>

            <Reveal delay={0.1} className="mt-8 flex items-baseline justify-between border-y border-hairline py-6">
              <span className="font-display text-5xl">{L.price}</span>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">MLS # {L.mls}</span>
            </Reveal>

            <Reveal delay={0.15}>
              {/* 2x2 until there is room for four columns, so labels never spill out */}
              <dl className="grid grid-cols-2 border-b border-hairline xl:grid-cols-4">
                {L.stats.map((s, i) => (
                  <div
                    key={s.label}
                    className={cn(
                      "min-w-0 py-6",
                      i % 2 === 1 && "border-l border-hairline pl-5",
                      i >= 2 && "border-t border-hairline xl:border-t-0",
                      i > 0 && "xl:border-l xl:border-hairline xl:pl-4"
                    )}
                  >
                    <dd className="font-display text-4xl">{s.value}</dd>
                    <dt className="mt-1 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.15em] text-muted-foreground">
                      <Icon name={s.icon} className="h-3.5 w-3.5 shrink-0 text-brass" /> {s.label}
                    </dt>
                  </div>
                ))}
              </dl>
            </Reveal>

            <ul className="mt-8 flex flex-col gap-3">
              {L.features.map((f, i) => (
                <motion.li
                  key={f}
                  initial={{ opacity: 0, x: 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, ease, delay: 0.1 + i * 0.07 }}
                  className="flex items-center gap-4 text-foreground/80"
                >
                  <span className="h-px w-6 bg-brass" aria-hidden />
                  {f}
                </motion.li>
              ))}
            </ul>

            <Reveal delay={0.2} className="mt-10 flex flex-wrap items-center gap-6">
              <Button onClick={() => goContact("Invest in property", `I'd like a private showing of ${L.address} (MLS # ${L.mls}).`)} showArrow>
                Request a Showing
              </Button>
              <Button
                variant="text"
                onClick={() => goContact("Invest in property", `Please send me the rent roll for ${L.address} (MLS # ${L.mls}).`)}
              >
                Get the Rent Roll
              </Button>
            </Reveal>
          </div>
        </article>

        {/* Rental */}
        <Reveal className="mt-24 md:mt-32">
          <article className="grid grid-cols-1 bg-stone lg:grid-cols-12">
            <div className="relative flex min-h-[280px] flex-col items-center justify-center gap-4 border-b border-hairline bg-stone-dark lg:col-span-5 lg:border-b-0 lg:border-r">
              <Badge color="brass" className="absolute left-5 top-5">
                For Rent
              </Badge>
              <KeyRound className="h-10 w-10 text-brass" strokeWidth={1.25} aria-hidden />
              <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-muted-foreground">Photos coming soon</p>
            </div>

            <div className="p-7 md:p-12 lg:col-span-7">
              <div className="flex flex-wrap items-end justify-between gap-6">
                <div>
                  <h3 className="font-display text-4xl font-light md:text-5xl">{R.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {R.stats.map((s) => `${s.value} ${s.label}`).join(" · ")}
                  </p>
                </div>
                <p className="font-display text-5xl">
                  {R.price}
                  <span className="ml-1 font-body text-sm text-muted-foreground">{R.period}</span>
                </p>
              </div>

              <div className="mt-10 grid grid-cols-1 gap-10 border-t border-hairline pt-8 sm:grid-cols-2">
                <div>
                  <h4 className="mb-4 font-body text-[11px] font-semibold uppercase tracking-[0.3em] text-brass">Included</h4>
                  <ul className="flex flex-col gap-3">
                    {R.amenities.map((a) => (
                      <li key={a.label} className="flex items-center gap-3 text-foreground/80">
                        <Icon name={a.icon} className="h-4 w-4 text-brass" strokeWidth={1.5} /> {a.label}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="mb-4 font-body text-[11px] font-semibold uppercase tracking-[0.3em] text-brass">Utilities</h4>
                  <ul className="flex flex-col gap-3">
                    {R.utilities.map((u) => (
                      <li key={u.label} className="flex items-center gap-3 text-foreground/80">
                        <Icon name={u.icon} className="h-4 w-4 text-brass" strokeWidth={1.5} />
                        <span>
                          <span className="font-semibold text-ink">{u.label}</span> · {u.who}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <Button
                className="mt-10"
                showArrow
                onClick={() => goContact("Rent a home", `I'd like to view the ${R.price}/month 3-bedroom rental.`)}
              >
                Schedule a Viewing
              </Button>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  )
}
