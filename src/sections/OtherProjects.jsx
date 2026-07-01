import { motion, useReducedMotion } from 'framer-motion'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { ArrowUpRight } from '../components/Icons'
import { projects } from '../data/content'

function ProjectCard({ p, index, large }) {
  const reduce = useReducedMotion()
  return (
    <Reveal delay={0.05 * index} className={large ? 'md:col-span-2' : ''}>
      <motion.article
        whileHover={reduce ? {} : { y: -6 }}
        transition={{ type: 'spring', stiffness: 300, damping: 24 }}
        className="card group relative h-full overflow-hidden p-6 transition-colors hover:border-accent/50"
      >
        {/* glow on hover */}
        <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-accent/10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />

        <div className="relative flex h-full flex-col">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="font-display text-lg font-semibold text-text">
                {p.title}
              </h3>
              <p className="mt-0.5 text-xs text-muted">{p.org}</p>
            </div>
            {p.metric && (
              <span className="shrink-0 rounded-full border border-accent/30 px-3 py-1 text-xs font-medium text-accent-hi">
                {p.metric}
              </span>
            )}
          </div>

          <p className="mt-4 flex-1 text-sm leading-relaxed text-muted">
            {p.blurb}
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-2">
            {p.tags.map((t) => (
              <span
                key={t}
                className="rounded-md bg-surface-2/70 px-2 py-1 text-[0.7rem] text-muted"
              >
                {t}
              </span>
            ))}
            <span className="ml-auto text-[0.7rem] text-muted/70">{p.period}</span>
          </div>
        </div>
      </motion.article>
    </Reveal>
  )
}

export default function OtherProjects() {
  const featured = projects.filter((p) => p.featured)
  const rest = projects.filter((p) => !p.featured)

  return (
    <section id="projects" className="relative z-10 scroll-mt-20 py-24 sm:py-32">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Selected Work"
          title="More things I've built."
          lead="From assistive computer vision to bilingual full-stack products — a mix of research and shipped software."
        />

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {featured.map((p, i) => (
            <ProjectCard key={p.title} p={p} index={i} />
          ))}
        </div>

        <Reveal delay={0.1}>
          <p className="mb-4 mt-10 text-xs font-semibold uppercase tracking-[0.2em] text-muted">
            Also
          </p>
        </Reveal>
        <div className="grid gap-5 md:grid-cols-3">
          {rest.map((p, i) => (
            <ProjectCard key={p.title} p={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
