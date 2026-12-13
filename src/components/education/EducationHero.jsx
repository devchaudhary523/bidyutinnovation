import { MotionConfig, motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { blurIn } from '../../blurIn'
import { SITE } from '../../links'
import Aurora from '../Aurora'
import Constellation from '../Constellation'
import ParticleField from '../ParticleField'

// The same dot picture as the home hero. The settings tune how each photo becomes dots:
// faces and hands get evenly placed, small, steady dots, and ragged cut-out edges are trimmed.
const SHAPES = [
  {
    label: 'a teacher and a student building a rover robot',
    src: '/education/teacher.webp',
    detailed: true,
    resolution: 1254,
    trim: 4,
    contrast: 1.45,
    fade: false,
    size: 1.12,
  },
  {
    label: 'a student holding a sensor above a rover robot',
    src: '/education/builder.webp',
    detailed: true,
    resolution: 1254,
    trim: 4,
    contrast: 1.45,
    fade: false,
    size: 1.12,
  },
]

// Scrolls along the bottom, like the figures on the home hero.
const FEATURES = [
  'Robotics & AI Labs',
  'STREAM Education',
  'Hands on Robotics Projects',
  'Coding & AI Learning',
  'Engineering & Innovation',
]

const HOLD_MS = 7000 // how long each picture stays
const BUTTON = 'rounded-[4px] px-6 py-3.5 text-[11px] font-semibold tracking-[0.18em] uppercase transition-colors'

export default function EducationHero() {
  const stageRef = useRef(null)
  const [picture, setPicture] = useState(0)

  // Moves to the other picture automatically, as the home hero does.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setTimeout(() => setPicture((i) => (i + 1) % SHAPES.length), HOLD_MS)
    return () => clearTimeout(id)
  }, [picture])

  return (
    <MotionConfig reducedMotion="user">
      <section className="relative overflow-hidden bg-night px-5 pt-28 text-cream sm:px-10 lg:flex lg:min-h-svh lg:flex-col lg:px-20 lg:pt-32">
        {/* Drifting light and a network of dots */}
        <Aurora />
        <Constellation />
        <ParticleField shapes={SHAPES} active={picture} stageRef={stageRef} />

        <div className="relative z-10 mx-auto grid w-full max-w-7xl flex-1 items-center gap-8 lg:grid-cols-2 lg:gap-10">
          <div className="flex min-w-0 flex-col items-start gap-6">
            <motion.h1 {...blurIn} className="text-[clamp(2.75rem,8vw,3.5rem)] leading-[1.05] font-medium tracking-tight text-balance">
              Empowering the Next Generation{' '}
              <span className="block bg-linear-to-r from-[#c4b5fd] to-[#6366f1] bg-clip-text text-transparent">Through Robotics and AI.</span>
            </motion.h1>
            <motion.p {...blurIn} custom={0.2} className="max-w-xl text-base leading-relaxed text-cream/75 sm:text-lg">
              Bidyut Innovation provides comprehensive Robotics, AI, and STREAM Education solutions for schools across India. Our integrated
              approach combines hands-on robotic components, grade-wise curriculum, teacher training, digital learning, and innovation-driven
              activities to make technology education practical, engaging, and future-ready.
            </motion.p>
            <motion.div {...blurIn} custom={0.4} className="flex flex-wrap gap-3">
              <a href="/about#contact" className={`bg-brand text-white hover:bg-brand-dark ${BUTTON}`}>
                Talk to Our Robotics Experts
              </a>
              <a href={`${SITE}/schools`} className={`bg-white text-[#111] hover:bg-[#e9e8fb] ${BUTTON}`}>
                Explore Education Solutions
              </a>
            </motion.div>
          </div>

          {/* The particle picture is drawn into this space. */}
          <div
            ref={stageRef}
            role="img"
            aria-label={`Shimmering particles forming ${SHAPES[picture].label}`}
            className="min-h-[18rem] sm:min-h-[26rem] lg:min-h-[30rem]"
          />
        </div>

        {/* Moving strip, full width. The list is repeated once so the loop has no seam. */}
        <motion.div
          {...blurIn}
          custom={0.6}
          className="marquee relative z-10 mt-8 -mx-5 overflow-hidden border-y border-white/15 bg-night/40 backdrop-blur-sm sm:-mx-10 lg:-mx-20"
        >
          <div className="marquee-track flex w-max">
            {[false, true].map((copy) => (
              <ul key={String(copy)} aria-hidden={copy || undefined} aria-label={copy ? undefined : 'What we offer'} className="flex">
                {FEATURES.map((label) => (
                  <li key={label} className="w-[max(18rem,25vw)] border-r border-white/15 px-4 py-6 text-center">
                    <p className="text-xl font-medium tracking-tight sm:text-2xl">{label}</p>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </motion.div>
      </section>
    </MotionConfig>
  )
}
