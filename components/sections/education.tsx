import { CalendarDays, GraduationCap } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { education } from '@/lib/site-config'

export function Education() {
  return (
    <section id="education" aria-labelledby="education-title" className="mx-auto max-w-6xl px-5 py-24 md:px-8">
      <SectionHeading id="education-title" eyebrow="education" title="Academic foundation" />

      <Reveal className="mt-12">
        <article className="gradient-border glass grid gap-8 rounded-2xl border border-border p-7 md:grid-cols-[1fr_1.2fr] md:p-9">
          <div className="flex flex-col gap-4">
            <span className="flex size-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-violet text-primary-foreground">
              <GraduationCap className="size-6" aria-hidden="true" />
            </span>
            <div>
              <h3 className="font-heading text-2xl font-semibold tracking-tight text-balance">{education.institute}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{education.degree}</p>
            </div>
            <p className="inline-flex w-fit items-center gap-2 rounded-full border border-border px-3 py-1 text-sm">
              <CalendarDays className="size-4 text-primary" aria-hidden="true" />
              {education.duration}
            </p>
          </div>

          <div>
            <h4 className="text-xs font-medium tracking-wide text-muted-foreground uppercase">Relevant coursework</h4>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {education.coursework.map((course) => (
                <li
                  key={course}
                  className="rounded-lg border border-border bg-background/40 px-3 py-2.5 text-sm"
                >
                  {course}
                </li>
              ))}
            </ul>
          </div>
        </article>
      </Reveal>
    </section>
  )
}
