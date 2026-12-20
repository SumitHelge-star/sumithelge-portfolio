'use client'

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, Download, GraduationCap, Mail, MapPin } from 'lucide-react'
import { useEffect, useState } from 'react'
import { BrandIcon } from '@/components/brand-icon'
import { NeuralBackground } from '@/components/neural-background'
import { buttonVariants } from '@/components/ui/button'
import { education, siteConfig } from '@/lib/site-config'
import { cn } from '@/lib/utils'

function RotatingRole() {
  const [index, setIndex] = useState(0)
  const reduce = useReducedMotion()
  const roles = siteConfig.rotatingRoles

  useEffect(() => {
    const id = window.setInterval(() => setIndex((i) => (i + 1) % roles.length), 2600)
    return () => window.clearInterval(id)
  }, [roles.length])

  return (
    <span className="relative inline-flex h-[1.3em] overflow-hidden align-bottom" aria-live="polite">
      <AnimatePresence mode="wait">
        <motion.span
          key={roles[index]}
          initial={reduce ? { opacity: 0 } : { y: '100%', opacity: 0 }}
          animate={{ y: '0%', opacity: 1 }}
          exit={reduce ? { opacity: 0 } : { y: '-100%', opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="text-gradient whitespace-nowrap"
        >
          {roles[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

function ProfilePortrait() {
  return (
    <div className="gradient-border relative aspect-[4/5] w-full max-w-xs rounded-3xl" data-active="true">
      <div className="glass relative flex size-full flex-col items-center justify-center overflow-hidden rounded-3xl border border-border">
        {siteConfig.photo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={siteConfig.photo}
            alt={`Portrait of ${siteConfig.name}`}
            width={388}
            height={451}
            fetchPriority="high"
            className="size-full object-cover object-top"
          />
        ) : (
          <>
            <div className="bg-grid absolute inset-0 opacity-60" aria-hidden="true" />
            <span
              className="relative font-heading text-7xl font-semibold tracking-tight text-gradient"
              aria-hidden="true"
            >
              {siteConfig.initials}
            </span>
            <span className="relative mt-4 rounded-full border border-dashed border-border px-3 py-1 text-xs text-muted-foreground">
              Profile photo placeholder
            </span>
            <span className="sr-only">Profile photo placeholder for {siteConfig.name}</span>
          </>
        )}
      </div>
    </div>
  )
}

export function Hero() {
  const reduce = useReducedMotion()
  const item = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
  })

  return (
    <section id="home" aria-labelledby="hero-title" className="relative isolate overflow-hidden">
      <div className="absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_75%)]">
        <NeuralBackground />
      </div>

      <div className="mx-auto grid min-h-svh max-w-6xl items-center gap-12 px-5 pt-28 pb-20 md:px-8 lg:grid-cols-[1.4fr_1fr]">
        <div className="flex flex-col gap-7">
          <motion.p
            {...item(0)}
            className="glass inline-flex w-fit items-center gap-2 rounded-full border border-border px-3 py-1.5 text-xs text-muted-foreground"
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-success opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-success" />
            </span>
            {siteConfig.availability}
          </motion.p>

          <div className="flex flex-col gap-4">
            <motion.h1
              {...item(0.08)}
              id="hero-title"
              className="font-heading text-5xl leading-[1.02] font-semibold tracking-tight text-balance md:text-7xl"
            >
              {siteConfig.name}
            </motion.h1>
            <motion.p {...item(0.16)} className="font-heading text-lg font-medium sm:text-xl md:text-3xl">
              <span className="sr-only">Roles: {siteConfig.rotatingRoles.join(', ')}. </span>
              <span aria-hidden="true">
                <RotatingRole />
              </span>
            </motion.p>
          </div>

          <motion.p
            {...item(0.24)}
            className="max-w-xl text-lg leading-relaxed text-muted-foreground text-pretty"
          >
            {siteConfig.tagline}
          </motion.p>

          <motion.div {...item(0.32)} className="flex flex-wrap items-center gap-3">
            <a href="#projects" className={cn(buttonVariants({ size: 'lg' }), 'h-11 gap-2 px-5')}>
              View Projects
              <ArrowDown className="size-4" aria-hidden="true" />
            </a>
            <a
              href={siteConfig.resumeUrl}
              download
              className={cn(buttonVariants({ variant: 'outline', size: 'lg' }), 'h-11 gap-2 px-5')}
            >
              <Download className="size-4" aria-hidden="true" />
              Download Resume
            </a>
            <a
              href="#contact"
              className={cn(buttonVariants({ variant: 'ghost', size: 'lg' }), 'h-11 gap-2 px-5')}
            >
              <Mail className="size-4" aria-hidden="true" />
              Contact Me
            </a>
          </motion.div>

          <motion.div {...item(0.4)} className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <a
                href={siteConfig.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile (opens in new tab)"
                className="inline-flex size-10 items-center justify-center rounded-lg border border-border transition-colors hover:bg-accent hover:text-foreground"
              >
                <BrandIcon slug="github" className="size-[18px]" />
              </a>
              <a
                href={siteConfig.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile (opens in new tab)"
                className="inline-flex size-10 items-center justify-center rounded-lg border border-border transition-colors hover:bg-accent hover:text-foreground"
              >
                <BrandIcon slug="linkedin" className="size-[18px]" />
              </a>
            </div>
            <span className="flex items-center gap-1.5">
              <MapPin className="size-4" aria-hidden="true" />
              {siteConfig.location}
            </span>
            <span className="flex items-center gap-1.5">
              <GraduationCap className="size-4" aria-hidden="true" />
              {education.shortName}
            </span>
          </motion.div>
        </div>

        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="flex justify-center lg:justify-end"
        >
          <ProfilePortrait />
        </motion.div>
      </div>
    </section>
  )
}
