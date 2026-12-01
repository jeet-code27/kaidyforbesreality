"use client"

import * as React from "react"
import Image from "next/image"
import { Mail, MapPin, Phone, Send } from "lucide-react"
import { Reveal } from "@/components/ui/Reveal"
import { SectionLabel } from "@/components/ui/SectionLabel"
import { Button } from "@/components/ui/Button"
import { CONTACT, SITE } from "@/data/content"

const inputCls =
  "w-full rounded-xl border-2 border-foreground bg-background px-4 py-3 font-medium outline-none transition-shadow focus:shadow-pop-gold placeholder:text-muted-foreground/70"

export function ContactSection() {
  const [sent, setSent] = React.useState(false)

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
    { icon: Phone, label: "Phone", value: SITE.phone, href: SITE.phoneHref, bg: "bg-accent" },
    { icon: Mail, label: "Email", value: SITE.email, href: `mailto:${SITE.email}`, bg: "bg-secondary" },
    {
      icon: MapPin,
      label: "Office",
      value: `${SITE.office.name} · ${SITE.office.street}, ${SITE.office.city}`,
      bg: "bg-quaternary",
    },
  ]

  return (
    <section id="contact" className="py-24 bg-muted border-t-2 border-foreground relative overflow-hidden scroll-mt-20">
      <div className="container mx-auto px-4 md:px-6 grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-14">
        <div className="flex flex-col gap-6">
          <Reveal>
            <SectionLabel>{CONTACT.label}</SectionLabel>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="font-heading text-4xl md:text-5xl font-extrabold tracking-tight">
              {CONTACT.heading} <span className="font-serif italic">{CONTACT.headingAccent}</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-lg text-foreground/80">{CONTACT.body}</p>
          </Reveal>

          <ul className="flex flex-col gap-4 mt-2">
            {cards.map((c, i) => {
              const inner = (
                <>
                  <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border-2 border-foreground ${c.bg}`}>
                    <c.icon className="h-5 w-5 text-navy" aria-hidden />
                  </span>
                  <span>
                    <span className="block text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">{c.label}</span>
                    <span className="block font-bold break-all">{c.value}</span>
                  </span>
                </>
              )
              const cls =
                "flex items-center gap-4 rounded-2xl border-2 border-foreground bg-card p-4 shadow-pop transition-all hover:-translate-y-0.5 hover:shadow-pop-hover"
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

          <Reveal delay={0.3}>
            <Image src="/images/kw-elite-logo.jpg" alt="Keller Williams Elite" width={340} height={160} className="w-32 h-auto rounded-md border-2 border-foreground mt-2" />
          </Reveal>
        </div>

        <Reveal delay={0.1} x={30} y={0}>
          <form
            onSubmit={onSubmit}
            className="bg-card border-4 border-foreground rounded-3xl p-6 md:p-10 shadow-pop-lg flex flex-col gap-5"
          >
            <div className="grid sm:grid-cols-2 gap-5">
              <label className="flex flex-col gap-2 font-bold text-sm">
                Full name
                <input name="name" required autoComplete="name" className={inputCls} placeholder="Jane Smith" />
              </label>
              <label className="flex flex-col gap-2 font-bold text-sm">
                Phone
                <input name="phone" type="tel" autoComplete="tel" className={inputCls} placeholder="(555) 555-5555" />
              </label>
            </div>
            <label className="flex flex-col gap-2 font-bold text-sm">
              Email
              <input name="email" type="email" required autoComplete="email" className={inputCls} placeholder="you@example.com" />
            </label>
            <label className="flex flex-col gap-2 font-bold text-sm">
              I&apos;m looking to
              <select name="interest" className={inputCls} defaultValue={CONTACT.interests[0]}>
                {CONTACT.interests.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            </label>
            <label className="flex flex-col gap-2 font-bold text-sm">
              Message
              <textarea name="message" rows={4} className={inputCls} placeholder="Tell me about the home, budget or timeline you have in mind." />
            </label>
            <Button type="submit" className="w-full sm:w-auto self-start">
              <Send className="h-4 w-4 inline -mt-0.5 mr-1" aria-hidden />
              Send Message
            </Button>
            <p className="text-sm text-muted-foreground font-medium" aria-live="polite">
              {sent ? "Your email app should open with your message ready to send." : CONTACT.note}
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
