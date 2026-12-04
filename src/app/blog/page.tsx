import type { Metadata } from "next"
import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { PageHero } from "@/components/sections/PageHero"
import { ContactSection } from "@/components/sections/ContactSection"
import { PostCard } from "@/components/blog/PostCard"
import { Reveal } from "@/components/ui/Reveal"
import { ButtonLink } from "@/components/ui/Button"
import { MoodTitle } from "@/components/ui/MoodTitle"
import { getPublishedPosts } from "@/lib/server/blog"

export const metadata: Metadata = {
  title: "Real Estate Blog: Massachusetts Market Tips & Guides",
  description: "Buying, selling and investing advice for Massachusetts from Kaidy Forbes, REALTOR® with Keller Williams Elite.",
  alternates: { canonical: "/blog" },
  openGraph: {
    title: "The Kaidy Forbes Blog | Massachusetts Real Estate",
    description: "Buying, selling and investing advice for Massachusetts from Kaidy Forbes, REALTOR®.",
    url: "/blog",
  },
}

export default async function BlogPage() {
  const posts = await getPublishedPosts()
  const [first, ...rest] = posts

  return (
    <>
      <Navbar />
      <main className="flex-1 overflow-x-clip">
        <PageHero crumb="Blog" eyebrow="Insights & Guides" title={<MoodTitle as="h1" size="xl" tone="light" lead="Notes from the" accent="market." />}>
          <p className="max-w-md text-lg leading-relaxed text-white/75">
            Straight answers on buying, selling and investing in Massachusetts, from someone who works these deals every week.
          </p>
        </PageHero>

        <section className="bg-white py-20 md:py-28">
          <div className="mx-auto max-w-[1400px] px-5 md:px-10">
            {!first ? (
              <Reveal className="mx-auto max-w-xl py-10 text-center">
                <MoodTitle lead="First articles are" accent="on the way." size="md" />
                <p className="mt-5 leading-relaxed text-muted-foreground">Check back soon. In the meantime, find out what your home is worth or send Kaidy a question.</p>
                <div className="mt-8 flex flex-wrap justify-center gap-4">
                  <ButtonLink href="/home-value" showArrow>
                    Free Home Valuation
                  </ButtonLink>
                  <ButtonLink href="#contact" variant="outline">
                    Ask a Question
                  </ButtonLink>
                </div>
              </Reveal>
            ) : (
              <>
                <Reveal>
                  <PostCard post={first} featured />
                </Reveal>
                {rest.length > 0 && (
                  <div className="mt-20 grid grid-cols-1 gap-x-8 gap-y-16 border-t border-hairline pt-16 md:grid-cols-2 xl:grid-cols-3">
                    {rest.map((p, i) => (
                      <Reveal key={p.slug} delay={0.05 * (i % 3)}>
                        <PostCard post={p} />
                      </Reveal>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        </section>

        <ContactSection />
      </main>
      <Footer />
    </>
  )
}
