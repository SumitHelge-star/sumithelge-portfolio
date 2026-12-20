import { SectionHeading } from '@/components/section-heading'
import { ProjectCard } from '@/components/project-card'
import { projects } from '@/lib/site-config'

export function Projects() {
  const featured = projects.filter((p) => p.featured)
  const others = projects.filter((p) => !p.featured)

  return (
    <section id="projects" aria-labelledby="projects-title" className="mx-auto max-w-6xl px-5 py-24 md:px-8">
      <SectionHeading
        id="projects-title"
        eyebrow="projects"
        title="Featured projects"
        description="Systems I've designed and built — from sandboxed coding agents and multi-agent simulations to evaluated retrieval pipelines."
      />

      <div className="mt-12 grid gap-5 lg:grid-cols-2">
        {featured.map((project, i) => (
          <ProjectCard key={project.slug} project={project} delay={i * 0.08} size="large" />
        ))}
      </div>
      <div className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {others.map((project, i) => (
          <ProjectCard key={project.slug} project={project} delay={i * 0.06} />
        ))}
      </div>
    </section>
  )
}
