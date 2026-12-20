import { Download, Mail } from 'lucide-react'
import { BrandIcon } from '@/components/brand-icon'
import { ContactForm } from '@/components/contact-form'
import { CopyEmail } from '@/components/copy-email'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { siteConfig } from '@/lib/site-config'

const linkClass =
  'flex items-center gap-3 rounded-xl border border-border bg-background/40 px-4 py-3 text-sm transition-colors hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none'

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="mx-auto max-w-6xl px-5 py-24 md:px-8">
      <SectionHeading
        id="contact-title"
        eyebrow="contact"
        title="Let's build something meaningful"
        description="Have an interesting AI project, internship opportunity or collaboration in mind? Let's connect and build something meaningful."
      />

      <div className="mt-12 grid gap-4 lg:grid-cols-[1fr_1.4fr]">
        <Reveal className="glass flex flex-col gap-4 rounded-2xl border border-border p-7">
          <p className="inline-flex w-fit items-center gap-2 rounded-full bg-success/10 px-3 py-1 text-sm text-success">
            <span className="size-2 rounded-full bg-success" aria-hidden="true" />
            Available for opportunities
          </p>
          <p className="text-sm leading-relaxed text-muted-foreground">{siteConfig.availability}.</p>

          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <a href={`mailto:${siteConfig.email}`} className={`${linkClass} min-w-0 flex-1`}>
                <Mail className="size-4 shrink-0 text-primary" aria-hidden="true" />
                <span className="truncate">{siteConfig.email}</span>
              </a>
              <CopyEmail email={siteConfig.email} label="email address" />
            </div>
            <a href={siteConfig.socials.linkedin} target="_blank" rel="noopener noreferrer" className={linkClass}>
              <BrandIcon slug="linkedin" className="size-4 text-primary" />
              LinkedIn
              <span className="sr-only"> (opens in new tab)</span>
            </a>
            <a href={siteConfig.socials.github} target="_blank" rel="noopener noreferrer" className={linkClass}>
              <BrandIcon slug="github" className="size-4 text-primary" />
              GitHub
              <span className="sr-only"> (opens in new tab)</span>
            </a>
            <a href={siteConfig.resumeUrl} download className={linkClass}>
              <Download className="size-4 text-primary" aria-hidden="true" />
              Download Resume
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="glass rounded-2xl border border-border p-7">
          <ContactForm />
        </Reveal>
      </div>
    </section>
  )
}
