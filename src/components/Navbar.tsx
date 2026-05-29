import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const GOLD_DARK = '#a0720a'

const LINKS = [
  { label: 'Home',           id: 'hero'           },
  { label: 'Skills',         id: 'about'          },
  { label: 'Projects',       id: 'projects'       },
  { label: 'Certifications', id: 'certifications' },
  { label: 'Contact',        id: 'contact'        },
]

export default function Navbar() {
  const [active, setActive]     = useState('hero')
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20)
      for (const link of [...LINKS].reverse()) {
        const el = document.getElementById(link.id)
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActive(link.id)
          break
        }
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-6 md:px-10 h-16"
        style={{
          background: scrolled ? 'rgba(255,252,242,0.82)' : 'transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          WebkitBackdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(200,150,12,0.2)' : '1px solid transparent',
          boxShadow: scrolled ? '0 4px 24px rgba(184,134,11,0.08)' : 'none',
          transition: 'background 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease',
        }}
      >
        {/* Logo — mini lotus SVG + name */}
        <button
          onClick={() => scrollTo('hero')}
          className="flex items-center gap-2.5"
        >
          <svg width="28" height="28" viewBox="0 0 200 200" fill="none">
            <defs>
              <linearGradient id="navGold" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%"   stopColor="#a0720a" />
                <stop offset="50%"  stopColor="#e8b830" />
                <stop offset="100%" stopColor="#a0720a" />
              </linearGradient>
            </defs>
            <path d="M100 140 C 84 116, 78 88, 100 54 C 122 88, 116 116, 100 140 Z" stroke="url(#navGold)" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M100 140 C 80 120, 64 96, 68 62 C 88 78, 98 116, 100 140 Z" stroke="url(#navGold)" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M100 140 C 120 120, 136 96, 132 62 C 112 78, 102 116, 100 140 Z" stroke="url(#navGold)" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M100 142 C 76 126, 52 108, 48 76 C 72 86, 94 120, 100 142 Z" stroke="url(#navGold)" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M100 142 C 124 126, 148 108, 152 76 C 128 86, 106 120, 100 142 Z" stroke="url(#navGold)" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M100 144 C 72 132, 44 118, 34 88 C 62 94, 90 126, 100 144 Z" stroke="url(#navGold)" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M100 144 C 128 132, 156 118, 166 88 C 138 94, 110 126, 100 144 Z" stroke="url(#navGold)" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M100 146 C 70 140, 42 136, 28 112 C 56 116, 86 136, 100 146 Z" stroke="url(#navGold)" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M100 146 C 130 140, 158 136, 172 112 C 144 116, 114 136, 100 146 Z" stroke="url(#navGold)" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round"/>
            <circle cx="100" cy="126" r="5" stroke="url(#navGold)" strokeWidth="4"/>
          </svg>
          <span
            className="font-bold text-base tracking-wide hidden sm:block"
            style={{ color: '#1c1608', fontFamily: "'Georgia', serif" }}
          >
            Kishan Gollamudi
          </span>
        </button>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-1">
          {LINKS.map(link => (
            <button
              key={link.id}
              onClick={() => scrollTo(link.id)}
              className="relative px-4 py-2 text-sm font-medium rounded-full transition-colors"
              style={{ color: active === link.id ? GOLD_DARK : '#5a4a20' }}
            >
              {link.label}
              {active === link.id && (
                <motion.span
                  layoutId="nav-pill"
                  className="absolute inset-0 rounded-full"
                  style={{ background: 'rgba(200,150,12,0.1)', border: '1px solid rgba(200,150,12,0.2)' }}
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden p-2 rounded-lg"
          style={{ color: GOLD_DARK }}
          onClick={() => setMenuOpen(o => !o)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </motion.nav>

      {/* Mobile dropdown */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed top-16 left-4 right-4 z-40 rounded-2xl overflow-hidden"
            style={{
              background: 'rgba(255,252,242,0.95)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              border: '1px solid rgba(200,150,12,0.22)',
              boxShadow: '0 8px 32px rgba(184,134,11,0.12)',
            }}
          >
            {LINKS.map(link => (
              <button
                key={link.id}
                onClick={() => scrollTo(link.id)}
                className="w-full text-left px-6 py-4 text-sm font-medium border-b last:border-0 transition-colors"
                style={{
                  color: active === link.id ? GOLD_DARK : '#5a4a20',
                  borderColor: 'rgba(200,150,12,0.1)',
                }}
              >
                {link.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
