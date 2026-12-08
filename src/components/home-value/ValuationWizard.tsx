"use client"

import * as React from "react"
import { AnimatePresence, motion } from "framer-motion"
import {
  ArrowLeft,
  ArrowRight,
  Building,
  Building2,
  Check,
  Hotel,
  House,
  LandPlot,
  Lock,
  MapPin,
  Minus,
  Plus,
  RotateCcw,
  Shapes,
  type LucideIcon,
} from "lucide-react"
import { HOME_VALUE, SITE } from "@/data/content"
import { cn } from "@/lib/utils"
import { submitLead } from "@/lib/submit-lead"
import { FormConsent } from "@/components/legal/FormConsent"

/* ------------------------------------------------------------------ */
/* State                                                               */
/* ------------------------------------------------------------------ */

type Answers = {
  street: string
  town: string
  zip: string
  type: string
  beds: number
  baths: number
  units: number
  sqft: string
  condition: string
  upgrades: string[]
  goal: string
  timeline: string
  name: string
  email: string
  phone: string
  method: string
  notes: string
}

const EMPTY: Answers = {
  street: "",
  town: "",
  zip: "",
  type: "",
  beds: 3,
  baths: 2,
  units: 2,
  sqft: "",
  condition: "",
  upgrades: [],
  goal: "",
  timeline: "",
  name: "",
  email: "",
  phone: "",
  method: "Call",
  notes: "",
}

const STORAGE_KEY = "kf-home-value"

const STEPS = [
  { id: "address", label: "Address", title: "Where is your home?" },
  { id: "type", label: "Property", title: "What type of property is it?" },
  { id: "details", label: "Details", title: "Tell me about the space" },
  { id: "condition", label: "Condition", title: "How would you describe its condition?" },
  { id: "goal", label: "Goal", title: "What would you like to know?" },
  { id: "contact", label: "Contact", title: "Where should I send your valuation?" },
] as const

const TYPE_ICONS: Record<string, LucideIcon> = {
  house: House,
  building: Building,
  buildings: Building2,
  townhouse: Hotel,
  land: LandPlot,
  other: Shapes,
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/** Returns an error message for the step, or null when it can move on. */
function validate(step: number, a: Answers): string | null {
  switch (STEPS[step].id) {
    case "address":
      if (!a.street.trim()) return "Please enter your street address."
      if (!a.town.trim()) return "Please enter your town or city."
      if (a.zip && !/^\d{5}$/.test(a.zip.trim())) return "ZIP code should be 5 digits."
      return null
    case "type":
      return a.type ? null : "Please choose a property type."
    case "condition":
      return a.condition ? null : "Please choose the closest match."
    case "goal":
      if (!a.goal) return "Please choose what you'd like to know."
      return a.timeline ? null : "Please choose a timeline."
    case "contact":
      if (!a.name.trim()) return "Please enter your name."
      if (!a.email.trim() && !a.phone.trim()) return "Please add an email or a phone number."
      if (a.email.trim() && !EMAIL_RE.test(a.email.trim())) return "That email doesn't look quite right."
      if (a.phone.trim() && a.phone.replace(/\D/g, "").length < 10) return "Please enter a 10-digit phone number."
      return null
    default:
      return null
  }
}

function addressLine(a: Answers) {
  return [a.street.trim(), a.town.trim(), a.zip.trim() ? `MA ${a.zip.trim()}` : "MA"].filter(Boolean).join(", ")
}

function sizeLine(a: Answers) {
  if (a.type === "Land") return a.sqft ? `${a.sqft} sq ft lot` : "Land"
  const parts = a.type === "Multi-family" ? [`${a.units} units`] : [`${a.beds} bd`, `${a.baths} ba`]
  if (a.sqft) parts.push(`${Number(a.sqft).toLocaleString()} sq ft`)
  return parts.join(" · ")
}

/* ------------------------------------------------------------------ */
/* Wizard                                                              */
/* ------------------------------------------------------------------ */

const ease = [0.22, 1, 0.36, 1] as const

export function ValuationWizard() {
  const [a, setA] = React.useState<Answers>(EMPTY)
  const [step, setStep] = React.useState(0)
  const [dir, setDir] = React.useState(1)
  const [error, setError] = React.useState<string | null>(null)
  const [sent, setSent] = React.useState(false)
  const [restored, setRestored] = React.useState(false)
  const headingRef = React.useRef<HTMLHeadingElement>(null)
  const firstRender = React.useRef(true)

  const [loaded, setLoaded] = React.useState(false)
  const [sending, setSending] = React.useState(false)
  const honeypot = React.useRef<HTMLInputElement>(null)

  // Pick up where the visitor left off (after hydration, so server and client markup match).
  React.useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null")
      if (saved?.a) {
        setA({ ...EMPTY, ...saved.a })
        setStep(Math.min(saved.step ?? 0, STEPS.length - 1))
        setRestored(Boolean(saved.a.street))
      }
    } catch {}
    setLoaded(true)
  }, [])

  // Save progress, but only once the saved copy has been read, so it is never overwritten with blanks.
  React.useEffect(() => {
    if (!loaded || sent) return
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ a, step }))
    } catch {}
  }, [a, step, sent, loaded])

  // Move focus to the new question so keyboard and screen-reader users follow along.
  React.useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false
      return
    }
    headingRef.current?.focus({ preventScroll: true })
  }, [step, sent])

  const set = <K extends keyof Answers>(k: K, v: Answers[K]) => {
    setA((prev) => ({ ...prev, [k]: v }))
    setError(null)
  }

  function go(to: number) {
    setDir(to > step ? 1 : -1)
    setError(null)
    setStep(to)
  }

  function next() {
    if (sending) return
    const err = validate(step, a)
    if (err) return setError(err)
    if (step < STEPS.length - 1) go(step + 1)
    else submit()
  }

  /** Tiles that fully answer a step move on by themselves. */
  function pickAndAdvance<K extends keyof Answers>(k: K, v: Answers[K]) {
    const updated = { ...a, [k]: v }
    setA(updated)
    setError(null)
    window.setTimeout(() => {
      if (!validate(step, updated)) {
        setDir(1)
        setStep((s) => Math.min(s + 1, STEPS.length - 1))
      }
    }, 280)
  }

  async function submit() {
    setSending(true)
    const err = await submitLead({
      type: "valuation",
      name: a.name,
      email: a.email,
      phone: a.phone,
      website: honeypot.current?.value ?? "",
      details: [
        ["Property", addressLine(a)],
        ["Type", a.type],
        ["Size", sizeLine(a)],
        ["Condition", a.condition],
        ["Upgrades", a.upgrades.length ? a.upgrades.join(", ") : "None listed"],
        ["Wants to know", a.goal],
        ["Timeline", a.timeline],
        ["Preferred contact", a.method],
        ["Notes", a.notes],
      ],
    })
    setSending(false)
    if (err) return setError(err)
    setSent(true)
    try {
      localStorage.removeItem(STORAGE_KEY)
    } catch {}
  }

  function restart() {
    setA(EMPTY)
    setSent(false)
    setRestored(false)
    setDir(-1)
    setStep(0)
  }

  const progress = sent ? 1 : step / STEPS.length

  return (
    <div className="relative overflow-hidden bg-white text-navy shadow-[0_50px_100px_-40px_rgba(0,0,0,0.65)]">
      {/* Gold progress rail */}
      <div className="h-1.5 w-full bg-cream" aria-hidden>
        <motion.div
          className="h-full bg-linear-to-r from-gold-dark via-gold-light to-gold"
          initial={false}
          animate={{ width: `${Math.max(progress, 0.04) * 100}%` }}
          transition={{ duration: 0.6, ease }}
        />
      </div>

      <div className="p-6 sm:p-9">
        {/* Step tracker */}
        {!sent && (
          <div className="flex items-center justify-between gap-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-gold-dark">
              Step {step + 1} of {STEPS.length} · {STEPS[step].label}
            </p>
            <ol className="flex items-center gap-1.5" aria-label="Progress">
              {STEPS.map((s, i) => (
                <li key={s.id}>
                  <button
                    type="button"
                    onClick={() => i < step && go(i)}
                    disabled={i >= step}
                    aria-label={`${s.label}${i < step ? " (done, go back)" : i === step ? " (current)" : ""}`}
                    className={cn(
                      "block h-1.5 rounded-full transition-all duration-500",
                      i === step ? "w-7 bg-navy" : i < step ? "w-3 cursor-pointer bg-gold hover:bg-gold-dark" : "w-3 bg-hairline"
                    )}
                  />
                </li>
              ))}
            </ol>
          </div>
        )}

        {restored && step > 0 && !sent && (
          <p className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
            <RotateCcw className="h-3.5 w-3.5" aria-hidden /> Welcome back, I saved your answers.
            <button type="button" onClick={restart} className="font-semibold text-navy underline-offset-2 hover:underline">
              Start over
            </button>
          </p>
        )}

        <AnimatePresence mode="wait" custom={dir} initial={false}>
          {sent ? (
            <motion.div key="done" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease }}>
              <Success a={a} headingRef={headingRef} onRestart={restart} />
            </motion.div>
          ) : (
            <motion.form
              key={STEPS[step].id}
              custom={dir}
              variants={{
                enter: (d: number) => ({ opacity: 0, x: d * 40 }),
                center: { opacity: 1, x: 0 },
                exit: (d: number) => ({ opacity: 0, x: d * -40 }),
              }}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.35, ease }}
              onSubmit={(e) => {
                e.preventDefault()
                next()
              }}
              noValidate
              className="mt-6"
            >
              <h2 ref={headingRef} tabIndex={-1} className="font-body text-2xl font-semibold tracking-[-0.01em] outline-none sm:text-[1.7rem]">
                {STEPS[step].title}
              </h2>

              <input ref={honeypot} type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] h-0 w-0 opacity-0" />
              <div className="mt-6 min-h-[17rem]">
                <StepBody step={STEPS[step].id} a={a} set={set} pick={pickAndAdvance} go={go} />
              </div>

              <div aria-live="polite" className="min-h-6">
                {error && (
                  <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} className="mt-3 text-sm font-medium text-[#B3261E]">
                    {error}
                  </motion.p>
                )}
              </div>

              <div className="mt-4 flex items-center justify-between gap-4 border-t border-hairline pt-6">
                {step > 0 ? (
                  <button type="button" onClick={() => go(step - 1)} className="group flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-navy">
                    <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" aria-hidden />
                    Back
                  </button>
                ) : (
                  <span className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Lock className="h-3.5 w-3.5" aria-hidden /> Private. Used only for your valuation. Never sold.
                  </span>
                )}
                <button
                  type="submit"
                  disabled={sending}
                  className="group relative disabled:cursor-wait disabled:opacity-70 inline-flex items-center gap-3 overflow-hidden whitespace-nowrap bg-navy px-7 py-4 text-[12px] font-semibold uppercase tracking-[0.2em] text-white transition-shadow hover:shadow-[0_18px_40px_-18px_rgba(201,161,90,0.9)]"
                >
                  <span aria-hidden className="absolute inset-0 -translate-x-full bg-gold transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0" />
                  <span className="relative transition-colors duration-500 group-hover:text-navy">
                    {step === STEPS.length - 1 ? (sending ? "Sending..." : "Get My Valuation") : "Continue"}
                  </span>
                  <ArrowRight className="relative h-4 w-4 transition-[transform,color] duration-500 group-hover:translate-x-1 group-hover:text-navy" aria-hidden />
                </button>
              </div>
              {step === STEPS.length - 1 && <FormConsent className="mt-4" />}
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Steps                                                               */
/* ------------------------------------------------------------------ */

type SetFn = <K extends keyof Answers>(k: K, v: Answers[K]) => void

function StepBody({
  step,
  a,
  set,
  pick,
  go,
}: {
  step: (typeof STEPS)[number]["id"]
  a: Answers
  set: SetFn
  pick: SetFn
  go: (i: number) => void
}) {
  switch (step) {
    case "address":
      return (
        <div className="flex flex-col gap-5">
          <Field label="Street address">
            <div className="relative">
              <MapPin className="pointer-events-none absolute left-0 top-1/2 h-4 w-4 -translate-y-1/2 text-gold-dark" aria-hidden />
              <input
                
                autoComplete="street-address"
                value={a.street}
                onChange={(e) => set("street", e.target.value)}
                placeholder="116 Main Street"
                className={cn(inputCls, "pl-7")}
              />
            </div>
          </Field>
          <div className="grid grid-cols-[1fr_8rem] gap-5">
            <Field label="Town or city">
              <input
                list="kf-towns"
                autoComplete="address-level2"
                value={a.town}
                onChange={(e) => set("town", e.target.value)}
                placeholder="Taunton"
                className={inputCls}
              />
              <datalist id="kf-towns">
                {HOME_VALUE.towns.map((t) => (
                  <option key={t} value={t} />
                ))}
              </datalist>
            </Field>
            <Field label="ZIP (optional)">
              <input
                inputMode="numeric"
                autoComplete="postal-code"
                maxLength={5}
                value={a.zip}
                onChange={(e) => set("zip", e.target.value.replace(/\D/g, ""))}
                placeholder="02780"
                className={inputCls}
              />
            </Field>
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground">Anywhere in Massachusetts. Your address is only used to find comparable sales near you.</p>
        </div>
      )

    case "type":
      return (
        <div role="radiogroup" aria-label="Property type" className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {HOME_VALUE.propertyTypes.map((t) => {
            const Ico = TYPE_ICONS[t.icon]
            const on = a.type === t.value
            return (
              <Tile key={t.value} label={t.value} on={on} onClick={() => pick("type", t.value)} className="flex-col items-start gap-4 p-4">
                <span className={cn("flex h-11 w-11 items-center justify-center rounded-full transition-colors duration-300", on ? "bg-gold text-navy" : "bg-navy text-gold-light")}>
                  <Ico className="h-5 w-5" strokeWidth={1.5} aria-hidden />
                </span>
                <span>
                  <span className="block font-semibold">{t.value}</span>
                  <span className={cn("block text-xs", on ? "text-white/60" : "text-muted-foreground")}>{t.hint}</span>
                </span>
              </Tile>
            )
          })}
        </div>
      )

    case "details":
      return (
        <div className="flex flex-col gap-6">
          {a.type === "Multi-family" ? (
            <Stepper label="Number of units" value={a.units} min={2} max={20} step={1} onChange={(v) => set("units", v)} />
          ) : a.type !== "Land" ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <Stepper label="Bedrooms" value={a.beds} min={0} max={12} step={1} onChange={(v) => set("beds", v)} />
              <Stepper label="Bathrooms" value={a.baths} min={1} max={10} step={0.5} onChange={(v) => set("baths", v)} />
            </div>
          ) : null}
          <Field label={a.type === "Land" ? "Lot size in sq ft (optional)" : "Living area in sq ft (optional)"}>
            <input
              inputMode="numeric"
              value={a.sqft}
              onChange={(e) => set("sqft", e.target.value.replace(/\D/g, "").slice(0, 7))}
              placeholder={a.type === "Land" ? "10000" : "1800"}
              className={inputCls}
            />
          </Field>
          <p className="text-sm leading-relaxed text-muted-foreground">Not sure of the square footage? Leave it blank. I&apos;ll look it up.</p>
        </div>
      )

    case "condition":
      return (
        <div className="flex flex-col gap-6">
          <div role="radiogroup" aria-label="Condition" className="grid grid-cols-2 gap-3">
            {HOME_VALUE.conditions.map((c, i) => {
              const on = a.condition === c.value
              return (
                <Tile key={c.value} label={c.value} on={on} onClick={() => set("condition", c.value)} className="flex-col items-start gap-1 p-4">
                  <span className="flex gap-1" aria-hidden>
                    {HOME_VALUE.conditions.map((_, j) => (
                      <span key={j} className={cn("h-1 w-4 rounded-full", j <= i ? (on ? "bg-gold" : "bg-gold-dark") : on ? "bg-white/20" : "bg-hairline")} />
                    ))}
                  </span>
                  <span className="mt-2 font-semibold">{c.value}</span>
                  <span className={cn("text-xs", on ? "text-white/60" : "text-muted-foreground")}>{c.hint}</span>
                </Tile>
              )
            })}
          </div>
          <fieldset>
            <legend className={labelCls}>Recent upgrades (optional)</legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {HOME_VALUE.upgrades.map((u) => {
                const on = a.upgrades.includes(u)
                return (
                  <Chip
                    key={u}
                    on={on}
                    role="checkbox"
                    onClick={() => set("upgrades", on ? a.upgrades.filter((x) => x !== u) : [...a.upgrades, u])}
                  >
                    {on && <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden />}
                    {u}
                  </Chip>
                )
              })}
            </div>
          </fieldset>
        </div>
      )

    case "goal":
      return (
        <div className="flex flex-col gap-6">
          <div role="radiogroup" aria-label="What would you like to know" className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {HOME_VALUE.goals.map((g) => (
              <Tile key={g.value} label={g.value} on={a.goal === g.value} onClick={() => set("goal", g.value)} className="flex-col items-start gap-1 p-4">
                <span className="font-semibold">{g.value}</span>
                <span className={cn("text-xs", a.goal === g.value ? "text-white/60" : "text-muted-foreground")}>{g.hint}</span>
              </Tile>
            ))}
          </div>
          <fieldset>
            <legend className={labelCls}>When might you make a move?</legend>
            <div role="radiogroup" className="mt-3 flex flex-wrap gap-2">
              {HOME_VALUE.timelines.map((t) => (
                <Chip key={t} on={a.timeline === t} role="radio" onClick={() => pick("timeline", t)}>
                  {t}
                </Chip>
              ))}
            </div>
          </fieldset>
        </div>
      )

    case "contact":
      return (
        <div className="flex flex-col gap-5">
          {/* Summary of the answers so far, each part editable */}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 bg-cream px-4 py-3 text-sm">
            <button type="button" onClick={() => go(0)} className="font-semibold hover:underline">
              {addressLine(a)}
            </button>
            <span className="text-gold-dark">·</span>
            <button type="button" onClick={() => go(1)} className="hover:underline">
              {a.type}
            </button>
            <span className="text-gold-dark">·</span>
            <button type="button" onClick={() => go(2)} className="hover:underline">
              {sizeLine(a)}
            </button>
            <span className="text-gold-dark">·</span>
            <button type="button" onClick={() => go(3)} className="hover:underline">
              {a.condition}
            </button>
          </div>
          <Field label="Your name">
            <input autoComplete="name" value={a.name} onChange={(e) => set("name", e.target.value)} placeholder="Jane Smith" className={inputCls} />
          </Field>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <Field label="Email">
              <input type="email" autoComplete="email" value={a.email} onChange={(e) => set("email", e.target.value)} placeholder="you@example.com" className={inputCls} />
            </Field>
            <Field label="Phone">
              <input type="tel" autoComplete="tel" value={a.phone} onChange={(e) => set("phone", e.target.value)} placeholder="(555) 555-5555" className={inputCls} />
            </Field>
          </div>
          <fieldset>
            <legend className={labelCls}>Best way to reach you</legend>
            <div role="radiogroup" className="mt-3 flex gap-2">
              {HOME_VALUE.contactMethods.map((m) => (
                <Chip key={m} on={a.method === m} role="radio" onClick={() => set("method", m)}>
                  {m}
                </Chip>
              ))}
            </div>
          </fieldset>
        </div>
      )
  }
}

function Success({ a, headingRef, onRestart }: { a: Answers; headingRef: React.RefObject<HTMLHeadingElement | null>; onRestart: () => void }) {
  const first = a.name.trim().split(/\s+/)[0]
  return (
    <div className="py-4 text-center">
      <svg viewBox="0 0 80 80" className="mx-auto h-20 w-20" aria-hidden>
        <motion.circle cx="40" cy="40" r="37" fill="none" stroke="var(--gold)" strokeWidth="2" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.8, ease }} />
        <motion.path
          d="M25 41 L35 51 L56 30"
          fill="none"
          stroke="var(--navy)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.5, delay: 0.7, ease }}
        />
      </svg>
      <h2 ref={headingRef} tabIndex={-1} className="mood-heading mt-6 text-3xl outline-none">
        Thank you{first ? `, ${first}` : ""}. <em className="mood-accent text-gold-foil">It&apos;s on its way.</em>
      </h2>
      <p className="mx-auto mt-4 max-w-sm leading-relaxed text-muted-foreground">
        I&apos;ve got your details{a.email ? " and sent a confirmation to your inbox" : ""}. I&apos;ll reach out within one business day by {a.method.toLowerCase()}.
      </p>
      <ol className="mx-auto mt-8 flex max-w-sm flex-col gap-3 text-left">
        {["I review your details and pull nearby sales", "We confirm anything I need to know", `You get your ${a.goal === "Rental price" ? "rent estimate" : a.goal === "Both" ? "sale and rent valuation" : "valuation"}`].map((t, i) => (
          <li key={t} className="flex items-center gap-4 border border-hairline px-4 py-3 text-sm">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-navy font-display text-sm italic text-gold-light">{i + 1}</span>
            {t}
          </li>
        ))}
      </ol>
      <p className="mt-8 text-sm text-muted-foreground">
        Need me sooner? Call or text{" "}
        <a href={SITE.phoneHref} className="font-semibold text-navy underline-offset-2 hover:underline">
          {SITE.phone}
        </a>
        .
      </p>
      <button type="button" onClick={onRestart} className="mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark hover:text-navy">
        <RotateCcw className="h-3.5 w-3.5" aria-hidden /> Value another home
      </button>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Small controls                                                      */
/* ------------------------------------------------------------------ */

const inputCls =
  "w-full border-0 border-b border-navy/25 bg-transparent py-3 text-lg text-navy outline-none transition-colors placeholder:text-muted-foreground/45 focus:border-gold-dark"
const labelCls = "text-[11px] font-semibold uppercase tracking-[0.25em] text-muted-foreground"

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="flex flex-col gap-1">
      <span className={labelCls}>{label}</span>
      {children}
    </label>
  )
}

function Tile({ label, on, onClick, className, children }: { label: string; on: boolean; onClick: () => void; className?: string; children: React.ReactNode }) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={on}
      aria-label={label}
      onClick={onClick}
      className={cn(
        "relative flex border text-left transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2",
        on ? "border-navy bg-navy text-white shadow-[0_20px_40px_-24px_rgba(15,29,56,0.9)]" : "border-hairline bg-white hover:-translate-y-0.5 hover:border-gold",
        className
      )}
    >
      {children}
      <AnimatePresence>
        {on && (
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            className="absolute right-3 top-3 flex h-5 w-5 items-center justify-center rounded-full bg-gold text-navy"
            aria-hidden
          >
            <Check className="h-3 w-3" strokeWidth={3} />
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  )
}

function Chip({ on, onClick, role, children }: { on: boolean; onClick: () => void; role: "radio" | "checkbox"; children: React.ReactNode }) {
  return (
    <button
      type="button"
      role={role}
      aria-checked={on}
      onClick={onClick}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-sm font-medium transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold",
        on ? "border-navy bg-navy text-white" : "border-hairline text-navy hover:border-gold"
      )}
    >
      {children}
    </button>
  )
}

function Stepper({
  label,
  value,
  min,
  max,
  step,
  onChange,
}: {
  label: string
  value: number
  min: number
  max: number
  step: number
  onChange: (v: number) => void
}) {
  const btn =
    "flex h-11 w-11 items-center justify-center rounded-full border border-hairline text-navy transition-colors hover:border-navy hover:bg-navy hover:text-white disabled:pointer-events-none disabled:opacity-30"
  return (
    <div>
      <span className={labelCls}>{label}</span>
      <div className="mt-3 flex items-center gap-5" role="group" aria-label={label}>
        <button type="button" className={btn} onClick={() => onChange(Math.max(min, value - step))} disabled={value <= min} aria-label={`Fewer ${label.toLowerCase()}`}>
          <Minus className="h-4 w-4" aria-hidden />
        </button>
        <span className="relative h-12 w-14 overflow-hidden text-center" aria-live="polite">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={value}
              initial={{ y: 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -24, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="absolute inset-0 font-display text-[2.6rem] font-semibold leading-[3rem] [font-variant-numeric:lining-nums]"
            >
              {value}
              {value === max ? "+" : ""}
            </motion.span>
          </AnimatePresence>
        </span>
        <button type="button" className={btn} onClick={() => onChange(Math.min(max, value + step))} disabled={value >= max} aria-label={`More ${label.toLowerCase()}`}>
          <Plus className="h-4 w-4" aria-hidden />
        </button>
      </div>
    </div>
  )
}
