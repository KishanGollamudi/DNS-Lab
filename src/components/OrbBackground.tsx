import { useEffect, useRef } from 'react'

interface Orb {
  x: number
  y: number
  vx: number
  vy: number
  radius: number
  opacity: number
  color: string
}

const ORB_COLORS = [
  'rgba(59,130,246,',   // blue-500
  'rgba(96,165,250,',   // blue-400
  'rgba(147,197,253,',  // blue-300
  'rgba(56,189,248,',   // sky-400
  'rgba(186,230,253,',  // sky-200
]

export default function OrbBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animId: number
    let orbs: Orb[] = []

    const resize = () => {
      canvas.width  = window.innerWidth
      canvas.height = window.innerHeight
    }

    const spawnOrbs = () => {
      orbs = Array.from({ length: 18 }, () => ({
        x:       Math.random() * window.innerWidth,
        y:       Math.random() * window.innerHeight,
        vx:      (Math.random() - 0.5) * 0.35,
        vy:      (Math.random() - 0.5) * 0.35,
        radius:  60 + Math.random() * 140,
        opacity: 0.06 + Math.random() * 0.10,
        color:   ORB_COLORS[Math.floor(Math.random() * ORB_COLORS.length)],
      }))
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      for (const orb of orbs) {
        // Move
        orb.x += orb.vx
        orb.y += orb.vy

        // Bounce off edges
        if (orb.x < -orb.radius)              orb.x = canvas.width  + orb.radius
        if (orb.x >  canvas.width  + orb.radius) orb.x = -orb.radius
        if (orb.y < -orb.radius)              orb.y = canvas.height + orb.radius
        if (orb.y >  canvas.height + orb.radius) orb.y = -orb.radius

        // Draw radial gradient orb
        const grad = ctx.createRadialGradient(orb.x, orb.y, 0, orb.x, orb.y, orb.radius)
        grad.addColorStop(0,   `${orb.color}${orb.opacity})`)
        grad.addColorStop(0.5, `${orb.color}${orb.opacity * 0.5})`)
        grad.addColorStop(1,   `${orb.color}0)`)

        ctx.beginPath()
        ctx.arc(orb.x, orb.y, orb.radius, 0, Math.PI * 2)
        ctx.fillStyle = grad
        ctx.fill()
      }

      animId = requestAnimationFrame(draw)
    }

    resize()
    spawnOrbs()
    draw()

    const handleResize = () => {
      resize()
      spawnOrbs()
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
    />
  )
}
