import { useState } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import { IconArrowLeft, IconArrowRight } from '@tabler/icons-react'
import { blurInView } from '../../blurIn'

// The four stages of the approach, each shown over its own training clip.
const STEPS = [
  {
    tag: 'Orient',
    title: 'Curriculum Orientation',
    desc: 'Understand grade-wise learning objectives, lesson plans, and project requirements.',
    video: '/education/training/trainer-presentation.mp4',
    poster: '/education/training/trainer-presentation.webp',
    ratio: '16 / 9',
  },
  {
    tag: 'Train',
    title: 'Hands-On Technical Training',
    desc: 'Practise project assembly, programming, testing, and troubleshooting using robotic components.',
    video: '/education/training/robot-kit-on-screen.mp4',
    poster: '/education/training/robot-kit-on-screen.webp',
    ratio: '16 / 9',
  },
  {
    tag: 'Prepare',
    title: 'Classroom Delivery Preparation',
    desc: 'Learn to demonstrate projects, conduct student activities, and assess learning outcomes.',
    video: '/education/training/teachers-kit-session.mp4',
    poster: '/education/training/teachers-kit-session.webp',
    ratio: '16 / 9',
  },
  {
    tag: 'Support',
    title: 'Implementation Support',
    desc: 'Receive academic and technical guidance to support effective classroom teaching.',
    video: '/education/training/students-building-robot.mp4',
    poster: '/education/training/students-building-robot.webp',
    ratio: '16 / 9',
    focus: '50% 20%', // this clip is a little taller than 16:9; keep the faces in frame
  },
]

const pad = (n) => String(n).padStart(2, '0')

// Every card is 16:9, the proportions of the clips.
function Card({ step, reduced }) {
  return (
    <article className="relative overflow-hidden rounded-[24px] bg-[#1a1a24]" style={{ aspectRatio: step.ratio }}>
      <video
        src={step.video}
        poster={step.poster}
        autoPlay={!reduced}
        loop
        muted
        playsInline
        preload="metadata"
        aria-label={step.title}
        className="absolute inset-0 size-full object-cover"
        style={{ objectPosition: step.focus }}
      />
      <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-black/80 via-black/25 to-transparent" />
      <span className="absolute top-5 left-5 rounded-[8px] bg-white/85 px-3 py-1.5 text-xs font-medium text-[#111] backdrop-blur-sm">{step.tag}</span>
      <div className="absolute inset-x-0 bottom-0 p-6 text-white">
        <h3 className="text-[1.4rem] leading-[1.1] font-light tracking-tight sm:text-[1.65rem]">{step.title}</h3>
        <p className="mt-2.5 max-w-[22rem] text-[13px] leading-relaxed text-white/85">{step.desc}</p>
      </div>
    </article>
  )
}

export default function TrainingApproach() {
  const [active, setActive] = useState(0)
  const [dir, setDir] = useState(1)
  const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const go = (d) => {
    setDir(d)
    setActive((a) => (a + d + STEPS.length) % STEPS.length)
  }
  const shown = [STEPS[active], STEPS[(active + 1) % STEPS.length]]

  return (
    <MotionConfig reducedMotion="user">
      <section id="training-approach" className="bg-[#f7f7f7] px-5 py-16 text-[#111] sm:px-10 lg:px-16 lg:py-24">
        <motion.div {...blurInView} className="mx-auto max-w-[80rem]">
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] lg:items-end lg:gap-16">
            <div>
              <p className="inline-block rounded-[8px] border border-[#e1e1ea] bg-white px-3 py-1.5 text-xs font-medium text-[#111]">Training Programme</p>
              <h2 className="mt-6 text-[clamp(2rem,3.4vw,2.75rem)] leading-[1.1] font-medium tracking-tight text-balance">
                Practical Training for
                <span className="block bg-linear-to-r from-[#7c3aed] to-[#4f46e5] bg-clip-text text-transparent">Confident Classroom Teaching</span>
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-[#8a8da3]">
              Our teacher training programmes bridge the gap between technology and classroom teaching. Through guided demonstrations,
              practical exercises, and structured lesson planning, educators learn to work with robotic components, understand
              programming concepts, and confidently conduct hands-on Robotics, AI, and STREAM sessions.
            </p>
          </div>

          <div className="mt-10 grid gap-8">
            <div className="flex flex-row items-end justify-between gap-6">
              <div>
                <p className="leading-none" aria-live="polite">
                  <span className="text-[clamp(3.5rem,6vw,5rem)] font-light tracking-tight">{pad(active + 1)}</span>
                  <span className="text-2xl font-light text-[#9a9aa8]">/{pad(STEPS.length)}</span>
                </p>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.p
                    key={active}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="mt-4 max-w-[13rem] text-[15px] leading-relaxed text-[#8a8da3]"
                  >
                    {STEPS[active].title}
                  </motion.p>
                </AnimatePresence>
              </div>
              <div className="flex gap-3">
                <button
                  type="button"
                  aria-label="Previous stage"
                  onClick={() => go(-1)}
                  className="grid size-13 cursor-pointer place-items-center rounded-[8px] border border-brand bg-white text-brand transition-colors hover:bg-brand/8"
                >
                  <IconArrowLeft size={20} stroke={1.8} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  aria-label="Next stage"
                  onClick={() => go(1)}
                  className="grid size-13 cursor-pointer place-items-center rounded-[8px] border border-brand bg-brand text-white transition-colors hover:border-brand-dark hover:bg-brand-dark"
                >
                  <IconArrowRight size={20} stroke={1.8} aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="min-w-0 overflow-hidden">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={active}
                  initial={{ opacity: 0, x: 48 * dir }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -48 * dir }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="grid items-start gap-5 md:grid-cols-2"
                >
                  <Card step={shown[0]} reduced={reduced} />
                  <div className="hidden md:block">
                    <Card step={shown[1]} reduced={reduced} />
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </section>
    </MotionConfig>
  )
}
