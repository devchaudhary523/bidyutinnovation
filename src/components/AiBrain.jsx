import { MotionConfig, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { blurInView } from '../blurIn'
import { SITE } from '../links'
import Aurora from './Aurora'
import Constellation from './Constellation'
import ParticleBrain from './ParticleBrain'

// `place` positions the label; `line` is where its dashed line starts and ends,
// as a share of the stage.
const SKILLS = [
  { name: 'Vision', place: 'top-[6%] left-0', line: [14, 12, 32, 32] },
  { name: 'Speech', place: 'top-[6%] right-0', line: [86, 12, 68, 32] },
  { name: 'Motion planning', place: 'bottom-[6%] right-0', line: [82, 88, 68, 70] },
  { name: 'Learning', place: 'bottom-[6%] left-0', line: [14, 88, 32, 70] },
]

export default function AiBrain() {
  // The lit label moves on to the next one by itself.
  const [active, setActive] = useState(0)

  useEffect(() => {
    const timer = setTimeout(() => setActive((i) => (i + 1) % SKILLS.length), 2600)
    return () => clearTimeout(timer)
  }, [active])

  return (
    <MotionConfig reducedMotion="user">
      <section id="ai" className="relative flex min-h-svh items-center overflow-hidden bg-night px-5 py-24 text-cream sm:px-10 lg:px-20 pinned:sticky pinned:top-0 pinned:h-svh pinned:pt-20 pinned:pb-0">
        <Aurora />
        <Constellation />

        <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[1.15fr_1fr]">
          <motion.div {...blurInView} className="relative mx-auto aspect-square w-full max-w-[40rem] sm:aspect-[6/5] pinned:max-w-[min(40rem,(100svh-8rem)*1.2)]">
            <div aria-hidden="true" className="absolute inset-[4%] rounded-full bg-[radial-gradient(closest-side,rgb(129_120_248/0.6),rgb(79_70_229/0.25)_60%,transparent)]" />
            <svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full">
              {SKILLS.map((skill, i) => {
                const [x1, y1, x2, y2] = skill.line
                return (
                  <line
                    key={skill.name}
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    vectorEffect="non-scaling-stroke"
                    strokeDasharray="4 6"
                    className={`stroke-brand-light transition-opacity duration-500 ${i === active ? 'opacity-90' : 'opacity-30'}`}
                  />
                )
              })}
            </svg>
            <ParticleBrain />

            <ul>
              {SKILLS.map((skill, i) => (
                <li
                  key={skill.name}
                  className={`absolute flex items-center gap-2.5 rounded-[4px] border px-4 py-2 text-sm font-medium transition-colors duration-500 ${skill.place} ${
                    i === active ? 'border-brand-light bg-brand/30 text-white' : 'border-white/15 bg-night/60 text-cream/60'
                  }`}
                >
                  <span aria-hidden="true" className={`size-2 rounded-full ${i === active ? 'bg-brand-light' : 'bg-brand-light/40'}`} />
                  {skill.name}
                </li>
              ))}
            </ul>
          </motion.div>

          <div className="flex flex-col items-start gap-6">
            <motion.p {...blurInView} custom={0.15} className="flex items-center gap-2.5 rounded-[4px] border border-white/15 px-3 py-1.5 text-sm font-medium text-brand-light">
              <span aria-hidden="true" className="size-2 rounded-full bg-brand-light" />
              Next-gen AI
            </motion.p>
            <motion.h2 {...blurInView} custom={0.3} className="text-[clamp(2rem,3.4vw,2.75rem)] leading-tight font-medium text-balance">
              One AI brain, every robot
            </motion.h2>
            <motion.p {...blurInView} custom={0.45} className="max-w-xl text-base text-cream/70 sm:text-lg">
              Vision, speech, motion planning and learning work together so every Bidyut robot can see, understand and act, from the classroom to the factory floor.
            </motion.p>
            <motion.a
              {...blurInView}
              custom={0.6}
              href={`${SITE}/robotics`}
              className="rounded-[4px] bg-brand px-6 py-3.5 text-[11px] font-semibold tracking-[0.18em] text-white uppercase transition-colors hover:bg-brand-dark"
            >
              See how a robot thinks
            </motion.a>
          </div>
        </div>
      </section>
    </MotionConfig>
  )
}
