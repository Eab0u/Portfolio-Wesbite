import { useRef } from 'react'

interface Props {
  leaving: boolean
  onComplete: () => void
}

export default function LoadingScreen({ leaving, onComplete }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null)

  return (
    <div className={`loading-screen${leaving ? ' leaving' : ''}`}>
      {/* Speed line accents */}
      <div className="loading-lines" aria-hidden="true">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="loading-line"
            style={{
              top: `${15 + i * 10}%`,
              left: `${i % 2 === 0 ? '-30%' : 'auto'}`,
              right: `${i % 2 !== 0 ? '-30%' : 'auto'}`,
              background: `linear-gradient(90deg, transparent, ${i % 3 === 0 ? 'rgba(255,30,75,0.25)' : 'rgba(0,212,255,0.2)'}, transparent)`,
              animationDelay: `${i * 0.3}s`,
              animationDuration: `${1.2 + i * 0.15}s`,
            }}
          />
        ))}
      </div>

      {/* Background video */}
      <video
        ref={videoRef}
        className="loading-video"
        src="/assets/hero-animation.mp4"
        autoPlay
        muted
        playsInline
        onEnded={onComplete}
      />

      {/* Intro information */}
      <div className="loading-overlay">
        <p className="loading-eyebrow">Portfolio - Initializing</p>

        <h1 className="loading-name">Rahul Manchanda-Izquierdo</h1>

        <div className="loading-divider" />

        <p className="loading-tagline">Developer &amp; Entrepreneur</p>
      </div>

      {/* Loading progress */}
      <div className="loading-bar-section">
        <div className="loading-bar-label">
          <span>Loading System</span>
          <span className="loading-bar-label-right">Active</span>
        </div>
        <div className="loading-bar-wrap">
          <div className="loading-bar-fill" />
        </div>
        <div className="loading-bar-ticks">
          {['0', '25', '50', '75', '100'].map(t => (
            <span key={t} className="loading-bar-tick">{t}</span>
          ))}
        </div>
      </div>
    </div>
  )
}
