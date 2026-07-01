import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { timeline } from '../data/content'

export default function Timeline() {
  return (
    <section id="timeline" className="relative z-10 scroll-mt-20 py-24 sm:py-32">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Journey"
          title="Experience & education."
          lead="Where I've studied, researched, and built."
        />

        <div className="relative mt-14 pl-8 sm:pl-10">
          {/* vertical rail */}
          <div className="absolute left-[7px] top-2 h-full w-px bg-gradient-to-b from-accent via-line to-transparent sm:left-[9px]" />

          <div className="space-y-10">
            {timeline.map((t, i) => (
              <Reveal key={t.title} delay={0.05 * i}>
                <div className="relative">
                  {/* node */}
                  <span
                    className={`absolute -left-8 top-1.5 grid h-4 w-4 place-items-center rounded-full border-2 sm:-left-10 ${
                      t.kind === 'education'
                        ? 'border-accent-hi bg-bg'
                        : 'border-accent bg-accent-gradient'
                    }`}
                  >
                    {t.kind === 'work' && (
                      <span className="h-1 w-1 rounded-full bg-bg" />
                    )}
                  </span>

                  <div className="flex flex-col gap-1">
                    <span className="text-xs font-semibold uppercase tracking-[0.15em] text-accent-hi">
                      {t.period}
                    </span>
                    <h3 className="font-display text-lg font-semibold text-text">
                      {t.title}
                    </h3>
                    <span className="text-sm text-muted">{t.org}</span>
                    <p className="mt-1 max-w-2xl text-sm leading-relaxed text-muted/90">
                      {t.text}
                    </p>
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
