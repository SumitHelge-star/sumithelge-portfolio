import { ArrowUpRight, Code2 } from 'lucide-react'
import { BrandIcon } from '@/components/brand-icon'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { codingProfiles } from '@/lib/site-config'

const isPlaceholder = (url: string) => url.includes('your-username')

export function Profiles() {
  return (
    <section aria-labelledby="profiles-title" className="mx-auto max-w-6xl px-5 py-24 md:px-8">
      <SectionHeading id="profiles-title" eyebrow="profiles" title="Find me around the web" />

      <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {codingProfiles.map((profile, i) => (
          <li key={profile.name}>
            <Reveal delay={i * 0.06} className="h-full">
              <a
                href={profile.url}
                target="_blank"
                rel="noopener noreferrer"
                className="gradient-border glass group flex h-full flex-col gap-4 rounded-2xl border border-border p-6 transition-transform duration-300 hover:-translate-y-1 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
              >
                <div className="flex items-center justify-between">
                  {profile.icon === 'codechef' ? (
                    <Code2 className="size-7 text-foreground" aria-hidden="true" />
                  ) : (
                    <BrandIcon slug={profile.icon} className="size-7 text-foreground" />
                  )}
                  <ArrowUpRight
                    className="size-5 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
                    aria-hidden="true"
                  />
                </div>
                <div>
                  <h3 className="font-heading text-lg font-semibold">{profile.name}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{profile.description}</p>
                </div>
                {isPlaceholder(profile.url) ? (
                  <span className="mt-auto w-fit rounded-full border border-dashed border-border px-2.5 py-0.5 text-xs text-muted-foreground">
                    Profile URL placeholder
                  </span>
                ) : null}
                <span className="sr-only"> (opens in new tab)</span>
              </a>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  )
}
