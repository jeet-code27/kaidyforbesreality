"use client"

import * as React from "react"
import Image from "next/image"
import { Menu, Phone, X } from "lucide-react"
import { AnimatePresence, motion } from "framer-motion"
import { ButtonLink } from "@/components/ui/Button"
import { NAV_LINKS, SITE } from "@/data/content"
import { cn } from "@/lib/utils"

export function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false)
  const [scrolled, setScrolled] = React.useState(false)

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled || isOpen
          ? "bg-navy/95 backdrop-blur-xl py-3 shadow-[0_10px_30px_-15px_rgba(0,0,0,0.6)] border-b border-accent/20"
          : "bg-gradient-to-b from-navy-deep/80 to-transparent py-5"
      )}
    >
      <div className="mx-auto max-w-7xl px-5 md:px-8 flex items-center justify-between gap-6">
        <a href="#top" aria-label="Kaidy Forbes, REALTOR. Back to top" className="shrink-0">
          <Image
            src="/images/kaidy-forbes-logo.png"
            alt="Kaidy Forbes, REALTOR"
            width={560}
            height={145}
            preload
            className={cn(
              "w-auto transition-all duration-500",
              scrolled ? "h-10 md:h-11" : "h-11 md:h-14"
            )}
          />
        </a>

        <nav className="hidden lg:flex items-center gap-9" aria-label="Main">
          {NAV_LINKS.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="group relative text-[13px] font-semibold uppercase tracking-[0.18em] text-white/85 hover:text-accent-light transition-colors"
            >
              {link.name}
              <span className="absolute -bottom-1.5 left-1/2 h-px w-0 -translate-x-1/2 bg-accent transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-5">
          <a href={SITE.phoneHref} className="text-sm font-semibold text-white/80 hover:text-accent-light transition-colors">
            {SITE.phone}
          </a>
          <ButtonLink href="#contact" className="px-6 py-2.5 text-sm">
            <Phone className="h-4 w-4" aria-hidden />
            Book a Call
          </ButtonLink>
        </div>

        <button
          className="lg:hidden flex h-11 w-11 items-center justify-center rounded-full border border-accent/40 text-accent-light"
          onClick={() => setIsOpen((v) => !v)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden overflow-hidden"
          >
            <div className="mx-auto max-w-7xl px-5 pt-6 pb-8 flex flex-col gap-1">
              {NAV_LINKS.map((link, i) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  initial={{ x: -16, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.05 * i }}
                  className="font-serif text-2xl text-white py-2 border-b border-white/10 hover:text-accent-light"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </motion.a>
              ))}
              <ButtonLink href={SITE.phoneHref} className="mt-6 w-full" onClick={() => setIsOpen(false)}>
                <Phone className="h-4 w-4" aria-hidden /> Call {SITE.phone}
              </ButtonLink>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
