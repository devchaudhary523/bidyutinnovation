import { motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { blurIn, blurInView } from '../../blurIn'
import { VALUES } from './values'

const STEP = 360 / VALUES.length
const RADIUS = 41 // of the ring of names, as a percentage of the square
const TURN_MS = 6000

// Where each name sits, clockwise from the top.
const spot = (i) => {
  const angle = ((i * STEP - 90) * Math.PI) / 180
  return { '--x': `${50 + RADIUS * Math.cos(angle)}%`, '--y': `${50 + RADIUS * Math.sin(angle)}%` }
}

// A round "eye" playing one value's clip, with all eight values around it.
export default function ValueOrbit({ heading, action }) {
  const orbitRef = useRef(null)
  const videoRefs = useRef([])
  // `turn` counts in eighths and is never wrapped, so the pointer takes the short way round.
  const [turn, setTurn] = useState(0)
  const [touring, setTouring] = useState(true)
  const [inView, setInView] = useState(false)
  const active = ((turn % VALUES.length) + VALUES.length) % VALUES.length
  const [title, text] = VALUES[active]

  const choose = (i) => {
    setTouring(false)
    setTurn((t) => {
      const from = ((t % VALUES.length) + VALUES.length) % VALUES.length
      const by = ((i - from + VALUES.length + 3) % VALUES.length) - 3
      return t + by
    })
  }

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.25 })
    observer.observe(orbitRef.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    videoRefs.current.forEach((video, i) => {
      // play() is refused if the visitor switches again before it starts; that is fine.
      if (i === active && inView && !still) video.play().catch(() => {})
      else video.pause()
    })
    // Until the visitor chooses one, the values take turns.
    if (!touring || !inView || still) return
    const id = setTimeout(() => setTurn((t) => t + 1), TURN_MS)
    return () => clearTimeout(id)
  }, [active, inView, touring])

  return (
    <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
      {/* On narrow screens the words go under the eye, next to the names that change them. */}
      <div className="contents lg:block">
        <div>{heading}</div>

        <div className="order-3 -mt-4 min-h-36 border-l-2 border-brand-light pl-6 lg:mt-8 lg:min-h-40">
          <motion.div key={title} {...blurIn}>
            <p className="text-sm font-semibold text-brand-light">
              {String(active + 1).padStart(2, '0')} / {String(VALUES.length).padStart(2, '0')}
            </p>
            <h3 className="mt-2 text-3xl font-medium tracking-tight">{title}</h3>
            <p className="mt-2 max-w-sm text-base leading-relaxed text-white/80">{text}</p>
          </motion.div>
        </div>

        <div className="order-4 -mt-4 lg:mt-8">{action}</div>
      </div>

      <motion.div
        ref={orbitRef}
        {...blurInView}
        custom={0.2}
        className="order-2 w-full lg:order-none sm:relative sm:mx-auto sm:aspect-square sm:max-w-[min(38rem,max(30rem,calc(100svh-9rem)))]"
      >
        {/* Rings of the eye. The bright arc turns to point at the chosen value. */}
        <div className="relative mx-auto aspect-square w-full max-w-sm sm:absolute sm:inset-[22%] sm:w-auto sm:max-w-none">
          <div aria-hidden="true" className="absolute -inset-3 rounded-full border border-dashed border-white/20 motion-safe:animate-[spin_60s_linear_infinite]" />
          <div
            aria-hidden="true"
            className="absolute -inset-3 transition-[rotate] duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)]"
            style={{ rotate: `${turn * STEP}deg` }}
          >
            <svg viewBox="0 0 100 100" className="size-full overflow-visible" fill="none">
              <path d="M38.6 3.3 A48 48 0 0 1 61.4 3.3" transform="translate(0 -1.3)" className="stroke-brand-light" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </div>

          <div className="absolute inset-0 isolate overflow-hidden rounded-full border border-white/25 bg-night shadow-2xl shadow-brand/50">
            {VALUES.map(([name], i) => (
              <video
                key={name}
                ref={(el) => (videoRefs.current[i] = el)}
                src={`/values/${name.toLowerCase()}.mp4`}
                poster={`/values/${name.toLowerCase()}.jpg`}
                muted
                loop
                playsInline
                preload="none"
                aria-hidden="true"
                className={`absolute inset-0 size-full object-cover transition-[opacity,scale,filter] duration-700 ${
                  i === active ? 'blur-none' : 'scale-125 opacity-0 blur-lg'
                }`}
              />
            ))}
            <div aria-hidden="true" className="absolute inset-0 rounded-full shadow-[inset_0_0_3rem_rgba(18,13,51,0.8)]" />
          </div>
        </div>

        <ul className="mt-10 grid grid-cols-2 gap-2 sm:mt-0">
          {VALUES.map(([name], i) => (
            <li key={name} style={spot(i)} className="sm:absolute sm:top-(--y) sm:left-(--x) sm:-translate-1/2">
              <button
                type="button"
                aria-pressed={i === active}
                onPointerEnter={(e) => e.pointerType === 'mouse' && choose(i)}
                onFocus={() => choose(i)}
                onClick={() => choose(i)}
                className={`flex w-full cursor-pointer items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-semibold whitespace-nowrap backdrop-blur-xl transition-colors duration-300 sm:w-auto ${
                  i === active
                    ? 'border-brand bg-brand text-white shadow-lg shadow-brand/50'
                    : 'border-white/15 bg-white/[0.06] text-cream hover:border-brand-light/60'
                }`}
              >
                <span className={`text-xs ${i === active ? 'text-white/70' : 'text-brand-light'}`}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                {name}
              </button>
            </li>
          ))}
        </ul>
      </motion.div>
    </div>
  )
}
