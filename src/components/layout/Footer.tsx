import Image from "next/image"
import Link from "next/link"
import { FOOTER, NAV_LINKS, SITE } from "@/data/content"

export function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10 pt-20 pb-10">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-5 flex flex-col gap-6">
            <Image src="/images/kaidy-forbes-logo.png" alt="Kaidy Forbes, REALTOR" width={560} height={145} className="h-14 w-auto self-start" />
            <p className="max-w-sm text-white/60 leading-relaxed">
              Buying, selling, renting and investing across Massachusetts, with straight numbers and a plan.
            </p>
            <Image src="/images/kw-elite-logo.png" alt="Keller Williams Elite" width={340} height={142} className="h-12 w-auto self-start" />
          </div>

          <div className="md:col-span-3">
            <h3 className="mb-5 font-body text-[11px] font-semibold uppercase tracking-[0.3em] text-brass-light">Explore</h3>
            <ul className="flex flex-col gap-3">
              {[...NAV_LINKS, { name: "Blog", href: "/blog" }].map((l) => (
                <li key={l.name}>
                  <Link href={l.href} className="link-underline text-white/75 hover:text-white">
                    {l.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="mb-5 font-body text-[11px] font-semibold uppercase tracking-[0.3em] text-brass-light">Contact</h3>
            <ul className="flex flex-col gap-3 text-white/75">
              <li>
                <a href={SITE.phoneHref} className="link-underline font-display text-2xl text-white">
                  {SITE.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${SITE.email}`} className="link-underline break-all hover:text-white">
                  {SITE.email}
                </a>
              </li>
              <li className="leading-relaxed">
                {SITE.office.name}
                <br />
                {SITE.office.street}
                <br />
                {SITE.office.city}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/45 lg:flex-row lg:items-center">
          <p>
            © 2026 {SITE.name} · {SITE.brokerage} · {SITE.agent}, MA Real Estate License #{SITE.license}
          </p>
          <p className="flex flex-wrap gap-x-5 gap-y-2">
            <Link href="/privacy-policy" className="link-underline hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms" className="link-underline hover:text-white">
              Terms &amp; Conditions
            </Link>
          </p>
        </div>
        <p className="mt-3 text-xs text-white/45">{FOOTER.disclaimer}</p>
      </div>
    </footer>
  )
}
