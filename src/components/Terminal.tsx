import { useEffect, useState } from 'react'

const LINES = [
  { cmd: '$ whoami',            out: '→ Kishan Gollamudi – DevOps/Cloud Engineer' },
  { cmd: '$ cat skills.txt',    out: '→ DevOps, Cloud, Automation (AWS, Azure, K8s, Terraform, CI/CD)' },
  { cmd: '$ cat experience.txt',out: '→ 1+ years in Cloud/DevOps · Built CI/CD pipelines · Managed infrastructure on AWS/EKS' },
  { cmd: '$ cat certs.txt',     out: '→ Linux · AWS Cloud Practitioner · AWS Solution Architect · AWS AI Fundamentals' },
]

const CHAR_DELAY = 32 // ms per character

type Line = { cmd: string; out: string; cmdTyped: string; outTyped: string; done: boolean }

export default function Terminal() {
  const [lines, setLines] = useState<Line[]>([])
  const [active, setActive] = useState(0)   // which line index is being typed
  const [phase, setPhase]   = useState<'cmd' | 'out'>('cmd')
  const [idx, setIdx]       = useState(0)   // char index within current phase
  const [finished, setFinished] = useState(false)

  useEffect(() => {
    if (finished) return
    if (active >= LINES.length) { setFinished(true); return }

    const line = LINES[active]
    const source = phase === 'cmd' ? line.cmd : line.out
    const field   = phase === 'cmd' ? 'cmdTyped' : 'outTyped'

    if (idx < source.length) {
      const t = setTimeout(() => {
        setLines(prev => {
          const next = [...prev]
          if (!next[active]) {
            next[active] = { cmd: line.cmd, out: line.out, cmdTyped: '', outTyped: '', done: false }
          }
          next[active] = { ...next[active], [field]: source.slice(0, idx + 1) }
          return next
        })
        setIdx(i => i + 1)
      }, CHAR_DELAY)
      return () => clearTimeout(t)
    }

    // finished typing this phase
    if (phase === 'cmd') {
      const t = setTimeout(() => { setPhase('out'); setIdx(0) }, 180)
      return () => clearTimeout(t)
    } else {
      setLines(prev => {
        const next = [...prev]
        next[active] = { ...next[active], done: true }
        return next
      })
      const t = setTimeout(() => {
        setActive(a => a + 1)
        setPhase('cmd')
        setIdx(0)
      }, 350)
      return () => clearTimeout(t)
    }
  }, [active, phase, idx, finished])

  return (
    <div
      className="font-mono-custom rounded-2xl overflow-hidden max-w-2xl mx-auto"
      style={{
        background: 'rgba(255,252,240,0.75)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        border: '1px solid rgba(200,150,12,0.3)',
        boxShadow: '0 8px 40px rgba(184,134,11,0.1)',
      }}
    >
      {/* Title bar */}
      <div
        className="flex items-center gap-2 px-5 py-3.5"
        style={{
          background: 'rgba(200,150,12,0.08)',
          borderBottom: '1px solid rgba(200,150,12,0.15)',
        }}
      >
        <span className="w-3 h-3 rounded-full" style={{ background: 'rgba(200,150,12,0.4)' }} />
        <span className="w-3 h-3 rounded-full" style={{ background: 'rgba(200,150,12,0.6)' }} />
        <span className="w-3 h-3 rounded-full" style={{ background: '#c8960c' }} />
        <span className="ml-3 text-xs select-none" style={{ color: '#a0720a' }}>kishan@devops:~</span>
      </div>

      {/* Terminal body */}
      <div className="px-6 py-5 space-y-3 text-sm md:text-[15px] leading-relaxed min-h-[200px]">
        {lines.map((l, i) => (
          <div key={i}>
            <div className="font-semibold" style={{ color: '#a0720a' }}>
              {l.cmdTyped}
              {i === active && phase === 'cmd' && !finished && (
                <span className="animate-blink" style={{ color: '#a0720a' }}>▋</span>
              )}
            </div>
            {l.outTyped && (
              <div className="pl-2 mt-0.5" style={{ color: '#5a4a20' }}>
                {l.outTyped}
                {i === active && phase === 'out' && !finished && (
                  <span className="animate-blink" style={{ color: '#5a4a20' }}>▋</span>
                )}
              </div>
            )}
          </div>
        ))}

        {finished && (
          <div style={{ color: '#a0720a' }}>
            $ <span className="animate-blink">▋</span>
          </div>
        )}

        {lines.length === 0 && !finished && (
          <div>
            <span className="animate-blink" style={{ color: '#a0720a' }}>▋</span>
          </div>
        )}
      </div>
    </div>
  )
}
