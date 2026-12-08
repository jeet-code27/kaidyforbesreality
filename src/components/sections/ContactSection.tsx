"use client"

import * as React from "react"
import { Reveal } from "@/components/ui/Reveal"
import { SectionLabel } from "@/components/ui/SectionLabel"
import { Button } from "@/components/ui/Button"
import { CONTACT, SITE } from "@/data/content"
import { INTEREST_EVENT } from "@/lib/interest"
import { cn } from "@/lib/utils"
import { submitLead } from "@/lib/submit-lead"
import { FormConsent } from "@/components/legal/FormConsent"

const fieldCls =
  "w-full border-0 border-b border-ink/25 bg-transparent px-0 py-3 text-lg outline-none transition-colors focus:border-ink placeholder:text-muted-foreground/50"
const labelCls = "flex flex-col gap-1 text-[11px] font-semibold uppercase tracking-[0.25em] text-muted-foreground"

export function ContactSection() {
  const [sent, setSent] = React.useState(false)
  const [interest, setInterest] = React.useState<string>(CONTACT.interests[0])
  const [flash, setFlash] = React.useState(false)
  const [sending, setSending] = React.useState(false)
  const [error, setError] = React.useState<string | null>(null)

  React.useEffect(() => {
    const onInterest = (e: Event) => {
      setInterest((e as CustomEvent<string>).detail)
      setFlash(true)
      window.setTimeout(() => setFlash(false), 1400)
    }
    window.addEventListener(INTEREST_EVENT, onInterest)
    return () => window.removeEventListener(INTEREST_EVENT, onInterest)
  }, [])

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const d = new FormData(form)
    const get = (k: string) => String(d.get(k) ?? "")
    setSending(true)
    setError(null)
    const err = await submitLead({
      type: "contact",
      name: get("name"),
      email: get("email"),
      phone: get("phone"),
      website: get("website"),
      details: [
        ["Looking to", get("interest")],
        ["Message", get("message")],
      ],
    })
    setSending(false)
    if (err) return setError(err)
    setSent(true)
    form.reset()
  }

  const details = [
    { label: "Call or text", value: SITE.phone, href: SITE.phoneHref, big: true },
    { label: "Email", value: SITE.email, href: `mailto:${SITE.email}` },
    { label: "Office", value: `${SITE.office.name}\n${SITE.office.street}\n${SITE.office.city}` },
  ]

  return (
    <section id="contact" className="bg-white py-24 md:py-36 scroll-mt-16">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-16 px-5 md:px-10 lg:grid-cols-12 lg:gap-20">
        <div className="lg:col-span-5">
          <Reveal>
            <SectionLabel index="05">{CONTACT.label}</SectionLabel>
            <h2 className="mt-6 mood-heading text-4xl sm:text-5xl xl:text-6xl">
              {CONTACT.heading} <em className="mood-accent text-gold-foil">{CONTACT.headingAccent}</em>
            </h2>
            <p className="mt-6 leading-relaxed text-muted-foreground">{CONTACT.body}</p>
          </Reveal>

          <dl className="mt-12 flex flex-col border-t border-hairline">
            {details.map((d, i) => (
              <Reveal key={d.label} delay={0.1 + i * 0.06} className="border-b border-hairline py-5">
                <dt className="text-[11px] font-semibold uppercase tracking-[0.25em] text-muted-foreground">{d.label}</dt>
                <dd className={cn("mt-1 whitespace-pre-line", d.big ? "font-display text-3xl" : "text-lg")}>
                  {d.href ? (
                    <a href={d.href} className="link-underline break-all">
                      {d.value}
                    </a>
                  ) : (
                    d.value
                  )}
                </dd>
              </Reveal>
            ))}
          </dl>
        </div>

        <Reveal delay={0.1} className="lg:col-span-7">
          <form onSubmit={onSubmit} className="relative flex flex-col gap-8 bg-stone p-7 md:p-12">
            <div>
              <h3 className="font-display text-4xl font-light">Send Kaidy a message</h3>
              <p className="mt-1 text-sm text-muted-foreground">She replies within one business day.</p>
            </div>
            {/* Hidden from people; catches spam bots that fill every field. */}
            <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] h-0 w-0 opacity-0" />
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
              <label className={labelCls}>
                Full name
                <input name="name" required autoComplete="name" className={cn(fieldCls, "normal-case tracking-normal text-ink")} placeholder="Jane Smith" />
              </label>
              <label className={labelCls}>
                Phone
                <input name="phone" type="tel" autoComplete="tel" className={cn(fieldCls, "normal-case tracking-normal text-ink")} placeholder="(555) 555-5555" />
              </label>
            </div>
            <label className={labelCls}>
              Email
              <input name="email" type="email" required autoComplete="email" className={cn(fieldCls, "normal-case tracking-normal text-ink")} placeholder="you@example.com" />
            </label>
            <label className={labelCls}>
              I&apos;m looking to
              <select
                name="interest"
                value={interest}
                onChange={(e) => setInterest(e.target.value)}
                className={cn(fieldCls, "normal-case tracking-normal text-ink", flash && "border-brass text-brass")}
              >
                {CONTACT.interests.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            </label>
            <label className={labelCls}>
              Message
              <textarea
                name="message"
                rows={3}
                className={cn(fieldCls, "resize-none normal-case tracking-normal text-ink")}
                placeholder="Tell me about the home, budget or timeline you have in mind."
              />
            </label>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <Button type="submit" showArrow disabled={sending}>
                {sending ? "Sending..." : "Send Message"}
              </Button>
              <p className={cn("text-sm", error ? "font-medium text-[#B3261E]" : sent ? "font-medium text-navy" : "text-muted-foreground")} aria-live="polite">
                {error ?? (sent ? "Thank you! Your message is on its way. Check your inbox for a confirmation." : CONTACT.note)}
              </p>
            </div>
            <FormConsent />
          </form>
        </Reveal>
      </div>
    </section>
  )
}
