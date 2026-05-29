import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import Terminal from './Terminal'

const GOLD        = '#c8960c'
const GOLD_LIGHT  = '#e8b830'
const GOLD_DARK   = '#a0720a'

const SUBTITLES = [
  'DevOps Engineer',
  'Cloud Infrastructure',
  'CI/CD Specialist',
  'Kubernetes Engineer',
]

export default function Hero() {
  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  // Parallax on hero name
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] })
  const nameY = useTransform(scrollYProgress, [0, 1], [0, -60])

  // Rotating subtitle
  const [subIdx, setSubIdx] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setSubIdx(i => (i + 1) % SUBTITLES.length), 2500)
    return () => clearInterval(t)
  }, [])

  return (
    <section ref={sectionRef} id="hero" className="min-h-screen flex items-center justify-center px-4 pt-32 pb-24">
      <div className="max-w-3xl w-full text-center">

        {/* Name with parallax */}
        <motion.div
          style={{ y: nameY }}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-2"
        >
          <h1
            className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight gold-shimmer-text"
            style={{ fontFamily: "'Georgia', serif" }}
          >
            Kishan Gollamudi
          </h1>

          {/* Rotating subtitle */}
          <div className="mt-3 h-8 flex items-center justify-center overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.p
                key={subIdx}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.4, ease: 'easeInOut' }}
                className="text-lg font-medium tracking-wide"
                style={{ color: '#7a6030' }}
              >
                {SUBTITLES[subIdx]}
              </motion.p>
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Gold divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="h-px w-24 mx-auto my-8 rounded-full"
          style={{ background: `linear-gradient(90deg, ${GOLD_DARK}, ${GOLD_LIGHT}, ${GOLD_DARK})` }}
        />

        {/* Terminal */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.7 }}
          className="mb-8"
        >
          <Terminal />
        </motion.div>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.0, duration: 0.8 }}
          className="text-base md:text-lg max-w-xl mx-auto leading-relaxed mb-10"
          style={{ color: '#5a4a20' }}
        >
          Automating cloud infrastructure, building resilient CI/CD pipelines, and bridging DevOps with developer experience.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.7 }}
          className="flex flex-wrap gap-4 justify-center"
        >
          <motion.button
            onClick={() => scrollTo('contact')}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="px-8 py-3.5 rounded-full font-semibold text-white text-sm tracking-wide shadow-md"
            style={{ background: `linear-gradient(135deg, ${GOLD_DARK}, ${GOLD}, ${GOLD_LIGHT})` }}
          >
            Get In Touch
          </motion.button>
          <motion.button
            onClick={() => scrollTo('about')}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="px-8 py-3.5 rounded-full font-semibold text-sm tracking-wide glass"
            style={{ color: GOLD_DARK }}
          >
            Explore Work
          </motion.button>
        </motion.div>

        {/* Scroll cue */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ delay: 2, duration: 2, repeat: Infinity }}
          className="flex justify-center mt-16"
        >
          <ChevronDown className="w-6 h-6" style={{ color: GOLD }} />
        </motion.div>
      </div>
    </section>
  )
}
