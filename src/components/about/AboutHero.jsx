import { MotionConfig, motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { blurIn } from '../../blurIn'
import Aurora from '../Aurora'
import Constellation from '../Constellation'
import ParticleYear from './ParticleYear'

const YEARS = [2021, 2022, 2023, 2024, 2025, 2026]
const STEP_MS = 1600
const LAST = YEARS.length - 1

export default function AboutHero() {
  const sectionRef = useRef(null)
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches)

  // Counts up through the years once, until the visitor takes over.
  useEffect(() => {
    if (!playing || index === LAST) return
    const id = setTimeout(() => setIndex(index + 1), STEP_MS)
    return () => clearTimeout(id)
  }, [index, playing])

  const choose = (next) => {
    setPlaying(false)
    setIndex(Math.min(Math.max(next, 0), LAST))
  }

  useEffect(() => {
    const onKey = (e) => {
      const by = e.key === 'ArrowLeft' ? -1 : e.key === 'ArrowRight' ? 1 : 0
      if (!by || e.altKey || e.ctrlKey || e.metaKey) return
      setPlaying(false)
      setIndex((i) => Math.min(Math.max(i + by, 0), LAST))
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const replay = () => {
    setIndex(0)
    setPlaying(true)
  }

  return (
    <MotionConfig reducedMotion="user">
      <section
        ref={sectionRef}
        className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden bg-night px-4 pt-24 pb-10 text-cream lg:pt-28"
      >
        <Aurora />
        <Constellation />

        <h1 className="relative text-center text-[clamp(2.25rem,6vw,3.5rem)] leading-[1.05] font-medium tracking-tight text-balance">
          {'Our Journey of Innovation'.split(' ').map((word, i) => (
            <span key={word}>
              {i > 0 && ' '}
              <motion.span {...blurIn} custom={0.2 + i * 0.14} className="inline-block">
                {word}
              </motion.span>
            </span>
          ))}
        </h1>
        <motion.p {...blurIn} custom={0.9} className="relative mt-3 max-w-xl text-center text-sm text-balance text-cream/65 sm:text-base">
          Every year since 2021 has added labs, platforms and people.
        </motion.p>

        <div className="mt-8 flex w-full justify-center">
          <ParticleYear year={YEARS[index]} sectionRef={sectionRef} />
        </div>

        <motion.ol {...blurIn} custom={0.3} className="relative mt-6 flex max-w-full flex-wrap items-center justify-center gap-2 sm:gap-2.5">
          {YEARS.map((year, i) => (
            <li key={year} className="flex items-center gap-2 sm:gap-2.5">
              {i > 0 && (
                <span aria-hidden="true" className="hidden font-semibold text-brand-light sm:inline">
                  →
                </span>
              )}
              <button
                type="button"
                onClick={() => choose(i)}
                aria-current={i === index ? 'step' : undefined}
                className={`cursor-pointer rounded-full border px-4 py-1.5 text-sm font-semibold transition-all ${
                  i === index
                    ? 'scale-110 border-brand bg-brand text-white shadow-lg shadow-brand/50'
                    : 'border-white/20 bg-white/5 text-cream backdrop-blur-sm hover:border-brand hover:bg-brand/40'
                }`}
              >
                {year}
              </button>
            </li>
          ))}
        </motion.ol>

        <motion.div {...blurIn} custom={0.5} className="relative mt-4 flex flex-wrap items-center justify-center gap-3">
          <p className="rounded-full border border-white/20 bg-white/5 px-4 py-2 text-xs font-semibold tracking-[0.12em] text-cream uppercase backdrop-blur-sm sm:text-sm">
            Bidyut Innovations · 2021 — 2026
          </p>
          <button
            type="button"
            onClick={replay}
            className="cursor-pointer rounded-full border border-white/20 px-3 py-1.5 text-xs font-semibold text-cream/60 transition-colors hover:border-brand hover:bg-brand hover:text-white"
          >
            Replay ⟳
          </button>
        </motion.div>

        <motion.p {...blurIn} custom={0.9} className="relative mt-5 text-center text-xs text-cream/45">
          Move through the number to scatter it · click it to burst
        </motion.p>

        <p className="sr-only" aria-live="polite">
          {playing ? '' : YEARS[index]}
        </p>
      </section>
    </MotionConfig>
  )
}
