"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { Mail, Phone } from "lucide-react"
import { Badge } from "@/components/ui/Badge"
import { ButtonLink } from "@/components/ui/Button"
import { HERO, SITE } from "@/data/content"

const container = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.12 } },
}

const item = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 300, damping: 24 } },
}

export function HeroSection() {
  const letters = HERO.name.split("")

  return (
    <section id="top" className="relative pt-32 pb-24 md:pt-40 md:pb-32 overflow-hidden">
      {/* Background decorations */}
      <div aria-hidden className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute top-16 right-[5%] w-[520px] h-[520px] bg-accent/25 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-[-10%] w-[420px] h-[420px] bg-secondary/10 rounded-full blur-3xl" />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "radial-gradient(#0B1A33 1px, transparent 1px)",
            backgroundSize: "24px 24px",
            opacity: 0.05,
          }}
        />
        <motion.div
          animate={{ y: [0, -14, 0], rotate: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
          className="absolute top-36 left-[46%] hidden lg:block w-14 h-14 rounded-full bg-secondary border-2 border-foreground"
        />
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 18, ease: "linear" }}
          className="absolute bottom-24 left-[42%] hidden lg:block w-10 h-10 bg-quaternary border-2 border-foreground rounded-md"
        />
      </div>

      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-16 items-center">
          <motion.div variants={container} initial="hidden" animate="visible" className="flex flex-col items-start gap-6 max-w-2xl">
            <motion.div variants={item}>
              <Badge color="sun">{HERO.badge}</Badge>
            </motion.div>

            <motion.h1
              variants={item}
              className="font-heading text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-foreground leading-[1.05]"
            >
              {HERO.greeting}
              <br />
              <span className="font-serif italic font-bold relative inline-block">
                {letters.map((ch, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, y: 40, rotate: 8 }}
                    animate={{ opacity: 1, y: 0, rotate: 0 }}
                    transition={{ delay: 0.35 + i * 0.04, type: "spring", stiffness: 260, damping: 18 }}
                    className="inline-block"
                  >
                    {ch === " " ? " " : ch}
                  </motion.span>
                ))}
                <motion.svg
                  viewBox="0 0 300 20"
                  className="absolute -bottom-3 left-0 w-full h-4"
                  aria-hidden
                  initial={{ pathLength: 0 }}
                >
                  <motion.path
                    d="M3 14 C 60 4, 140 4, 297 12"
                    fill="none"
                    stroke="#D4A437"
                    strokeWidth="6"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ delay: 1.1, duration: 0.8, ease: "easeOut" }}
                  />
                </motion.svg>
              </span>
            </motion.h1>

            <motion.h2 variants={item} className="text-xl sm:text-2xl font-bold text-muted-foreground mt-2">
              {HERO.h2}
            </motion.h2>

            <motion.p variants={item} className="text-lg text-foreground/80 leading-relaxed">
              {HERO.body}
            </motion.p>

            <motion.div variants={item} className="flex flex-wrap gap-4 pt-2">
              <ButtonLink href={HERO.ctaPrimary.href} showArrow>
                {HERO.ctaPrimary.label}
              </ButtonLink>
              <ButtonLink href={HERO.ctaSecondary.href} variant="secondary">
                {HERO.ctaSecondary.label}
              </ButtonLink>
            </motion.div>

            <motion.div
              variants={item}
              className="pt-6 mt-2 border-t-2 border-foreground/10 w-full flex flex-wrap gap-x-8 gap-y-3 font-bold"
            >
              <a href={SITE.phoneHref} className="flex items-center gap-2 hover:text-accent transition-colors">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-navy text-accent">
                  <Phone className="h-4 w-4" aria-hidden />
                </span>
                {SITE.phone}
              </a>
              <a href={`mailto:${SITE.email}`} className="flex items-center gap-2 hover:text-accent transition-colors break-all">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-navy text-accent shrink-0">
                  <Mail className="h-4 w-4" aria-hidden />
                </span>
                {SITE.email}
              </a>
            </motion.div>
          </motion.div>

          {/* Portrait in an arched "doorway" frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85, rotate: -4 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 180, damping: 20, delay: 0.2 }}
            className="relative justify-self-center lg:justify-self-end w-full max-w-[420px]"
          >
            <div className="absolute -inset-3 translate-x-4 translate-y-4 rounded-t-full rounded-b-3xl bg-accent border-4 border-foreground" />
            <div className="relative aspect-[4/5] rounded-t-full rounded-b-3xl border-4 border-foreground overflow-hidden bg-navy">
              <Image
                src="/images/kaidy-forbes-portrait-office.webp"
                alt="Kaidy Forbes, REALTOR with Keller Williams Elite"
                fill
                preload
                sizes="(max-width: 1024px) 90vw, 420px"
                className="object-cover object-top scale-105 hover:scale-110 transition-transform duration-700"
              />
            </div>

            {/* Rotating stamp */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 16, ease: "linear" }}
              className="absolute -top-6 -right-4 sm:-right-8 w-28 h-28 rounded-full bg-white border-2 border-foreground shadow-pop flex items-center justify-center"
            >
              <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden>
                <defs>
                  <path id="stamp-circle" d="M50,50 m-36,0 a36,36 0 1,1 72,0 a36,36 0 1,1 -72,0" />
                </defs>
                <text className="fill-foreground" style={{ fontSize: 11, fontWeight: 800, letterSpacing: 2.4 }}>
                  <textPath href="#stamp-circle">REALTOR® · MASSACHUSETTS · </textPath>
                </text>
              </svg>
              <span className="absolute font-serif italic text-2xl font-bold text-accent">KF</span>
            </motion.div>

            {/* Floating listing card */}
            <motion.a
              href="#listings"
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -bottom-8 -left-4 lg:-left-14 bg-tertiary border-2 border-foreground rounded-xl p-4 shadow-pop rotate-[-4deg] hover:rotate-0 transition-transform"
            >
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-foreground/70">{HERO.floatingCard.kicker}</p>
              <p className="font-heading text-2xl font-extrabold leading-tight">{HERO.floatingCard.value}</p>
              <p className="text-sm font-semibold">{HERO.floatingCard.sub}</p>
            </motion.a>

            {/* Brokerage card */}
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
              className="absolute top-1/2 -right-3 sm:-right-10 bg-navy border-2 border-foreground rounded-xl p-2 shadow-pop-gold rotate-[5deg]"
            >
              <Image src="/images/kw-elite-logo.jpg" alt="Keller Williams Elite" width={340} height={160} className="w-28 h-auto rounded" />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
