import { Phone } from "lucide-react"
import { SITE } from "@/data/content"

/** Fixed call shortcut: ink circle with a brass ring that pulses. */
export function FloatingCall() {
  return (
    <a
      href={SITE.phoneHref}
      aria-label={`Call Kaidy at ${SITE.phone}`}
      className="kf-floating-call group fixed bottom-5 right-5 z-50 flex items-center gap-3"
    >
      <span className="hidden translate-x-2 bg-white px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-ink opacity-0 shadow-lg transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 sm:block">
        Call {SITE.phone}
      </span>
      <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-ink shadow-xl transition-colors duration-300 group-hover:bg-brass">
        <span aria-hidden className="absolute inset-0 animate-ping rounded-full border border-brass [animation-duration:2.8s]" />
        <Phone className="h-5 w-5 text-white" aria-hidden />
      </span>
    </a>
  )
}
