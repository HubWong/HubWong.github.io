import { projects } from '../data/projects'
import ProjectCard from './ProjectCard'

export default function Projects() {
  return (
    <section id="projects" className="scroll-mt-20 border-t border-line">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <p className="flex items-center gap-2 font-mono text-sm text-ink-soft">
          <span className="h-2.5 w-2.5 bg-ember" />
          SELECTED WORK · 精选项目
        </p>
        <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">项目作品</h2>
          <p className="max-w-sm text-ink-soft">每一个项目都是一次完整的实践，覆盖从想法到上线的全过程。</p>
        </div>
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>
      </div>
    </section>
  )
}