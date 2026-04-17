import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function About() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ['.about-label', '.about-ribbon', '.about-heading', '.about-bio', '.stat-panel', '.about-languages'],
        { opacity: 0, y: 32 },
        {
          opacity: 1, y: 0,
          stagger: 0.08,
          duration: 0.7,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 75%',
          },
        }
      )
    }, el)

    return () => ctx.revert()
  }, [])

  return (
    <section id="about" className="section about-section" ref={sectionRef}>
      <div className="section-inner">
        <p className="section-label about-label">System Readout — 001</p>
        <div className="section-ribbon about-ribbon" />
        <h2 className="section-heading about-heading">About</h2>

        <div className="about-grid">
          <div>
            <div className="about-bio">
              <p>
                CS and Finance student at the{' '}
                <span className="about-highlight">University of Maryland</span> (Dean's List,{' '}
                <span className="about-highlight">3.7 GPA</span>) with a track record of building
                real things in real environments.
              </p>
              <p>
                An <span className="about-highlight">NLP model at the Barcelona Supercomputing Center</span>,
                automation systems at <span className="about-highlight">Medcor</span>,
                ML prototypes at <span className="about-highlight">eXe.health</span>,
                and production websites at <span className="about-highlight">Bluenovo</span>.
              </p>
              <p>
                Founder of <span className="about-highlight">DataAids</span>, a nonprofit using
                data science to address social challenges in healthcare, education, and employment.
              </p>
              <p>
                Equally comfortable in a terminal or a boardroom.
              </p>
            </div>

            <div className="about-languages">
              <p className="lang-label">Spoken Languages</p>
              <div className="lang-tags">
                {['English', 'Spanish', 'Catalan', 'French (Advanced)'].map(lang => (
                  <span key={lang} className="lang-tag">{lang}</span>
                ))}
              </div>
            </div>
          </div>

          <div className="about-panels">
            <div className="stat-panel">
              <p className="stat-panel-label">Institution</p>
              <p className="stat-panel-value">UMD</p>
              <p className="stat-panel-sub">University of Maryland</p>
            </div>
            <div className="stat-panel">
              <p className="stat-panel-label">GPA</p>
              <p className="stat-panel-value">3.7</p>
              <p className="stat-panel-sub">Dean's List</p>
            </div>
            <div className="stat-panel">
              <p className="stat-panel-label">Focus</p>
              <p className="stat-panel-value">CS + Finance</p>
              <p className="stat-panel-sub">Dual track</p>
            </div>
            <div className="stat-panel">
              <p className="stat-panel-label">Org Founded</p>
              <p className="stat-panel-value">DataAids</p>
              <p className="stat-panel-sub">Nonprofit · Data Science</p>
            </div>
            <div className="stat-panel">
              <p className="stat-panel-label">Research</p>
              <p className="stat-panel-value">BSC</p>
              <p className="stat-panel-sub">Barcelona Supercomputing Center</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
