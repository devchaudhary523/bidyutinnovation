import { MotionConfig, motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { SITE } from '../links'
import { useIntro, useRevealed } from '../splash'
import Aurora from './Aurora'
import Constellation from './Constellation'
import ParticleField from './ParticleField'

// Shown in this order. The extra settings tune how each picture is turned into dots.
const SHAPES = [
  { label: 'a humanoid robot', src: '/hero/robot.png' },
  {
    label: 'a student and a robot building a rover',
    src: '/hero/student-robot.png',
    detailed: true, // faces and hands: evenly placed, small, steady dots
    resolution: 1254,
    trim: 4,
    contrast: 1.45,
    fade: false,
    size: 0.85,
  },
  { label: 'a four-legged robot', src: '/hero/robot-dog.png', size: 0.82, edge: 5, contrast: 1.5 },
]

const STATS = [
  { value: 'KG–12', label: 'Grade-wise robotics, AI & STREAM curriculum' },
  { value: '13 Platforms', label: 'Humanoids, quadrupeds, cobots & solutions' },
  { value: '100 kg', label: 'Maximum robot payload' },
  { value: '45,000+', label: 'Students empowered' },
]

const CTAS = [
  { label: 'Explore School Labs', href: `${SITE}/schools`, style: 'border-brand bg-brand text-white hover:border-brand-dark hover:bg-brand-dark' },
  { label: 'Explore Industrial Robots', href: `${SITE}/robotics`, style: 'border-[#ddd] bg-white text-[#111] hover:bg-[#e9e8fb]' },
]

const HOLD_MS = 7000

function Chevron({ direction, onClick, className }) {
  return (
    <button
      type="button"
      aria-label={`Show ${direction} picture`}
      onClick={onClick}
      className={`absolute top-1/2 flex size-12 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/5 backdrop-blur-sm transition-colors hover:border-brand hover:bg-brand sm:size-14 ${className}`}
    >
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d={direction === 'previous' ? 'M11.5 3.5 6 9l5.5 5.5' : 'M6.5 3.5 12 9l-5.5 5.5'} />
      </svg>
    </button>
  )
}

export default function Hero() {
  const stageRef = useRef(null)
  const intro = useIntro()
  const revealed = useRevealed()
  const [active, setActive] = useState(0)
  const step = (by) => setActive((i) => (i + by + SHAPES.length) % SHAPES.length)

  // Move to the next picture automatically; choosing one restarts the clock.
  useEffect(() => {
    if (!revealed || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setTimeout(() => setActive((i) => (i + 1) % SHAPES.length), HOLD_MS)
    return () => clearTimeout(id)
  }, [active, revealed])

  return (
    <MotionConfig reducedMotion="user">
      <section className="relative flex min-h-svh flex-col overflow-hidden bg-night text-cream">
        {/* Drifting light and a network of dots, behind the particles */}
        <Aurora />
        <Constellation />
        <ParticleField shapes={SHAPES} active={active} stageRef={stageRef} />

        <h1
          className="relative z-10 mx-auto max-w-[92vw] px-4 pt-28 text-center font-medium text-[clamp(2.75rem,8vw,3.5rem)] leading-[1.05] tracking-tight text-balance lg:pt-36"
        >
          {'Let’s Shape the Future Together'.split(' ').map((word, i) => (
            <span key={word}>
              {i > 0 && ' '}
              <motion.span {...intro} custom={0.3 + i * 0.14} className="inline-block">
                {word}
              </motion.span>
            </span>
          ))}
        </h1>

        <div
          className="relative z-10 mt-8 flex flex-col items-stretch gap-3 px-8 sm:flex-row sm:justify-center sm:gap-6"
        >
          {CTAS.map((cta, i) => (
            <motion.a
              {...intro}
              custom={1.1 + i * 0.15}
              key={cta.href}
              href={cta.href}
              className={`flex items-center justify-center rounded-[4px] border px-6 py-3.5 text-[11px] font-semibold tracking-[0.18em] uppercase transition-colors ${cta.style}`}
            >
              {cta.label}
            </motion.a>
          ))}
        </div>

        {/* The particle picture is drawn into this space. Its minimum height keeps the
            picture large: on short screens the hero grows taller instead. */}
        <div className="relative z-10 mt-8 flex flex-1 flex-col md:mt-14">
          <div
            ref={stageRef}
            role="img"
            aria-label={`Shimmering particles forming ${SHAPES[active].label}`}
            className="mx-auto min-h-[22rem] w-full max-w-5xl flex-1 md:min-h-[36rem]"
          />
          <Chevron direction="previous" onClick={() => step(-1)} className="left-3 sm:left-10 xl:left-20" />
          <Chevron direction="next" onClick={() => step(1)} className="right-3 sm:right-10 xl:right-20" />
        </div>

        {/* Moving figures, overlapping the foot of the picture. The list is repeated
            once so the loop has no seam. */}
        <div className="marquee relative z-10 -mt-8 overflow-hidden border-y border-white/15 bg-night/40 backdrop-blur-sm md:-mt-16">
          <div className="marquee-track flex w-max">
            {[false, true].map((copy) => (
              <ul key={String(copy)} aria-hidden={copy || undefined} className="flex">
                {STATS.map((stat, i) => (
                  <li key={stat.value} className="w-[max(18rem,25vw)] border-r border-white/15 px-4 py-5 text-center">
                    <motion.div {...intro} custom={1.4 + i * 0.15}>
                      <p className="text-2xl font-medium tracking-tight sm:text-3xl">{stat.value}</p>
                      <p className="mt-1 text-xs text-cream/55">{stat.label}</p>
                    </motion.div>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </section>
    </MotionConfig>
  )
}
