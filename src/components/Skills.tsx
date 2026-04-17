import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

interface SkillBar {
  name: string
  level: number // 0–100
}

interface SkillGroup {
  category: string
  variant: 'bar' | 'chip'
  items: SkillBar[] | string[]
}

const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Languages',
    variant: 'bar',
    items: [
      { name: 'Python', level: 92 },
      { name: 'JavaScript / TypeScript', level: 88 },
      { name: 'Java', level: 78 },
      { name: 'HTML / CSS', level: 90 },
      { name: 'C', level: 70 },
      { name: 'OCaml', level: 60 },
    ] as SkillBar[],
  },
  {
    category: 'Frameworks & Libraries',
    variant: 'chip',
    items: [
      'React.js', 'React Native', 'TensorFlow', 'PyTorch', 'Pandas',
      'UiPath', 'Tailwind', 'Bootstrap', 'Vite', 'FastAPI', 'Expo',
    ],
  },
  {
    category: 'Tools & Platforms',
    variant: 'chip',
    items: ['Firebase', 'Firestore', 'GitHub Actions', 'Vercel', 'Docker'],
  },
]

function BarGroup({ items }: { items: SkillBar[] }) {
  const [animate, setAnimate] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const trigger = ScrollTrigger.create({
      trigger: el,
      start: 'top 80%',
      onEnter: () => setAnimate(true),
    })
    return () => trigger.kill()
  }, [])

  return (
    <div ref={ref}>
      {items.map((skill, i) => (
        <div key={skill.name} className="skill-item">
          <div className="skill-meta">
            <span className="skill-name">{skill.name}</span>
          </div>
          <div className="skill-bar-track">
            <div
              className={`skill-bar-fill${animate ? ' animate' : ''}`}
              style={{
                width: `${skill.level}%`,
                transitionDelay: `${i * 0.08}s`,
              }}
            />
          </div>
        </div>
      ))}
    </div>
  )
}

export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.skill-group',
        { opacity: 0, y: 32 },
        {
          opacity: 1, y: 0,
          stagger: 0.15,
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
    <section id="skills" className="section skills-section" ref={sectionRef}>
      <div className="section-inner">
        <p className="section-label">System Readout — 003</p>
        <div className="section-ribbon" />
        <h2 className="section-heading">Performance Metrics</h2>

        <div className="skills-grid">
          {SKILL_GROUPS.map((group) => (
            <div key={group.category} className="skill-group">
              <p className="skill-group-label">{group.category}</p>

              {group.variant === 'bar' ? (
                <BarGroup items={group.items as SkillBar[]} />
              ) : (
                <div className="skill-tags-wrap">
                  {(group.items as string[]).map(chip => (
                    <span key={chip} className="skill-chip">{chip}</span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
