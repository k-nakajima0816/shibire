import { useEffect, useRef } from 'react'

export default function WaveCanvas() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let animId
    let time = 0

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
      time += 0.003

      // Overcast sky — heavier grey gradient
      const skyGrad = ctx.createLinearGradient(0, 0, 0, h * 0.7)
      skyGrad.addColorStop(0, 'rgba(170, 175, 180, 0.35)')
      skyGrad.addColorStop(0.4, 'rgba(190, 193, 196, 0.2)')
      skyGrad.addColorStop(1, 'rgba(210, 212, 214, 0)')
      ctx.fillStyle = skyGrad
      ctx.fillRect(0, 0, w, h * 0.7)

      // Sea waves
      for (let i = 0; i < 6; i++) {
        ctx.beginPath()
        const alpha = 0.18 - i * 0.025
        ctx.strokeStyle = `rgba(100, 112, 126, ${alpha})`
        ctx.lineWidth = 1.2

        const baseY = h * 0.66 + i * 16

        for (let x = 0; x <= w; x += 2) {
          const y =
            baseY +
            Math.sin(x * 0.002 + time * (0.7 + i * 0.12) + i * 1.2) * (22 - i * 2.5) +
            Math.sin(x * 0.005 + time * 0.4 + i * 0.7) * (12 - i * 1.5) +
            Math.sin(x * 0.012 + time * 1.0) * 4
          if (x === 0) ctx.moveTo(x, y)
          else ctx.lineTo(x, y)
        }
        ctx.stroke()

        // Fill beneath last wave line
        if (i === 5) {
          ctx.lineTo(w, h)
          ctx.lineTo(0, h)
          ctx.closePath()
          const seaFill = ctx.createLinearGradient(0, baseY, 0, h)
          seaFill.addColorStop(0, 'rgba(160, 170, 182, 0.12)')
          seaFill.addColorStop(1, 'rgba(140, 152, 166, 0.22)')
          ctx.fillStyle = seaFill
          ctx.fill()
        }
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
      className="absolute inset-0 w-full h-full pointer-events-none"
      aria-hidden="true"
    />
  )
}
