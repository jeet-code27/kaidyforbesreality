import { MessageSquare, Phone } from "lucide-react"
import { SITE } from "@/data/content"

/** Fixed call + text shortcut, styled like Shay's floating WhatsApp button. */
export function FloatingCall() {
  return (
    <aside aria-label="Contact Kaidy" className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 group">
      <a
        href={SITE.smsHref}
        className="hidden sm:inline-flex items-center gap-2 bg-white text-foreground font-heading font-bold text-sm px-4 py-2 rounded-full border-2 border-foreground shadow-[3px_3px_0px_0px_#0B1A33] transition-all duration-300 group-hover:-translate-x-1 group-hover:-translate-y-0.5 group-hover:shadow-[5px_5px_0px_0px_#0B1A33]"
      >
        <span className="relative flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-accent border border-foreground" />
        </span>
        <MessageSquare className="h-4 w-4" aria-hidden />
        Text Kaidy
      </a>
      <a
        href={SITE.phoneHref}
        aria-label={`Call Kaidy at ${SITE.phone}`}
        className="relative w-14 h-14 md:w-16 md:h-16 rounded-full bg-accent border-2 border-foreground shadow-[4px_4px_0px_0px_#0B1A33] flex items-center justify-center transition-all duration-300 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_0px_#0B1A33] active:translate-x-0 active:translate-y-0 active:shadow-[2px_2px_0px_0px_#0B1A33] group-hover:scale-105"
      >
        <Phone className="w-6 h-6 md:w-7 md:h-7 text-navy transition-transform duration-300 group-hover:rotate-12" aria-hidden />
      </a>
    </aside>
  )
}
