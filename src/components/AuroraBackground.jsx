// Fixed, GPU-cheap radial "aurora" glows that give the dark theme depth.
// Purely decorative and non-interactive.
export default function AuroraBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <div
        className="absolute -top-40 -left-32 h-[38rem] w-[38rem] rounded-full bg-accent blur-[130px] animate-aurora-drift"
        style={{ opacity: 'var(--aurora-strong)' }}
      />
      <div
        className="absolute top-1/3 -right-40 h-[34rem] w-[34rem] rounded-full bg-accent-hi blur-[140px] animate-aurora-drift"
        style={{ animationDelay: '-6s', opacity: 'var(--aurora-soft)' }}
      />
      <div
        className="absolute bottom-[-12rem] left-1/4 h-[30rem] w-[30rem] rounded-full bg-accent-hi blur-[150px] animate-aurora-drift"
        style={{ animationDelay: '-11s', opacity: 'var(--aurora-strong)' }}
      />
      {/* subtle vignette — matches whichever theme background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_55%,rgb(var(--c-bg)/0.85)_100%)]" />
    </div>
  )
}
