import { MotionConfig, motion } from 'framer-motion'
import { IconArrowDown } from '@tabler/icons-react'
import { useEffect, useRef, useState } from 'react'
import { blurIn } from '../../blurIn'

const GLYPHS = '!<>-_\\/[]{}=+*^?#0123456789ABCDEFGHJKLMNPQRSTUVWXYZ'
const HOLD = 3200 // how long a finished phrase stays, in ms
const SCRAMBLE = 1100 // how long the decoding takes, in ms

// Cycles through the phrases. Each new one starts as noise and settles into words, left to right.
function useScramble(phrases) {
  const [index, setIndex] = useState(0)
  const [text, setText] = useState(phrases[0])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const swap = setInterval(() => setIndex((i) => (i + 1) % phrases.length), HOLD + SCRAMBLE)
      return () => clearInterval(swap)
    }
    const target = phrases[index]
    const start = performance.now()
    const tick = setInterval(() => {
      const done = Math.min(1, (performance.now() - start) / SCRAMBLE)
      const settled = Math.floor(done * target.length)
      setText(target.split('').map((ch, i) => (ch === ' ' || i < settled ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)])).join(''))
      if (done === 1) {
        clearInterval(tick)
        setText(target)
      }
    }, 40)
    const next = setTimeout(() => setIndex((i) => (i + 1) % phrases.length), SCRAMBLE + HOLD)
    return () => {
      clearInterval(tick)
      clearTimeout(next)
    }
  }, [index, phrases])

  return { text: window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? phrases[index] : text, current: phrases[index] }
}

// A full-screen video hero: the video fills the screen, the headline sits over it and a
// "scroll to discover" pill waits at the bottom.
export default function RoboticsHero({ video: src, poster, label, titles, text, target = '#robotics' }) {
  const video = useRef(null)
  const { text: shown, current } = useScramble(titles)

  // Plays while it is on screen, and not at all for people who ask for less motion.
  useEffect(() => {
    const el = video.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const observer = new IntersectionObserver(([entry]) => (entry.isIntersecting ? el.play().catch(() => {}) : el.pause()))
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <section className="relative isolate flex h-svh min-h-[34rem] items-center justify-center overflow-hidden bg-[#2a2a30] text-white">
        <video ref={video} src={src} poster={poster} muted loop playsInline autoPlay preload="auto" aria-label={label} className="absolute inset-0 -z-20 size-full scale-[1.15] object-cover" />

        <div className="mx-auto flex max-w-5xl flex-col items-center gap-5 px-5 text-center sm:px-10">
          <motion.h1 {...blurIn} custom={0.2} className="text-[clamp(2.25rem,7vw,5rem)] leading-[1.05] font-semibold tracking-tight text-balance drop-shadow-[0_2px_24px_rgb(0_0_0/0.35)]">
            <span className="sr-only">{current}</span>
            {/* The three phrases are stacked unseen so the heading keeps the height of the tallest one. */}
            <span aria-hidden="true" className="grid">
              {titles.map((t) => (
                <span key={t} className="invisible col-start-1 row-start-1">
                  {t}
                </span>
              ))}
              <span className="col-start-1 row-start-1">{shown}</span>
            </span>
          </motion.h1>
          {text && (
            <motion.p {...blurIn} custom={0.4} className="max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
              {text}
            </motion.p>
          )}
        </div>

        <motion.a {...blurIn} custom={0.7} href={target} className="group absolute bottom-8 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full bg-black/35 p-1.5 pl-5 backdrop-blur-md transition-colors hover:bg-black/50">
          <span className="text-[11px] font-semibold tracking-[0.18em] uppercase">Scroll to discover</span>
          <span className="grid size-9 place-items-center rounded-full bg-white text-[#111]">
            <IconArrowDown size={16} stroke={2.2} aria-hidden="true" />
          </span>
        </motion.a>
      </section>
    </MotionConfig>
  )
}
