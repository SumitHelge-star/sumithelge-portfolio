import { Reveal } from '@/components/reveal'

type SectionHeadingProps = {
  eyebrow: string
  title: string
  description?: string
  id: string
}

export function SectionHeading({ eyebrow, title, description, id }: SectionHeadingProps) {
  return (
    <Reveal className="flex max-w-2xl flex-col gap-3">
      <p className="font-heading text-sm font-medium tracking-wide text-primary">
        <span aria-hidden="true" className="text-muted-foreground">
          {'~/'}
        </span>
        {eyebrow}
      </p>
      <h2 id={id} className="font-heading text-3xl font-semibold tracking-tight text-balance md:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="leading-relaxed text-muted-foreground text-pretty">{description}</p>
      ) : null}
    </Reveal>
  )
}
