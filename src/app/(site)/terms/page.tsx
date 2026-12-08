import type { Metadata } from "next"
import { LegalPage } from "@/components/legal/LegalPage"
import { PRIVACY, TERMS } from "@/data/legal"

export const metadata: Metadata = {
  title: TERMS.title,
  description: TERMS.description,
  alternates: { canonical: TERMS.slug },
  openGraph: { title: `${TERMS.title} | Kaidy Forbes Realty`, description: TERMS.description, url: TERMS.slug },
}

export default function TermsPage() {
  return <LegalPage doc={TERMS} lead="Terms &" accent="Conditions." other={{ href: PRIVACY.slug, label: PRIVACY.title }} />
}
