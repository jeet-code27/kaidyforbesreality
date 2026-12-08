import type { MetadataRoute } from "next"
import { SITE } from "@/data/content"
import { getPublishedPosts } from "@/lib/server/blog"

/** Every public page plus each published blog post. Refreshes whenever a post is saved. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getPublishedPosts()
  const pages: MetadataRoute.Sitemap = [
    { url: SITE.url, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE.url}/home-value`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE.url}/services`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE.url}/about`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE.url}/blog`, changeFrequency: "weekly", priority: 0.7 },
    { url: `${SITE.url}/privacy-policy`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${SITE.url}/terms`, changeFrequency: "yearly", priority: 0.2 },
  ]
  return pages.concat(
    posts.map((p) => ({
      url: `${SITE.url}/blog/${p.slug}`,
      lastModified: p.publishedAt ? new Date(p.publishedAt) : undefined,
      changeFrequency: "monthly" as const,
      priority: 0.6,
      ...(p.featuredImage ? { images: [p.featuredImage.startsWith("/") ? SITE.url + p.featuredImage : p.featuredImage] } : {}),
    }))
  )
}
