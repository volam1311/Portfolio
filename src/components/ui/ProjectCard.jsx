import Tag from './Tag'
import { IconExternal, IconGithub } from './Icons'

function isCodeLink(url) {
  return typeof url === 'string' && /github\.com|gitlab\.com|bitbucket\.org/i.test(url)
}

function projectActions(project) {
  const code = project.code || (isCodeLink(project.url) ? project.url : '')
  const work = project.work || (project.url && !isCodeLink(project.url) ? project.url : '')
  return {
    code: code || null,
    work: work || null,
  }
}

function ProjectLinks({ project }) {
  const { code, work } = projectActions(project)
  if (!code && !work) return null

  const itemClass =
    'inline-flex items-center justify-center gap-1.5 px-3 py-3 text-xs font-medium text-fg transition-colors hover:bg-surface focus-visible:bg-surface focus-visible:outline-none'

  return (
    <div
      className={`-mx-5 -mb-5 mt-5 grid border-t border-border sm:-mx-6 sm:-mb-6 ${
        code && work ? 'grid-cols-2' : 'grid-cols-1'
      }`}
    >
      {work && (
        <a href={work} target="_blank" rel="noopener noreferrer" className={itemClass}>
          View Work
          <IconExternal />
        </a>
      )}
      {code && (
        <a
          href={code}
          target="_blank"
          rel="noopener noreferrer"
          className={`${itemClass} ${work ? 'border-l border-border' : ''}`}
        >
          <IconGithub className="size-3.5" />
          View Code
        </a>
      )}
    </div>
  )
}

export default function ProjectCard({ project, headingLevel = 'h2' }) {
  const Heading = headingLevel

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-border bg-bg/80 p-5 backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-fg/15 hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)] sm:p-6">
      <div className="mb-3 flex flex-wrap gap-1.5">
        {project.categories.map((category) => (
          <span
            key={category}
            className="inline-block rounded-md border border-border px-2.5 py-1 font-mono text-[11px] text-fg"
          >
            {category}
          </span>
        ))}
      </div>
      <div className="mb-3">
        <span className="mb-1 block text-xs text-subtle">{project.year}</span>
        <Heading className="text-lg font-semibold tracking-tight text-fg sm:text-xl">
          {project.title}
        </Heading>
      </div>
      <p className="mb-4 text-sm leading-relaxed text-muted">{project.description}</p>
      <div className="flex flex-wrap gap-1.5">
        {project.tags.map((tag) => (
          <Tag key={tag}>{tag}</Tag>
        ))}
      </div>
      <div className="mt-auto">
        <ProjectLinks project={project} />
      </div>
    </article>
  )
}
