"use client"

import * as React from "react"
import { Menu, Phone, X } from "lucide-react"
import { AnimatePresence, motion } from "framer-motion"
import { ButtonLink } from "@/components/ui/Button"
import { NAV_LINKS, SITE } from "@/data/content"
import { cn } from "@/lib/utils"

export function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false)
  const [scrolled, setScrolled] = React.useState(false)

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled || isOpen
          ? "bg-background/90 backdrop-blur-md py-3 border-b-2 border-foreground"
          : "bg-transparent py-5"
      )}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between gap-6">
        <a href="#top" className="flex items-center gap-2 group" aria-label="Kaidy Forbes Realty, back to top">
          <span className="font-serif italic text-2xl md:text-[1.7rem] font-bold tracking-tight text-foreground">
            Kaidy Forbes
          </span>
          <span className="w-3 h-3 rounded-full bg-accent border-2 border-foreground inline-block transition-transform group-hover:scale-125" />
          <span className="hidden lg:inline text-[10px] font-bold uppercase tracking-[0.3em] text-muted-foreground ml-1">
            Realty
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-7 font-bold text-foreground" aria-label="Main">
          {NAV_LINKS.map((link) => (
            <a key={link.name} href={link.href} className="relative group hover:text-accent transition-colors">
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent transition-all group-hover:w-full" />
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <ButtonLink href={SITE.phoneHref} className="px-5 py-2.5">
            <Phone className="h-4 w-4 inline -mt-0.5 mr-1" aria-hidden />
            Book a Call
          </ButtonLink>
        </div>

        <button
          className="md:hidden flex items-center justify-center p-2 rounded-md border-2 border-foreground bg-white text-foreground shadow-[2px_2px_0px_0px_#0B1A33]"
          onClick={() => setIsOpen((v) => !v)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
        >
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden"
          >
            <div className="container mx-auto px-4 pt-4 pb-6 flex flex-col gap-2">
              {NAV_LINKS.map((link, i) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  initial={{ x: -16, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.05 * i }}
                  className="text-xl font-bold p-2 border-b-2 border-transparent hover:border-accent w-fit"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </motion.a>
              ))}
              <ButtonLink href={SITE.phoneHref} className="mt-4 w-full" onClick={() => setIsOpen(false)}>
                Call {SITE.phone}
              </ButtonLink>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
