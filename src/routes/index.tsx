import { createFileRoute } from '@tanstack/react-router'
import { ReactLenis } from 'lenis/react'
import { useState, useEffect } from 'react'

import { LoadingScreen } from '../components/LoadingScreen'
import { HeroSection } from '../components/HeroSection'
import { IntroStory } from '../components/IntroStory'
import { AboutSection } from '../components/AboutSection'
import { SkillsSection } from '../components/SkillsSection'
import { TimelineSection } from '../components/TimelineSection'
import { ProjectsSection } from '../components/ProjectsSection'
import { HorizontalScroll } from '../components/HorizontalScroll'
import { WowSection } from '../components/WowSection'
import { Testimonials } from '../components/Testimonials'
import { ContactSection } from '../components/ContactSection'
import { Footer } from '../components/Footer'

export const Route = createFileRoute('/')({
  component: PortfolioHome,
})

function PortfolioHome() {
  const [isLoading, setIsLoading] = useState(true)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <ReactLenis root options={{ lerp: 0.05, duration: 1.5, smoothWheel: true }}>
      <div className="bg-[#050505] min-h-screen text-white font-sans selection:bg-blue-500/30">
        
        {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}
        
        {/* Navigation */}
        <nav className="fixed top-0 left-0 right-0 z-50 p-6 flex justify-between items-center mix-blend-difference pointer-events-none">
          <div className="text-sm font-medium tracking-widest uppercase text-white/80 pointer-events-auto">
            DS.
          </div>
          <div className="text-sm tracking-wide text-white/60 hover:text-white transition-colors cursor-pointer pointer-events-auto">
            Menu
          </div>
        </nav>

        {!isLoading && (
          <main>
            <HeroSection mousePosition={mousePosition} />
            <IntroStory />
            <AboutSection />
            <SkillsSection />
            <TimelineSection />
            <ProjectsSection />
            <HorizontalScroll />
            <WowSection />
            <Testimonials />
            <ContactSection />
            <Footer />
          </main>
        )}
      </div>
    </ReactLenis>
  )
}
