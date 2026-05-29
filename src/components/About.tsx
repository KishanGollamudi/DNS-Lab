import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { GitBranch, Container, Layers, Cloud, Activity, Settings, Terminal, Shield } from 'lucide-react'

const GOLD       = '#c8960c'
const GOLD_LIGHT = '#e8b830'
const GOLD_DARK  = '#a0720a'

const SKILLS = [
  { icon: GitBranch, label: 'CI/CD',       sub: 'Jenkins · GitHub Actions'  },
  { icon: Container, label: 'Containers',  sub: 'Docker · Kubernetes'       },
  { icon: Layers,    label: 'IaC',         sub: 'Terraform · CloudFormation'},
  { icon: Cloud,     label: 'Cloud',       sub: 'AWS · Azure · GCP'         },
  { icon: Activity,  label: 'Monitoring',  sub: 'Prometheus · Grafana'      },
  { icon: Settings,  label: 'Config Mgmt', sub: 'Ansible'                   },
  { icon: Terminal,  label: 'Scripting',   sub: 'Bash'                      },
  { icon: Shield,    label: 'Security',    sub: 'SonarQube · Trivy'         },
]

function SkillPill({ icon: Icon, label, sub, index }: typeof SKILLS[0] & { index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.07, duration: 0.5 }}
      whileHover={{ y: -6, boxShadow: '0 12px 32px rgba(184,134,11,0.18)' }}
      className="glass-card rounded-2xl p-5 flex flex-col items-center gap-3 transition-shadow"
    >
      <div
        className="p-3 rounded-xl"
        style={{ background: 'rgba(200,150,12,0.1)' }}
      >
        <Icon className="w-6 h-6" style={{ color: GOLD }} />
      </div>
      <div className="text-center">
        <p className="font-semibold text-sm" style={{ color: '#1c1608' }}>{label}</p>
        <p className="text-xs mt-1 leading-snug" style={{ color: '#7a6030' }}>{sub}</p>
      </div>
    </motion.div>
  )
}

export default function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="about" className="py-24 px-4">
      <div className="max-w-5xl mx-auto">
        <motion.h2
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold text-center mb-3"
          style={{ color: '#1c1608', fontFamily: "'Georgia', serif" }}
        >
          Skills &amp; Expertise
        </motion.h2>
        <motion.div
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="h-px w-16 rounded-full mx-auto mb-14"
          style={{ background: `linear-gradient(90deg, ${GOLD_DARK}, ${GOLD_LIGHT}, ${GOLD_DARK})` }}
        />
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {SKILLS.map((s, i) => <SkillPill key={s.label} {...s} index={i} />)}
        </div>
      </div>
    </section>
  )
}
