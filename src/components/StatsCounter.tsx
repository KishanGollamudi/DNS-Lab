import { useRef, useEffect, useState } from 'react'
import { motion, useInView } from 'framer-motion'

const GOLD       = '#c8960c'
const GOLD_LIGHT = '#e8b830'
const GOLD_DARK  = '#a0720a'

const STATS = [
  { value: 1,  suffix: '+', label: 'Years Experience'          },
  { value: 2,  suffix: '',  label: 'Production Projects'       },
  { value: 5,  suffix: '',  label: 'Certifications'            },
  { value: 15, suffix: '+', label: 'CVEs Blocked in Production'},
]

function CountUp({ target, suffix, start }: { target: number; suffix: string; start: boolean }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!start) return
    let frame = 0
    const duration = 1800
    const totalFrames = Math.round(duration / 16)
    const timer = setInterval(() => {
      frame++
      const progress = frame / totalFrames
      const eased = 1 - Math.pow(1 - progress, 3) // ease-out cubic
      setCount(Math.min(Math.round(eased * target), target))
      if (frame >= totalFrames) clearInterval(timer)
    }, 16)
    return () => clearInterval(timer)
  }, [start, target])

  return (
    <span>
      {count}{suffix}
    </span>
  )
}

export default function StatsCounter() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section ref={ref} className="py-16 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.12, duration: 0.6 }}
              className="glass-card rounded-2xl p-6 flex flex-col items-center gap-2 text-center"
              whileHover={{ y: -4, boxShadow: '0 12px 32px rgba(184,134,11,0.16)' }}
            >
              <p
                className="text-4xl md:text-5xl font-bold"
                style={{ fontFamily: "'Georgia', serif", color: GOLD }}
              >
                <CountUp target={stat.value} suffix={stat.suffix} start={inView} />
              </p>
              <div
                className="w-8 h-px rounded-full"
                style={{ background: `linear-gradient(90deg, ${GOLD_DARK}, ${GOLD_LIGHT})` }}
              />
              <p className="text-xs font-medium tracking-wide leading-snug" style={{ color: '#7a6030' }}>
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
