import { Fragment } from 'react'
import Reveal from '../components/Reveal'
import { l2r } from '../data/content'

function ArchitectureDiagram() {
  return (
    <div className="card relative overflow-hidden p-6 sm:p-8">
      {/* faint grid backdrop */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.15] [background-image:linear-gradient(rgb(var(--c-line))_1px,transparent_1px),linear-gradient(90deg,rgb(var(--c-line))_1px,transparent_1px)] [background-size:28px_28px]"
      />
      <div className="relative">
        <div className="mb-6 flex items-center gap-2 text-xs text-muted">
          <span className="h-2 w-2 rounded-full bg-accent-hi" />
          L2R training loop
        </div>

        <div className="flex flex-col items-stretch gap-3 lg:flex-row lg:items-center">
          {l2r.architecture.stages.map((s, i) => (
            <Fragment key={s.label}>
              <div className="flex-1 rounded-xl border border-line bg-surface-2/70 px-4 py-4 text-center transition-colors hover:border-accent/60">
                <div className="font-display text-sm font-semibold text-text">
                  {s.label}
                </div>
                <div className="mt-1 text-xs text-muted">{s.sub}</div>
              </div>
              {i < l2r.architecture.stages.length - 1 && (
                <div className="flex items-center justify-center text-accent-hi">
                  <span className="hidden lg:block">→</span>
                  <span className="lg:hidden">↓</span>
                </div>
              )}
            </Fragment>
          ))}
        </div>

        {/* feedback loop caption */}
        <div className="mt-5 flex items-center gap-2 text-xs text-muted">
          <span className="h-px flex-1 bg-line" />
          agents&rsquo; returns feed back to refresh LLM guidance
          <span className="h-px flex-1 bg-line" />
        </div>

        <p className="mt-5 text-xs italic text-muted/70">{l2r.architecture.note}</p>
      </div>
    </div>
  )
}

export default function FeaturedProject() {
  return (
    <section id="l2r" className="relative z-10 scroll-mt-20 py-24 sm:py-32">
      {/* accent frame */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent" />

      <div className="section-shell">
        {/* Header */}
        <div className="flex flex-col gap-6">
          <Reveal as="span" className="eyebrow">
            <span className="h-px w-6 bg-accent-hi" />
            Flagship Project · {l2r.context}
          </Reveal>

          <Reveal>
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2">
              <h2 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl">
                {l2r.name}
              </h2>
              <span className="text-lg text-muted">— {l2r.fullName}</span>
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <p className="max-w-3xl text-lg leading-relaxed text-text/90">
              {l2r.subtitle}
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="flex flex-wrap gap-2">
              {l2r.tags.map((t) => (
                <span key={t} className="chip border-accent/30 text-accent-hi">
                  {t}
                </span>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Problem + Approach */}
        <div className="mt-16 grid gap-10 lg:grid-cols-2">
          <Reveal>
            <div className="card h-full p-7">
              <h3 className="eyebrow mb-3">{l2r.problem.heading}</h3>
              <p className="font-display text-xl font-medium text-text">
                {l2r.problem.lede}
              </p>
              <p className="mt-4 leading-relaxed text-muted">{l2r.problem.body}</p>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="card h-full p-7">
              <h3 className="eyebrow mb-3">{l2r.approach.heading}</h3>
              <p className="font-display text-xl font-medium text-text">
                {l2r.approach.lede}
              </p>
              <div className="mt-5 space-y-4">
                {l2r.approach.points.map((pt) => (
                  <div key={pt.title} className="flex gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-hi" />
                    <div>
                      <div className="text-sm font-semibold text-text">
                        {pt.title}
                      </div>
                      <div className="mt-0.5 text-sm leading-relaxed text-muted">
                        {pt.text}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        {/* Architecture */}
        <div className="mt-16">
          <Reveal>
            <h3 className="eyebrow mb-5">
              <span className="h-px w-6 bg-accent-hi" />
              {l2r.architecture.heading}
            </h3>
          </Reveal>
          <Reveal delay={0.05}>
            <ArchitectureDiagram />
          </Reveal>
        </div>

        {/* Results */}
        <div className="mt-16">
          <Reveal>
            <h3 className="eyebrow mb-3">
              <span className="h-px w-6 bg-accent-hi" />
              {l2r.results.heading}
            </h3>
          </Reveal>
          <Reveal delay={0.05}>
            <p className="max-w-2xl font-display text-xl font-medium text-text">
              {l2r.results.lede}
            </p>
          </Reveal>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {l2r.results.headline.map((h, i) => (
              <Reveal key={h.label} delay={0.05 * i}>
                <div className="card p-6 text-center">
                  <div className="font-display text-4xl font-semibold text-gradient">
                    {h.value}
                  </div>
                  <div className="mt-2 text-xs uppercase tracking-wide text-muted">
                    {h.label}
                  </div>
                </div>
              </Reveal>
            ))}
            <Reveal delay={0.1} className="sm:col-span-2">
              <div className="card flex h-full items-center p-6">
                <p className="text-sm leading-relaxed text-muted">
                  {l2r.results.takeaway}
                </p>
              </div>
            </Reveal>
          </div>

          {/* Environments */}
          <div className="mt-8">
            <p className="mb-4 text-sm font-medium text-muted">
              Benchmarked across three cooperative MARL environments:
            </p>
            <div className="grid gap-4 md:grid-cols-3">
              {l2r.results.envs.map((env, i) => (
                <Reveal key={env.name} delay={0.06 * i}>
                  <div className="card group h-full p-6 transition-colors hover:border-accent/50">
                    <div className="mb-3 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-accent-gradient font-display text-sm font-bold text-bg">
                      {i + 1}
                    </div>
                    <div className="font-display text-base font-semibold text-text">
                      {env.name}
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {env.text}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>

        {/* Credits */}
        <Reveal delay={0.05}>
          <div className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-3 rounded-xl border border-line bg-surface/40 px-6 py-5 text-sm">
            {l2r.collaborators.map((c) => (
              <div key={c.name} className="flex flex-col">
                <span className="text-[0.65rem] uppercase tracking-[0.2em] text-muted">
                  {c.role}
                </span>
                <span className="text-text">
                  {c.name}
                  {c.org && <span className="text-muted"> · {c.org}</span>}
                </span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
