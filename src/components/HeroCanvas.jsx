import { useEffect, useRef } from 'react'
import { useTheme } from '../theme/ThemeContext'

// Lightweight neural-network canvas: drifting nodes connected by fading edges.
// Caps node count on small screens, pauses when off-screen, and honours
// prefers-reduced-motion by rendering a single static frame.
// Re-reads its colour from the CSS theme variables whenever the theme changes.
export default function HeroCanvas() {
  const canvasRef = useRef(null)
  const { theme } = useTheme()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let width = 0
    let height = 0
    let nodes = []
    let raf = 0
    let running = true
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    // Pull the current accent colour from the theme variables ("r g b").
    const accentVar = getComputedStyle(document.documentElement)
      .getPropertyValue('--c-accent-hi')
      .trim()
    const ACCENT = accentVar ? accentVar.split(/\s+/).join(', ') : '167, 139, 250'
    // Links read fainter on a light background; nodes a touch stronger.
    const linkBoost = theme === 'light' ? 0.85 : 0.5
    const nodeAlpha = theme === 'light' ? 0.7 : 0.85

    function resize() {
      const rect = canvas.getBoundingClientRect()
      width = rect.width
      height = rect.height
      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const density = Math.min(Math.max((width * height) / 22000, 22), 70)
      nodes = Array.from({ length: Math.floor(density) }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        r: Math.random() * 1.6 + 0.8,
      }))
    }

    function draw() {
      ctx.clearRect(0, 0, width, height)
      const linkDist = Math.min(width, height) * 0.16

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i]
        if (!reduce) {
          n.x += n.vx
          n.y += n.vy
          if (n.x < 0 || n.x > width) n.vx *= -1
          if (n.y < 0 || n.y > height) n.vy *= -1
        }

        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j]
          const dx = n.x - m.x
          const dy = n.y - m.y
          const dist = Math.hypot(dx, dy)
          if (dist < linkDist) {
            const alpha = (1 - dist / linkDist) * linkBoost
            ctx.strokeStyle = `rgba(${ACCENT}, ${alpha})`
            ctx.lineWidth = 0.6
            ctx.beginPath()
            ctx.moveTo(n.x, n.y)
            ctx.lineTo(m.x, m.y)
            ctx.stroke()
          }
        }

        ctx.fillStyle = `rgba(${ACCENT}, ${nodeAlpha})`
        ctx.beginPath()
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    function loop() {
      if (!running) return
      draw()
      raf = requestAnimationFrame(loop)
    }

    resize()
    if (reduce) {
      draw()
    } else {
      loop()
    }

    const onResize = () => resize()
    window.addEventListener('resize', onResize)

    // Pause when the hero scrolls out of view.
    const io = new IntersectionObserver(
      ([entry]) => {
        running = entry.isIntersecting && !reduce
        if (running) loop()
        else cancelAnimationFrame(raf)
      },
      { threshold: 0 },
    )
    io.observe(canvas)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', onResize)
      io.disconnect()
    }
  }, [theme])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 h-full w-full opacity-70"
    />
  )
}
