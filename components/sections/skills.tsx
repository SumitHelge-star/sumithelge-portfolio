import { BrainCircuit, Code2, Gauge, Layers, Search, Telescope, Wrench, type LucideIcon } from 'lucide-react'
import { BrandIcon } from '@/components/brand-icon'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { currentlyExploring, skillCategories } from '@/lib/site-config'
import { cn } from '@/lib/utils'

const categoryIcons: Record<string, LucideIcon> = {
  genai: BrainCircuit,
  languages: Code2,
  retrieval: Search,
  evaluation: Gauge,
  fullstack: Layers,
  tools: Wrench,
}

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="mx-auto max-w-6xl px-5 py-24 md:px-8">
      <SectionHeading
        id="skills-title"
        eyebrow="skills"
        title="Technical toolkit"
        description="From model orchestration and retrieval to the APIs and interfaces that put AI in front of users."
      />

      <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {skillCategories.map((category, i) => {
          const Icon = categoryIcons[category.id] ?? Code2
          return (
            <Reveal
              key={category.id}
              delay={(i % 3) * 0.06}
              className={cn(
                'gradient-border glass rounded-2xl border border-border p-6',
                category.span === 'wide' && 'md:col-span-2',
              )}
            >
              <div className="flex items-start gap-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-heading text-lg font-semibold">{category.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{category.description}</p>
                </div>
              </div>
              <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${category.title} skills`}>
                {category.items.map((skill) => (
                  <li
                    key={skill.name}
                    className="inline-flex items-center gap-2 rounded-lg border border-border bg-background/40 px-2.5 py-1.5 text-sm text-foreground/90"
                  >
                    {skill.icon ? <BrandIcon slug={skill.icon} className="size-3.5 text-muted-foreground" /> : null}
                    {skill.name}
                  </li>
                ))}
              </ul>
            </Reveal>
          )
        })}

        <Reveal delay={0.12} className="rounded-2xl border border-dashed border-violet/40 bg-violet/5 p-6 md:col-span-2 lg:col-span-3">
          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <div className="flex items-start gap-3">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-violet/15 text-violet">
                <Telescope className="size-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-heading text-lg font-semibold">Currently exploring</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  Taking AI from prototype to production.
                </p>
              </div>
            </div>
            <ul className="flex flex-wrap gap-2">
              {currentlyExploring.map((topic) => (
                <li key={topic} className="rounded-full border border-violet/30 px-3 py-1 text-sm">
                  {topic}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
