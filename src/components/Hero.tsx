import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export default function Hero() {
  const contentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = contentRef.current
    if (!el) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ['.hero-status', '.hero-name', '.hero-title', '.hero-tagline', '.hero-actions'],
        { opacity: 0, y: 24 },
        {
          opacity: 1, y: 0,
          duration: 0.8,
          stagger: 0.12,
          ease: 'power2.out',
          delay: 0.3,
        }
      )
    }, el)

    return () => ctx.revert()
  }, [])

  return (
    <section id="hero" className="hero">
      <div className="hero-bg" />
      <div className="hero-gradient" />
      <div className="hero-grid" />
      <div className="hero-speed-line" />

      <div className="hero-content" ref={contentRef}>
        <div className="hero-status">
          <span className="hero-status-dot" />
          System Active — Portfolio v1.0
        </div>

        <h1 className="hero-name">
          Rahul<br />
          Manchanda-<br />
          Izquierdo
        </h1>

        <p className="hero-title">Developer &amp; Entrepreneur</p>

        <p className="hero-tagline">
          Building things that matter — from NLP models at supercomputing
          centers to full-stack products that ship.
        </p>

        <div className="hero-actions">
          <button
            className="btn-primary"
            onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
          >
            View Projects
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M1 7h12M7 1l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square"/>
            </svg>
          </button>
          <button
            className="btn-ghost"
            onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
          >
            About Me
          </button>
        </div>
      </div>

      <div className="hero-scroll-hint">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M8 2v12M2 8l6 6 6-6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="square"/>
        </svg>
        Scroll
      </div>
    </section>
  )
}
