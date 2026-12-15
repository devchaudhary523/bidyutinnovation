import { AnimatePresence, MotionConfig, motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { useState } from 'react'
import { IconArrowRight, IconChevronLeft, IconChevronRight } from '@tabler/icons-react'
import { SITE } from '../../links'
import Aurora from '../Aurora'
import Constellation from '../Constellation'

const caps = 'text-[11px] font-semibold tracking-[0.18em] uppercase'

// One card per robot family. Every card is a plain white panel, on the home hero's background; the photos have transparent backgrounds.
const STUDIO = 'bg-white'

const LINEUP = [
  {
    id: 'humanoids',
    tab: 'Humanoids',
    kind: 'Humanoid robot',
    model: 'Unitree G1',
    title: ['Agile. Intelligent.', 'Built like us.'],
    cta: 'Explore Humanoids',
    href: `${SITE}/robotics/humanoids`,
    image: '/robotics/humanoid.png',
    alt: 'A white humanoid robot with a glowing blue visor, seen from the waist up',
  },
  {
    id: 'quadrupeds',
    tab: 'Quadrupeds',
    kind: 'Quadruped robot',
    model: 'Unitree Go2',
    title: ['Rugged. Fast.', 'Built to explore.'],
    cta: 'Explore Quadrupeds',
    href: `${SITE}/robotics/quadrupeds`,
    image: '/hero/robot-dog.png',
    alt: 'A grey four-legged Unitree robot seen from the front',
  },
  {
    id: 'cobots',
    tab: 'Cobots',
    kind: 'Collaborative robot',
    model: 'Unitree Z1',
    title: ['Safe. Precise.', 'Made to collaborate.'],
    cta: 'Explore Cobots',
    href: `${SITE}/robotics/cobots`,
    image: '/archive-photos/robots-03.webp',
    alt: 'A silver six-axis robotic arm',
  },
]

const INTERVAL = 7000 // how long each robot stays before the next one slides in

const fade = {
  initial: { opacity: 0, y: 10, filter: 'blur(10px)' },
  animate: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.5, ease: [0.2, 0.7, 0.2, 1] } },
  exit: { opacity: 0, y: -8, filter: 'blur(10px)', transition: { duration: 0.25 } },
}

// The robot slides in from the side it is travelling towards, out of focus, and settles.
const slide = {
  initial: (d) => ({ opacity: 0, x: d * 90, scale: 1.06, filter: 'blur(14px)' }),
  animate: { opacity: 1, x: 0, scale: 1, filter: 'blur(0px)', transition: { duration: 0.8, ease: [0.2, 0.7, 0.2, 1] } },
  exit: (d) => ({ opacity: 0, x: d * -90, scale: 0.97, filter: 'blur(14px)', transition: { duration: 0.4 } }),
}


export default function RoboticsLineup({ id = 'robotics' }) {
  const [index, setIndex] = useState(0)
  const [dir, setDir] = useState(1)
  const [hover, setHover] = useState(false)
  const [still] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const item = LINEUP[index]
  const paused = hover

  const go = (i, d = i > index ? 1 : -1) => {
    setDir(d)
    setIndex((i + LINEUP.length) % LINEUP.length)
  }

  // The robot and the big word behind it drift a little against the pointer, for depth.
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 70, damping: 18 })
  const sy = useSpring(my, { stiffness: 70, damping: 18 })
  const robotX = useTransform(sx, (v) => v * 22)
  const robotY = useTransform(sy, (v) => v * 12)
  const onMove = (e) => {
    if (still || e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width - 0.5)
    my.set((e.clientY - r.top) / r.height - 0.5)
  }
  const onLeave = () => {
    mx.set(0)
    my.set(0)
    setHover(false)
  }

  return (
    <MotionConfig reducedMotion="user">
      <section id={id} className="relative overflow-hidden bg-night px-5 py-16 text-white sm:px-10 lg:px-16 lg:py-24">
        {/* The home hero's background: dark indigo, drifting light and a network of dots. */}
        <Aurora />
        <Constellation />

        <div className="relative mx-auto max-w-[80rem]">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div role="tablist" aria-label="Robot families" className="flex flex-wrap gap-2">
              {LINEUP.map((r, i) => (
                <button
                  key={r.id}
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  onClick={() => go(i)}
                  className={`cursor-pointer rounded-[4px] px-5 py-3 transition-colors ${caps} ${i === index ? 'bg-brand text-white' : 'bg-white/10 text-white/60 hover:bg-white/15 hover:text-white'}`}
                >
                  {r.tab}
                </button>
              ))}
            </div>
            <div className="hidden items-center gap-4 sm:flex">
              <p className={`text-white/50 ${caps}`}>Our robotics lineup</p>
              <span aria-hidden="true" className="relative h-[2px] w-40 overflow-hidden bg-white/20">
                {!still && (
                  <span
                    key={index}
                    onAnimationEnd={() => go(index + 1, 1)}
                    className="absolute inset-0 origin-left bg-brand"
                    style={{ animation: `lineup-progress ${INTERVAL}ms linear forwards`, animationPlayState: paused ? 'paused' : 'running' }}
                  />
                )}
              </span>
            </div>
          </div>

          <div className="relative mt-6">

            <div onPointerEnter={() => setHover(true)} onPointerMove={onMove} onPointerLeave={onLeave} className="relative overflow-hidden rounded-[24px]">
              <div aria-hidden="true" className={`absolute inset-0 rounded-[24px] ${STUDIO}`} />

              <div className="relative min-h-[50rem] lg:aspect-[1513/592] lg:min-h-0">
                <div className="relative z-10 flex h-full min-h-[50rem] flex-col justify-between gap-8 p-6 sm:p-10 lg:min-h-0 lg:p-[50px]">
                  <div className="relative z-10 flex items-center justify-between">
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.p key={`k-${item.id}`} {...fade} className={`flex items-center gap-3 text-[#4a4a55] ${caps}`}>
                        <span className="grid size-7 place-items-center rounded-[4px] bg-[#111] text-[11px] text-white">{String(index + 1).padStart(2, '0')}</span>
                        {item.kind}
                      </motion.p>
                    </AnimatePresence>
                    <div className="flex gap-2">
                      {[
                        ['Previous', IconChevronLeft, -1],
                        ['Next', IconChevronRight, 1],
                      ].map(([label, Icon, step]) => (
                        <button key={label} type="button" aria-label={`${label} robot`} onClick={() => go(index + step, step)} className="grid size-9 cursor-pointer place-items-center rounded-[4px] border border-[#111]/30 text-[#111] transition-colors hover:bg-[#111] hover:text-white">
                          <Icon size={16} stroke={2} aria-hidden="true" />
                        </button>
                      ))}
                    </div>
                  </div>

                  <motion.div style={{ x: robotX, y: robotY }} className="relative h-[23rem] w-full sm:h-[27rem] lg:absolute lg:inset-y-0 lg:right-[4%] lg:h-auto lg:w-[46%]">
                    <AnimatePresence mode="wait" initial={false} custom={dir}>
                      <motion.div key={`img-${item.id}`} custom={dir} variants={slide} initial="initial" animate="animate" exit="exit" className="size-full">
                        <img src={item.image} alt={item.alt} className="size-full object-contain object-center lg:object-bottom mix-blend-multiply" />
                      </motion.div>
                    </AnimatePresence>
                  </motion.div>


                  <div className="mx-auto flex max-w-lg flex-col items-center text-center lg:absolute lg:top-1/2 lg:left-[50px] lg:mx-0 lg:-translate-y-1/2 lg:items-start lg:text-left">
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.div key={`t-${item.id}`} exit={{ opacity: 0, transition: { duration: 0.2 } }}>
                        <motion.span {...fade} className={`inline-block rounded-[4px] border border-[#111]/40 px-4 py-2 text-[#111] ${caps}`}>
                          {item.model}
                        </motion.span>
                        <h3 className="mt-5 text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.08] font-semibold tracking-tight text-[#111]">
                          {item.title.map((line, i) => (
                            <span key={line} className="block overflow-hidden pb-1">
                              <motion.span className="block" initial={{ y: '110%' }} animate={{ y: 0, transition: { duration: 0.7, delay: 0.12 + i * 0.1, ease: [0.2, 0.7, 0.2, 1] } }}>
                                {line}
                              </motion.span>
                            </span>
                          ))}
                        </h3>
                      </motion.div>
                    </AnimatePresence>
                    <a href={item.href} className={`mt-8 inline-flex items-center gap-3 rounded-[4px] bg-brand px-6 py-3.5 text-white transition-colors hover:bg-brand-dark ${caps}`}>
                      <span aria-hidden="true" className="size-2 rounded-full bg-white" />
                      {item.cta}
                      <IconArrowRight size={14} stroke={2.2} aria-hidden="true" />
                    </a>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  )
}
