import { useEffect, useRef } from 'react'

interface TrailPoint {
  x: number
  y: number
  alpha: number
  size: number
}

export default function CursorTrail() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const dotRef = useRef<HTMLDivElement>(null)
  const points = useRef<TrailPoint[]>([])
  const mouse = useRef({ x: -100, y: -100 })
  const rafRef = useRef<number>(0)

  useEffect(() => {
    const canvas = canvasRef.current
    const dot = dotRef.current
    if (!canvas || !dot) return

    const ctx = canvas.getContext('2d')!

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const onMove = (e: MouseEvent) => {
      mouse.current = { x: e.clientX, y: e.clientY }
      dot.style.left = e.clientX + 'px'
      dot.style.top = e.clientY + 'px'

      points.current.push({
        x: e.clientX,
        y: e.clientY,
        alpha: 0.6,
        size: 2.5,
      })
      if (points.current.length > 60) points.current.shift()
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      points.current = points.current.filter(p => p.alpha > 0.01)

      for (const p of points.current) {
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(0, 212, 255, ${p.alpha})`
        ctx.shadowColor = '#00D4FF'
        ctx.shadowBlur = 8
        ctx.fill()
        p.alpha *= 0.88
        p.size *= 0.96
      }

      rafRef.current = requestAnimationFrame(draw)
    }

    window.addEventListener('mousemove', onMove)
    rafRef.current = requestAnimationFrame(draw)

    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('resize', resize)
      cancelAnimationFrame(rafRef.current)
    }
  }, [])

  return (
    <>
      <div ref={dotRef} className="cursor-dot" />
      <canvas ref={canvasRef} className="cursor-trail-canvas" />
    </>
  )
}
