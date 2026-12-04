import "server-only"
import nodemailer, { type Transporter } from "nodemailer"
import { SITE } from "@/data/content"

const g = globalThis as unknown as { _kfMailer?: Transporter }

export function siteUrl() {
  return (process.env.SITE_URL || "https://kaidyforbesreality.vercel.app").replace(/\/$/, "")
}

function transporter() {
  if (!g._kfMailer) {
    const port = Number(process.env.SMTP_PORT || 465)
    g._kfMailer = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port,
      secure: port === 465,
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    })
  }
  return g._kfMailer
}

export function hasMailer() {
  return Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS)
}

const esc = (s: unknown) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!)

/** Branded wrapper shared by both emails. Table layout so it renders in Outlook too. */
function layout(title: string, inner: string) {
  return `<!doctype html><html><body style="margin:0;background:#F8F3EA;font-family:Helvetica,Arial,sans-serif;color:#0F1D38">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F8F3EA;padding:32px 12px"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff">
<tr><td style="background:#0F1D38;padding:28px 36px;border-bottom:3px solid #C9A15A">
<div style="font-family:Georgia,serif;font-style:italic;font-size:26px;color:#E7CC8F">Kaidy Forbes</div>
<div style="font-size:10px;letter-spacing:4px;color:#ffffff;opacity:.7;margin-top:4px">REALTOR® · ${esc(SITE.brokerage).toUpperCase()}</div>
</td></tr>
<tr><td style="padding:36px">
<h1 style="margin:0 0 18px;font-size:22px;line-height:1.3;color:#0F1D38">${esc(title)}</h1>
${inner}
</td></tr>
<tr><td style="background:#F8F3EA;padding:20px 36px;font-size:12px;color:#5B6275;line-height:1.6">
${esc(SITE.agent)}, ${esc(SITE.title)} · ${esc(SITE.brokerage)}<br>${esc(SITE.office.street)}, ${esc(SITE.office.city)}<br>
<a href="${esc(SITE.phoneHref)}" style="color:#A47F3C">${esc(SITE.phone)}</a> · <a href="mailto:${esc(SITE.email)}" style="color:#A47F3C">${esc(SITE.email)}</a>
</td></tr></table></td></tr></table></body></html>`
}

function rows(fields: [string, unknown][]) {
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-top:1px solid #E6DCC8;font-size:14px">${fields
    .filter(([, v]) => v !== undefined && v !== null && String(v).trim() !== "")
    .map(
      ([k, v]) =>
        `<tr><td style="padding:10px 12px 10px 0;border-bottom:1px solid #E6DCC8;color:#5B6275;width:38%;vertical-align:top">${esc(k)}</td><td style="padding:10px 0;border-bottom:1px solid #E6DCC8;white-space:pre-line">${esc(v)}</td></tr>`
    )
    .join("")}</table>`
}

export type LeadForMail = {
  id: string
  type: "contact" | "valuation"
  name: string
  email: string
  phone?: string
  fields: [string, unknown][]
}

/** Thank-you email to the person who filled in the form. */
function customerMail(lead: LeadForMail) {
  const first = lead.name.split(" ")[0]
  const isValuation = lead.type === "valuation"
  const title = isValuation ? `Thanks, ${first}. Your valuation is in the works.` : `Thanks for reaching out, ${first}.`
  const body = isValuation
    ? `<p style="font-size:15px;line-height:1.7">I've received the details about your home and I'm already pulling recent sales nearby. You'll hear from me within one business day with a clear value range and how I got there.</p>`
    : `<p style="font-size:15px;line-height:1.7">I've received your message and will get back to you within one business day. If it's urgent, call or text me at <a href="${esc(SITE.phoneHref)}" style="color:#A47F3C">${esc(SITE.phone)}</a>.</p>`
  return {
    subject: isValuation ? "Your home valuation request | Kaidy Forbes" : "Thanks for your message | Kaidy Forbes",
    html: layout(
      title,
      `${body}<p style="font-size:13px;color:#5B6275;margin:26px 0 10px">Here's what you sent me:</p>${rows(lead.fields)}
<p style="font-size:15px;line-height:1.7;margin-top:26px">Talk soon,<br><span style="font-family:Georgia,serif;font-style:italic;font-size:20px;color:#A47F3C">Kaidy</span></p>`
    ),
  }
}

/** Notification to the site owner with every detail and a link to the admin panel. */
function adminMail(lead: LeadForMail) {
  const label = lead.type === "valuation" ? "New home valuation request" : "New website enquiry"
  return {
    subject: `${label}: ${lead.name}`,
    html: layout(
      label,
      `${rows([["Name", lead.name], ["Email", lead.email], ["Phone", lead.phone], ...lead.fields])}
<p style="margin-top:28px"><a href="${siteUrl()}/admin/leads?id=${esc(lead.id)}" style="display:inline-block;background:#0F1D38;color:#E7CC8F;padding:13px 24px;text-decoration:none;font-size:13px;letter-spacing:2px;font-weight:bold">OPEN IN ADMIN PANEL</a></p>`
    ),
  }
}

/** Sends both emails. Never throws: a mail outage must not lose the lead, which is already saved. */
export async function sendLeadEmails(lead: LeadForMail) {
  if (!hasMailer()) return { customer: false, admin: false }
  const from = process.env.MAIL_FROM || `${SITE.name} <${process.env.SMTP_USER}>`
  const adminTo = process.env.ADMIN_NOTIFY_EMAIL || process.env.ADMIN_EMAIL || SITE.email
  const c = customerMail(lead)
  const a = adminMail(lead)
  const [customer, admin] = await Promise.allSettled([
    lead.email
      ? transporter().sendMail({ from, to: lead.email, replyTo: adminTo, subject: c.subject, html: c.html })
      : Promise.reject(new Error("No email address given")),
    transporter().sendMail({ from, to: adminTo, replyTo: lead.email || undefined, subject: a.subject, html: a.html }),
  ])
  if (customer.status === "rejected" && lead.email) console.error("Customer email failed:", customer.reason)
  if (admin.status === "rejected") console.error("Admin email failed:", admin.reason)
  return { customer: customer.status === "fulfilled", admin: admin.status === "fulfilled" }
}
