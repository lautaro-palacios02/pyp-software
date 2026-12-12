import { useEffect, useRef } from 'react'

const GAP = 32
const RADIUS = 170

// Grilla de puntos: respira suavemente y se aparta del cursor.
// Con prefers-reduced-motion se dibuja una sola vez, estática.
function HeroCanvas() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const host = canvas?.parentElement
    const ctx = canvas?.getContext('2d')
    if (!canvas || !host || !ctx) return undefined

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const pointer = { x: -9999, y: -9999, tx: -9999, ty: -9999 }
    let width = 0
    let height = 0
    let raf = 0
    let visible = true

    const draw = (time) => {
      ctx.clearRect(0, 0, width, height)
      for (let y = GAP / 2; y < height; y += GAP) {
        for (let x = GAP / 2; x < width; x += GAP) {
          const dx = x - pointer.x
          const dy = y - pointer.y
          const dist = Math.hypot(dx, dy)
          const near = Math.max(0, 1 - dist / RADIUS)
          const push = near * near * 14
          const px = dist > 0 ? x + (dx / dist) * push : x
          const py = dist > 0 ? y + (dy / dist) * push : y
          const wave = motion.matches ? 0 : Math.sin(x * 0.011 + y * 0.007 - time * 0.0007) * 0.5 + 0.5
          const alpha = 0.16 + wave * 0.16 + near * 0.55
          ctx.fillStyle = near > 0.05 ? `rgba(255, 150, 120, ${alpha})` : `rgba(157, 183, 255, ${alpha})`
          ctx.beginPath()
          ctx.arc(px, py, 1.2 + near * 2, 0, Math.PI * 2)
          ctx.fill()
        }
      }
    }

    const frame = (time) => {
      pointer.x += (pointer.tx - pointer.x) * 0.14
      pointer.y += (pointer.ty - pointer.y) * 0.14
      draw(time)
      raf = visible && !motion.matches ? requestAnimationFrame(frame) : 0
    }

    const start = () => {
      if (!raf && visible && !motion.matches) raf = requestAnimationFrame(frame)
    }

    const resize = () => {
      const rect = host.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = rect.width
      height = rect.height
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      draw(0)
    }

    const onMove = (event) => {
      if (motion.matches) return
      const rect = host.getBoundingClientRect()
      pointer.tx = event.clientX - rect.left
      pointer.ty = event.clientY - rect.top
      if (pointer.x < -1000) {
        pointer.x = pointer.tx
        pointer.y = pointer.ty
      }
    }

    const onLeave = () => {
      pointer.tx = -9999
      pointer.ty = -9999
      pointer.x = -9999
      pointer.y = -9999
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) start()
    })
    const onMotionChange = () => {
      resize()
      start()
    }

    resize()
    start()
    observer.observe(host)
    window.addEventListener('resize', resize)
    host.addEventListener('pointermove', onMove)
    host.addEventListener('pointerleave', onLeave)
    motion.addEventListener('change', onMotionChange)

    return () => {
      cancelAnimationFrame(raf)
      observer.disconnect()
      window.removeEventListener('resize', resize)
      host.removeEventListener('pointermove', onMove)
      host.removeEventListener('pointerleave', onLeave)
      motion.removeEventListener('change', onMotionChange)
    }
  }, [])

  return <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 size-full" aria-hidden="true" />
}

export default HeroCanvas
