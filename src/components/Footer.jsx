export default function Footer() {
  return (
    <footer id="contact" className="scroll-mt-20 border-t border-line">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="flex items-center gap-2 font-mono text-sm text-ink-soft">
              <span className="h-2.5 w-2.5 bg-ember" />
              CONTACT · 联系
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-5xl">一起做点有趣的事</h2>
          </div>
          <div className="flex flex-col gap-2 font-mono text-sm">
            <a href="mailto:wyb6688@hotmail.com" className="text-ink-soft transition-colors hover:text-ember">
              wyb6688@hotmail.com
            </a>
            <a href="https://github.com/HubWong" target="_blank" rel="noreferrer" className="text-ink-soft transition-colors hover:text-ember">
              github.com/HubWong
            </a>
            <a href="https://t.me/hisenwong" target="_blank" rel="noreferrer" className="text-ink-soft transition-colors hover:text-ember">
              t.me/hisenwong
            </a>
            <a href="https://x.com/wyb1988cn" target="_blank" rel="noreferrer" className="text-ink-soft transition-colors hover:text-ember">
              x.com/wyb1988cn
            </a>
          </div>
        </div>
        <div className="mt-16 flex items-center justify-between border-t border-line pt-6 font-mono text-xs text-ink-soft">
          <span>© 2026 c2me</span>
          <span>Made with Vite + React + Tailwind</span>
        </div>
      </div>
    </footer>
  )
}