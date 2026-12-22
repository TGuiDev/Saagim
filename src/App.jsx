import { useEffect, useLayoutEffect, useRef } from 'react'
import { setupPageAnimations } from './animations/pageAnimations'
import BackgroundLayers from './components/BackgroundLayers'
import CustomCursor from './components/CustomCursor'
import Header from './components/Header'
import HeroSection from './components/HeroSection'
import AboutSection from './components/AboutSection'
import DifferentialsSection from './components/DifferentialsSection'
import RulesRequirementsSection from './components/RulesRequirementsSection'
import FaqSection from './components/FaqSection'
import FinalCtaSection from './components/FinalCtaSection'

function App() {
  const rootRef = useRef(null)

  useEffect(() => {
    const root = document.documentElement

    const updateScrollProgress = () => {
      const maxScroll = root.scrollHeight - window.innerHeight
      const progress = maxScroll > 0 ? window.scrollY / maxScroll : 0
      root.style.setProperty('--scroll-progress', `${Math.min(Math.max(progress, 0), 1)}`)
    }

    updateScrollProgress()
    window.addEventListener('scroll', updateScrollProgress, { passive: true })
    window.addEventListener('resize', updateScrollProgress)

    return () => {
      window.removeEventListener('scroll', updateScrollProgress)
      window.removeEventListener('resize', updateScrollProgress)
    }
  }, [])

  useLayoutEffect(() => setupPageAnimations(rootRef.current), [])

  return (
    <div ref={rootRef} className="theme-text relative min-h-screen">
      <CustomCursor />
      <div className="scroll-fx-rail" aria-hidden="true">
        <span className="scroll-fx-star" />
      </div>
      <BackgroundLayers />
      <Header />

      <main className="mx-auto w-full max-w-6xl px-5 pb-24 md:px-8">
        <HeroSection />
        <AboutSection />
        <DifferentialsSection />
        <RulesRequirementsSection />
        <FaqSection />
        <FinalCtaSection />
      </main>
    </div>
  )
}

export default App
