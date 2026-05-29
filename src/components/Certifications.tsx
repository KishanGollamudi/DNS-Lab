import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Award, ExternalLink } from 'lucide-react'

const GOLD       = '#c8960c'
const GOLD_LIGHT = '#e8b830'
const GOLD_DARK  = '#a0720a'

const CERTS = [
  {
    title: 'Linux Certification',
    issuer: 'Linux Foundation',
    url: 'https://drive.google.com/file/d/18h2AuLiHQPCPtVBCwGWIyg4WcEBKJPCx/view?usp=drive_link',
  },
  {
    title: 'AWS Cloud Practitioner Essentials',
    issuer: 'Amazon Web Services',
    url: 'https://drive.google.com/file/d/1-I-uiMQSyHCsh_hopC5WkE186aKndUX5/view?usp=drive_link',
  },
  {
    title: 'AWS Solution Architect Fundamentals',
    issuer: 'Amazon Web Services',
    url: 'https://drive.google.com/file/d/1tIo-mZfgp3wuVesdRavcK0VOfh-xlb5n/view?usp=drive_link',
  },
  {
    title: 'AWS Fundamentals of AI',
    issuer: 'Amazon Web Services',
    url: 'https://drive.google.com/file/d/1mXvpffmRpdOvKm6nQTqo3HoKNzqFhyPV/view?usp=sharing',
  },
]

export default function Certifications() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="certifications" className="py-24 px-4">
      <div className="max-w-5xl mx-auto">
        <motion.h2
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold text-center mb-3"
          style={{ color: '#1c1608', fontFamily: "'Georgia', serif" }}
        >
          Certifications
        </motion.h2>
        <motion.div
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="h-px w-16 rounded-full mx-auto mb-14"
          style={{ background: `linear-gradient(90deg, ${GOLD_DARK}, ${GOLD_LIGHT}, ${GOLD_DARK})` }}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {CERTS.map((cert, i) => (
            <motion.a
              key={cert.title}
              href={cert.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              whileHover={{ y: -5, boxShadow: '0 16px 40px rgba(184,134,11,0.16)' }}
              className="glass-card rounded-2xl p-6 flex items-start gap-4 group transition-shadow"
            >
              <div
                className="p-3 rounded-xl shrink-0"
                style={{ background: 'rgba(200,150,12,0.1)' }}
              >
                <Award className="w-7 h-7" style={{ color: GOLD }} />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold leading-snug" style={{ color: '#1c1608' }}>{cert.title}</h3>
                <p className="text-sm mt-1" style={{ color: '#7a6030' }}>{cert.issuer}</p>
                <span
                  className="inline-flex items-center gap-1 text-sm mt-3 font-medium group-hover:underline"
                  style={{ color: GOLD_DARK }}
                >
                  View credential <ExternalLink className="w-3.5 h-3.5" />
                </span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}
