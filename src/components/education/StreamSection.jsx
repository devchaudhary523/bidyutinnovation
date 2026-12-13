import { useEffect, useState } from 'react'
import { MotionConfig, motion } from 'framer-motion'
import { blurInView } from '../../blurIn'
import { SITE } from '../../links'
import { DISCIPLINES } from './streamData'
import PieChart from './PieChart'

const BUTTON = 'rounded-[4px] px-6 py-3.5 text-[11px] font-semibold tracking-[0.18em] uppercase transition-colors'

const AUTOPLAY_MS = 3200
const N = DISCIPLINES.length

export default function StreamSection() {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

  // The shown discipline moves on by itself; choosing one restarts the clock from there.
  useEffect(() => {
    if (paused || reduced) return
    const id = setTimeout(() => setActive((a) => (a + 1) % N), AUTOPLAY_MS)
    return () => clearTimeout(id)
  }, [active, paused, reduced])

  const d = DISCIPLINES[active]

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="stream"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        className="bg-white px-5 py-20 text-[#111] sm:px-10 lg:px-16 lg:py-28"
      >
        <div className="mx-auto max-w-[80rem]">
          <div className="grid gap-8 lg:grid-cols-2 lg:items-start lg:gap-16">
            <motion.h2 {...blurInView} className="text-[clamp(2rem,3.4vw,2.75rem)] leading-[1.1] font-medium tracking-tight text-balance">
              Integrating Six Disciplines{' '}
              <span className="block bg-linear-to-r from-[#7c3aed] to-[#4f46e5] bg-clip-text text-transparent">for Future-Ready Learning</span>
            </motion.h2>
            <div>
              <motion.p {...blurInView} custom={0.15} className="text-base leading-relaxed text-[#5b5d6e]">
                Our STREAM Education approach integrates Science, Technology, Reading, Engineering, Arts, and Mathematics through practical,
                interdisciplinary learning. By combining hands-on projects with structured activities, students develop creativity, critical
                thinking, logical reasoning, communication, and problem-solving skills.
              </motion.p>
              <motion.a {...blurInView} custom={0.3} href={`${SITE}/schools`} className={`mt-7 inline-block bg-brand text-white hover:bg-brand-dark ${BUTTON}`}>
                Explore Education Solutions
              </motion.a>
            </div>
          </div>

          <div className="mt-12 grid gap-8 lg:mt-16 lg:grid-cols-[1fr_1.05fr] lg:items-stretch lg:gap-14">
            <ul className="flex flex-col">
              {DISCIPLINES.map((x, i) => {
                const on = i === active
                return (
                  <li key={x.name} className="border-b border-[#e6e6ee] last:border-b-0">
                    <button
                      type="button"
                      aria-pressed={on}
                      onClick={() => setActive(i)}
                      className="flex w-full cursor-pointer items-start gap-5 py-5 text-left"
                    >
                      <span
                        className="w-12 shrink-0 text-[2.5rem] leading-none font-medium transition-colors duration-500"
                        style={{ color: on ? x.deep : '#d4d4de' }}
                      >
                        {x.name[0]}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-xl leading-tight font-medium transition-colors duration-500" style={{ color: on ? '#111' : '#b3b3c2' }}>
                          {x.name}
                        </span>
                        <span
                          className="grid transition-[grid-template-rows,opacity] duration-500"
                          style={{ gridTemplateRows: on ? '1fr' : '0fr', opacity: on ? 1 : 0 }}
                        >
                          <span className="overflow-hidden">
                            <span className="mt-2 block max-w-md text-sm leading-relaxed text-[#5b5d6e]">{x.text}</span>
                          </span>
                        </span>
                      </span>
                      <span className="pt-1 font-mono text-xs tracking-widest transition-colors duration-500" style={{ color: on ? x.deep : '#c4c4d0' }}>
                        {String(i + 1).padStart(2, '0')}
                      </span>
                    </button>
                  </li>
                )
              })}
            </ul>

            <div className="relative aspect-[4/5] w-full overflow-hidden sm:aspect-[5/4] lg:aspect-auto lg:min-h-[32rem]">
              <PieChart active={active} setActive={setActive} />
              <div className="pointer-events-none absolute bottom-5 left-6 z-20">
                <p className="font-mono text-xs tracking-widest text-[#8b8da0] uppercase">STREAM · {String(active + 1).padStart(2, '0')}</p>
                <p className="mt-1 text-[clamp(1.75rem,3vw,2.5rem)] leading-none font-medium tracking-tight text-[#111]">
                  <span style={{ color: d.deep }}>{d.name[0]}</span>
                  {d.name.slice(1)}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  )
}
