import { ABOUT, AREAS, FEATURED_LISTING, HOME_VALUE, RENTAL, SERVICES, SERVICES_PAGE, SITE } from "@/data/content"
import { getPublishedPosts } from "@/lib/server/blog"

/**
 * /llms.txt: a plain-language summary of the site for AI assistants
 * (ChatGPT, Claude, Perplexity, Gemini...), following the llmstxt.org format.
 * Built from the same content as the pages, so it never goes out of date.
 */
export async function GET() {
  const posts = await getPublishedPosts()
  const u = (path: string) => `${SITE.url}${path}`
  const faqs = [...SERVICES_PAGE.faq.items, ...HOME_VALUE.faq]

  const body = `# ${SITE.name}

> ${SITE.agent} is a licensed ${SITE.title} in Massachusetts with ${SITE.brokerage}, based in ${SITE.homeBase}. She helps clients buy, sell, rent and invest in real estate across Massachusetts, from Bristol County to Boston, with a focus on straight numbers: what a home is worth, what it will rent for and what it costs to carry.

## Contact
- Agent: ${SITE.agent}, ${SITE.title}
- Massachusetts real estate salesperson license: #${SITE.license}
- Brokerage: ${SITE.brokerage}, ${SITE.office.street}, ${SITE.office.city}
- Phone / text: ${SITE.phone}
- Email: ${SITE.email}
- Website: ${SITE.url}
- Areas served: ${AREAS.towns.join(", ")}
- Specialties: ${ABOUT.specialties.join(", ")}

## Main pages
- [Home](${u("/")}): Overview of Kaidy's services, current listings, investor guidance and contact form.
- [About Kaidy Forbes](${u("/about")}): Background, approach and the clients she works with.
- [Real estate services](${u("/services")}): Buying, selling, multifamily investing, rentals, landlord leasing and home valuations.
- [Free home valuation](${u("/home-value")}): Request a free, no-obligation sale or rental valuation, plus a seller net sheet calculator.
- [Blog](${u("/blog")}): Massachusetts market tips and guides for buyers, sellers and investors.

## Services
${SERVICES.map((s) => `- ${s.title}: ${s.body}`).join("\n")}

## Current listings
- For sale: ${FEATURED_LISTING.address}, ${FEATURED_LISTING.city} (${FEATURED_LISTING.neighborhood}), ${FEATURED_LISTING.price}, MLS #${FEATURED_LISTING.mls}. ${FEATURED_LISTING.stats.map((s) => `${s.value} ${s.label.toLowerCase()}`).join(", ")}. ${FEATURED_LISTING.features.join("; ")}.
- For rent: ${RENTAL.title}, ${RENTAL.price}${RENTAL.period}. ${RENTAL.amenities.map((a) => a.label).join(", ")}. ${RENTAL.utilities.map((x) => `${x.label}: ${x.who.toLowerCase()}`).join("; ")}.
Listings change often; contact Kaidy to confirm availability.
${
  posts.length
    ? `
## Blog posts
${posts.map((p) => `- [${p.title}](${u(`/blog/${p.slug}`)})${p.excerpt ? `: ${p.excerpt}` : ""}`).join("\n")}
`
    : ""
}
## Frequently asked questions
${faqs.map((f) => `### ${f.q}\n${f.a}`).join("\n\n")}

## Optional
- [Privacy Policy](${u("/privacy-policy")}): How personal information from the site, calls and texts is used and protected.
- [Terms and Conditions](${u("/terms")}): Site terms, listing, valuation and investment disclaimers, and fair housing statement.
- [Sitemap](${u("/sitemap.xml")})
`

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  })
}
