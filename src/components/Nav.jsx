const links = [
  { label: '项目', href: '#projects' },
  { label: '关于', href: '#about' },
  { label: '联系', href: '#contact' },
]

export default function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#top" className="flex items-center gap-2.5 font-display text-lg font-bold tracking-tight">
          <span className="bg-warm grid h-7 w-7 place-items-center font-mono text-sm text-ink">c</span>
          <span>c2me</span>
        </a>
        <div className="hidden items-center gap-8 font-mono text-sm md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-ink-soft transition-colors hover:text-ink">
              {l.label}
            </a>
          ))}
          <a href="#contact" className="bg-ink px-4 py-2 font-bold text-paper transition-colors hover:bg-ember">
            联系我
          </a>
        </div>
      </nav>
    </header>
  )
}