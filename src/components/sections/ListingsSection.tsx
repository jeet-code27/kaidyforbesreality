import Image from "next/image"
import { CalendarCheck, CircleCheck, FileText, KeyRound, MapPin } from "lucide-react"
import { Reveal } from "@/components/ui/Reveal"
import { SectionLabel } from "@/components/ui/SectionLabel"
import { Badge } from "@/components/ui/Badge"
import { ButtonLink } from "@/components/ui/Button"
import { Icon } from "@/components/ui/Icon"
import { FEATURED_LISTING as L, RENTAL as R } from "@/data/content"

export function ListingsSection() {
  return (
    <section id="listings" className="py-24 bg-muted border-y-2 border-foreground relative overflow-hidden scroll-mt-20">
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.05]"
        style={{ backgroundImage: "radial-gradient(#0B1A33 1px, transparent 1px)", backgroundSize: "24px 24px" }}
      />
      <div className="container mx-auto px-4 md:px-6 relative">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <Reveal className="flex flex-col gap-4">
            <SectionLabel color="pink">Listings</SectionLabel>
            <h2 className="font-heading text-4xl md:text-5xl font-extrabold tracking-tight">
              Properties I&apos;m <span className="font-serif italic">representing</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-lg text-muted-foreground max-w-md">
              An income property in Boston for investors, and a move-in-ready rental for your next home.
            </p>
          </Reveal>
        </div>

        {/* Featured sale listing */}
        <Reveal>
          <article className="grid grid-cols-1 lg:grid-cols-[1.15fr_1fr] bg-card border-4 border-foreground rounded-3xl overflow-hidden shadow-pop-lg">
            <div className="relative min-h-[320px] lg:min-h-full group overflow-hidden border-b-4 lg:border-b-0 lg:border-r-4 border-foreground">
              <Image
                src={L.image}
                alt={`Front of ${L.address}, ${L.city}, a three-story multifamily`}
                fill
                sizes="(max-width: 1024px) 100vw, 640px"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/10 to-transparent" />
              <div className="absolute top-5 left-5 flex flex-wrap gap-2">
                <Badge color="gold">{L.tag}</Badge>
                <Badge color="pink">{L.stats[3].value} Cap Rate</Badge>
              </div>
              <div className="absolute bottom-5 left-5 right-5 text-white">
                <p className="flex items-center gap-1.5 text-sm font-semibold text-white/80">
                  <MapPin className="h-4 w-4 text-accent" aria-hidden /> {L.neighborhood}, Boston
                </p>
                <h3 className="font-heading text-3xl md:text-4xl font-extrabold">{L.address}</h3>
                <p className="font-semibold">{L.city}</p>
              </div>
            </div>

            <div className="p-6 md:p-10 flex flex-col gap-6">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="text-sm font-bold uppercase tracking-[0.2em] text-muted-foreground">{L.headline}</p>
                  <p className="font-heading text-4xl md:text-5xl font-extrabold tracking-tight">{L.price}</p>
                </div>
                <span className="rounded-md border-2 border-foreground bg-tertiary px-3 py-1 text-sm font-bold">
                  MLS # {L.mls}
                </span>
              </div>

              <dl className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {L.stats.map((s) => (
                  <div
                    key={s.label}
                    className="rounded-xl border-2 border-foreground bg-background p-3 text-center hover:bg-accent transition-colors"
                  >
                    <Icon name={s.icon} className="h-6 w-6 mx-auto text-foreground" />
                    <dd className="font-heading text-2xl font-extrabold mt-1">{s.value}</dd>
                    <dt className="text-xs font-bold uppercase tracking-wider text-muted-foreground">{s.label}</dt>
                  </div>
                ))}
              </dl>

              <ul className="flex flex-col gap-2.5">
                {L.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 font-medium">
                    <CircleCheck className="h-5 w-5 text-accent shrink-0 mt-0.5 fill-navy" aria-hidden />
                    {f}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-3 pt-2 mt-auto">
                <ButtonLink href="#contact" showArrow>
                  <CalendarCheck className="h-4 w-4 inline -mt-0.5 mr-1" aria-hidden />
                  Request a Private Showing
                </ButtonLink>
                <ButtonLink href="#contact" variant="secondary">
                  <FileText className="h-4 w-4 inline -mt-0.5 mr-1" aria-hidden />
                  Get the Rent Roll
                </ButtonLink>
              </div>
            </div>
          </article>
        </Reveal>

        {/* Rental + flyer */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.3fr_1fr] gap-8 mt-10">
          <Reveal delay={0.05}>
            <article className="h-full bg-navy text-white border-4 border-foreground rounded-3xl p-6 md:p-10 shadow-pop-gold relative overflow-hidden">
              <div aria-hidden className="absolute -top-16 -right-16 w-56 h-56 rounded-full bg-accent/20 blur-2xl" />
              <div className="relative flex flex-col gap-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <Badge color="mint">
                    <KeyRound className="h-3.5 w-3.5" aria-hidden /> {R.tag}
                  </Badge>
                  <span className="text-sm text-white/60 font-semibold">Photos coming soon</span>
                </div>
                <div>
                  <h3 className="font-heading text-3xl font-extrabold">{R.title}</h3>
                  <p className="mt-1">
                    <span className="font-heading text-5xl font-extrabold text-gold-foil">{R.price}</span>
                    <span className="text-white/70 font-semibold ml-1">{R.period}</span>
                  </p>
                </div>

                <div className="flex flex-wrap gap-3">
                  {R.stats.map((s) => (
                    <div key={s.label} className="flex items-center gap-2 rounded-full border-2 border-accent px-4 py-2 font-bold">
                      <Icon name={s.icon} className="h-5 w-5 text-accent" /> {s.value} {s.label}
                    </div>
                  ))}
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-sm font-bold uppercase tracking-[0.2em] text-accent mb-3">Included</h4>
                    <ul className="flex flex-col gap-2">
                      {R.amenities.map((a) => (
                        <li key={a.label} className="flex items-center gap-2.5 text-white/90">
                          <Icon name={a.icon} className="h-4 w-4 text-accent" /> {a.label}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold uppercase tracking-[0.2em] text-accent mb-3">Utilities</h4>
                    <ul className="flex flex-col gap-2">
                      {R.utilities.map((u) => (
                        <li key={u.label} className="flex items-center gap-2.5 text-white/90">
                          <Icon name={u.icon} className="h-4 w-4 text-accent" />
                          <span>
                            <span className="font-bold">{u.label}:</span> {u.who}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 pt-2">
                  <ButtonLink href="#contact" variant="light" showArrow>
                    Schedule a Viewing
                  </ButtonLink>
                </div>
              </div>
            </article>
          </Reveal>

          <Reveal delay={0.12}>
            <a
              href={L.flyer}
              target="_blank"
              rel="noopener noreferrer"
              className="group block h-full bg-card border-4 border-foreground rounded-3xl overflow-hidden shadow-pop hover:-rotate-1 hover:scale-[1.02] transition-transform duration-300"
            >
              <div className="relative aspect-[1199/1312]">
                <Image
                  src={L.flyer}
                  alt={`Listing flyer for ${L.address}, ${L.city}`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 480px"
                  className="object-cover"
                />
              </div>
              <div className="px-5 py-4 border-t-4 border-foreground flex items-center justify-between font-bold">
                View the full listing flyer
                <span className="transition-transform group-hover:translate-x-1" aria-hidden>
                  →
                </span>
              </div>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
