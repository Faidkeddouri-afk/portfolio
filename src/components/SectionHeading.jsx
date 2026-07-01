import Reveal from './Reveal'

// Consistent eyebrow + title + optional lead for every section.
export default function SectionHeading({ eyebrow, title, lead, align = 'left' }) {
  const alignment = align === 'center' ? 'items-center text-center mx-auto' : 'items-start'
  return (
    <div className={`flex flex-col ${alignment} max-w-2xl`}>
      {eyebrow && (
        <Reveal as="span" className="eyebrow mb-4">
          <span className="h-px w-6 bg-accent-hi" />
          {eyebrow}
        </Reveal>
      )}
      <Reveal delay={0.05}>
        <h2 className="font-display text-3xl font-semibold tracking-tight text-text sm:text-4xl md:text-5xl">
          {title}
        </h2>
      </Reveal>
      {lead && (
        <Reveal delay={0.1}>
          <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">{lead}</p>
        </Reveal>
      )}
    </div>
  )
}
