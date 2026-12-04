"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X } from "lucide-react"
import { AnimatePresence, motion } from "framer-motion"
import { ButtonLink } from "@/components/ui/Button"
import { NAV_LINKS, SITE } from "@/data/content"
import { cn } from "@/lib/utils"

export function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false)
  const [scrolled, setScrolled] = React.useState(false)
  const pathname = usePathname()

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "fixed inset-x-0 top-0 z-50 bg-white/95 backdrop-blur-md transition-all duration-500",
        scrolled || isOpen ? "py-2.5 border-b border-hairline" : "py-4 border-b border-transparent"
      )}
    >
      <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-6 px-5 md:px-10">
        <Link href="/" aria-label="Kaidy Forbes, REALTOR. Home" className="shrink-0">
          <Image
            src="/images/kaidy-forbes-logo-dark.png"
            alt="Kaidy Forbes, REALTOR"
            width={560}
            height={145}
            preload
            className={cn("w-auto transition-all duration-500", scrolled ? "h-10" : "h-12 md:h-14")}
          />
        </Link>

        <nav className="hidden lg:flex items-center gap-6 xl:gap-10" aria-label="Main">
          {NAV_LINKS.map((link) => {
            const active = link.href === pathname
            return (
              <Link
                key={link.name}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "link-underline whitespace-nowrap pb-1 text-[11px] font-semibold uppercase tracking-[0.2em] hover:text-ink xl:text-[12px] xl:tracking-[0.22em]",
                  active ? "bg-size-[100%_1px] text-ink" : "text-ink/80"
                )}
              >
                {link.name}
              </Link>
            )
          })}
        </nav>

        <div className="hidden shrink-0 lg:flex items-center gap-7">
          <a href={SITE.phoneHref} className="link-underline hidden whitespace-nowrap pb-1 text-sm font-semibold tracking-wide 2xl:inline">
            {SITE.phone}
          </a>
          <ButtonLink href="#contact" className="px-6 py-3">
            Book a Call
          </ButtonLink>
        </div>

        <button
          className="lg:hidden flex h-11 w-11 items-center justify-center border border-hairline text-ink"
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
            <div className="mx-auto max-w-[1400px] px-5 pt-6 pb-8 flex flex-col">
              {NAV_LINKS.map((link, i) => (
                <motion.div
                  key={link.name}
                  initial={{ y: 12, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.05 * i }}
                  className="border-b border-hairline"
                >
                  <Link
                    href={link.href}
                    aria-current={link.href === pathname ? "page" : undefined}
                    className={cn("block py-3 font-display text-3xl", link.href === pathname && "italic text-brass")}
                    onClick={() => setIsOpen(false)}
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
              <ButtonLink href={SITE.phoneHref} className="mt-6 w-full" onClick={() => setIsOpen(false)}>
                Call {SITE.phone}
              </ButtonLink>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
