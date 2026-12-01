import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { HeroSection } from "@/components/sections/HeroSection"
import { MarqueeStrip } from "@/components/sections/MarqueeStrip"
import { HighlightsSection } from "@/components/sections/HighlightsSection"
import { AboutSection } from "@/components/sections/AboutSection"
import { ListingsSection } from "@/components/sections/ListingsSection"
import { ServicesSection } from "@/components/sections/ServicesSection"
import { InvestorsSection } from "@/components/sections/InvestorsSection"
import { AreasSection } from "@/components/sections/AreasSection"
import { ValuationSection } from "@/components/sections/ValuationSection"
import { ContactSection } from "@/components/sections/ContactSection"

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1 overflow-x-clip">
        <HeroSection />
        <MarqueeStrip />
        <HighlightsSection />
        <AboutSection />
        <ListingsSection />
        <ServicesSection />
        <InvestorsSection />
        <AreasSection />
        <ValuationSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}
