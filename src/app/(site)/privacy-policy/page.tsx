import type { Metadata } from "next"
import { LegalPage } from "@/components/legal/LegalPage"
import { PRIVACY, TERMS } from "@/data/legal"

export const metadata: Metadata = {
  title: PRIVACY.title,
  description: PRIVACY.description,
  alternates: { canonical: PRIVACY.slug },
  openGraph: { title: `${PRIVACY.title} | Kaidy Forbes Realty`, description: PRIVACY.description, url: PRIVACY.slug },
}

export default function PrivacyPolicyPage() {
  return <LegalPage doc={PRIVACY} lead="Privacy" accent="Policy." other={{ href: TERMS.slug, label: TERMS.title }} />
}
