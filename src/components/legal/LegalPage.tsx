import Link from "next/link"
import { PageHero } from "@/components/sections/PageHero"
import { MoodTitle } from "@/components/ui/MoodTitle"
import { SITE } from "@/data/content"
import type { LegalBlock, LegalDoc } from "@/data/legal"

const anchor = (heading: string) =>
  heading
    .toLowerCase()
    .replace(/^\d+\.\s*/, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")

function Block({ block }: { block: LegalBlock }) {
  if (typeof block === "string") return <p>{block}</p>
  if ("list" in block)
    return (
      <ul>
        {block.list.map((item, i) => (
          <li key={i}>
            {Array.isArray(item) ? (
              <>
                <strong>{item[0]}</strong> {item[1]}
              </>
            ) : (
              item
            )}
          </li>
        ))}
      </ul>
    )
  return (
    <p>
      <strong>{block.lead}</strong>
      {block.text ? ` ${block.text}` : null}
    </p>
  )
}

/** Shared layout for the Privacy Policy and Terms pages: hero, contents list and readable text. */
export function LegalPage({ doc, lead, accent, other }: { doc: LegalDoc; lead: string; accent: string; other: { href: string; label: string } }) {
  return (
    <>
      <PageHero crumb={doc.title} eyebrow="Legal" title={<MoodTitle as="h1" size="xl" tone="light" lead={lead} accent={accent} />}>
        <p className="text-sm text-white/70">
          Effective {doc.effective} · {SITE.agent}, MA License #{SITE.license}
        </p>
      </PageHero>

      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-12 px-5 md:px-10 lg:grid-cols-12">
          <aside className="lg:col-span-4">
            <nav aria-label="On this page" className="lg:sticky lg:top-28">
              <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-gold-dark">On this page</p>
              <ol className="mt-5 flex flex-col gap-2.5 border-l border-hairline text-sm">
                {doc.sections.map((s) => (
                  <li key={s.heading}>
                    <a href={`#${anchor(s.heading)}`} className="-ml-px block border-l border-transparent pl-4 text-muted-foreground transition-colors hover:border-gold hover:text-navy">
                      {s.heading}
                    </a>
                  </li>
                ))}
              </ol>
              <Link href={other.href} className="mt-8 inline-block pl-4 text-sm font-semibold text-gold-dark hover:text-navy">
                Read our {other.label} →
              </Link>
            </nav>
          </aside>

          <article className="kf-prose lg:col-span-8">
            <p className="text-lg">{doc.intro}</p>
            {doc.sections.map((s) => (
              <section key={s.heading} id={anchor(s.heading)} className="scroll-mt-28 [&>*+*]:mt-[1.1em]">
                <h2>{s.heading}</h2>
                {s.blocks.map((b, i) => (
                  <Block key={i} block={b} />
                ))}
              </section>
            ))}
          </article>
        </div>
      </section>
    </>
  )
}
