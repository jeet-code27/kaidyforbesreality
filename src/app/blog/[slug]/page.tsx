import type { Metadata } from "next"
import { Suspense } from "react"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ChevronRight, Plus } from "lucide-react"
import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { ContactSection } from "@/components/sections/ContactSection"
import { PostCard, fmtPostDate } from "@/components/blog/PostCard"
import { ButtonLink } from "@/components/ui/Button"
import { GoldArc, GoldRule } from "@/components/ui/GoldArc"
import { Eyebrow, MoodTitle } from "@/components/ui/MoodTitle"
import { getPost, getPublishedPosts } from "@/lib/server/blog"
import { autoSchema, jsonLd } from "@/lib/blog-schema"
import { SITE } from "@/data/content"

/** Prerender every published post; any post published later renders on its first visit. */
export async function generateStaticParams() {
  const posts = await getPublishedPosts()
  // Cache Components needs at least one entry; this placeholder simply 404s.
  return posts.length ? posts.map((p) => ({ slug: p.slug })) : [{ slug: "coming-soon" }]
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params
  const post = await getPost(slug)
  if (!post) return { title: "Post not found", robots: { index: false } }
  const title = post.metaTitle || post.title
  const description = post.metaDescription || post.excerpt || undefined
  const image = post.featuredImage ? [{ url: post.featuredImage, alt: post.featuredImageAlt || post.title }] : undefined
  return {
    // The root template adds " | Kaidy Forbes Realty"; a custom meta title is used exactly as written.
    title: post.metaTitle ? { absolute: post.metaTitle } : title,
    description,
    keywords: [post.keywords, ...post.tags].filter(Boolean).join(", ") || undefined,
    authors: [{ name: post.author }],
    alternates: { canonical: post.canonicalUrl || `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title,
      description,
      url: `/blog/${post.slug}`,
      images: image,
      publishedTime: post.publishedAt ?? undefined,
      modifiedTime: post.updatedAt ?? undefined,
      authors: [post.author],
      tags: post.tags,
    },
    twitter: { card: post.featuredImage ? "summary_large_image" : "summary", title, description, images: post.featuredImage ? [post.featuredImage] : undefined },
  }
}

export default function BlogPostPage({ params }: PageProps<"/blog/[slug]">) {
  return (
    <>
      <Navbar />
      <main className="flex-1 overflow-x-clip">
        <Suspense fallback={<ArticleSkeleton />}>
          <Article params={params} />
        </Suspense>
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}

async function Article({ params }: { params: PageProps<"/blog/[slug]">["params"] }) {
  const { slug } = await params
  const post = await getPost(slug)
  if (!post) notFound()

  const related = (await getPublishedPosts()).filter((p) => p.slug !== post.slug).slice(0, 3)

  let custom: unknown = null
  try {
    custom = post.customSchema.trim() ? JSON.parse(post.customSchema) : null
  } catch {}

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(autoSchema(post)) }} />
      {custom ? <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(custom) }} /> : null}

      {/* Header */}
      <section className="relative overflow-clip bg-navy pt-[88px] text-white">
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_15%_0%,var(--navy-soft),transparent_60%)]" />
        <GoldArc className="-right-40 -top-40 h-[34rem] w-[34rem] opacity-60" />
        <div className="relative mx-auto max-w-4xl px-5 pb-16 pt-12 md:px-10 md:pb-24 lg:pt-16">
          <nav aria-label="Breadcrumb" className="mb-10 flex items-center gap-2 text-xs text-white/55">
            <Link href="/" className="link-underline hover:text-white">
              Home
            </Link>
            <ChevronRight className="h-3 w-3" aria-hidden />
            <Link href="/blog" className="link-underline hover:text-white">
              Blog
            </Link>
            <ChevronRight className="h-3 w-3" aria-hidden />
            <span aria-current="page" className="truncate text-white/85">
              {post.title}
            </span>
          </nav>
          {post.tags.length > 0 && <Eyebrow tone="light">{post.tags.slice(0, 2).join(" · ")}</Eyebrow>}
          <h1 className="mood-heading mt-6 text-4xl text-white sm:text-5xl xl:text-6xl">{post.title}</h1>
          <GoldRule className="mt-8" />
          <div className="mt-8 flex items-center gap-4">
            <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full ring-2 ring-gold">
              <Image src="/images/kaidy-forbes-realtor.webp" alt="" fill sizes="48px" className="object-cover object-top" />
            </span>
            <p className="text-sm leading-snug text-white/70">
              <span className="font-semibold text-white">{post.author}</span>
              <br />
              <time dateTime={post.publishedAt ?? undefined}>{fmtPostDate(post.publishedAt)}</time> · {post.readingMinutes} min read
            </p>
          </div>
        </div>
      </section>

      {/* Body */}
      <article className="bg-white pb-20 md:pb-28">
        {post.featuredImage && (
          <div className="mx-auto max-w-5xl px-5 md:px-10">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={post.featuredImage}
              alt={post.featuredImageAlt || post.title}
              fetchPriority="high"
              className="aspect-[16/9] w-full object-cover shadow-[0_40px_80px_-40px_rgba(15,29,56,0.5)]"
            />
          </div>
        )}
        <div className="mx-auto max-w-3xl px-5 pt-14 md:px-10 md:pt-20">
          <div className="kf-prose" dangerouslySetInnerHTML={{ __html: post.html }} />

          {post.faqs.length > 0 && (
            <section className="mt-20" aria-labelledby="faq-heading">
              <Eyebrow>Questions</Eyebrow>
              <h2 id="faq-heading" className="mood-heading mt-5 text-3xl text-navy sm:text-4xl">
                Frequently asked <em className="mood-accent text-gold-foil">questions.</em>
              </h2>
              <div className="mt-10 border-t border-navy">
                {post.faqs.map((f) => (
                  <details key={f.q} className="group border-b border-hairline">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 font-body text-lg font-semibold text-navy [&::-webkit-details-marker]:hidden">
                      {f.q}
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gold/50 text-gold-dark transition-all duration-300 group-open:rotate-45 group-open:bg-navy group-open:text-gold-light">
                        <Plus className="h-4 w-4" aria-hidden />
                      </span>
                    </summary>
                    <p className="whitespace-pre-line pb-6 leading-relaxed text-muted-foreground">{f.a}</p>
                  </details>
                ))}
              </div>
            </section>
          )}

          {/* Author box */}
          <aside className="relative mt-20 overflow-hidden bg-navy p-8 text-white md:p-10">
            <GoldArc className="-right-20 -top-20 h-56 w-56 opacity-50" />
            <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center">
              <span className="relative h-20 w-20 shrink-0 overflow-hidden rounded-full ring-2 ring-gold">
                <Image src="/images/kaidy-forbes-realtor.webp" alt="Kaidy Forbes" fill sizes="80px" className="object-cover object-top" />
              </span>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-gold-light">Written by</p>
                <p className="mt-1 text-2xl font-semibold">{SITE.agent}</p>
                <p className="mt-1 text-sm text-white/65">
                  {SITE.title} · {SITE.brokerage}. Helping Massachusetts buyers, sellers and investors.
                </p>
              </div>
            </div>
            <div className="relative mt-8 flex flex-wrap gap-4">
              <ButtonLink href="/home-value" variant="gold" showArrow>
                What&apos;s My Home Worth?
              </ButtonLink>
              <ButtonLink href={SITE.phoneHref} variant="outlineLight">
                Call {SITE.phone}
              </ButtonLink>
            </div>
          </aside>
        </div>
      </article>

      {related.length > 0 && (
        <section className="bg-cream py-20 md:py-28">
          <div className="mx-auto max-w-[1400px] px-5 md:px-10">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <MoodTitle lead="Keep" accent="reading." />
              <Link href="/blog" className="link-underline pb-1 text-[12px] font-semibold uppercase tracking-[0.22em] text-navy">
                All articles
              </Link>
            </div>
            <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2 xl:grid-cols-3">
              {related.map((p) => (
                <PostCard key={p.slug} post={p} />
              ))}
            </div>
          </div>
        </section>
      )}

    </>
  )
}

function ArticleSkeleton() {
  return (
    <>
      <section className="bg-navy pt-[88px]">
        <div className="mx-auto max-w-4xl animate-pulse px-5 pb-24 pt-16 md:px-10">
          <div className="h-3 w-40 rounded bg-white/15" />
          <div className="mt-10 h-12 w-4/5 rounded bg-white/15" />
          <div className="mt-4 h-12 w-3/5 rounded bg-white/15" />
        </div>
      </section>
      <div className="mx-auto max-w-3xl animate-pulse px-5 py-20 md:px-10">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="mt-4 h-4 rounded bg-cream" style={{ width: `${90 - (i % 3) * 12}%` }} />
        ))}
      </div>
    </>
  )
}
