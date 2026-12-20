import { Briefcase, GraduationCap, MapPin } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { about, education, siteConfig } from '@/lib/site-config'

const facts = [
  { icon: GraduationCap, label: 'Education', value: `B.Tech CSE, ${education.shortName}` },
  { icon: MapPin, label: 'Based in', value: siteConfig.location },
  { icon: Briefcase, label: 'Availability', value: siteConfig.availability },
]

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="mx-auto max-w-6xl px-5 py-24 md:px-8">
      <SectionHeading id="about-title" eyebrow="about" title="Engineering AI systems that hold up in the real world" />

      <div className="mt-12 grid gap-4 lg:grid-cols-3">
        <Reveal className="glass rounded-2xl border border-border p-7 lg:col-span-2 lg:row-span-2 md:p-9">
          <div className="flex flex-col gap-5 text-base leading-relaxed text-muted-foreground md:text-lg">
            {about.paragraphs.map((p, i) => (
              <p key={i} className={i === 0 ? 'text-foreground text-pretty' : 'text-pretty'}>
                {p}
              </p>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.1} className="glass rounded-2xl border border-border p-7">
          <h3 className="font-heading text-sm font-medium text-muted-foreground">Focus areas</h3>
          <ul className="mt-4 flex flex-wrap gap-2">
            {about.focusAreas.map((area) => (
              <li
                key={area}
                className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-sm text-foreground"
              >
                {area}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.15} className="glass rounded-2xl border border-border p-7">
          <dl className="flex flex-col gap-5">
            {facts.map(({ icon: Icon, label, value }) => (
              <div key={label} className="grid grid-cols-[auto_1fr] items-start gap-x-3 gap-y-0.5">
                <dt className="col-start-2 row-start-1 text-xs tracking-wide text-muted-foreground uppercase">
                  {label}
                </dt>
                <dd className="col-start-2 row-start-2 text-sm leading-relaxed">{value}</dd>
                <Icon className="col-start-1 row-span-2 row-start-1 mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  )
}
