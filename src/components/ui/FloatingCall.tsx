import { MessageSquare, Phone } from "lucide-react"
import { SITE } from "@/data/content"

/** Fixed call + text shortcut. */
export function FloatingCall() {
  return (
    <aside aria-label="Contact Kaidy" className="group fixed bottom-5 right-5 z-50 flex items-center gap-2.5">
      <a
        href={SITE.smsHref}
        className="hidden items-center gap-2 rounded-full border border-accent/30 bg-navy/90 px-4 py-2.5 text-sm font-semibold text-white shadow-lift backdrop-blur-md transition-all duration-300 hover:border-accent sm:inline-flex group-hover:-translate-x-1"
      >
        <MessageSquare className="h-4 w-4 text-accent" aria-hidden />
        Text Kaidy
      </a>
      <a
        href={SITE.phoneHref}
        aria-label={`Call Kaidy at ${SITE.phone}`}
        className="relative flex h-14 w-14 items-center justify-center rounded-full bg-gold-foil shadow-gold transition-transform duration-300 hover:scale-110 md:h-16 md:w-16"
      >
        <span aria-hidden className="absolute inset-0 animate-ping rounded-full bg-accent/40 [animation-duration:2.5s]" />
        <Phone className="relative h-6 w-6 text-navy md:h-7 md:w-7" aria-hidden />
      </a>
    </aside>
  )
}
