'use client'

import { animate, useInView, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Award, BadgeCheck } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { achievements, certifications, stats } from '@/lib/site-config'

function CountUp({ value, decimals, suffix }: { value: number; decimals: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const reduce = useReducedMotion()

  useEffect(() => {
    const node = ref.current
    if (!node || !inView) return
    if (reduce) {
      node.textContent = value.toFixed(decimals)
      return
    }
    const controls = animate(0, value, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => {
        node.textContent = v.toFixed(decimals)
      },
    })
    return () => controls.stop()
  }, [inView, value, decimals, reduce])

  return (
    <span className="tabular-nums">
      <span ref={ref}>{value.toFixed(decimals)}</span>
      {suffix}
    </span>
  )
}

export function Achievements() {
  return (
    <section
      id="achievements"
      aria-labelledby="achievements-title"
      className="mx-auto max-w-6xl px-5 py-24 md:px-8"
    >
      <SectionHeading id="achievements-title" eyebrow="achievements" title="Milestones & certifications" />

      <dl className="mt-12 grid gap-4 sm:grid-cols-3">
        {stats.map((stat, i) => (
          <Reveal key={stat.label} delay={i * 0.08} className="glass flex flex-col gap-2 rounded-2xl border border-border p-7">
            <dt className="text-sm text-muted-foreground">{stat.label}</dt>
            <dd className="order-first font-heading text-5xl font-semibold tracking-tight text-gradient">
              <CountUp value={stat.value} decimals={stat.decimals} suffix={stat.suffix} />
            </dd>
          </Reveal>
        ))}
      </dl>

      <ul className="mt-4 grid gap-4 sm:grid-cols-3">
        {achievements.map((a, i) => (
          <li key={a.title}>
            <Reveal delay={i * 0.06} className="glass flex h-full gap-3.5 rounded-2xl border border-border p-6">
              <Award className="mt-0.5 size-5 shrink-0 text-violet" aria-hidden="true" />
              <div>
                <h3 className="font-heading font-semibold">{a.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{a.description}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>

      <div className="mt-12">
        <h3 className="font-heading text-xs font-medium tracking-wide text-muted-foreground uppercase">
          Certifications
        </h3>
        <ul className="mt-4 grid gap-4 sm:grid-cols-2">
          {certifications.map((cert, i) => (
            <li key={cert.title}>
              <Reveal delay={(i % 2) * 0.06} className="h-full">
                <a
                  href={cert.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gradient-border glass group flex h-full flex-col justify-between gap-4 rounded-2xl border border-border p-6 transition-transform duration-300 hover:-translate-y-0.5 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <BadgeCheck className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
                      <div>
                        <p className="font-heading text-xs font-medium text-primary">{cert.issuer}</p>
                        <h4 className="mt-1 font-heading font-semibold">{cert.title}</h4>
                        <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{cert.description}</p>
                      </div>
                    </div>
                    <ArrowUpRight
                      className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
                      aria-hidden="true"
                    />
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-primary">
                    View certificate
                    <span className="sr-only"> (opens in new tab)</span>
                  </span>
                </a>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
