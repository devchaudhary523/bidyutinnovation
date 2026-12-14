import { useEffect, useState } from 'react'
import { MotionConfig, motion } from 'framer-motion'
import { blurInView } from '../../blurIn'
import Aurora from '../Aurora'
import Constellation from '../Constellation'

const AUTOPLAY_MS = 2800

const STEPS = [
  { title: 'Curriculum Orientation', desc: 'Understand grade-wise learning objectives, lesson plans, and project requirements.' },
  { title: 'Hands-On Technical Training', desc: 'Practise project assembly, programming, testing, and troubleshooting using robotic components.' },
  { title: 'Classroom Delivery Preparation', desc: 'Learn to demonstrate projects, conduct student activities, and assess learning outcomes.' },
  { title: 'Implementation Support', desc: 'Receive academic and technical guidance to support effective classroom teaching.' },
]

export default function ApproachTimeline() {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

  // The path lights up one stage at a time, then starts again.
  useEffect(() => {
    if (paused || reduced) return
    const id = setTimeout(() => setActive((a) => (a + 1) % STEPS.length), AUTOPLAY_MS)
    return () => clearTimeout(id)
  }, [active, paused, reduced])

  return (
    <MotionConfig reducedMotion="user">
      <section id="training-approach-steps" className="relative overflow-hidden bg-night px-5 py-20 text-cream sm:px-10 lg:px-16 lg:py-28">
        <Aurora />
        <Constellation />
        <div className="relative mx-auto max-w-[80rem]">
          <div className="max-w-3xl">
            <motion.p {...blurInView} className="inline-flex w-fit items-center gap-2 rounded-[8px] border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-medium tracking-normal text-white normal-case backdrop-blur-sm">
              Our Teacher Training Approach
            </motion.p>
            <motion.h2 {...blurInView} custom={0.15} className="mt-5 text-[clamp(2rem,3.4vw,2.75rem)] leading-[1.1] font-medium tracking-tight text-balance">
              From Hands-On Training to <span className="text-[#a5a0ff]">Confident Classroom Teaching</span>
            </motion.h2>
            <motion.p {...blurInView} custom={0.3} className="mt-6 max-w-2xl text-base leading-relaxed text-cream/70">
              Our structured training approach prepares educators to move from understanding technology concepts to delivering practical
              classroom sessions. Each stage focuses on building technical knowledge, teaching confidence, and effective curriculum
              implementation.
            </motion.p>
          </div>

          <motion.ol
            {...blurInView}
            custom={0.2}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            className="mt-14 grid gap-0 lg:mt-16 lg:grid-cols-4 lg:gap-6"
          >
            {STEPS.map((step, i) => {
              const reached = i <= active
              const current = i === active
              const last = i === STEPS.length - 1
              return (
                <li key={step.title} className="relative pb-9 pl-14 last:pb-0 lg:pb-0 lg:pl-0">
                  {/* line to the next stage: down on phones, across on wide screens */}
                  {!last && (
                    <span aria-hidden="true" className="absolute top-10 bottom-1 left-4 w-px bg-white/15 lg:top-4 lg:right-[-1.5rem] lg:bottom-auto lg:left-11 lg:h-px lg:w-auto">
                      <span
                        className="absolute inset-0 origin-top bg-[#a5b4fc] transition-transform duration-700 ease-out lg:origin-left"
                        style={{ transform: i < active ? 'scale(1)' : 'scale(0)' }}
                      />
                    </span>
                  )}
                  <button type="button" onClick={() => setActive(i)} aria-current={current ? 'step' : undefined} className="block w-full cursor-pointer text-left">
                    <span
                      className="absolute top-0 left-0 grid size-8 place-items-center rounded-[6px] border text-[11px] font-semibold transition-[background-color,border-color,box-shadow,color] duration-500 lg:static"
                      style={{
                        backgroundColor: reached ? '#4f46e5' : 'rgb(255 255 255 / 0.08)',
                        borderColor: reached ? '#a5b4fc' : 'rgb(255 255 255 / 0.2)',
                        color: reached ? '#fff' : 'rgb(255 255 255 / 0.55)',
                        boxShadow: current ? '0 0 0 5px rgb(129 140 248 / 0.25), 0 0 26px rgb(129 140 248 / 0.6)' : 'none',
                      }}
                    >
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className={`block text-[15px] font-medium transition-colors duration-500 lg:mt-8 ${reached ? 'text-white' : 'text-white/55'}`}>{step.title}</span>
                    <span className={`mt-2.5 block max-w-[17rem] text-[13px] leading-relaxed transition-colors duration-500 ${current ? 'text-white/80' : 'text-white/45'}`}>{step.desc}</span>
                  </button>
                </li>
              )
            })}
          </motion.ol>
        </div>
      </section>
    </MotionConfig>
  )
}
