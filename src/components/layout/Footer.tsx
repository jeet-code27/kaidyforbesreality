import Image from "next/image"
import { Mail, MapPin, Phone } from "lucide-react"
import { FOOTER, NAV_LINKS, SITE } from "@/data/content"

export function Footer() {
  return (
    <footer className="bg-navy text-white border-t-4 border-accent relative overflow-hidden">
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.06]"
        style={{ backgroundImage: "radial-gradient(#F6D683 1px, transparent 1px)", backgroundSize: "24px 24px" }}
      />
      <div className="container mx-auto px-4 md:px-6 py-14 relative">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div className="flex flex-col gap-5">
            <Image
              src="/images/kaidy-forbes-signature.jpg"
              alt="Kaidy Forbes, REALTOR"
              width={280}
              height={73}
              className="h-auto w-56"
            />
            <p className="text-white/70 max-w-sm">
              Buying, selling, renting and investing across Massachusetts with straight numbers and a plan.
            </p>
            <Image
              src="/images/kw-elite-logo.jpg"
              alt="Keller Williams Elite"
              width={340}
              height={160}
              className="h-auto w-32 rounded-md"
            />
          </div>

          <div>
            <h3 className="font-heading font-bold text-accent uppercase tracking-[0.2em] text-sm mb-4">Explore</h3>
            <ul className="flex flex-col gap-2">
              {NAV_LINKS.map((l) => (
                <li key={l.name}>
                  <a href={l.href} className="text-white/80 hover:text-accent transition-colors">
                    {l.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-heading font-bold text-accent uppercase tracking-[0.2em] text-sm mb-4">Reach Kaidy</h3>
            <ul className="flex flex-col gap-3 text-white/80">
              <li>
                <a href={SITE.phoneHref} className="flex items-center gap-2 hover:text-accent">
                  <Phone className="h-4 w-4 text-accent" aria-hidden /> {SITE.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${SITE.email}`} className="flex items-center gap-2 hover:text-accent break-all">
                  <Mail className="h-4 w-4 text-accent shrink-0" aria-hidden /> {SITE.email}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-accent mt-1 shrink-0" aria-hidden />
                <span>
                  {SITE.office.name}
                  <br />
                  {SITE.office.street}
                  <br />
                  {SITE.office.city}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/15 flex flex-col md:flex-row gap-3 justify-between text-sm text-white/60">
          <p>
            © 2026 {SITE.name} · {SITE.brokerage}
          </p>
          <p>{FOOTER.disclaimer}</p>
        </div>
      </div>
    </footer>
  )
}
