import { motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { blurIn, blurInView } from '../../blurIn'
import { VALUES } from './values'

const COUNT = VALUES.length
const STEP = 360 / COUNT
const TURN_MS = 6000
const DEGREES_PER_PIXEL = 0.25 // how fast dragging spins the ring
const FADE = [1, 0.55, 0.22] // opacity of the front card and of those beside it

const wrap = (n) => ((n % COUNT) + COUNT) % COUNT
// Steps from `from` to `to` the short way round, between -3 and 4.
const gap = (from, to) => wrap(to - from + 3) - 3

function Arrow({ direction, onClick, className }) {
  return (
    <button
      type="button"
      aria-label={`Show ${direction} value`}
      onClick={onClick}
      className={`absolute top-[calc(var(--card)*0.3125+1rem)] z-10 flex size-12 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-night/50 backdrop-blur-sm transition-colors hover:border-brand hover:bg-brand sm:size-14 ${className}`}
    >
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d={direction === 'previous' ? 'M11.5 3.5 6 9l5.5 5.5' : 'M6.5 3.5 12 9l-5.5 5.5'} />
      </svg>
    </button>
  )
}

// The clips stand in a ring that turns. The one in front plays, with its words below.
export default function ValueCarousel() {
  const stageRef = useRef(null)
  const videoRefs = useRef([])
  const startX = useRef(null)
  // `turn` is never wrapped, so the ring carries on round instead of spinning back.
  const [turn, setTurn] = useState(0)
  const [drag, setDrag] = useState(0) // degrees, while the ring is being dragged
  const [touring, setTouring] = useState(true)
  const [inView, setInView] = useState(false)
  const active = wrap(turn)
  const [title, text] = VALUES[active]

  const step = (by) => {
    setTouring(false)
    setTurn((t) => t + by)
  }
  const choose = (i) => step(gap(active, i))

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.25 })
    observer.observe(stageRef.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    videoRefs.current.forEach((video, i) => {
      // play() is refused if the visitor switches again before it starts; that is fine.
      if (i === active && inView && !still) video.play().catch(() => {})
      else video.pause()
    })
    // Until the visitor takes over, the ring turns on its own.
    if (!touring || !inView || still) return
    const id = setTimeout(() => setTurn((t) => t + 1), TURN_MS)
    return () => clearTimeout(id)
  }, [active, inView, touring])

  const release = (e) => {
    if (startX.current === null) return
    const moved = e.clientX - startX.current
    startX.current = null
    setDrag(0)
    if (Math.abs(moved) > 40) step(-Math.sign(moved) * Math.max(1, Math.round(Math.abs(moved * DEGREES_PER_PIXEL) / STEP)))
    // Hardly moved: a tap on a card beside the front one brings it forward.
    else if (Math.abs(moved) < 6) {
      const card = document.elementFromPoint(e.clientX, e.clientY)?.closest('[data-card]')
      if (card) choose(Number(card.dataset.card))
    }
  }

  return (
    <motion.div
      {...blurInView}
      custom={0.2}
      onKeyDown={(e) => (e.key === 'ArrowLeft' ? step(-1) : e.key === 'ArrowRight' ? step(1) : null)}
      className="[--card:min(26rem,72vw)] [--radius:calc(var(--card)*1.3)]"
    >
      <div className="relative -mx-5 sm:-mx-10 lg:-mx-20">
        <div
          ref={stageRef}
          onPointerDown={(e) => {
            startX.current = e.clientX
            e.currentTarget.setPointerCapture(e.pointerId)
          }}
          onPointerMove={(e) => startX.current !== null && setDrag((e.clientX - startX.current) * DEGREES_PER_PIXEL)}
          onPointerUp={release}
          onPointerCancel={() => {
            startX.current = null
            setDrag(0)
          }}
          className="relative h-[calc(var(--card)*0.625+4rem)] cursor-grab touch-pan-y overflow-hidden select-none perspective-[1600px] active:cursor-grabbing"
        >
          <div
            className={`absolute top-4 left-1/2 aspect-[16/10] w-(--card) -translate-x-1/2 transform-3d ${drag ? '' : 'transition-transform duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)]'}`}
            style={{ transform: `translateZ(calc(var(--radius) * -1)) rotateY(${drag - turn * STEP}deg)` }}
          >
            {VALUES.map(([name], i) => {
              const away = Math.abs(gap(active, i))
              return (
                <div
                  key={name}
                  data-card={i}
                  className={`absolute inset-0 overflow-hidden rounded-[20px] border bg-night transition-[opacity,border-color] duration-700 backface-hidden ${
                    away === 0 ? 'border-brand-light/70 shadow-2xl shadow-brand/50' : 'border-white/15'
                  } ${away >= FADE.length ? 'pointer-events-none' : ''}`}
                  style={{ transform: `rotateY(${i * STEP}deg) translateZ(var(--radius))`, opacity: FADE[away] ?? 0 }}
                >
                  <video
                    ref={(el) => (videoRefs.current[i] = el)}
                    src={`/values/${name.toLowerCase()}.mp4`}
                    poster={`/values/${name.toLowerCase()}.jpg`}
                    muted
                    loop
                    playsInline
                    preload="none"
                    aria-hidden="true"
                    className="pointer-events-none size-full object-cover"
                  />
                </div>
              )
            })}
          </div>
        </div>

        <Arrow direction="previous" onClick={() => step(-1)} className="left-3 sm:left-10 xl:left-20" />
        <Arrow direction="next" onClick={() => step(1)} className="right-3 sm:right-10 xl:right-20" />
      </div>

      <div className="mx-auto -mt-4 min-h-32 max-w-md text-center">
        <motion.div key={title} {...blurIn}>
          <p className="text-sm font-semibold text-brand-light">
            {String(active + 1).padStart(2, '0')} / {String(COUNT).padStart(2, '0')}
          </p>
          <h3 className="mt-1 text-3xl font-medium tracking-tight">{title}</h3>
          <p className="mt-2 text-base leading-relaxed text-white/80">{text}</p>
        </motion.div>
      </div>

      <ul className="mt-3 flex justify-center">
        {VALUES.map(([name], i) => (
          <li key={name}>
            <button type="button" aria-label={`Show ${name}`} aria-current={i === active} onClick={() => choose(i)} className="group cursor-pointer p-1.5">
              <span className={`block h-1.5 rounded-full transition-all duration-300 ${i === active ? 'w-8 bg-brand-light' : 'w-1.5 bg-white/30 group-hover:bg-white/60'}`} />
            </button>
          </li>
        ))}
      </ul>
    </motion.div>
  )
}
