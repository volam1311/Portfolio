import { Link } from 'react-router-dom'
import SectionLabel from '../ui/SectionLabel'
import ProjectCard from '../ui/ProjectCard'

export default function FeaturedProjects({ projects }) {
  if (!projects.length) return null

  return (
    <section className="mb-14 animate-fade-up delay-200 md:mb-16">
      <SectionLabel>SELECTED WORK</SectionLabel>
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <h2 className="text-3xl font-semibold tracking-tight text-fg sm:text-4xl lg:text-[40px]">
          Featured Projects
        </h2>
        <Link
          to="/projects"
          className="text-sm text-muted transition-colors hover:text-accent"
        >
          All projects →
        </Link>
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} headingLevel="h3" />
        ))}
      </div>
    </section>
  )
}
