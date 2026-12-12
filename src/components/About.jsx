const skills = ['JavaScript', 'React', 'Vite', 'Tailwind CSS', 'Node.js', 'Git', 'Figma', 'TypeScript']

export default function About() {
  return (
    <section id="about" className="scroll-mt-20 border-t border-line bg-paper-deep">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 md:grid-cols-2">
        <div>
          <p className="flex items-center gap-2 font-mono text-sm text-ink-soft">
            <span className="h-2.5 w-2.5 bg-ember" />
            ABOUT · 关于我
          </p>
          <h2 className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-5xl">关于我</h2>
          <p className="mt-6 leading-relaxed text-ink-soft">
            你好，我是 c2me，一名独立开发者。我喜欢把模糊的想法拆解成清晰的产品，
            从交互设计到工程落地，享受整个过程带来的确定性。
          </p>
          <p className="mt-4 leading-relaxed text-ink-soft">
            这里是我的作品集，记录着我在不同阶段的实践与思考。如果你对我的项目感兴趣，
            欢迎通过邮件或 GitHub 与我交流。
          </p>
        </div>
        <div>
          <h3 className="font-mono text-sm text-ink-soft">SKILLS · 技能</h3>
          <div className="mt-4 flex flex-wrap gap-3">
            {skills.map((s) => (
              <span key={s} className="border border-ink/15 bg-cream px-4 py-2 font-mono text-sm">
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}