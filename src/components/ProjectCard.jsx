export default function ProjectCard({ project }) {
  return (
    <a
      href={project.link}
      target="_blank"
      rel="noreferrer"
      className="group flex flex-col border border-line bg-cream transition-transform duration-300 hover:-translate-y-1"
    >
      <div className="relative aspect-square overflow-hidden border-b border-line" style={{ backgroundColor: project.bg }}>
        <div className="bg-grid absolute inset-0 opacity-60" />
        <span className="absolute left-5 top-5 font-mono text-xs font-bold text-ink/70">{project.id}</span>
        <span className="absolute bottom-5 left-5 font-display text-4xl font-bold text-ink/85">{project.label}</span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-xl font-bold">{project.title}</h3>
        <p className="mt-1 font-mono text-xs text-ink-soft">{project.subtitle}</p>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-soft">{project.description}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span key={tag} className="border border-line px-2 py-1 font-mono text-xs text-ink-soft">
              {tag}
            </span>
          ))}
        </div>
        <span className="mt-6 font-mono text-sm font-bold text-ember transition-colors group-hover:text-ink">
          查看项目 →
        </span>
      </div>
    </a>
  )
}