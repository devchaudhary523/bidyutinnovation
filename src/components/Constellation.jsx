import { useEffect, useRef } from 'react'

const AREA_PER_DOT = 48000 // square pixels
const REACH = 180 // dots closer than this are joined by a line
const COLOR = '165, 160, 255' // light indigo, so it reads on the dark background

// Slowly drifting dots, joined by fine lines when they come near each other.
export default function Constellation() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let width = 0
    let height = 0
    let dots = []
    let frame = 0
    let last = 0

    const draw = () => {
      ctx.clearRect(0, 0, width, height)
      ctx.lineWidth = 1
      for (let i = 0; i < dots.length; i++) {
        const a = dots[i]
        for (let j = i + 1; j < dots.length; j++) {
          const b = dots[j]
          const gap = Math.hypot(a.x - b.x, a.y - b.y)
          if (gap >= REACH) continue
          ctx.strokeStyle = `rgba(${COLOR}, ${(1 - gap / REACH) * 0.25})`
          ctx.beginPath()
          ctx.moveTo(a.x, a.y)
          ctx.lineTo(b.x, b.y)
          ctx.stroke()
        }
        ctx.fillStyle = `rgba(${COLOR}, 0.5)`
        ctx.beginPath()
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio, 2)
      const nextWidth = canvas.clientWidth
      const nextHeight = canvas.clientHeight
      // Keep the dots where they are, relative to the new size.
      dots.forEach((d) => {
        d.x *= nextWidth / (width || nextWidth)
        d.y *= nextHeight / (height || nextHeight)
      })
      width = nextWidth
      height = nextHeight
      canvas.width = width * ratio
      canvas.height = height * ratio
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)

      const wanted = Math.round((width * height) / AREA_PER_DOT)
      dots.length = Math.min(dots.length, wanted)
      while (dots.length < wanted) {
        dots.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 18, // pixels per second
          vy: (Math.random() - 0.5) * 18,
          r: 1 + Math.random() * 1.2,
        })
      }
      draw()
    }

    const tick = (now) => {
      const seconds = Math.min((now - (last || now)) / 1000, 0.05)
      last = now
      dots.forEach((d) => {
        d.x += d.vx * seconds
        d.y += d.vy * seconds
        // Turn back at the edges.
        if (d.x < 0 || d.x > width) d.vx = d.x < 0 ? Math.abs(d.vx) : -Math.abs(d.vx)
        if (d.y < 0 || d.y > height) d.vy = d.y < 0 ? Math.abs(d.vy) : -Math.abs(d.vy)
      })
      draw()
      frame = requestAnimationFrame(tick)
    }

    const observer = new ResizeObserver(resize)
    observer.observe(canvas)

    // Only animate while the hero is on screen.
    const visibility = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame)
      last = 0
      if (entry.isIntersecting && !still) frame = requestAnimationFrame(tick)
    })
    visibility.observe(canvas)

    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      visibility.disconnect()
    }
  }, [])

  return <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none absolute inset-0 size-full" />
}
