"use client"

import * as React from "react"
import { Mail, MapPin, Phone, Send } from "lucide-react"
import { Reveal } from "@/components/ui/Reveal"
import { SectionLabel } from "@/components/ui/SectionLabel"
import { Button } from "@/components/ui/Button"
import { CONTACT, SITE } from "@/data/content"
import { INTEREST_EVENT } from "@/lib/interest"
import { cn } from "@/lib/utils"

const inputCls =
  "w-full rounded-xl border border-border bg-background px-4 py-3.5 font-medium outline-none transition-all focus:border-accent focus:bg-white focus:ring-4 focus:ring-accent/15 placeholder:text-muted-foreground/60"

export function ContactSection() {
  const [sent, setSent] = React.useState(false)
  const [interest, setInterest] = React.useState<string>(CONTACT.interests[0])
  const [flash, setFlash] = React.useState(false)

  React.useEffect(() => {
    const onInterest = (e: Event) => {
      setInterest((e as CustomEvent<string>).detail)
      setFlash(true)
      window.setTimeout(() => setFlash(false), 1400)
    }
    window.addEventListener(INTEREST_EVENT, onInterest)
    return () => window.removeEventListener(INTEREST_EVENT, onInterest)
  }, [])

  // No email backend yet: open the visitor's mail app with the enquiry filled in.
  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const d = new FormData(e.currentTarget)
    const subject = `Website enquiry: ${d.get("interest")}`
    const body = [
      `Name: ${d.get("name")}`,
      `Phone: ${d.get("phone")}`,
      `Email: ${d.get("email")}`,
      `Looking to: ${d.get("interest")}`,
      "",
      String(d.get("message") || ""),
    ].join("\n")
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  const cards = [
    { icon: Phone, label: "Call or text", value: SITE.phone, href: SITE.phoneHref },
    { icon: Mail, label: "Email", value: SITE.email, href: `mailto:${SITE.email}` },
    { icon: MapPin, label: "Office", value: `${SITE.office.name}, ${SITE.office.street}, ${SITE.office.city}` },
  ]

  return (
    <section id="contact" className="relative overflow-hidden bg-navy-deep py-24 md:py-32 text-white scroll-mt-20">
      <div aria-hidden className="absolute inset-0 bg-gold-grid [mask-image:radial-gradient(ellipse_at_20%_30%,black,transparent_70%)]" />
      <div aria-hidden className="absolute -right-40 top-20 h-[500px] w-[500px] rounded-full bg-accent/10 blur-[120px]" />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-14 px-5 md:px-8 lg:grid-cols-12">
        <div className="flex flex-col gap-7 lg:col-span-5">
          <Reveal>
            <SectionLabel tone="light">{CONTACT.label}</SectionLabel>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="font-serif text-4xl md:text-6xl font-semibold tracking-tight">
              {CONTACT.heading} <span className="italic text-gold-foil">{CONTACT.headingAccent}</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-lg text-white/70">{CONTACT.body}</p>
          </Reveal>

          <ul className="mt-2 flex flex-col gap-3">
            {cards.map((c, i) => {
              const inner = (
                <>
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gold-foil">
                    <c.icon className="h-5 w-5 text-navy" aria-hidden />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[11px] font-bold uppercase tracking-[0.25em] text-white/50">{c.label}</span>
                    <span className="block break-words font-semibold">{c.value}</span>
                  </span>
                </>
              )
              const cls = "flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition-all hover:border-accent/50 hover:bg-white/[0.08]"
              return (
                <Reveal key={c.label} delay={0.12 + i * 0.06}>
                  <li>
                    {c.href ? (
                      <a href={c.href} className={cls}>
                        {inner}
                      </a>
                    ) : (
                      <div className={cls}>{inner}</div>
                    )}
                  </li>
                </Reveal>
              )
            })}
          </ul>
        </div>

        <Reveal delay={0.1} y={40} className="lg:col-span-7">
          <form onSubmit={onSubmit} className="flex flex-col gap-5 rounded-[2rem] bg-white p-6 text-navy shadow-[0_40px_80px_-30px_rgba(0,0,0,0.8)] md:p-10">
            <div>
              <h3 className="font-serif text-3xl font-semibold">Send Kaidy a message</h3>
              <p className="mt-1 text-sm text-muted-foreground">She replies within one business day.</p>
            </div>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <label className="flex flex-col gap-2 text-sm font-bold">
                Full name
                <input name="name" required autoComplete="name" className={inputCls} placeholder="Jane Smith" />
              </label>
              <label className="flex flex-col gap-2 text-sm font-bold">
                Phone
                <input name="phone" type="tel" autoComplete="tel" className={inputCls} placeholder="(555) 555-5555" />
              </label>
            </div>
            <label className="flex flex-col gap-2 text-sm font-bold">
              Email
              <input name="email" type="email" required autoComplete="email" className={inputCls} placeholder="you@example.com" />
            </label>
            <label className="flex flex-col gap-2 text-sm font-bold">
              I&apos;m looking to
              <select
                name="interest"
                value={interest}
                onChange={(e) => setInterest(e.target.value)}
                className={cn(inputCls, flash && "border-accent ring-4 ring-accent/30")}
              >
                {CONTACT.interests.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            </label>
            <label className="flex flex-col gap-2 text-sm font-bold">
              Message
              <textarea name="message" rows={4} className={inputCls} placeholder="Tell me about the home, budget or timeline you have in mind." />
            </label>
            <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
              <Button type="submit" variant="navy">
                <Send className="h-4 w-4" aria-hidden /> Send Message
              </Button>
              <p className="text-sm font-medium text-muted-foreground" aria-live="polite">
                {sent ? "Your email app should open with your message ready to send." : CONTACT.note}
              </p>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
