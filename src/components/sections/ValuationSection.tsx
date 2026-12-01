import { Calculator } from "lucide-react"
import { Reveal } from "@/components/ui/Reveal"
import { ButtonLink } from "@/components/ui/Button"
import { VALUATION } from "@/data/content"

export function ValuationSection() {
  return (
    <section className="py-24" aria-labelledby="valuation-heading">
      <div className="container mx-auto px-4 md:px-6">
        <Reveal>
          <div className="relative bg-accent border-4 border-foreground rounded-3xl p-8 md:p-14 shadow-pop-lg overflow-hidden">
            <div
              aria-hidden
              className="absolute inset-0 opacity-15"
              style={{ backgroundImage: "radial-gradient(#0B1A33 1.5px, transparent 1.5px)", backgroundSize: "22px 22px" }}
            />
            <div aria-hidden className="absolute -right-10 -bottom-10 w-64 h-64 rounded-full bg-white/30 border-4 border-foreground" />
            <div className="relative grid grid-cols-1 md:grid-cols-[auto_1fr_auto] gap-8 items-center">
              <div className="hidden md:flex w-24 h-24 rounded-2xl bg-navy border-2 border-foreground items-center justify-center rotate-[-6deg] shadow-[4px_4px_0px_0px_#FFFFFF]">
                <Calculator className="h-12 w-12 text-accent" aria-hidden />
              </div>
              <div>
                <h2 id="valuation-heading" className="font-heading text-3xl md:text-5xl font-extrabold tracking-tight text-navy">
                  {VALUATION.heading}
                </h2>
                <p className="mt-3 text-lg text-navy/80 max-w-2xl font-medium">{VALUATION.body}</p>
              </div>
              <ButtonLink href="#contact" variant="dark" showArrow className="justify-self-start">
                {VALUATION.cta}
              </ButtonLink>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
