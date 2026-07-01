import { motion, useReducedMotion } from 'framer-motion'
import HeroCanvas from '../components/HeroCanvas'
import { ArrowIcon, ArrowUpRight } from '../components/Icons'
import { profile } from '../data/content'

export default function Hero() {
  const reduce = useReducedMotion()

  const container = {
    hidden: {},
    show: {
      transition: { staggerChildren: 0.08, delayChildren: 0.1 },
    },
  }
  const item = {
    hidden: reduce ? { opacity: 0 } : { opacity: 0, y: 20 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
    },
  }

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-16"
    >
      <HeroCanvas />

      <div className="section-shell relative z-10 py-20">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="max-w-4xl"
        >
          <motion.div variants={item} className="eyebrow mb-6">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-pulse-dot rounded-full bg-accent-hi" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-hi" />
            </span>
            AI Engineer · ENSIA Graduate · Algiers
          </motion.div>

          <motion.h1
            variants={item}
            className="font-display text-[clamp(2.75rem,8vw,6rem)] font-semibold leading-[0.95] tracking-tight"
          >
            {profile.firstName}{' '}
            <span className="text-gradient">{profile.lastName}</span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-6 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl"
          >
            {profile.tagline}
          </motion.p>

          <motion.p
            variants={item}
            className="mt-3 max-w-2xl text-sm leading-relaxed text-muted/80"
          >
            I build deep-learning systems across multi-agent RL, computer vision
            and NLP — and the full-stack products that put them to work.
          </motion.p>

          <motion.div
            variants={item}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href="#l2r"
              className="group inline-flex items-center gap-2 rounded-full bg-accent-gradient px-6 py-3 text-sm font-semibold text-bg shadow-glow transition-transform hover:-translate-y-0.5"
            >
              Explore L2R
              <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href={profile.resume}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 rounded-full border border-line bg-surface/60 px-6 py-3 text-sm font-semibold text-text backdrop-blur-sm transition-colors hover:border-accent-hi"
            >
              View Résumé
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <a
        href="#about"
        aria-label="Scroll to about"
        className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-muted transition-colors hover:text-text sm:flex"
      >
        <span className="text-[0.65rem] uppercase tracking-[0.3em]">Scroll</span>
        <span className="flex h-9 w-5 items-start justify-center rounded-full border border-line p-1">
          <motion.span
            className="h-1.5 w-1 rounded-full bg-accent-hi"
            animate={reduce ? {} : { y: [0, 10, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          />
        </span>
      </a>
    </section>
  )
}
