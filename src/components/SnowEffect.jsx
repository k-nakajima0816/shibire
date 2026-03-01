import { useEffect, useRef } from 'react'

export default function SnowEffect() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let animId
    let time = 0

    const snowflakes = Array.from({ length: 80 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: Math.random() * 2.5 + 0.8,
      speed: Math.random() * 0.3 + 0.08,
      drift: Math.random() * 0.4 - 0.2,
      wobbleAmp: Math.random() * 0.0004 + 0.0001,
      wobbleSpeed: Math.random() * 3 + 1,
      opacity: Math.random() * 0.35 + 0.15,
    }))

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const draw = () => {
      const w = canvas.width
      const h = canvas.height
      ctx.clearRect(0, 0, w, h)
      time += 0.01

      for (const s of snowflakes) {
        s.y += s.speed * 0.0012
        s.x += s.drift * 0.0002 + Math.sin(time * s.wobbleSpeed + s.x * 8) * s.wobbleAmp

        if (s.y > 1.03) {
          s.y = -0.03
          s.x = Math.random()
        }
        if (s.x > 1.03) s.x = -0.03
        if (s.x < -0.03) s.x = 1.03

        ctx.beginPath()
        ctx.arc(s.x * w, s.y * h, s.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(180, 186, 194, ${s.opacity})`
        ctx.fill()
      }

      animId = requestAnimationFrame(draw)
    }
    draw()

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-[100]"
      aria-hidden="true"
    />
  )
}
