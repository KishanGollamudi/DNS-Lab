import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const draw = (delay: number, duration = 1.1) => ({
  hidden: { pathLength: 0, opacity: 0 },
  visible: {
    pathLength: 1,
    opacity: 1,
    transition: {
      pathLength: { delay, duration, ease: 'easeInOut' },
      opacity:    { delay, duration: 0.01 },
    },
  },
})

export default function LoadingScreen({ onDone }: { onDone: () => void }) {
  const [phase, setPhase] = useState<'in' | 'hold' | 'out'>('in')

  useEffect(() => {
    const t1 = setTimeout(() => setPhase('hold'), 800)
    const t2 = setTimeout(() => setPhase('out'),  3000)
    const t3 = setTimeout(() => onDone(),          3500)
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3) }
  }, [onDone])

  return (
    <AnimatePresence>
      {phase !== 'out' && (
        <motion.div
          key="loader"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center"
          style={{ background: '#fafaf7' }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.82 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="w-56 h-56"
          >
            <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
              <defs>
                <linearGradient id="g1" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%"   stopColor="#a0720a" />
                  <stop offset="35%"  stopColor="#c8960c" />
                  <stop offset="65%"  stopColor="#e8b830" />
                  <stop offset="100%" stopColor="#b07810" />
                </linearGradient>
              </defs>

              <motion.path d="M100 140 C 84 116, 78 88, 100 54 C 122 88, 116 116, 100 140 Z"
                stroke="url(#g1)" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round"
                variants={draw(0.05, 1.15)} initial="hidden" animate="visible"/>

              <motion.path d="M100 140 C 80 120, 64 96, 68 62 C 88 78, 98 116, 100 140 Z"
                stroke="url(#g1)" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round"
                variants={draw(0.28, 1.1)} initial="hidden" animate="visible"/>

              <motion.path d="M100 140 C 120 120, 136 96, 132 62 C 112 78, 102 116, 100 140 Z"
                stroke="url(#g1)" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round"
                variants={draw(0.28, 1.1)} initial="hidden" animate="visible"/>

              <motion.path d="M100 142 C 76 126, 52 108, 48 76 C 72 86, 94 120, 100 142 Z"
                stroke="url(#g1)" strokeWidth="2.7" strokeLinecap="round" strokeLinejoin="round"
                variants={draw(0.5, 1.1)} initial="hidden" animate="visible"/>

              <motion.path d="M100 142 C 124 126, 148 108, 152 76 C 128 86, 106 120, 100 142 Z"
                stroke="url(#g1)" strokeWidth="2.7" strokeLinecap="round" strokeLinejoin="round"
                variants={draw(0.5, 1.1)} initial="hidden" animate="visible"/>

              <motion.path d="M100 144 C 72 132, 44 118, 34 88 C 62 94, 90 126, 100 144 Z"
                stroke="url(#g1)" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"
                variants={draw(0.72, 1.05)} initial="hidden" animate="visible"/>

              <motion.path d="M100 144 C 128 132, 156 118, 166 88 C 138 94, 110 126, 100 144 Z"
                stroke="url(#g1)" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"
                variants={draw(0.72, 1.05)} initial="hidden" animate="visible"/>

              <motion.path d="M100 146 C 70 140, 42 136, 28 112 C 56 116, 86 136, 100 146 Z"
                stroke="url(#g1)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
                variants={draw(0.92, 1.0)} initial="hidden" animate="visible"/>

              <motion.path d="M100 146 C 130 140, 158 136, 172 112 C 144 116, 114 136, 100 146 Z"
                stroke="url(#g1)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
                variants={draw(0.92, 1.0)} initial="hidden" animate="visible"/>

              <motion.circle cx="100" cy="126" r="4" stroke="url(#g1)" strokeWidth="2.2"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.6, duration: 0.4, ease: 'backOut' }}
              />
            </svg>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5, duration: 0.6 }}
            className="mt-2 text-center"
          >
            <p className="text-base font-semibold tracking-[0.2em]"
              style={{ color: '#a0720a', fontFamily: "'Georgia', serif" }}>
              KISHAN GOLLAMUDI
            </p>
            <p className="text-xs mt-1.5 tracking-[0.28em] uppercase" style={{ color: '#c8960c' }}>
              DevOps · Cloud Engineer
            </p>
          </motion.div>

          <motion.div
            className="absolute bottom-10 w-28 h-px rounded-full overflow-hidden"
            style={{ background: 'rgba(184,134,11,0.15)' }}
          >
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.2, duration: 2.4, ease: 'easeInOut' }}
              className="h-full origin-left rounded-full"
              style={{ background: 'linear-gradient(90deg, #a0720a, #e8b830, #a0720a)' }}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
