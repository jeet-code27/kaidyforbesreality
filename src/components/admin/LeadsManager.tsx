"use client"

import * as React from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Check, ChevronLeft, ChevronRight, Download, Home, Mail, MessageSquare, Phone, Search, Trash2, X } from "lucide-react"
import { AdminButton, AdminShell, Card, StatusPill, inputCls } from "./AdminShell"
import { adminFetch, fmtDate } from "./api"
import { cn } from "@/lib/utils"

export type Lead = {
  id: string
  type: "contact" | "valuation"
  name: string
  email: string
  phone: string
  details: [string, string][]
  status: "new" | "contacted" | "closed"
  notes: string
  mail: { customer: boolean; admin: boolean } | null
  createdAt: string
}

type ListResponse = { items: Lead[]; total: number; page: number; pages: number }

export function LeadsManager() {
  const router = useRouter()
  const params = useSearchParams()
  const type = params.get("type") ?? ""
  const status = params.get("status") ?? ""
  const page = Number(params.get("page")) || 1
  const openId = params.get("id")
  const [q, setQ] = React.useState(params.get("q") ?? "")
  const [data, setData] = React.useState<ListResponse | null>(null)
  const [error, setError] = React.useState<string | null>(null)
  const [picked, setPicked] = React.useState<Lead | null>(null)
  const [fetched, setFetched] = React.useState<Lead | null>(null)
  const [reloadKey, setReloadKey] = React.useState(0)

  const setParam = React.useCallback(
    (changes: Record<string, string | null>) => {
      const next = new URLSearchParams(params.toString())
      for (const [k, v] of Object.entries(changes)) (v ? next.set(k, v) : next.delete(k))
      if (!("page" in changes)) next.delete("page")
      router.replace(`/admin/leads${next.size ? `?${next}` : ""}`, { scroll: false })
    },
    [params, router]
  )

  const query = React.useMemo(() => {
    const s = new URLSearchParams()
    if (type) s.set("type", type)
    if (status) s.set("status", status)
    if (params.get("q")) s.set("q", params.get("q")!)
    if (page > 1) s.set("page", String(page))
    return s.toString()
  }, [type, status, page, params])

  React.useEffect(() => {
    let active = true
    adminFetch<ListResponse>(`/api/admin/leads?${query}`).then((r) => {
      if (!active) return
      if (r.data) {
        setData(r.data)
        setError(null)
      } else setError(r.error!)
    })
    return () => {
      active = false
    }
  }, [query, reloadKey])

  // A lead named in the URL (links from the dashboard and the notification email) opens in the drawer.
  const fromUrl = openId ? (data?.items.find((l) => l.id === openId) ?? (fetched?.id === openId ? fetched : null)) : null
  const selected = picked ?? fromUrl

  // If that lead isn't on the current page, load it on its own.
  React.useEffect(() => {
    if (!openId || !data || data.items.some((l) => l.id === openId)) return
    let active = true
    adminFetch<{ lead: Lead }>(`/api/admin/leads/${openId}`).then((r) => active && r.data && setFetched(r.data.lead))
    return () => {
      active = false
    }
  }, [openId, data])

  // Debounced search box.
  React.useEffect(() => {
    const t = window.setTimeout(() => {
      if ((params.get("q") ?? "") !== q.trim()) setParam({ q: q.trim() || null })
    }, 350)
    return () => window.clearTimeout(t)
  }, [q, params, setParam])

  async function update(lead: Lead, changes: Partial<Pick<Lead, "status" | "notes">>) {
    const r = await adminFetch(`/api/admin/leads/${lead.id}`, { method: "PATCH", body: JSON.stringify(changes) })
    if (r.error) return alert(r.error)
    const updated = { ...lead, ...changes }
    setPicked((s) => (s?.id === lead.id ? updated : s))
    setFetched((s) => (s?.id === lead.id ? updated : s))
    setData((d) => d && { ...d, items: d.items.map((l) => (l.id === lead.id ? updated : l)) })
  }

  async function remove(lead: Lead) {
    if (!confirm(`Delete the lead from ${lead.name}? This can't be undone.`)) return
    const r = await adminFetch(`/api/admin/leads/${lead.id}`, { method: "DELETE" })
    if (r.error) return alert(r.error)
    close()
    setReloadKey((k) => k + 1)
  }

  function close() {
    setPicked(null)
    if (openId) setParam({ id: null })
  }

  const tabs = [
    { v: "", label: "All" },
    { v: "valuation", label: "Valuations" },
    { v: "contact", label: "Contact" },
  ]

  return (
    <AdminShell
      title="Leads"
      actions={
        <a href={`/api/admin/leads?${query}${query ? "&" : ""}format=csv`} className="inline-flex items-center gap-2 rounded-md border border-hairline bg-white px-4 py-2 text-sm font-semibold hover:border-navy/30">
          <Download className="h-4 w-4" aria-hidden /> <span className="hidden sm:inline">Export CSV</span>
        </a>
      }
    >
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex rounded-md border border-hairline bg-white p-1">
          {tabs.map((t) => (
            <button
              key={t.label}
              onClick={() => setParam({ type: t.v || null })}
              className={cn("rounded px-4 py-1.5 text-sm font-semibold", type === t.v ? "bg-navy text-white" : "text-muted-foreground hover:text-navy")}
            >
              {t.label}
            </button>
          ))}
        </div>
        <div className="flex gap-3">
          <div className="relative flex-1 lg:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search name, email, phone, address" className={cn(inputCls, "pl-9")} aria-label="Search leads" />
          </div>
          <select value={status} onChange={(e) => setParam({ status: e.target.value || null })} className={cn(inputCls, "w-36")} aria-label="Filter by status">
            <option value="">Any status</option>
            <option value="new">New</option>
            <option value="contacted">Contacted</option>
            <option value="closed">Closed</option>
          </select>
        </div>
      </div>

      {error && <Card className="mt-4 border-[#E8C4C0] bg-[#FDF2F1] p-4 text-sm text-[#B3261E]">{error}</Card>}

      <Card className="mt-4 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="border-b border-hairline bg-cream/60 text-xs uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="px-5 py-3 font-semibold">Name</th>
                <th className="px-5 py-3 font-semibold">Type</th>
                <th className="px-5 py-3 font-semibold">Summary</th>
                <th className="px-5 py-3 font-semibold">Status</th>
                <th className="px-5 py-3 font-semibold">Received</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hairline">
              {!data && !error && (
                <tr>
                  <td colSpan={5} className="px-5 py-12 text-center text-muted-foreground">
                    Loading...
                  </td>
                </tr>
              )}
              {data?.items.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-5 py-12 text-center text-muted-foreground">
                    No leads match these filters.
                  </td>
                </tr>
              )}
              {data?.items.map((l) => (
                <tr key={l.id} onClick={() => setPicked(l)} className={cn("cursor-pointer hover:bg-cream/60", l.status === "new" && "font-semibold")}>
                  <td className="px-5 py-3.5">
                    <span className="block">{l.name}</span>
                    <span className="block text-xs font-normal text-muted-foreground">{l.email || l.phone}</span>
                  </td>
                  <td className="px-5 py-3.5">
                    <span className="inline-flex items-center gap-1.5 text-xs font-normal">
                      {l.type === "valuation" ? <Home className="h-3.5 w-3.5 text-gold-dark" /> : <MessageSquare className="h-3.5 w-3.5 text-gold-dark" />}
                      {l.type === "valuation" ? "Valuation" : "Contact"}
                    </span>
                  </td>
                  <td className="max-w-xs truncate px-5 py-3.5 font-normal text-muted-foreground">{l.details[0]?.[1]}</td>
                  <td className="px-5 py-3.5">
                    <StatusPill status={l.status} />
                  </td>
                  <td className="whitespace-nowrap px-5 py-3.5 text-xs font-normal text-muted-foreground">{fmtDate(l.createdAt, true)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {data && data.pages > 1 && (
          <div className="flex items-center justify-between border-t border-hairline px-5 py-3 text-sm">
            <span className="text-muted-foreground">
              Page {data.page} of {data.pages} · {data.total} leads
            </span>
            <div className="flex gap-2">
              <AdminButton variant="ghost" disabled={page <= 1} onClick={() => setParam({ page: String(page - 1) })} aria-label="Previous page">
                <ChevronLeft className="h-4 w-4" />
              </AdminButton>
              <AdminButton variant="ghost" disabled={page >= data.pages} onClick={() => setParam({ page: String(page + 1) })} aria-label="Next page">
                <ChevronRight className="h-4 w-4" />
              </AdminButton>
            </div>
          </div>
        )}
      </Card>

      {selected && <LeadDrawer key={selected.id} lead={selected} onClose={close} onUpdate={update} onDelete={remove} />}
    </AdminShell>
  )
}

function LeadDrawer({
  lead,
  onClose,
  onUpdate,
  onDelete,
}: {
  lead: Lead
  onClose: () => void
  onUpdate: (l: Lead, c: Partial<Pick<Lead, "status" | "notes">>) => Promise<void>
  onDelete: (l: Lead) => void
}) {
  const [notes, setNotes] = React.useState(lead.notes)
  const [saved, setSaved] = React.useState(false)

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose()
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [onClose])

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label={`Lead from ${lead.name}`}>
      <button className="absolute inset-0 bg-navy-deep/40" onClick={onClose} aria-label="Close" />
      <div className="relative flex h-full w-full max-w-lg flex-col overflow-y-auto bg-white shadow-2xl">
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-hairline bg-white px-6 py-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">{lead.type === "valuation" ? "Home valuation request" : "Contact form"}</p>
            <h2 className="mt-1 text-2xl font-semibold">{lead.name}</h2>
            <p className="mt-1 text-xs text-muted-foreground">{fmtDate(lead.createdAt, true)}</p>
          </div>
          <button onClick={onClose} className="rounded-md p-2 hover:bg-cream" aria-label="Close">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex flex-col gap-6 px-6 py-6">
          <div className="flex flex-wrap gap-2">
            {lead.phone && (
              <a href={`tel:${lead.phone}`} className="inline-flex items-center gap-2 rounded-md bg-navy px-3.5 py-2 text-sm font-semibold text-white hover:bg-navy-soft">
                <Phone className="h-4 w-4" /> {lead.phone}
              </a>
            )}
            {lead.email && (
              <a href={`mailto:${lead.email}`} className="inline-flex items-center gap-2 rounded-md border border-hairline px-3.5 py-2 text-sm font-semibold hover:border-navy/30">
                <Mail className="h-4 w-4" /> {lead.email}
              </a>
            )}
          </div>

          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">Status</p>
            <div className="flex gap-2">
              {(["new", "contacted", "closed"] as const).map((s) => (
                <button
                  key={s}
                  onClick={() => onUpdate(lead, { status: s })}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-sm font-semibold capitalize",
                    lead.status === s ? "border-navy bg-navy text-white" : "border-hairline text-muted-foreground hover:border-navy/30 hover:text-navy"
                  )}
                >
                  {lead.status === s && <Check className="h-3.5 w-3.5" />} {s}
                </button>
              ))}
            </div>
          </div>

          <dl className="overflow-hidden rounded-lg border border-hairline">
            {lead.details.map(([k, v]) => (
              <div key={k} className="grid grid-cols-[8.5rem_1fr] gap-3 border-b border-hairline px-4 py-3 text-sm last:border-0">
                <dt className="text-muted-foreground">{k}</dt>
                <dd className="whitespace-pre-line break-words">{v}</dd>
              </div>
            ))}
          </dl>

          <div>
            <label htmlFor="lead-notes" className="mb-2 block text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              Private notes
            </label>
            <textarea
              id="lead-notes"
              value={notes}
              onChange={(e) => {
                setNotes(e.target.value)
                setSaved(false)
              }}
              rows={4}
              placeholder="Called on Tuesday, wants to list in spring..."
              className={inputCls}
            />
            <div className="mt-2 flex items-center gap-3">
              <AdminButton
                disabled={notes === lead.notes}
                onClick={async () => {
                  await onUpdate(lead, { notes })
                  setSaved(true)
                }}
              >
                Save notes
              </AdminButton>
              {saved && <span className="text-sm text-[#2E6B45]">Saved</span>}
            </div>
          </div>

          {lead.mail && (
            <p className="text-xs text-muted-foreground">
              Emails: thank-you to visitor {lead.mail.customer ? "sent" : "not sent"} · notification to you {lead.mail.admin ? "sent" : "not sent"}
            </p>
          )}

          <AdminButton variant="danger" className="self-start" onClick={() => onDelete(lead)}>
            <Trash2 className="h-4 w-4" /> Delete lead
          </AdminButton>
        </div>
      </div>
    </div>
  )
}
