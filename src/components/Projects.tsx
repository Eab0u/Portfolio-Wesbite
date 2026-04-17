import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

interface Project {
  id: string
  index: string
  category: string
  name: string
  description: string
  stack: string[]
  links: { label: string; href: string; isPlaceholder?: boolean }[]
}

const PROJECTS: Project[] = [
  {
    id: 'catalan-petition',
    index: 'SYS-001',
    category: 'Full Stack · Production',
    name: 'Catalan Petition Website',
    description:
      'Production petition platform built for the Generalitat de Catalunya. Real-time Firebase signature counters, GDPR-compliant data handling, multi-layered security including hCaptcha, SHA-256 hashing, Zod validation, Helmet and CORS hardening.',
    stack: ['React', 'TypeScript', 'Vite', 'Firebase Firestore'],
    links: [
      { label: '→ Live Site', href: '#', isPlaceholder: true },   // [LINK] Replace with live site URL
      { label: '◆ GitHub', href: '#', isPlaceholder: true },      // [LINK] Replace with GitHub repo URL
    ],
  },
  {
    id: 'umd-nutrition',
    index: 'SYS-002',
    category: 'Mobile · ML',
    name: 'UMD Nutrition Tracker',
    description:
      'Mobile app for UMD students to track dining hall macros in real time. Scrapes live nutritional data from UMD\'s dining website, stores in Firebase, lets students log meals and track daily calorie and macro targets. Photo estimation via GPT-4 Vision.',
    stack: ['React Native', 'Expo', 'FastAPI', 'Firebase', 'Python', 'GitHub Actions'],
    links: [
      { label: '◆ GitHub', href: '#', isPlaceholder: true },      // [LINK] Replace with GitHub repo URL
    ],
  },
  {
    id: 'dataAids',
    index: 'SYS-003',
    category: 'Nonprofit · Data Science',
    name: 'DataAids',
    description:
      'Nonprofit platform leveraging data science and government datasets to address social challenges in healthcare, education, and employment. Founded and built from the ground up.',
    stack: ['HTML', 'CSS', 'JavaScript', 'Python', 'Pandas'],
    links: [
      { label: '→ dataaids.org', href: 'https://dataaids.org' },
      { label: '◆ GitHub', href: '#', isPlaceholder: true },      // [LINK] Replace with GitHub repo URL
    ],
  },
  {
    id: 'bsc-nlp',
    index: 'SYS-004',
    category: 'Research · NLP',
    name: 'NLP Healthcare Model',
    description:
      'NLP model developed at the Barcelona Supercomputing Center to categorize confidential patient data with 98% tested accuracy. Applied preprocessing, classification, and evaluation techniques for real-world healthcare data.',
    stack: ['Python', 'NLP', 'scikit-learn', 'Classification Pipeline'],
    links: [
      // [LINK] Add paper/report URL if available, otherwise remove this entry
      // { label: '→ Paper', href: '#' },
    ],
  },
]

function ImagePlaceholder() {
  return (
    <div className="card-image-placeholder">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <rect x="3" y="3" width="18" height="18" rx="0" stroke="currentColor" strokeWidth="1.2"/>
        <path d="M3 15l5-5 4 4 3-3 6 6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="square"/>
        <circle cx="8" cy="8" r="1.5" fill="currentColor"/>
      </svg>
      {/* [IMAGE] Replace this placeholder with a real screenshot */}
      IMAGE PLACEHOLDER
    </div>
  )
}

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.project-card',
        { opacity: 0, y: 40 },
        {
          opacity: 1, y: 0,
          stagger: 0.12,
          duration: 0.7,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 70%',
          },
        }
      )
    }, el)

    return () => ctx.revert()
  }, [])

  return (
    <section id="projects" className="section projects-section" ref={sectionRef}>
      <div className="section-inner">
        <div className="projects-header">
          <div>
            <p className="section-label">System Readout — 002</p>
            <div className="section-ribbon" />
            <h2 className="section-heading">Projects</h2>
          </div>
          <div className="feed-status">
            <span className="feed-dot" />
            Telemetry Feed — {PROJECTS.length} systems online
          </div>
        </div>

        <div className="projects-grid">
          {PROJECTS.map((project) => (
            <article key={project.id} className="project-card">
              <div className="card-header">
                <span className="card-category">{project.category}</span>
                <span className="card-index">{project.index}</span>
              </div>

              <div className="card-body">
                {/* [IMAGE] Swap <ImagePlaceholder /> for <img src="..." alt="..." /> */}
                <ImagePlaceholder />

                <h3 className="card-name">{project.name}</h3>
                <p className="card-desc">{project.description}</p>

                <div className="card-stack">
                  {project.stack.map(tech => (
                    <span key={tech} className="stack-tag">{tech}</span>
                  ))}
                </div>
              </div>

              {project.links.length > 0 && (
                <div className="card-footer">
                  {project.links.map(link => (
                    <a
                      key={link.label}
                      href={link.href}
                      className="card-link"
                      target={link.href.startsWith('http') ? '_blank' : undefined}
                      rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      style={link.isPlaceholder ? { opacity: 0.4, pointerEvents: 'none' } : {}}
                      title={link.isPlaceholder ? 'Link placeholder — update href' : undefined}
                    >
                      {link.label}
                      {link.isPlaceholder && (
                        <span style={{ fontSize: 9, color: 'var(--red-core)', letterSpacing: '0.1em' }}>
                          {' '}[LINK]
                        </span>
                      )}
                    </a>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
