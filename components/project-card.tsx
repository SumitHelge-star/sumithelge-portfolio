'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Check, ChevronDown, Sparkles } from 'lucide-react'
import { useId, useState, type MouseEvent } from 'react'
import { BrandIcon } from '@/components/brand-icon'
import { Reveal } from '@/components/reveal'
import type { Project } from '@/lib/site-config'
import { cn } from '@/lib/utils'

type ProjectCardProps = {
  project: Project
  delay?: number
  size?: 'large' | 'default'
}

const PREVIEW_COUNT = 4

function ProjectLink({ href, label, kind }: { href: string; label: string; kind: 'code' | 'demo' }) {
  const base =
    'inline-flex h-9 items-center gap-2 rounded-lg px-3.5 text-sm font-medium transition-colors focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none'
  const icon =
    kind === 'code' ? (
      <BrandIcon slug="github" className="size-4" />
    ) : (
      <ArrowUpRight className="size-4" aria-hidden="true" />
    )

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        base,
        kind === 'code'
          ? 'border border-border hover:bg-accent'
          : 'bg-primary text-primary-foreground hover:opacity-90',
      )}
    >
      {icon}
      {label}
      <span className="sr-only"> (opens in new tab)</span>
    </a>
  )
}

export function ProjectCard({ project, delay = 0, size = 'default' }: ProjectCardProps) {
  const [expanded, setExpanded] = useState(false)
  const detailsId = useId()
  const hasMore = project.features.length > PREVIEW_COUNT || (project.planned?.length ?? 0) > 0
  const visibleFeatures = expanded ? project.features : project.features.slice(0, PREVIEW_COUNT)

  const onMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`)
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`)
  }

  return (
    <Reveal delay={delay} className="h-full">
      <article
        onMouseMove={onMove}
        className={cn(
          'gradient-border glass group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border transition-transform duration-300 hover:-translate-y-1',
          size === 'large' ? 'p-7 md:p-8' : 'p-6',
        )}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background:
              'radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), color-mix(in oklch, var(--primary) 12%, transparent), transparent 70%)',
          }}
        />

        <header className="relative">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-heading text-xs font-medium tracking-wide text-primary uppercase">{project.tagline}</p>
            {project.period ? (
              <span className="font-heading text-xs text-muted-foreground">{project.period}</span>
            ) : null}
          </div>
          <h3
            className={cn(
              'mt-2 font-heading font-semibold tracking-tight',
              size === 'large' ? 'text-2xl md:text-3xl' : 'text-xl',
            )}
          >
            {project.name}
          </h3>
          <p className="mt-3 leading-relaxed text-muted-foreground text-pretty">{project.description}</p>
        </header>

        <div className="relative mt-6 flex-1" id={detailsId}>
          <h4 className="text-xs font-medium tracking-wide text-muted-foreground uppercase">Key features</h4>
          <ul className={cn('mt-3 grid gap-2', size === 'large' && 'sm:grid-cols-2')}>
            {visibleFeatures.map((feature) => (
              <li key={feature} className="flex items-start gap-2 text-sm leading-relaxed">
                <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                {feature}
              </li>
            ))}
          </ul>

          <AnimatePresence initial={false}>
            {expanded && project.planned?.length ? (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="overflow-hidden"
              >
                <h4 className="mt-5 text-xs font-medium tracking-wide text-muted-foreground uppercase">
                  Planned enhancements
                </h4>
                <ul className={cn('mt-3 grid gap-2', size === 'large' && 'sm:grid-cols-2')}>
                  {project.planned.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm leading-relaxed text-muted-foreground">
                      <Sparkles className="mt-0.5 size-4 shrink-0 text-violet" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ) : null}
          </AnimatePresence>

          {hasMore ? (
            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              aria-expanded={expanded}
              aria-controls={detailsId}
              className="mt-4 inline-flex items-center gap-1 rounded-md text-sm text-primary hover:underline focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
            >
              {expanded ? 'Show less' : 'Show all details'}
              <ChevronDown
                className={cn('size-4 transition-transform', expanded && 'rotate-180')}
                aria-hidden="true"
              />
            </button>
          ) : null}
        </div>

        <ul className="relative mt-6 flex flex-wrap gap-1.5" aria-label="Tech stack">
          {project.stack.map((tech) => (
            <li
              key={tech}
              className="rounded-md bg-secondary px-2 py-1 font-heading text-xs text-secondary-foreground"
            >
              {tech}
            </li>
          ))}
        </ul>

        {project.githubUrl || project.demoUrl ? (
          <footer className="relative mt-6 flex flex-wrap gap-2 border-t border-border pt-5">
            {project.githubUrl ? <ProjectLink href={project.githubUrl} label="Source code" kind="code" /> : null}
            {project.demoUrl ? <ProjectLink href={project.demoUrl} label="Live demo" kind="demo" /> : null}
          </footer>
        ) : null}
      </article>
    </Reveal>
  )
}
