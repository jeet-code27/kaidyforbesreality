"use client"

import * as React from "react"
import { motion, useMotionValue, useMotionValueEvent, useSpring } from "framer-motion"
import { Info } from "lucide-react"
import { HOME_VALUE } from "@/data/content"
import { cn } from "@/lib/utils"

/** Massachusetts deed excise: $2.28 per $500, i.e. $4.56 per $1,000 (standard rate). */
const MA_EXCISE_RATE = 4.56 / 1000

const usd = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 })

/** A dollar figure that glides to its new value instead of jumping. */
function Rolling({ value, className }: { value: number; className?: string }) {
  const mv = useMotionValue(value)
  const spring = useSpring(mv, { stiffness: 140, damping: 24 })
  const [shown, setShown] = React.useState(value)
  React.useEffect(() => mv.set(value), [mv, value])
  useMotionValueEvent(spring, "change", (v) => setShown(Math.round(v)))
  return <span className={cn("[font-variant-numeric:tabular-nums_lining-nums]", className)}>{usd(shown)}</span>
}

type Slice = { key: string; label: string; value: number; color: string }

export function NetProceedsCalculator() {
  const [price, setPrice] = React.useState(650000)
  const [payoff, setPayoff] = React.useState(280000)
  const [commission, setCommission] = React.useState(5)
  const [fees, setFees] = React.useState(2500)
  const [credits, setCredits] = React.useState(0)

  const excise = Math.round(price * MA_EXCISE_RATE)
  const commissionAmt = Math.round((price * commission) / 100)
  const costs = payoff + commissionAmt + excise + fees + credits
  const net = price - costs

  const slices: Slice[] = [
    { key: "net", label: "Your net proceeds", value: Math.max(net, 0), color: "var(--gold)" },
    { key: "payoff", label: "Mortgage payoff", value: payoff, color: "#F8F3EA" },
    { key: "commission", label: `Commission (${commission}%)`, value: commissionAmt, color: "#8FA6D6" },
    { key: "excise", label: "MA deed excise", value: excise, color: "#5E74A3" },
    { key: "fees", label: "Attorney & closing fees", value: fees, color: "#D4A99A" },
    { key: "credits", label: "Credits & repairs", value: credits, color: "var(--gold-dark)" },
  ]
  const total = slices.reduce((s, x) => s + x.value, 0) || 1

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
      {/* Inputs */}
      <div className="flex flex-col gap-8 lg:col-span-6">
        <Range
          label="Expected sale price"
          value={price}
          min={150000}
          max={3000000}
          step={5000}
          format={usd}
          onChange={(v) => {
            setPrice(v)
            if (payoff > v) setPayoff(v)
          }}
        />
        <Range label="Mortgage balance to pay off" value={payoff} min={0} max={price} step={5000} format={usd} onChange={setPayoff} />
        <Range
          label="Total commission"
          value={commission}
          min={0}
          max={7}
          step={0.25}
          format={(v) => `${v}%`}
          onChange={setCommission}
          note="Example rate. Commissions are negotiable."
        />
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <Money label="Attorney & closing fees" value={fees} onChange={setFees} />
          <Money label="Buyer credits & repairs" value={credits} onChange={setCredits} />
        </div>
      </div>

      {/* Result */}
      <div className="lg:col-span-6">
        <div className="relative overflow-hidden bg-navy p-7 text-white sm:p-10">
          <div aria-hidden className="absolute -right-24 -top-24 h-64 w-64 rounded-full border border-gold/40" />
          <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-gold-light">Estimated net proceeds</p>
          <p className="mt-3 font-display text-5xl font-semibold sm:text-6xl" aria-live="polite">
            <Rolling value={net} className={net < 0 ? "text-[#FF9C8F]" : "text-gold-foil"} />
          </p>
          <p className="mt-2 text-sm text-white/60">
            {net < 0 ? "Costs are higher than the sale price at these numbers." : `About ${Math.round((Math.max(net, 0) / price) * 100)}% of the sale price.`}
          </p>

          {/* Where the money goes */}
          <div className="mt-8 flex h-4 w-full overflow-hidden rounded-full bg-white/10" role="img" aria-label="Breakdown of the sale price">
            {slices.map((s) => (
              <motion.span
                key={s.key}
                className="h-full"
                style={{ background: s.color }}
                initial={false}
                animate={{ width: `${(s.value / total) * 100}%` }}
                transition={{ type: "spring", stiffness: 160, damping: 26 }}
              />
            ))}
          </div>

          <dl className="mt-7 flex flex-col">
            <Row label="Sale price" value={price} strong />
            {slices.slice(1).map((s) => (
              <Row key={s.key} label={s.label} value={-s.value} swatch={s.color} />
            ))}
            <div className="mt-2 flex items-center justify-between border-t border-gold/40 pt-4">
              <dt className="flex items-center gap-3 font-semibold">
                <span className="h-2.5 w-2.5 rounded-full bg-gold" aria-hidden />
                You keep
              </dt>
              <dd className="font-semibold">
                <Rolling value={net} />
              </dd>
            </div>
          </dl>
        </div>
        <p className="mt-5 flex gap-3 text-xs leading-relaxed text-muted-foreground">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" aria-hidden />
          {HOME_VALUE.calculator.disclaimer}
        </p>
      </div>
    </div>
  )
}

function Row({ label, value, swatch, strong }: { label: string; value: number; swatch?: string; strong?: boolean }) {
  return (
    <div className="flex items-center justify-between border-b border-white/10 py-2.5 text-sm">
      <dt className={cn("flex items-center gap-3", strong ? "font-semibold text-white" : "text-white/70")}>
        <span className="h-2.5 w-2.5 rounded-full" style={{ background: swatch ?? "transparent", boxShadow: swatch ? "0 0 0 2px rgba(255,255,255,0.12)" : "inset 0 0 0 1px rgba(255,255,255,0.4)" }} aria-hidden />
        {label}
      </dt>
      <dd className={cn("[font-variant-numeric:tabular-nums]", strong ? "font-semibold" : "text-white/85")}>
        {value < 0 || Object.is(value, -0) ? `− ${usd(Math.abs(value))}` : usd(value)}
      </dd>
    </div>
  )
}

function Range({
  label,
  value,
  min,
  max,
  step,
  format,
  onChange,
  note,
}: {
  label: string
  value: number
  min: number
  max: number
  step: number
  format: (v: number) => string
  onChange: (v: number) => void
  note?: string
}) {
  const id = React.useId()
  const pct = max > min ? ((value - min) / (max - min)) * 100 : 0
  return (
    <div>
      <div className="flex items-end justify-between gap-4">
        <label htmlFor={id} className="text-[11px] font-semibold uppercase tracking-[0.25em] text-muted-foreground">
          {label}
        </label>
        <span className="font-display text-3xl font-semibold text-navy [font-variant-numeric:lining-nums]">{format(value)}</span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="kf-range mt-4 w-full"
        style={{ "--pct": `${pct}%` } as React.CSSProperties}
      />
      {note && <p className="mt-2 text-xs text-muted-foreground">{note}</p>}
    </div>
  )
}

function Money({ label, value, onChange }: { label: string; value: number; onChange: (v: number) => void }) {
  return (
    <label className="flex flex-col gap-1">
      <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-muted-foreground">{label}</span>
      <span className="flex items-center border-b border-navy/25 transition-colors focus-within:border-gold-dark">
        <span className="font-display text-2xl text-gold-dark">$</span>
        <input
          inputMode="numeric"
          value={value ? value.toLocaleString("en-US") : ""}
          placeholder="0"
          onChange={(e) => onChange(Math.min(Number(e.target.value.replace(/\D/g, "")) || 0, 999999))}
          className="w-full bg-transparent px-2 py-2.5 font-display text-2xl font-semibold text-navy outline-none [font-variant-numeric:lining-nums]"
        />
      </span>
    </label>
  )
}
