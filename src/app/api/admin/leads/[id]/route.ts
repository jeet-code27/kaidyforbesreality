import { ObjectId } from "mongodb"
import { requireAdmin } from "@/lib/server/auth"
import { getDb } from "@/lib/server/db"

const STATUSES = ["new", "contacted", "closed"]

function parseId(id: string) {
  return ObjectId.isValid(id) ? new ObjectId(id) : null
}

export async function GET(req: Request, ctx: RouteContext<"/api/admin/leads/[id]">) {
  const admin = await requireAdmin(req)
  if (admin instanceof Response) return admin
  const _id = parseId((await ctx.params).id)
  const d = _id && (await (await getDb()).collection("leads").findOne({ _id }))
  if (!d) return Response.json({ error: "Not found" }, { status: 404 })
  return Response.json({
    lead: { id: String(d._id), type: d.type, name: d.name, email: d.email, phone: d.phone, details: d.details ?? [], status: d.status, notes: d.notes ?? "", mail: d.mail ?? null, createdAt: d.createdAt },
  })
}

/** Update a lead's status or private notes. */
export async function PATCH(req: Request, ctx: RouteContext<"/api/admin/leads/[id]">) {
  const admin = await requireAdmin(req)
  if (admin instanceof Response) return admin
  const _id = parseId((await ctx.params).id)
  if (!_id) return Response.json({ error: "Not found" }, { status: 404 })

  const body = await req.json().catch(() => ({}))
  const $set: Record<string, unknown> = { updatedAt: new Date() }
  if (typeof body.status === "string" && STATUSES.includes(body.status)) $set.status = body.status
  if (typeof body.notes === "string") $set.notes = body.notes.slice(0, 5000)

  const db = await getDb()
  const res = await db.collection("leads").updateOne({ _id }, { $set })
  if (!res.matchedCount) return Response.json({ error: "Not found" }, { status: 404 })
  return Response.json({ ok: true })
}

export async function DELETE(req: Request, ctx: RouteContext<"/api/admin/leads/[id]">) {
  const admin = await requireAdmin(req)
  if (admin instanceof Response) return admin
  const _id = parseId((await ctx.params).id)
  if (!_id) return Response.json({ error: "Not found" }, { status: 404 })
  const db = await getDb()
  await db.collection("leads").deleteOne({ _id })
  return Response.json({ ok: true })
}
