import type { Metadata } from "next"
import { HeroSection } from "@/components/sections/HeroSection"
import { MarqueeStrip } from "@/components/sections/MarqueeStrip"
import { AboutSection } from "@/components/sections/AboutSection"
import { ListingsSection } from "@/components/sections/ListingsSection"
import { ServicesSection } from "@/components/sections/ServicesSection"
import { InvestorsSection } from "@/components/sections/InvestorsSection"
import { AreasSection } from "@/components/sections/AreasSection"
import { ValuationSection } from "@/components/sections/ValuationSection"
import { ContactSection } from "@/components/sections/ContactSection"
import { AREAS, SITE } from "@/data/content"
import { jsonLd } from "@/lib/blog-schema"

export const metadata: Metadata = {
  alternates: { canonical: "/" },
}

// Tells search engines and AI assistants who Kaidy is, where she works and how to reach her.
const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "RealEstateAgent",
      "@id": `${SITE.url}/#agent`,
      name: SITE.agent,
      alternateName: SITE.name,
      jobTitle: SITE.title,
      hasCredential: {
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "license",
        name: "Massachusetts Real Estate Salesperson License",
        identifier: SITE.license,
        recognizedBy: { "@type": "GovernmentOrganization", name: "Massachusetts Board of Registration of Real Estate Brokers and Salespersons" },
      },
      url: SITE.url,
      image: `${SITE.url}/images/kaidy-forbes-portrait-suit.webp`,
      logo: `${SITE.url}/images/kaidy-forbes-logo-dark.png`,
      telephone: "+1-857-287-7265",
      email: SITE.email,
      address: {
        "@type": "PostalAddress",
        streetAddress: SITE.office.street,
        addressLocality: "Plainville",
        addressRegion: "MA",
        postalCode: "02762",
        addressCountry: "US",
      },
      areaServed: AREAS.towns.filter((t) => t !== "Statewide MA").map((name) => ({ "@type": "Place", name: `${name}, MA` })).concat({ "@type": "Place", name: "Massachusetts" }),
      parentOrganization: { "@type": "RealEstateAgent", name: SITE.brokerage },
      knowsAbout: ["Buying a home", "Selling a home", "Rentals", "Investment property", "Multifamily", "Home valuation"],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE.url}/#website`,
      url: SITE.url,
      name: SITE.name,
      publisher: { "@id": `${SITE.url}/#agent` },
      inLanguage: "en-US",
    },
  ],
}

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />
      <HeroSection />
      <AboutSection />
      <ListingsSection />
      <ServicesSection />
      <InvestorsSection />
      <MarqueeStrip />
      <AreasSection />
      <ValuationSection />
      <ContactSection />
    </>
  )
}
