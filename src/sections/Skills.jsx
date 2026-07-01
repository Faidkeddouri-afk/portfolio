import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { languages, skills } from '../data/content'

export default function Skills() {
  return (
    <section id="skills" className="relative z-10 scroll-mt-20 py-24 sm:py-32">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Toolkit"
          title="Skills & stack."
          lead="The tools I reach for across research and product work."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((group, i) => (
            <Reveal key={group.category} delay={0.05 * i}>
              <div className="card h-full p-6 transition-colors hover:border-accent/40">
                <h3 className="font-display text-sm font-semibold uppercase tracking-[0.15em] text-accent-hi">
                  {group.category}
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-lg border border-line bg-surface-2/50 px-3 py-1.5 text-sm text-text/90 transition-colors hover:border-accent/50 hover:text-text"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}

          <Reveal delay={0.15}>
            <div className="card h-full p-6 transition-colors hover:border-accent/40">
              <h3 className="font-display text-sm font-semibold uppercase tracking-[0.15em] text-accent-hi">
                Languages
              </h3>
              <div className="mt-4 space-y-3">
                {languages.map((l) => (
                  <div key={l.name} className="flex items-center justify-between">
                    <span className="text-sm text-text/90">{l.name}</span>
                    <span className="text-xs uppercase tracking-wide text-muted">
                      {l.level}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
