import { useEffect, useRef } from 'react'

const FONT = '"Geist Variable", system-ui, sans-serif'
// The home hero's dot colours: mostly white and lavender, with some indigo.
const TONES = ['#ffffff', '#c7d2fe', '#818cf8']
const SPARK = '#6366f1'
const REACH = 90 // how far the pointer pushes dots, in pixels

// Writes `text` off screen and returns the points of a grid that fall inside it,
// ordered left to right so each dot keeps to its own part of the number.
function textPoints(text, width, height) {
  const canvas = document.createElement('canvas')
  canvas.width = Math.ceil(width)
  canvas.height = Math.ceil(height)
  const ctx = canvas.getContext('2d', { willReadFrequently: true })
  ctx.font = `700 100px ${FONT}`
  const size = Math.min(height * 1.25, (100 * width * 0.94) / ctx.measureText(text).width)
  ctx.font = `700 ${size}px ${FONT}`
  ctx.textAlign = 'center'
  const box = ctx.measureText(text)
  ctx.fillText(text, width / 2, height / 2 + (box.actualBoundingBoxAscent - box.actualBoundingBoxDescent) / 2)

  const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height)
  const gap = Math.min(Math.max(size / 62, 3), 5.5)
  const points = []
  for (let x = gap / 2; x < canvas.width; x += gap) {
    for (let y = gap / 2; y < canvas.height; y += gap) {
      if (data[(Math.floor(y) * canvas.width + Math.floor(x)) * 4 + 3] > 127) points.push({ x, y })
    }
  }
  return { points, radius: gap * 0.44 }
}

// A year drawn in dots. The dots reshape when `year` changes, flee the pointer,
// and burst apart when the number is clicked. `sectionRef` is the area they may fly over.
export default function ParticleYear({ year, sectionRef }) {
  const stageRef = useRef(null)
  const canvasRef = useRef(null)
  const apiRef = useRef(null)
  const yearRef = useRef(year)

  useEffect(() => {
    yearRef.current = year
    apiRef.current?.show()
  }, [year])

  useEffect(() => {
    const section = sectionRef.current
    const stage = stageRef.current
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const dots = []
    const pointer = { x: -1e4, y: -1e4 }
    let radius = 2
    let count = 0
    let frame = 0
    let visible = true
    let disposed = false

    // Position of a pointer event inside the section.
    const locate = (e) => {
      const box = section.getBoundingClientRect()
      return { x: e.clientX - box.left, y: e.clientY - box.top }
    }

    const aim = () => {
      const area = stage.getBoundingClientRect()
      const box = section.getBoundingClientRect()
      const shape = textPoints(String(yearRef.current), area.width, area.height)
      if (!shape.points.length) return
      radius = shape.radius
      count = shape.points.length
      const left = area.left - box.left
      const top = area.top - box.top
      // New dots start scattered over the section.
      while (dots.length < count) {
        dots.push({ x: Math.random() * box.width, y: Math.random() * box.height, vx: 0, vy: 0, pull: 0.012 + Math.random() * 0.022, tone: Math.floor(Math.random() ** 1.6 * TONES.length) })
      }
      // Spare dots hide inside the number, on top of others.
      dots.forEach((dot, i) => {
        const point = shape.points[i % count]
        dot.tx = left + point.x
        dot.ty = top + point.y
      })
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      // Dots at rest keep their own tone; ones in flight turn indigo.
      for (let tone = 0; tone <= TONES.length; tone++) {
        ctx.beginPath()
        for (const dot of dots) {
          const flying = Math.abs(dot.x - dot.tx) + Math.abs(dot.y - dot.ty) > 5
          if ((flying ? TONES.length : dot.tone) !== tone) continue
          ctx.moveTo(dot.x + radius, dot.y)
          ctx.arc(dot.x, dot.y, radius, 0, Math.PI * 2)
        }
        ctx.fillStyle = TONES[tone] ?? SPARK
        ctx.fill()
      }
    }

    const tick = (now) => {
      for (let i = 0; i < dots.length; i++) {
        const dot = dots[i]
        // A slight shimmer keeps the number alive.
        dot.vx += (dot.tx + Math.sin(now / 700 + i) * 0.6 - dot.x) * dot.pull
        dot.vy += (dot.ty + Math.cos(now / 900 + i) * 0.6 - dot.y) * dot.pull
        const dx = dot.x - pointer.x
        const dy = dot.y - pointer.y
        const distance = Math.hypot(dx, dy)
        if (distance < REACH && distance > 0) {
          const push = (1 - distance / REACH) * 5
          dot.vx += (dx / distance) * push
          dot.vy += (dy / distance) * push
        }
        dot.vx *= 0.84
        dot.vy *= 0.84
        dot.x += dot.vx
        dot.y += dot.vy
      }
      draw()
      frame = visible ? requestAnimationFrame(tick) : 0
    }

    const settle = () => {
      for (const dot of dots) {
        dot.x = dot.tx
        dot.y = dot.ty
      }
      draw()
    }

    const resize = () => {
      const box = section.getBoundingClientRect()
      const ratio = Math.min(window.devicePixelRatio, 2)
      canvas.width = box.width * ratio
      canvas.height = box.height * ratio
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      aim()
      if (still) settle()
    }

    const onMove = (e) => Object.assign(pointer, locate(e))
    const onLeave = () => Object.assign(pointer, { x: -1e4, y: -1e4 })
    const onBurst = (e) => {
      const from = locate(e)
      for (const dot of dots) {
        const dx = dot.x - from.x
        const dy = dot.y - from.y
        const distance = Math.hypot(dx, dy) || 1
        const push = (10 + Math.random() * 30) * Math.max(0.25, 1 - distance / 500)
        dot.vx += (dx / distance) * push
        dot.vy += (dy / distance) * push
      }
    }

    const observer = new ResizeObserver(resize)
    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible && !frame && !still) frame = requestAnimationFrame(tick)
    })

    // The canvas can only use the web font once it has loaded.
    document.fonts.load(`700 100px ${FONT}`).finally(() => {
      if (disposed) return
      observer.observe(section)
      visibility.observe(section)
      apiRef.current = {
        show() {
          aim()
          if (still) settle()
        },
      }
    })

    if (!still) {
      section.addEventListener('pointermove', onMove)
      section.addEventListener('pointerleave', onLeave)
      section.addEventListener('pointerup', onLeave)
      stage.addEventListener('pointerdown', onBurst)
    }

    return () => {
      disposed = true
      cancelAnimationFrame(frame)
      observer.disconnect()
      visibility.disconnect()
      section.removeEventListener('pointermove', onMove)
      section.removeEventListener('pointerleave', onLeave)
      section.removeEventListener('pointerup', onLeave)
      stage.removeEventListener('pointerdown', onBurst)
      apiRef.current = null
    }
  }, [sectionRef])

  return (
    <>
      <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none absolute inset-0 size-full" />
      <div
        ref={stageRef}
        role="img"
        aria-label={`The year ${year}, drawn in dots`}
        className="relative h-[clamp(8rem,min(28vw,30svh),18rem)] w-full max-w-3xl cursor-pointer touch-pan-y select-none"
      />
    </>
  )
}
