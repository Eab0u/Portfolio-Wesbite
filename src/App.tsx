import { useState, useEffect } from 'react'
import CursorTrail from './components/CursorTrail'
import LoadingScreen from './components/LoadingScreen'
import Navigation from './components/Navigation'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Contact from './components/Contact'

type Phase = 'loading' | 'leaving' | 'ready'

export default function App() {
  const [phase, setPhase] = useState<Phase>('loading')

  const handleLoadComplete = () => {
    setPhase('leaving')
    setTimeout(() => setPhase('ready'), 900)
  }

  useEffect(() => {
    // Fallback: auto-dismiss after 6s if video fails to fire onEnded
    if (phase === 'loading') {
      const fallback = setTimeout(handleLoadComplete, 6000)
      return () => clearTimeout(fallback)
    }
  }, [phase])

  return (
    <>
      <CursorTrail />
      {phase !== 'ready' && (
        <LoadingScreen leaving={phase === 'leaving'} onComplete={handleLoadComplete} />
      )}
      <main>
        <Navigation />
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Contact />
        <footer className="footer">
          <span>Rahul Manchanda-Izquierdo — {new Date().getFullYear()}</span>
          <span>Built with precision ◆</span>
        </footer>
      </main>
    </>
  )
}
