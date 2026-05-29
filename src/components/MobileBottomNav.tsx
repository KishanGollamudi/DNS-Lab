import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Home, Layers, FolderOpen, Award, Mail } from 'lucide-react'

const GOLD      = '#c8960c'
const GOLD_DARK = '#a0720a'

const LINKS = [
  { icon: Home,       label: 'Home',    id: 'hero'           },
  { icon: Layers,     label: 'Skills',  id: 'about'          },
  { icon: FolderOpen, label: 'Projects',id: 'projects'       },
  { icon: Award,      label: 'Certs',   id: 'certifications' },
  { icon: Mail,       label: 'Contact', id: 'contact'        },
]

export default function MobileBottomNav() {
  const [active, setActive] = useState('hero')

  useEffect(() => {
    const onScroll = () => {
      for (const link of [...LINKS].reverse()) {
        const el = document.getElementById(link.id)
        if (el && window.scrollY >= el.offsetTop - 140) {
          setActive(link.id)
          break
        }
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <motion.nav
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.5, duration: 0.5, ease: 'easeOut' }}
      className="fixed bottom-0 left-0 right-0 z-40 md:hidden px-2 pb-2"
    >
      <div
        className="flex items-center justify-around rounded-2xl px-2 py-2"
        style={{
          background: 'rgba(255,252,242,0.92)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          border: '1px solid rgba(200,150,12,0.25)',
          boxShadow: '0 -4px 24px rgba(184,134,11,0.1)',
        }}
      >
        {LINKS.map(link => {
          const isActive = active === link.id
          return (
            <button
              key={link.id}
              onClick={() => scrollTo(link.id)}
              className="flex flex-col items-center gap-1 px-3 py-2 rounded-xl transition-all relative"
              style={{ minWidth: 52 }}
            >
              {isActive && (
                <motion.div
                  layoutId="bottom-pill"
                  className="absolute inset-0 rounded-xl"
                  style={{ background: 'rgba(200,150,12,0.12)', border: '1px solid rgba(200,150,12,0.2)' }}
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
              <link.icon
                className="w-5 h-5 relative z-10"
                style={{ color: isActive ? GOLD : '#a08050' }}
              />
              <span
                className="text-[10px] font-medium relative z-10"
                style={{ color: isActive ? GOLD_DARK : '#a08050' }}
              >
                {link.label}
              </span>
            </button>
          )
        })}
      </div>
    </motion.nav>
  )
}
