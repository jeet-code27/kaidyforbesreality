import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import type { PostSummary } from "@/lib/server/blog"
import { cn } from "@/lib/utils"

export const fmtPostDate = (iso: string | null) =>
  iso ? new Date(iso).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "America/New_York" }) : ""

export function PostCard({ post, featured = false }: { post: PostSummary; featured?: boolean }) {
  return (
    <Link href={`/blog/${post.slug}`} className={cn("group flex h-full flex-col", featured && "lg:grid lg:grid-cols-2 lg:items-center lg:gap-12")}>
      <div className="relative aspect-[16/10] overflow-hidden bg-navy">
        {post.featuredImage ? (
          // Images can come from uploads or any https link, so a plain img keeps this flexible.
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={post.featuredImage}
            alt={post.featuredImageAlt || post.title}
            loading={featured ? "eager" : "lazy"}
            className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-[radial-gradient(ellipse_at_20%_0%,var(--navy-soft),var(--navy))]">
            <span className="font-display text-5xl italic text-gold-light/80">Kaidy Forbes</span>
          </div>
        )}
      </div>
      <div className={cn("flex flex-1 flex-col pt-6", featured && "lg:pt-0")}>
        <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-semibold uppercase tracking-[0.25em] text-gold-dark">
          {post.tags[0] && <span>{post.tags[0]}</span>}
          {post.tags[0] && <span aria-hidden className="h-px w-5 bg-current" />}
          <span className="text-muted-foreground">{post.readingMinutes} min read</span>
        </p>
        <h2 className={cn("mt-3 font-body font-semibold tracking-[-0.015em] text-navy transition-colors group-hover:text-gold-dark", featured ? "text-3xl md:text-4xl" : "text-xl md:text-2xl")}>
          {post.title}
        </h2>
        {post.excerpt && <p className={cn("mt-3 leading-relaxed text-muted-foreground", featured ? "text-lg" : "line-clamp-3")}>{post.excerpt}</p>}
        <p className="mt-auto flex items-center justify-between gap-4 pt-6 text-sm text-muted-foreground">
          <time dateTime={post.publishedAt ?? undefined}>{fmtPostDate(post.publishedAt)}</time>
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/50 text-gold-dark transition-colors group-hover:bg-navy group-hover:text-gold-light">
            <ArrowUpRight className="h-4 w-4" aria-hidden />
          </span>
        </p>
      </div>
    </Link>
  )
}
