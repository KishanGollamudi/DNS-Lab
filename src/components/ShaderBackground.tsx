import { useEffect, useRef } from 'react'

export default function ShaderBackground() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onMove = (event: MouseEvent) => {
      const x = `${(event.clientX / window.innerWidth) * 100}%`
      const y = `${(event.clientY / window.innerHeight) * 100}%`

      ref.current?.style.setProperty('--mouse-x', x)
      ref.current?.style.setProperty('--mouse-y', y)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  return <div ref={ref} className="shader-background fixed inset-0 z-0" aria-hidden="true" />
}
