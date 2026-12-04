import { after } from "next/server"
import { getDb, hasDatabase } from "@/lib/server/db"
import { clientKey, rateLimit } from "@/lib/server/rate-limit"
import { sendLeadEmails } from "@/lib/server/mailer"

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "")

/** Public endpoint used by the contact form and the home valuation wizard. */
export async function POST(req: Request) {
  if (!hasDatabase()) return Response.json({ error: "The form is not connected yet. Please call or text instead." }, { status: 503 })

  let body: Record<string, unknown>
  try {
    body = await req.json()
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 })
  }

  // Honeypot: real visitors never see or fill this field, bots usually do.
  if (str(body.website, 200)) return Response.json({ ok: true })

  const type = body.type === "valuation" ? "valuation" : "contact"
  const name = str(body.name, 120)
  const email = str(body.email, 200).toLowerCase()
  const phone = str(body.phone, 40)

  if (!name) return Response.json({ error: "Please enter your name." }, { status: 400 })
  if (!email && !phone) return Response.json({ error: "Please add an email or a phone number." }, { status: 400 })
  if (email && !EMAIL_RE.test(email)) return Response.json({ error: "That email doesn't look quite right." }, { status: 400 })
  if (type === "contact" && !email) return Response.json({ error: "Please enter your email." }, { status: 400 })

  // Every other answer arrives as label/value pairs; keep them short and plain.
  const rawDetails = Array.isArray(body.details) ? body.details.slice(0, 30) : []
  const details: [string, string][] = rawDetails
    .filter((d): d is [unknown, unknown] => Array.isArray(d) && d.length === 2)
    .map(([k, v]) => [str(k, 60), str(v, 2000)] as [string, string])
    .filter(([k, v]) => k && v)

  if (!(await rateLimit("lead", clientKey(req), 6, 15 * 60))) {
    return Response.json({ error: "Too many messages in a short time. Please call or text instead." }, { status: 429 })
  }

  const db = await getDb()
  const now = new Date()
  const { insertedId } = await db.collection("leads").insertOne({
    type,
    name,
    email,
    phone,
    details,
    status: "new",
    notes: "",
    source: str(req.headers.get("referer"), 300),
    userAgent: str(req.headers.get("user-agent"), 300),
    createdAt: now,
    updatedAt: now,
  })

  // Send the emails after responding, so the visitor isn't kept waiting on SMTP.
  after(async () => {
    const result = await sendLeadEmails({ id: insertedId.toHexString(), type, name, email, phone, fields: details })
    // Only email the visitor if they gave an address.
    await db.collection("leads").updateOne({ _id: insertedId }, { $set: { mail: { customer: email ? result.customer : false, admin: result.admin } } })
  })

  return Response.json({ ok: true })
}
