import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useTheme } from '../theme/ThemeContext'
import { MoonIcon, SunIcon } from './Icons'

// Sun/moon toggle with a soft cross-fade + rotate between icons.
export default function ThemeToggle({ className = '' }) {
  const { theme, toggleTheme } = useTheme()
  const reduce = useReducedMotion()
  const isDark = theme === 'dark'

  return (
    <button
      onClick={toggleTheme}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      className={`relative grid h-9 w-9 place-items-center overflow-hidden rounded-lg border border-line bg-surface text-accent-hi transition-colors hover:border-accent/60 ${className}`}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={theme}
          initial={reduce ? { opacity: 0 } : { opacity: 0, rotate: -90, scale: 0.6 }}
          animate={reduce ? { opacity: 1 } : { opacity: 1, rotate: 0, scale: 1 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, rotate: 90, scale: 0.6 }}
          transition={{ duration: 0.25, ease: 'easeInOut' }}
          className="absolute inline-flex"
        >
          {isDark ? (
            <MoonIcon className="h-[18px] w-[18px]" />
          ) : (
            <SunIcon className="h-[18px] w-[18px]" />
          )}
        </motion.span>
      </AnimatePresence>
    </button>
  )
}
