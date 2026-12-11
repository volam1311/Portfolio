import { useMemo, useState } from 'react'
import { getSite, getProjects, getProjectCategories } from '../lib/content'
import Container from '../components/ui/Container'
import PageHero from '../components/ui/PageHero'
import ProjectCard from '../components/ui/ProjectCard'
import { IconSearch } from '../components/ui/Icons'

export default function Projects() {
  const { name, pages } = getSite()
  const projects = getProjects()
  const categories = getProjectCategories()
  const [filter, setFilter] = useState('All')
  const [search, setSearch] = useState('')

  const filtered = useMemo(() => {
    return projects.filter((project) => {
      const matchesCategory = filter === 'All' || project.categories.includes(filter)
      const query = search.toLowerCase().trim()
      const matchesSearch =
        !query ||
        project.title.toLowerCase().includes(query) ||
        project.description.toLowerCase().includes(query) ||
        project.tags.some((tag) => tag.toLowerCase().includes(query))
      return matchesCategory && matchesSearch
    })
  }, [projects, filter, search])

  const filterClass = (active) =>
    `rounded-md border px-3.5 py-1.5 font-mono text-xs transition-colors ${
      active
        ? 'border-fg bg-fg text-white'
        : 'border-border bg-bg text-muted hover:border-fg/20 hover:text-fg'
    }`

  return (
    <Container className="pb-16 md:pb-20">
      <title>{`Projects | ${name}`}</title>
      <PageHero
        label={pages.projects.label}
        title={pages.projects.title}
        description={pages.projects.description}
      />

      <div className="mb-4 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            className={filterClass(filter === 'All')}
            onClick={() => setFilter('All')}
          >
            All
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              className={filterClass(filter === cat)}
              onClick={() => setFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
        <div className="relative w-full lg:w-60">
          <IconSearch className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-subtle" />
          <input
            type="search"
            className="w-full rounded-lg border border-border bg-surface py-2.5 pr-3.5 pl-10 text-sm text-fg outline-none transition-colors placeholder:text-subtle focus:border-fg/30"
            placeholder="Search projects..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Search projects"
          />
        </div>
      </div>

      <p className="mb-8 font-mono text-xs text-subtle">
        {filtered.length} project{filtered.length !== 1 ? 's' : ''} found
      </p>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {filtered.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </Container>
  )
}
