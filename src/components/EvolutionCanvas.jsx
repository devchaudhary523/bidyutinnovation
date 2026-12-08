import gsap from 'gsap'
import { useEffect, useRef } from 'react'

// Particle morph carried over from the current Bidyut website: one figure at a
// time breaks into particles and re-forms as the next.

const IMAGES = [1, 2, 3, 4, 5].map((n) => `/evolution/stage-${n}.webp`)
const WIDTH = 530 // size of each picture
const HEIGHT = 580
const COUNT = 7000
const SHADES = ['#a7adb5', '#7d848d', '#565d66', '#343a42']

// Narrow screens: the younger figures are drawn larger, standing on the same ground.
const ZOOM = [1.4, 1.21, 1.07, 1, 1]
const HOLD = 1.4 // seconds each figure stands still
const MORPH = 1.3 // seconds to turn into the next

const ease = (value) => {
  const t = Math.min(Math.max(value, 0), 1)
  return t * t * (3 - 2 * t)
}

// Points spread over the dark parts of a picture, ordered top to bottom so that
// each one travels to a matching spot in the next picture.
function sample(image) {
  const canvas = document.createElement('canvas')
  canvas.width = WIDTH
  canvas.height = HEIGHT
  const context = canvas.getContext('2d', { willReadFrequently: true })
  context.drawImage(image, 0, 0, WIDTH, HEIGHT)
  const { data } = context.getImageData(0, 0, WIDTH, HEIGHT)
  const points = []
  while (points.length < COUNT) {
    const x = Math.floor(WIDTH * Math.random())
    const y = Math.floor(HEIGHT * Math.random())
    const i = (WIDTH * y + x) * 4
    const dark = 1 - (data[i] + data[i + 1] + data[i + 2]) / 765
    if (dark > 0.08 && Math.random() < dark + 0.15) points.push({ x, y, shade: Math.min(3, Math.floor(5 * dark)) })
  }
  const order = (p) => WIDTH * Math.floor(p.y / 14) + p.x
  return points.sort((a, b) => order(a) - order(b))
}

export default function EvolutionCanvas() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas.getContext('2d')
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    const narrow = window.matchMedia('(max-width: 1023.98px)')
    const motion = Array.from({ length: COUNT }, () => ({
      delay: 0.14 * Math.random(),
      forward: 8 + 55 * Math.random(),
      rise: (Math.random() - 0.6) * 55,
    }))
    let images = []
    let points = []
    let time = 0
    let visible = false
    let running = false
    let gone = false

    const zoomOf = (stage) => (narrow.matches ? ZOOM[stage] : 1)
    // Position of a picture's pixel on the canvas.
    const place = (stage, x, y) => {
      const zoom = zoomOf(stage)
      return [265 + (x - 265) * zoom, 554 + (y - 554) * zoom]
    }

    const picture = (stage, alpha) => {
      if (alpha <= 0) return
      const zoom = zoomOf(stage)
      context.globalAlpha = alpha
      context.drawImage(images[stage], ...place(stage, 0, 0), WIDTH * zoom, HEIGHT * zoom)
    }

    const particles = (from, to, progress) => {
      context.globalAlpha = ease(progress / 0.18) * (1 - ease((progress - 0.8) / 0.2))
      SHADES.forEach((colour, shade) => {
        context.fillStyle = colour
        for (let i = 0; i < COUNT; i++) {
          const start = points[from][i]
          if (start.shade !== shade) continue
          const end = points[to][i]
          const drift = motion[i]
          const [ax, ay] = place(from, start.x, start.y)
          const [bx, by] = place(to, end.x, end.y)
          const t = ease((progress - ((start.x / WIDTH) * 0.24 + drift.delay)) / 0.62)
          const arc = Math.sin(Math.PI * t)
          context.fillRect(ax + (bx - ax) * t + drift.forward * arc, ay + (by - ay) * t + drift.rise * arc, 1.7, 1.7)
        }
      })
    }

    const draw = () => {
      if (!points.length) return
      context.setTransform(canvas.width / WIDTH, 0, 0, canvas.height / HEIGHT, 0, 0)
      context.clearRect(0, 0, WIDTH, HEIGHT)
      if (reduced.matches) {
        picture(IMAGES.length - 1, 1)
        return
      }
      const step = HOLD + MORPH
      const current = Math.floor(time / step) % IMAGES.length
      const next = (current + 1) % IMAGES.length
      const progress = Math.max(0, (time % step) - HOLD) / MORPH
      picture(current, 1 - ease(progress / 0.4))
      picture(next, ease((progress - 0.6) / 0.4))
      if (progress > 0) particles(current, next, progress)
    }

    const tick = (_, delta) => {
      time += Math.min(delta, 100) / 1000
      draw()
    }
    const update = () => {
      const play = visible && points.length > 0 && !reduced.matches
      if (play && !running) gsap.ticker.add(tick)
      if (!play && running) gsap.ticker.remove(tick)
      running = play
      draw()
    }

    const sizes = new ResizeObserver(() => {
      const ratio = Math.min(window.devicePixelRatio, 2)
      canvas.width = Math.round(canvas.clientWidth * ratio)
      canvas.height = Math.round(canvas.clientHeight * ratio)
      draw()
    })
    sizes.observe(canvas)

    // Only animates while on screen.
    const seen = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting
        update()
      },
      { threshold: 0.25 },
    )
    seen.observe(canvas)
    reduced.addEventListener('change', update)
    narrow.addEventListener('change', update)

    Promise.all(
      IMAGES.map(async (src) => {
        const image = new Image()
        image.src = src
        await image.decode()
        return image
      }),
    ).then((loaded) => {
      if (gone) return
      images = loaded
      points = loaded.map(sample)
      update()
    })

    return () => {
      gone = true
      gsap.ticker.remove(tick)
      sizes.disconnect()
      seen.disconnect()
      reduced.removeEventListener('change', update)
      narrow.removeEventListener('change', update)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label="A child grows into a student, who then shakes hands with a humanoid robot"
      className="block w-full mix-blend-multiply"
      style={{ aspectRatio: `${WIDTH} / ${HEIGHT}` }}
    />
  )
}
