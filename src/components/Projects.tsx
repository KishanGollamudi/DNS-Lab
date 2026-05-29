import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Lock, Users, Zap, Shield, GitBranch, Server, Star, Smartphone } from 'lucide-react'

const GOLD       = '#c8960c'
const GOLD_LIGHT = '#e8b830'
const GOLD_DARK  = '#a0720a'

const PROJECTS = [
  {
    title: 'Dosha Nivaran',
    subtitle: 'Featured Project · Live on Android',
    description:
      'A production-grade astrological platform live on the Android App Store, serving real users at scale. As part of the DevOps team, I owned the entire CI pipeline — automating build, test, and container security stages — while the application was deployed and orchestrated on Azure Kubernetes Service by the broader team.',
    stack: ['Node.js', 'Python', 'FastAPI', 'Docker', 'Jenkins', 'AKS', 'Azure', 'Kubernetes'],
    featured: true,
    live: true,
    highlights: [
      { icon: Smartphone, text: 'Live on Android App Store — real users in production environment' },
      { icon: GitBranch,  text: 'Owned end-to-end CI pipeline: automated build, test, and image publish stages' },
      { icon: Shield,     text: 'Integrated container security scanning to block vulnerabilities pre-deployment' },
      { icon: Server,     text: 'Application orchestrated on AKS cluster with production-grade reliability' },
    ],
  },
  {
    title: 'Web Application Platform',
    subtitle: 'Customer-Facing Production Platform',
    description:
      'Contributed to deploying a customer-facing web platform on Azure Kubernetes Service, supporting auto-scaling and a hardened container supply chain as part of a DevOps team.',
    stack: ['Next.js', 'PostgreSQL', 'AKS', 'ACR', 'Jenkins', 'SonarQube', 'Trivy', 'Kubernetes', 'NGINX Ingress'],
    featured: false,
    live: false,
    highlights: [
      { icon: Users,     text: 'Platform running on AKS with HPA auto-scaling at 70% CPU threshold' },
      { icon: Shield,    text: 'Docker image reduced 980MB → 180MB; Trivy blocked critical CVEs pre-production' },
      { icon: Server,    text: 'NGINX Ingress + cert-manager for clean URLs and automated SSL renewal' },
      { icon: GitBranch, text: 'SonarQube quality gates enforced per build with standardised runbooks' },
    ],
  },
  {
    title: 'Enterprise Microservices Platform',
    subtitle: 'Multi-Service CI/CD Infrastructure',
    description:
      'Supported CI/CD infrastructure delivery for a multi-service platform spanning React, Node.js, and Spring Boot — contributing to pipeline efficiency and container optimisation efforts.',
    stack: ['React/Vite', 'Node.js', 'Spring Boot', 'PostgreSQL', 'AKS', 'Jenkins', 'ArgoCD', 'Kubernetes', 'Docker'],
    featured: false,
    live: false,
    highlights: [
      { icon: GitBranch, text: 'Shared Jenkins library across 4 pipelines — reduced maintenance overhead by 60%' },
      { icon: Shield,    text: 'Distroless Java image 450MB → 120MB, eliminating 200+ CVEs from supply chain' },
      { icon: Zap,       text: 'Deployment time reduced from 25 min → 8 min with zero-downtime rolling updates' },
      { icon: Star,      text: 'ArgoCD GitOps adoption — cluster state fully driven from Git manifests' },
    ],
  },
]

function TechBadge({ label }: { label: string }) {
  return (
    <span
      className="text-xs font-medium px-2.5 py-1 rounded-full"
      style={{
        background: 'rgba(200,150,12,0.1)',
        border: '1px solid rgba(200,150,12,0.2)',
        color: GOLD_DARK,
      }}
    >
      {label}
    </span>
  )
}

function ProjectCard({ project, index }: { project: typeof PROJECTS[0]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.15, duration: 0.6 }}
      whileHover={{ y: -6, boxShadow: project.featured ? '0 28px 70px rgba(184,134,11,0.22)' : '0 24px 60px rgba(184,134,11,0.12)' }}
      className="glass-card rounded-2xl p-7 md:p-8 flex flex-col gap-6 transition-shadow"
      style={project.featured ? { border: '1px solid rgba(200,150,12,0.4)' } : {}}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase" style={{ color: GOLD }}>
              {project.subtitle}
            </p>
          </div>
          <h3
            className="text-xl md:text-2xl font-bold leading-snug"
            style={{ color: '#1c1608', fontFamily: "'Georgia', serif" }}
          >
            {project.title}
          </h3>
        </div>

        {/* Badge */}
        <div className="flex flex-col items-end gap-2 shrink-0">
          {project.live && (
            <div
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold"
              style={{ background: 'rgba(22,163,74,0.1)', border: '1px solid rgba(22,163,74,0.3)', color: '#15803d' }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
              Live
            </div>
          )}
          <div
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium"
            style={{ background: 'rgba(200,150,12,0.08)', border: '1px solid rgba(200,150,12,0.2)', color: GOLD_DARK }}
          >
            <Lock className="w-3 h-3" />
            Private
          </div>
        </div>
      </div>

      {/* Description */}
      <p className="text-sm leading-relaxed" style={{ color: '#5a4a20' }}>
        {project.description}
      </p>

      {/* Highlights */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {project.highlights.map((h, i) => (
          <div
            key={i}
            className="flex items-start gap-2.5 p-3 rounded-xl"
            style={{ background: 'rgba(200,150,12,0.05)', border: '1px solid rgba(200,150,12,0.1)' }}
          >
            <h.icon className="w-4 h-4 mt-0.5 shrink-0" style={{ color: GOLD }} />
            <p className="text-xs leading-relaxed" style={{ color: '#5a4a20' }}>{h.text}</p>
          </div>
        ))}
      </div>

      {/* Tech stack */}
      <div>
        <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: GOLD_DARK }}>
          Tech Stack
        </p>
        <div className="flex flex-wrap gap-2">
          {project.stack.map(t => <TechBadge key={t} label={t} />)}
        </div>
      </div>
    </motion.div>
  )
}

export default function Projects() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="projects" className="py-24 px-4">
      <div className="max-w-5xl mx-auto">
        <motion.h2
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold text-center mb-3"
          style={{ color: '#1c1608', fontFamily: "'Georgia', serif" }}
        >
          Projects
        </motion.h2>
        <motion.div
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="h-px w-16 rounded-full mx-auto mb-4"
          style={{ background: `linear-gradient(90deg, ${GOLD_DARK}, ${GOLD_LIGHT}, ${GOLD_DARK})` }}
        />
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-center text-sm mb-14"
          style={{ color: '#7a6030' }}
        >
          Production work delivered under NDA — company details withheld.
        </motion.p>

        <div className="flex flex-col gap-6">
          {/* Featured project — full width */}
          <ProjectCard project={PROJECTS[0]} index={0} />
          {/* Supporting projects — side by side */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <ProjectCard project={PROJECTS[1]} index={1} />
            <ProjectCard project={PROJECTS[2]} index={2} />
          </div>
        </div>
      </div>
    </section>
  )
}
