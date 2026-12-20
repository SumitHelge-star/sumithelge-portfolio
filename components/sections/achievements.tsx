'use client'

import { animate, useInView, useReducedMotion } from 'framer-motion'
import { Award } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { achievements, stats } from '@/lib/site-config'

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
      <SectionHeading id="achievements-title" eyebrow="achievements" title="Milestones so far" />

      <dl className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, i) => (
          <Reveal key={stat.label} delay={i * 0.08} className="glass flex flex-col gap-2 rounded-2xl border border-border p-7">
            <dt className="text-sm text-muted-foreground">{stat.label}</dt>
            <dd className="order-first font-heading text-5xl font-semibold tracking-tight text-gradient">
              <CountUp value={stat.value} decimals={stat.decimals} suffix={stat.suffix} />
            </dd>
          </Reveal>
        ))}
      </dl>

      <ul className="mt-4 grid gap-4 sm:grid-cols-2">
        {achievements.map((a, i) => (
          <li key={a.title}>
            <Reveal delay={(i % 2) * 0.08} className="glass flex h-full gap-4 rounded-2xl border border-border p-6">
              <Award className="mt-0.5 size-5 shrink-0 text-violet" aria-hidden="true" />
              <div>
                <h3 className="font-heading font-semibold">{a.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{a.description}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  )
}
