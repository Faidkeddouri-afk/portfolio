import { motion, useReducedMotion } from 'framer-motion'

// Scroll-triggered reveal. Respects prefers-reduced-motion.
export default function Reveal({
  children,
  delay = 0,
  y = 24,
  as = 'div',
  className = '',
  once = true,
}) {
  const reduce = useReducedMotion()
  const MotionTag = motion[as] || motion.div

  return (
    <MotionTag
      className={className}
      initial={reduce ? { opacity: 0 } : { opacity: 0, y }}
      whileInView={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
      viewport={{ once, margin: '-80px' }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </MotionTag>
  )
}
