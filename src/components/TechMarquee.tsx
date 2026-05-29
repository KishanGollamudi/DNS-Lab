const TECHS = [
  'AWS', 'Azure', 'Docker', 'Kubernetes', 'Terraform',
  'Jenkins', 'GitHub Actions', 'Bash', 'Prometheus',
  'Grafana', 'SonarQube', 'Trivy', 'Ansible', 'ArgoCD',
]

export default function TechMarquee() {
  const doubled = [...TECHS, ...TECHS]
  return (
    <section className="py-14 overflow-hidden" style={{ borderTop: '1px solid rgba(200,150,12,0.15)', borderBottom: '1px solid rgba(200,150,12,0.15)' }}>
      <div className="flex animate-marquee whitespace-nowrap">
        {doubled.map((t, i) => (
          <div
            key={i}
            className="inline-flex items-center gap-2 glass rounded-full px-5 py-2.5 mx-2.5 shrink-0"
          >
            <span className="w-1.5 h-1.5 rounded-full" style={{ background: '#c8960c' }} />
            <span className="text-sm font-medium" style={{ color: '#5a4a20' }}>{t}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
