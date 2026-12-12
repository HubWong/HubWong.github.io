export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 md:grid-cols-[1.2fr_0.8fr] md:items-center md:py-28">
        <div>
          <p className="animate-rise flex items-center gap-2 font-mono text-sm text-ink-soft">
            <span className="h-2.5 w-2.5 bg-ember" />
            PORTFOLIO · 项目作品集
          </p>
          <h1 className="animate-rise mt-5 font-display text-6xl font-bold leading-none tracking-tight sm:text-7xl" style={{ animationDelay: '0.08s' }}>
            c<span className="text-warm">2</span>me
          </h1>
          <p className="animate-rise mt-5 text-xl font-medium text-ink sm:text-2xl" style={{ animationDelay: '0.16s' }}>
            独立开发者，用代码把想法变成产品。
          </p>
          <p className="animate-rise mt-4 max-w-md text-ink-soft" style={{ animationDelay: '0.24s' }}>
            这里记录我亲手打造的项目与作品——从产品设计到工程实现，每一个都带着真实的思考。
          </p>
          <div className="animate-rise mt-8 flex flex-wrap gap-4" style={{ animationDelay: '0.32s' }}>
            <a href="#projects" className="bg-warm px-6 py-3 font-mono text-sm font-bold text-ink transition-transform hover:-translate-y-0.5">
              查看项目 ↓
            </a>
            <a href="#about" className="border border-ink px-6 py-3 font-mono text-sm font-bold text-ink transition-colors hover:bg-ink hover:text-paper">
              关于我
            </a>
          </div>
        </div>

        <div className="animate-rise hidden md:block" style={{ animationDelay: '0.2s' }}>
          <div className="bg-warm bg-grid relative ml-auto aspect-square w-full max-w-sm">
            <div className="absolute inset-0 grid place-items-center">
              <span className="font-display text-8xl font-bold text-ink">c2</span>
            </div>
            <span className="absolute bottom-4 right-4 font-mono text-xs text-ink/70">■ 方正 · 暖色</span>
          </div>
        </div>
      </div>
    </section>
  )
}