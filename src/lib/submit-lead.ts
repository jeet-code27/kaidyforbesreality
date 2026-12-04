export type LeadPayload = {
  type: "contact" | "valuation"
  name: string
  email: string
  phone: string
  /** Label/value pairs shown in the emails and the admin panel. */
  details: [string, string][]
  /** Honeypot, left empty by people. */
  website?: string
}

/** Sends a form to /api/leads. Resolves with an error message, or null on success. */
export async function submitLead(payload: LeadPayload): Promise<string | null> {
  try {
    const res = await fetch("/api/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    })
    if (res.ok) return null
    const data = await res.json().catch(() => null)
    return data?.error ?? "Something went wrong. Please try again or call me directly."
  } catch {
    return "Couldn't connect. Check your internet and try again, or call me directly."
  }
}
