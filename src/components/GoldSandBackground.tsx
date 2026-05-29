import { useEffect, useRef } from 'react'

interface Particle {
  x: number
  y: number
  size: number
  speed: number
  opacity: number
  hue: number
}

export default function GoldSandBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animId: number
    let particles: Particle[] = []
    let time = 0

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    const spawnParticles = () => {
      particles = []
      const count = Math.floor((canvas.width * canvas.height) / 5000)
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: canvas.height + Math.random() * 200,
          size: 0.8 + Math.random() * 2.2,
          speed: 0.25 + Math.random() * 0.5,
          opacity: 0.25 + Math.random() * 0.45,
          hue: 38 + Math.random() * 18,
        })
      }
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      time += 0.008

      for (const p of particles) {
        // Diagonal wave motion: move up + right with sine wave
        const waveOffset = Math.sin(time + p.y * 0.003) * 30
        p.y -= p.speed
        p.x += p.speed * 0.6 + waveOffset * 0.02

        // Reset particle when it goes off top or right edge
        if (p.y < -50 || p.x > canvas.width + 50) {
          p.y = canvas.height + Math.random() * 100
          p.x = Math.random() * canvas.width * 0.3 - 50 // spawn from left side
        }

        // Draw particle with gold gradient
        const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 2.5)
        gradient.addColorStop(0,   `hsla(${p.hue}, 90%, 70%, ${p.opacity})`)
        gradient.addColorStop(0.4, `hsla(${p.hue}, 85%, 60%, ${p.opacity * 0.6})`)
        gradient.addColorStop(1,   `hsla(${p.hue}, 80%, 50%, 0)`)

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size * 2.5, 0, Math.PI * 2)
        ctx.fillStyle = gradient
        ctx.fill()

        // Bright shimmer core
        ctx.shadowBlur = 8
        ctx.shadowColor = `hsla(${p.hue}, 95%, 75%, ${p.opacity * 0.6})`
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size * 0.6, 0, Math.PI * 2)
        ctx.fillStyle = `hsla(${p.hue}, 95%, 82%, ${p.opacity})`
        ctx.fill()
        ctx.shadowBlur = 0
      }

      animId = requestAnimationFrame(draw)
    }

    resize()
    spawnParticles()
    draw()

    const handleResize = () => {
      resize()
      spawnParticles()
    }

    window.addEventListener('resize', handleResize)
    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-[1] pointer-events-none"
      style={{ mixBlendMode: 'normal' }}
    />
  )
}
