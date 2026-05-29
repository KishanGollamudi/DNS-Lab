import { Suspense, lazy, useState } from 'react'
import GoldSandBackground from './components/GoldSandBackground'
import Navbar from './components/Navbar'
import ScrollProgress from './components/ScrollProgress'
import CustomCursor from './components/CustomCursor'
import LoadingScreen from './components/LoadingScreen'
import Hero from './components/Hero'
import About from './components/About'
import Certifications from './components/Certifications'
import Projects from './components/Projects'
import Contact from './components/Contact'
import TechMarquee from './components/TechMarquee'
import StatsCounter from './components/StatsCounter'
import MobileBottomNav from './components/MobileBottomNav'
import SectionDivider from './components/SectionDivider'
import Footer from './components/Footer'

const ShaderBackground = lazy(() => import('./components/ShaderBackground'))

export default function App() {
  const [loaded, setLoaded] = useState(false)

  return (
    <>
      <LoadingScreen onDone={() => setLoaded(true)} />

      {/* Main site — render immediately but hidden until loader exits */}
      <div
        className="relative min-h-screen overflow-x-hidden"
        style={{
          opacity: loaded ? 1 : 0,
          transition: 'opacity 0.4s ease',
          pointerEvents: loaded ? 'auto' : 'none',
        }}
      >
        {/* Layer 0: animated CSS gradient */}
        <Suspense fallback={null}>
          <ShaderBackground />
        </Suspense>

        {/* Layer 1: gold sand particles flowing diagonally */}
        <GoldSandBackground />

        {/* UI chrome */}
        <ScrollProgress />
        <CustomCursor />
        <Navbar />
        <MobileBottomNav />

        {/* Page content */}
        <main className="relative z-10 pb-20 md:pb-0">
          <Hero />
          <SectionDivider />
          <StatsCounter />
          <SectionDivider />
          <About />
          <SectionDivider />
          <Projects />
          <SectionDivider />
          <Certifications />
          <SectionDivider />
          <Contact />
          <SectionDivider />
          <TechMarquee />
          <Footer />
        </main>
      </div>
    </>
  )
}
