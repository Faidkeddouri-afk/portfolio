import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { about } from '../data/content'

export default function About() {
  return (
    <section id="about" className="relative z-10 scroll-mt-20 py-24 sm:py-32">
      <div className="section-shell">
        <SectionHeading eyebrow="About" title="Fresh out of ENSIA, already shipping." />

        <div className="mt-12 grid gap-12 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <Reveal>
              <p className="text-lg leading-relaxed text-text/90">{about.intro}</p>
            </Reveal>
            {about.body.map((p, i) => (
              <Reveal key={i} delay={0.05 * (i + 1)}>
                <p className="mt-5 leading-relaxed text-muted">{p}</p>
              </Reveal>
            ))}
            <Reveal delay={0.2}>
              <p className="mt-6 rounded-xl border-l-2 border-accent/60 bg-surface/40 py-3 pl-4 pr-3 text-sm italic leading-relaxed text-muted">
                {about.personality}
              </p>
            </Reveal>

            <Reveal delay={0.25}>
              <div className="mt-8 flex flex-wrap gap-2">
                {about.focusAreas.map((f) => (
                  <span key={f} className="chip">
                    {f}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="grid grid-cols-2 gap-4 self-start">
            {about.highlights.map((h, i) => (
              <Reveal key={h.label} delay={0.08 * i}>
                <div className="card h-full p-5 transition-colors hover:border-accent/50">
                  <div className="font-display text-3xl font-semibold text-gradient">
                    {h.value}
                  </div>
                  <div className="mt-2 text-xs leading-relaxed text-muted">
                    {h.label}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
